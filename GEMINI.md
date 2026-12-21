---
description: Kongsuk Public Web & Knowledge Hub standard for Antigravity Remote Agents.
---

# กฎมาตรฐานโครงการกองสุข (Kongsuk Public Hub — Remote Agent Rule)

กฎนี้มีผลบังคับใช้กับทุกงานบน Repository `paitoolr/kongsuk` (ทั้งบน Antigravity Remote Agents และเครื่องท้องถิ่น):

## 1. แนวทาง REA World-Standard & Clean-Room Design
- ทุกการปรับปรุงหน้าเว็บ (`index.html`, `naikongsuk_talk.html`, `google_labs.html`, `notebooklm_pack.html`, `radio90s.html`, `welfare.html`, `ea.html`, `shop.html`, `horoscope.html`, `lottery.html`) ให้เทียบมาตรฐานแอป/เว็บระดับโลกแล้วออกแบบ Clean-Room ให้ลื่น สวย อ่านง่ายบนจอมือถือเป็นหลัก
- ห้ามคัดลอกซอร์สโค้ด โลโก้ รูปภาพ หรือละเมิดลิขสิทธิ์ของผู้อื่นโดยเด็ดขาด

## 2. กฎเนื้อหาสาธารณะ (Zero Billing + LINE OA Only)
- **ห้ามใส่ราคา ตัวเลขเรียกเก็บเงิน โอนเงิน หรือปุ่มชำระเงิน** บนหน้าเว็บสาธารณะและไฟล์ JSON สาธารณะโดยเด็ดขาด
- ช่องทางติดต่อสาธารณะเพียงช่องทางเดียวคือ **LINE OA `@val8437d`** (`https://line.me/R/ti/p/@val8437d`)
- ตัวตนหลักคือ **นายกอง สุข** (1 คนจริง 5 บทบาท: เกษตรกร • คนแรงงาน • เทรดเดอร์ MT5 • ดีเจยุค 90 • ผู้ประกาศข่าว 3 ข่าว/วัน)

## 3. ห้ามของปลอม (0 Mock / Honest Verification)
- ห้ามสร้างข่าวปลอม ตัวเลขสถานะปลอม หรือปุ่มที่จำลองผลหลอก
- ก่อน commit ทุกครั้ง ต้องรันคำสั่งตรวจจริง:
  - ตรวจ JSON ทุกไฟล์ที่แก้ด้วย `python3 -m json.tool <file.json> >/dev/null`
  - ตรวจ JS ทุกไฟล์ที่แก้ด้วย `node --check <file.js>` (ถ้ามี Node.js)
  - ตรวจ Python ด้วย `python3 -m py_compile <file.py>`

## 4. ความปลอดภัยและความลับ (Zero Secret Leak)
- นี่คือ **Public Repository** — ห้าม commit ไฟล์ `.env`, API Key, Token, รหัสผ่าน, IP เครือข่ายส่วนตัว หรือข้อมูลส่วนตัวเด็ดขาด
- หากต้องเรียก API ภายนอกจาก Remote Agent ให้ตั้งค่าผ่าน **Antigravity Project Settings → Network Secrets** (พร้อมกำหนด Allowed Hosts) หรือ **GitHub Actions Secrets** เท่านั้น
- ห้ามสั่งเผยแพร่วิดีโอหรือโพสต์โซเชียลอัตโนมัติโดยไม่ได้รับอนุมัติจากนายกอง สุข ผ่าน LINE OA `@val8437d`
