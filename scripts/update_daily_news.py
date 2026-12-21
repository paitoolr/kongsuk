#!/usr/bin/env python3
"""
ดึงข่าวจริงประจำวันของไทยวันละ 3 ข่าว (0 API Token, 0 External Dependencies, 0 Mock)
สำหรับ นายกอง สุข (ผู้ประกาศข่าวประจำวัน) — รองรับทั้ง GitHub Actions และ Antigravity Remote Agents
แหล่งข่าวจริง: ประชาชาติธุรกิจ, ไทยรัฐ, มติชน (สำรอง: Google News ไทย)
"""
import argparse
import html
import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_OUT = REPO_ROOT / "daily_news.json"
TZ_TH = timezone(timedelta(hours=7))

THAI_MONTHS = [
    "", "ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.",
    "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค.",
]

FEEDS = [
    {
        "slot": 1,
        "category": "เศรษฐกิจ • แรงงาน • เทคโนโลยี",
        "source": "ประชาชาติธุรกิจ",
        "url": "https://www.prachachat.net/feed",
        "prefer": ("แรงงาน", "เงินเดือน", "ประกันสังคม", "ค่าไฟ", "น้ำมัน", "ทอง", "เศรษฐกิจ", "AI", "เทคโนโลยี", "เกษตร", "ราคา", "ดอกเบี้ย"),
    },
    {
        "slot": 2,
        "category": "เกษตร • ชาวบ้าน • สังคมไทย",
        "source": "ไทยรัฐ",
        "url": "https://www.thairath.co.th/rss/news",
        "prefer": ("เกษตร", "ชาวบ้าน", "ราคา", "ฝน", "พายุ", "สวัสดิการ", "เตือน", "สุขภาพ", "เงิน", "แรงงาน", "ถนน"),
    },
    {
        "slot": 3,
        "category": "ข่าวเด่นประเทศไทยวันนี้",
        "source": "มติชน",
        "url": "https://www.matichon.co.th/feed",
        "prefer": ("รัฐบาล", "เศรษฐกิจ", "ประชาชน", "สิทธิ", "สุขภาพ", "เตือนภัย", "มิจฉาชีพ", "เกษตร", "แรงงาน", "AI"),
    },
]

BACKUP_FEED = {
    "source": "Google News ไทย",
    "url": "https://news.google.com/rss?hl=th&gl=TH&ceid=TH:th",
}


def clean_html(raw: str) -> str:
    txt = html.unescape(raw or "")
    txt = re.sub(r"<[^>]+>", " ", txt)
    txt = re.sub(r"\s+", " ", txt).strip()
    txt = re.sub(r"The post .*? appeared first on .*$", "", txt, flags=re.IGNORECASE).strip()
    return txt


def fetch_items(url: str, timeout: int = 12):
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "KongsukNewsAnchor/1.0 (+https://paitoolr.github.io/kongsuk/)"},
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read()
    root = ET.fromstring(raw)
    out = []
    for item in root.findall(".//item"):
        title = clean_html(item.findtext("title", ""))
        link = (item.findtext("link", "") or "").strip()
        desc = clean_html(item.findtext("description", ""))
        pub = (item.findtext("pubDate", "") or "").strip()
        if title and link:
            out.append({"title": title, "link": link, "summary": desc, "pub_date": pub})
    return out


def pick_best(items, prefer_keywords, used_titles):
    best = None
    best_score = -1
    for idx, it in enumerate(items[:20]):
        if it["title"] in used_titles:
            continue
        blob = f"{it['title']} {it['summary']}"
        score = max(0, 15 - idx)
        for kw in prefer_keywords:
            if kw.lower() in blob.lower():
                score += 12
        if len(it["summary"]) >= 40:
            score += 5
        if score > best_score:
            best_score = score
            best = it
    return best


def make_spoken_script(slot_num: int, category: str, source: str, title: str, summary: str) -> str:
    clean_sum = summary
    if not clean_sum or clean_sum.lower() == title.lower():
        clean_sum = "สามารถกดอ่านรายละเอียดฉบับเต็มได้จากลิงก์แหล่งข่าวทางการด้านล่างครับ"
    elif len(clean_sum) > 220:
        clean_sum = clean_sum[:217].rstrip() + "..."
    return (
        f"ข่าวที่ {slot_num} หมวด{category} จาก{source}ครับ — "
        f"{title}\n"
        f"{clean_sum}"
    )


def main():
    parser = argparse.ArgumentParser(description="อัปเดตข่าวไทยประจำวัน 3 ข่าวสำหรับ นายกอง สุข")
    parser.add_argument("--out", default=str(DEFAULT_OUT), help="ไฟล์ JSON ปลายทาง (ค่าเริ่มต้น: daily_news.json)")
    args = parser.parse_args()

    now = datetime.now(TZ_TH)
    thai_date = f"{now.day} {THAI_MONTHS[now.month]} {now.year + 543}"
    updated_str = f"{thai_date} เวลา {now.strftime('%H:%M')} น."

    stories = []
    used_titles = set()

    for feed in FEEDS:
        try:
            items = fetch_items(feed["url"])
            picked = pick_best(items, feed["prefer"], used_titles)
            if picked:
                used_titles.add(picked["title"])
                summary = picked["summary"]
                if len(summary) > 240:
                    summary = summary[:237].rstrip() + "..."
                stories.append({
                    "slot": feed["slot"],
                    "category": feed["category"],
                    "source": feed["source"],
                    "title": picked["title"],
                    "summary": summary or picked["title"],
                    "link": picked["link"],
                    "pub_date": picked["pub_date"],
                    "script": make_spoken_script(
                        feed["slot"], feed["category"], feed["source"], picked["title"], summary
                    ),
                })
        except Exception as exc:
            print(f"WARN feed {feed['source']}: {exc}", file=sys.stderr)

    if len(stories) < 3:
        try:
            b_items = fetch_items(BACKUP_FEED["url"])
            for it in b_items:
                if len(stories) >= 3:
                    break
                if it["title"] in used_titles:
                    continue
                used_titles.add(it["title"])
                slot_num = len(stories) + 1
                stories.append({
                    "slot": slot_num,
                    "category": "ข่าวเด่นประเทศไทยวันนี้",
                    "source": BACKUP_FEED["source"],
                    "title": it["title"],
                    "summary": it["summary"][:240] or it["title"],
                    "link": it["link"],
                    "pub_date": it["pub_date"],
                    "script": make_spoken_script(
                        slot_num, "ข่าวเด่นวันนี้", BACKUP_FEED["source"], it["title"], it["summary"]
                    ),
                })
        except Exception as exc:
            print(f"WARN backup feed: {exc}", file=sys.stderr)

    if not stories:
        print("ERROR: ไม่สามารถดึงข่าวจริงได้ในขณะนี้ (ไม่สร้างข่าวปลอม)", file=sys.stderr)
        sys.exit(1)

    intro = f"สวัสดีครับ ผม นายกอง สุข สรุปข่าวประจำวันที่ {thai_date} คัดจริง 3 ข่าวเด่นมาเล่าให้ฟังครับ!"
    outro = "และนี่คือสรุป 3 ข่าวเด่นประจำวันนี้ครับ อัปเดตสดใหม่ทุกวัน สรุปชัด คัดจริง โดย นายกอง สุข!"
    full_script = "\n\n".join([intro] + [s["script"] for s in stories] + [outro])

    payload = {
        "anchor": "นายกอง สุข (ผู้ประกาศข่าวประจำวัน)",
        "date_iso": now.strftime("%Y-%m-%d"),
        "date_th": thai_date,
        "updated_at": updated_str,
        "count": len(stories),
        "stories": stories,
        "full_briefing_script": full_script,
    }

    out_path = Path(args.out)
    out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(f"DAILY_NEWS_OK: {len(stories)} stories saved to {out_path} ({updated_str})")
    for s in stories:
        print(f"  [{s['slot']}] ({s['source']}) {s['title'][:80]}")


if __name__ == "__main__":
    main()
