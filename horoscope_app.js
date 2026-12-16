document.addEventListener('DOMContentLoaded', () => {
    // 1. Populate Day Dropdown
    const daySelect = document.getElementById('birth-day');
    for (let i = 1; i <= 31; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        daySelect.appendChild(option);
    }

    // Set default birth year to 2535
    const yearInput = document.getElementById('birth-year');
    yearInput.value = '2535';

    // 2. Data Structures
    const WESTERN_SIGNS = [
        { name: "มังกร (Capricorn)", element: "ดิน", quality: "Cardinal", polar: "Yin", symbol: "🐐" },
        { name: "กุมภ์ (Aquarius)", element: "ลม", quality: "Fixed", polar: "Yang", symbol: "🏺" },
        { name: "มีน (Pisces)", element: "น้ำ", quality: "Mutable", polar: "Yin", symbol: "🐟" },
        { name: "เมษ (Aries)", element: "ไฟ", quality: "Cardinal", polar: "Yang", symbol: "♈" },
        { name: "พฤษภ (Taurus)", element: "ดิน", quality: "Fixed", polar: "Yin", symbol: "♉" },
        { name: "เมถุน (Gemini)", element: "ลม", quality: "Mutable", polar: "Yang", symbol: "♊" },
        { name: "กรกฎ (Cancer)", element: "น้ำ", quality: "Cardinal", polar: "Yin", symbol: "♋" },
        { name: "สิงห์ (Leo)", element: "ไฟ", quality: "Fixed", polar: "Yang", symbol: "♌" },
        { name: "กันย์ (Virgo)", element: "ดิน", quality: "Mutable", polar: "Yin", symbol: "♍" },
        { name: "ตุลย์ (Libra)", element: "ลม", quality: "Cardinal", polar: "Yang", symbol: "♎" },
        { name: "พิจิก (Scorpio)", element: "น้ำ", quality: "Fixed", polar: "Yin", symbol: "♏" },
        { name: "ธนู (Sagittarius)", element: "ไฟ", quality: "Mutable", polar: "Yang", symbol: "♐" }
    ];

    const THAI_SURIYART_SIGNS = [
        { name: "เมษ (Aries)", element: "ไฟ", quality: "Cardinal", polar: "Yang", symbol: "♈" },
        { name: "พฤษภ (Taurus)", element: "ดิน", quality: "Fixed", polar: "Yin", symbol: "♉" },
        { name: "เมถุน (Gemini)", element: "ลม", quality: "Mutable", polar: "Yang", symbol: "♊" },
        { name: "กรกฎ (Cancer)", element: "น้ำ", quality: "Cardinal", polar: "Yin", symbol: "♋" },
        { name: "สิงห์ (Leo)", element: "ไฟ", quality: "Fixed", polar: "Yang", symbol: "♌" },
        { name: "กันย์ (Virgo)", element: "ดิน", quality: "Mutable", polar: "Yin", symbol: "♍" },
        { name: "ตุลย์ (Libra)", element: "ลม", quality: "Cardinal", polar: "Yang", symbol: "♎" },
        { name: "พิจิก (Scorpio)", element: "น้ำ", quality: "Fixed", polar: "Yin", symbol: "♏" },
        { name: "ธนู (Sagittarius)", element: "ไฟ", quality: "Mutable", polar: "Yang", symbol: "♐" },
        { name: "มังกร (Capricorn)", element: "ดิน", quality: "Cardinal", polar: "Yin", symbol: "🐐" },
        { name: "กุมภ์ (Aquarius)", element: "ลม", quality: "Fixed", polar: "Yang", symbol: "🏺" },
        { name: "มีน (Pisces)", element: "น้ำ", quality: "Mutable", polar: "Yin", symbol: "🐟" }
    ];

    const CHINESE_STEMS = [
        { name: "庚 (Metal Yang)", element: "ดิน", polar: "Yang", thaiName: "ทองหยาง (ดิน)" }, 
        { name: "辛 (Metal Yin)", element: "ดิน", polar: "Yin", thaiName: "ทองหยิน (ดิน)" },  
        { name: "壬 (Water Yang)", element: "น้ำ", polar: "Yang", thaiName: "น้ำหยาง" }, 
        { name: "癸 (Water Yin)", element: "น้ำ", polar: "Yin", thaiName: "น้ำหยิน" },  
        { name: "甲 (Wood Yang)", element: "ลม", polar: "Yang", thaiName: "ไม้หยาง (ลม)" }, 
        { name: "乙 (Wood Yin)", element: "ลม", polar: "Yin", thaiName: "ไม้หยิน (ลม)" },  
        { name: "丙 (Fire Yang)", element: "ไฟ", polar: "Yang", thaiName: "ไฟหยาง" },  
        { name: "丁 (Fire Yin)", element: "ไฟ", polar: "Yin", thaiName: "ไฟหยิน" },   
        { name: "戊 (Earth Yang)", element: "ดิน", polar: "Yang", thaiName: "ดินหยาง" }, 
        { name: "己 (Earth Yin)", element: "ดิน", polar: "Yin", thaiName: "ดินหยิน" }   
    ];

    const CHINESE_BRANCHES = [
        { name: "ชวด (Rat)", element: "น้ำ", polar: "Yang", quality: "Cardinal", symbol: "🐀" },
        { name: "ฉลู (Ox)", element: "ดิน", polar: "Yin", quality: "Mutable", symbol: "🐂" },
        { name: "ขาล (Tiger)", element: "ลม", polar: "Yang", quality: "Fixed", symbol: "🐅" },
        { name: "เถาะ (Rabbit)", element: "ลม", polar: "Yin", quality: "Cardinal", symbol: "🐇" },
        { name: "มะโรง (Dragon)", element: "ดิน", polar: "Yang", quality: "Mutable", symbol: "🐉" },
        { name: "มะเส็ง (Snake)", element: "ไฟ", polar: "Yin", quality: "Fixed", symbol: "🐍" },
        { name: "มะเมีย (Horse)", element: "ไฟ", polar: "Yang", quality: "Cardinal", symbol: "🐎" },
        { name: "มะแม (Goat)", element: "ดิน", polar: "Yin", quality: "Mutable", symbol: "🐐" },
        { name: "วอก (Monkey)", element: "ดิน", polar: "Yang", quality: "Fixed", symbol: "🐒" },
        { name: "ระกา (Rooster)", element: "ดิน", polar: "Yin", quality: "Cardinal", symbol: "🐓" },
        { name: "จอ (Dog)", element: "ดิน", polar: "Yang", quality: "Mutable", symbol: "🐕" },
        { name: "กุน (Pig)", element: "น้ำ", polar: "Yin", quality: "Fixed", symbol: "🐖" }
    ];

    // Predictions Database
    const ELEMENT_PREDICTIONS = {
        "ไฟ": {
            title: "ไตรภาคีธาตุไฟ (Triple Fire Alignment)",
            description: "ระบบทั้งสามผสานธาตุไฟ ชะตาชีวิตเปี่ยมด้วยพลังขับเคลื่อน แรงบันดาลใจ และความเป็นผู้นำ",
            general: "คุณมีพลังชีวิตที่เต็มเปี่ยม กระตือรือร้นและมีความคิดริเริ่มสร้างสรรค์สูงมาก มักตกเป็นเป้าสายตาและเป็นจุดศูนย์กลางของกลุ่มคน ชะตาชี้ชัดว่าจิตวิญญาณของคุณมีเจตจำนงในการบุกเบิกและก้าวไปข้างหน้าอย่างไม่ยอมแพ้สิ่งใด",
            career: "รุ่งเรืองมากในงานบริหาร งานนำเสนอ โครงการเชิงรุกที่ต้องใช้ความกล้าหาญ หรืองานที่ต้องเป็นผู้ตัดสินใจสูงสุดในองค์กร ความมั่นใจและวิสัยทัศน์ที่เด็ดเดี่ยวของคุณจะเปิดทางให้ได้รับการโปรโมตอย่างโดดเด่น",
            finance: "หาเงินเก่งและเร็ว มีโอกาสได้ช่องทางทำเงินใหม่ๆ จากความกล้าได้กล้าเสีย พึงระวังการจับจ่ายตามอารมณ์หรือการลงทุนที่มีความเสี่ยงสูงเกินไป ควรเน้นเก็บสินทรัพย์ระยะยาวเพื่อความยั่งยืน",
            luck: "โชคลาภเด่นจากการเดินทางในทิศใต้ การแสวงหาโอกาสใหม่ๆ หรือตัวเลขที่เกี่ยวกับความเร็ว ความร้อน และการเริ่มต้นใหม่ เลขนำโชคของคุณคือ 1, 3, 9",
            love: "รักที่ร้อนแรง มีเสน่ห์ทางเพศสูงและรักการดูแลปกป้องคนรัก ต้องการคู่ครองที่เปิดเผย จริงใจ และให้สเปซในการสร้างสรรค์ชีวิตส่วนตัวอย่างอิสระ"
        },
        "น้ำ": {
            title: "ไตรภาคีธาตุน้ำ (Triple Water Alignment)",
            description: "ระบบทั้งสามผสานธาตุน้ำ พลังแห่งความลึกซึ้ง สัญชาตญาณ และความสงบโอบอุ้มชะตาชีวิต",
            general: "คุณมีสัญชาตญาณและสัมผัสพิเศษที่แม่นยำ อ่านอารมณ์และความรู้สึกคนรอบข้างออกได้อย่างรวดเร็ว มีลักษณะนิสัยนุ่มนวลภายนอกแต่เยือกเย็นและมั่นคงภายใน ปรับตัวเข้ากับความเปลี่ยนแปลงได้ดีเลิศ",
            career: "โดดเด่นในอาชีพที่ต้องใช้ทักษะการเจรจา จิตวิทยา ศิลปะความงาม การให้คำปรึกษาช่วยเหลือ หรือวิชาชีพแพทย์ทางเลือก การประสานผลประโยชน์โดยใช้ความประนีประนอมของคุณจะเป็นที่ยอมรับจากผู้ใหญ่",
            finance: "ไหลลื่นดั่งสายน้ำ มีรายรับเข้ามาเรื่อยๆ จากคอนเนคชั่นและงานเบื้องหลัง มีเซนส์ในการจับจังหวะการลงทุนที่ดี ควรจัดระเบียบการเงินและปฏิเสธคำขอกู้ยืมจากคนอื่นเพื่อป้องกันปัญหาระยะยาว",
            luck: "ลาภลอยมักเกิดในสถานที่ติดน้ำ วัดวาอาราม หรือสถานที่ที่มีความสงบทางจิตวิญญาณสูง ตัวเลขนำโชคคือเลขที่เกี่ยวข้องกับน้ำ ทะเล หรือเลขตระกูล 2, 4, 6",
            love: "เป็นคนรักที่โรแมนติก ใส่ใจรายละเอียด และต้องการความผูกพันทางอารมณ์อย่างลึกซึ้ง มักได้พบคู่ที่ช่วยสนับสนุนความอบอุ่นในใจและเกื้อหนุนฐานะชะตาชีวิตร่วมกัน"
        },
        "ดิน": {
            title: "ไตรภาคีธาตุดิน (Triple Earth Alignment)",
            description: "ระบบทั้งสามผสานธาตุดิน รากฐานมั่นคงดั่งขุนเขา สัจจะและความอดทนนำมาซึ่งความมั่งคั่งที่ยั่งยืน",
            general: "คุณเป็นคนรักความสม่ำเสมอ หนักแน่น มีสัจจะวาจา และพึ่งพาได้เสมอ มีโครงสร้างความคิดที่เป็นระเบียบ ทำงานตามเป้าหมายแบบขั้นตอนชัดเจน อุปสรรคใดๆ ก็ทำลายความตั้งใจของคุณไม่ได้",
            career: "เหมาะกับงานวางแผนระยะยาว การจัดการระบบใหญ่ๆ อสังหาริมทรัพย์ การเงินการธนาคาร หรือวิศวกรรมความมั่นคง คุณจะสร้างผลงานที่เป็นที่ประจักษ์ในฐานะเสาหลักที่ขาดไม่ได้ของทีม",
            finance: "มีความโดดเด่นสูงสุดในการสั่งสมทรัพย์สิน มีเกณฑ์ได้ครอบครองทรัพย์สินขนาดใหญ่ เช่น ที่ดิน บ้าน หรือทองคำ การลงทุนระยะยาวแบบปลอดภัยสร้างผลกำไรให้อย่างทวีคูณ",
            luck: "โชคลาภเกิดขึ้นจากความขยันหมั่นเพียร อสังหาริมทรัพย์ หรือโชคจากบุคคลที่มีความเชี่ยวชาญเฉพาะทาง เลขนำโชคเกี่ยวข้องกับโครงสร้าง เลขบ้าน หรือเลขตระกูล 5, 8, 0",
            love: "ความรักเน้นความซื่อสัตย์ มั่นคง และการร่วมสร้างรากฐานครอบครัวที่เพียบพร้อมไปด้วยกัน เป็นคนรักที่แสดงความผูกพันผ่านการกระทำมากกว่าคำพูดหวานหู"
        },
        "ลม": {
            title: "ไตรภาคีธาตุลม (Triple Air Alignment)",
            description: "ระบบทั้งสามผสานธาตุลม สายลมแห่งปัญญา วาทศิลป์ และความคิดที่ไร้ขีดจำกัด",
            general: "คุณมีสติปัญญาที่เฉียบคม ประมวลผลสถานการณ์รวดเร็ว และมีวาทศิลป์ในการสื่อสารเข้าหาคนทุกกลุ่ม ชื่นชอบความรู้ใหม่ๆ และการพัฒนาวิสัยทัศน์ให้กว้างไกลอยู่เสมอ ไม่ชอบความซ้ำซากจำเจ",
            career: "โดดเด่นในสายงานไอที ดิจิทัลมีเดีย การขาย การประชาสัมพันธ์ และการเดินทางข้ามประเทศ คุณสามารถเป็นนักคิดกลยุทธ์เฉพาะกิจที่ช่วยแก้ปัญหาสำคัญในยามวิกฤตได้ดีเยี่ยม",
            finance: "มีช่องทางไหลมาของเงินผ่านการพูดคุย การเขียน แพลตฟอร์มโซเชียล หรือการค้าขายออนไลน์ เงินหมุนเวียนคล่องตัวมาก พึงระวังความกระจัดกระจายในการใช้จ่าย ควรจัดระบบเงินออมอย่างเป็นสัดส่วน",
            luck: "โชคลาภลอยมาอย่างไร้ทิศทางจากไอเดียกะทันหัน หรือได้รับข้อมูลนำโชคมาทางออนไลน์ ตัวเลขเด่นมีจุดเชื่อมโยงกับการเดินทาง หรือเลขตระกูล 4, 7, 9",
            love: "ต้องการความรักที่เป็นดั่งเพื่อนคู่คิดที่คุยกันได้ทุกเรื่อง เข้าใจในสไตล์และการให้ระยะห่างที่เหมาะสมแก่กัน ความสัมพันธ์จะพัฒนาไปอย่างสนุกสนานไม่น่าเบื่อ"
        }
    };

    const ENERGY_PREDICTIONS = {
        "Yang": {
            title: "ไตรภาคีพลังงานหยาง (Active Solar Alignment)",
            description: "ระบบทั้งสามชี้วัดพลังส่งออก (Yang) เด่นชัด ชะตากล้าแกร่ง มีชัยชนะเหนืออุปสรรคทั้งปวง",
            general: "ช่วงนี้รอบชีพจรชีวิตของคุณมีพลังงานกระตือรือร้นและมุ่งมั่นสูงมาก เหมาะอย่างยิ่งสำหรับการเริ่มเปิดเผยตัวตน การขยับขยายพื้นที่ชีวิต และการต่อสู้เพื่อสิ่งที่ต้องการ",
            career: "จะได้รับเกียรติหรือโอกาสสำคัญในการเป็นผู้นำ มีพลังสร้างสรรค์ล้นเหลือชนะคู่แข่งได้ง่าย มีงานท้าทายแต่ผลลัพธ์คุ้มค่ารออยู่เบื้องหน้า",
            finance: "เงินหมุนเวียนเข้าเร็ว เหมาะกับการนำไปลงทุนต่อยอดแบบเด็ดขาดกระฉับกระเฉง จะได้รับโอกาสทำรายได้เสริมใหม่ๆ จากการริเริ่มเชิงรุก",
            luck: "ลาภลอยเกิดจากการเสี่ยงโชคด้วยความกล้า ทิศเหนือหรือสถานที่พลุกพล่านจะดึงดูดพลังโชคดีเข้าหาตัว",
            love: "รักมีความชัดเจนและตื่นเต้นท้าทาย หากโสดมีโอกาสพบความรักกระทันหันแบบที่ใจปรารถนา หากมีคู่ความสัมพันธ์จะมีชีวิตชีวามากขึ้น"
        },
        "Yin": {
            title: "ไตรภาคีพลังงานหยิน (Receptive Lunar Alignment)",
            description: "ระบบทั้งสามชี้วัดพลังตั้งรับ (Yin) เด่นชัด สุขุม ล้ำลึก และสงบเยือกเย็นชะนะความเคลื่อนไหว",
            general: "เน้นการบำรุงรักษาธาตุในตัว การวิเคราะห์ทบทวนชีวิตอย่างถ่องแท้ ชะตาถูกเกื้อหนุนด้วยความสงบนิ่ง มีผู้หลักผู้ใหญ่หรือพลังงานที่มองไม่เห็นคอยโอบอุ้มให้แคล้วคลาดปลอดภัย",
            career: "รุ่งเรืองด้วยการทำระบบหลังบ้าน งานวางแผนกลยุทธ์ การวิจัย หรือการสนับสนุนที่เป็นระบบ การวางตัวนอบน้อมจะทำให้ได้รับความเมตตาและช่องทางลัดสู่ความสำเร็จ",
            finance: "เน้นความมั่นคงสูง การเก็บออมเงินหรือการลงทุนในสินทรัพย์ความเสี่ยงต่ำสร้างความสงบใจ สภาพคล่องไหลลื่นเข้ากระเป๋าแบบไร้ความผันผวน",
            luck: "โชคลาภเกิดขึ้นในยามค่ำคืน หรือมาจากความฝันและสิ่งศักดิ์สิทธิ์ที่เคารพนับถือ การเสี่ยงโชคเงียบๆ มักได้ผลดี",
            love: "ความรักมีความมั่นคงลึกซึ้ง ค่อยๆ เติบโตอย่างช้าๆ มีความเห็นอกเห็นใจกันอย่างสูง คู่ครองจะทำหน้าที่ประดุจท่าเรือที่สงบปลอดภัยให้แก่กัน"
        }
    };

    const DYNAMIC_PREDICTIONS = {
        "Cardinal": {
            title: "ไตรภาคีพลวัตรราศีทวาร (Cardinal Leader Alignment)",
            description: "พลังงานเริ่มต้นการปะทะและการนำร่องบุกเบิกสิ่งใหม่ในเส้นทางชีวิต",
            general: "ชีวิตช่วงนี้จะกระตุ้นให้คุณต้องลุกขึ้นมาเปลี่ยนสิ่งเก่ารอบตัว มีโอกาสสร้างไอเดียใหม่เพื่อความก้าวหน้า ชะตาชีวิตชี้ว่าคุณคือผู้คุมกุญแจสำคัญในการเริ่มวงจรบทใหม่ของตนเอง",
            career: "เด่นงานเปิดตัว โยกย้ายรับตำแหน่งสำคัญ หรือสร้างโมเดลธุรกิจของตนเอง ความคิดเห็นและวิสัยทัศน์ริเริ่มของคุณจะมีอิทธิพลอย่างสูงในองค์กร",
            finance: "เริ่มตั้งตัวหรือสร้างกระแสรายได้ใหม่สำเร็จ มีความท้าทายในตอนต้น แต่ส่งผลตอบแทนทวีคูณเมื่อเวลาผ่านไป พยายามรักษาโครงสร้างต้นทุนให้ดี",
            luck: "โชคดีเกิดขึ้นจากโอกาสแรกสัมผัส การเสี่ยงเลขในร้านค้าที่เปิดใหม่ หรือเกี่ยวกับเวลาแห่งการเริ่มต้นใหม่",
            love: "ความรักโดดเด่นด้านการกุมทิศทาง ชะตารักจะได้รับการยอมรับจากคนรักว่ามีวุฒิภาวะเป็นผู้นำที่ดีและคอยนำพาชีวิตคู่ไปสู่สิ่งใหม่ๆ"
        },
        "Fixed": {
            title: "ไตรภาคีพลวัตรราศีสถิร (Fixed Stabilizer Alignment)",
            description: "พลังงานแห่งความมั่นคง การดำรงรักษา และผลสัมฤทธิ์ที่หนักแน่นดุจปูนปั้น",
            general: "รอบปีนี้เป็นช่วงเวลาที่คุณจะได้เก็บเกี่ยวผลประโยชน์จากรากฐานที่ทำมานาน จิตใจมั่นคงแน่วแน่ไม่สั่นคลอนไปกับเสียงกระซิบข้างทาง ดำเนินตามเป้าหมายหลักได้สำเร็จงดงาม",
            career: "ได้เลื่อนขั้นเป็นผู้เชี่ยวชาญเฉพาะทาง มีความชำนาญสูงจนไม่มีใครมาแทนที่ได้ ได้รับคำชมเชยและการไว้วางใจในโครงการระยะยาวขององค์กร",
            finance: "ฐานะเงินมั่นคง มีรายรับสม่ำเสมอมีสภาพคล่องที่ดี เด่นด้านการสะสมเงินสดและกองทุนที่เติบโตต่อเนื่อง ปราศจากความเสี่ยงกวนใจ",
            luck: "โชคลาภมาจากสินทรัพย์ถาวร หรือตัวเลขที่คุ้นเคยที่คุณติดตามมาโดยตลอด ความนิ่งจะดึงดูดพลังงานแห่งความมั่งคั่ง",
            love: "รักลึกซึ้งและมีความรับผิดชอบร่วมกันสูงมาก ปราศจากความผันผวนหวั่นไหว ชะตาคู่ชีวิตคอยเกื้อกูลความผาสุกในชีวิตประจำวันอย่างอบอุ่น"
        },
        "Mutable": {
            title: "ไตรภาคีพลวัตรราศีอุภย (Mutable Adapter Alignment)",
            description: "พลังงานแห่งความยืดหยุ่น การปรับเปลี่ยนสภาพ และการแก้สถานการณ์เฉพาะหน้าให้กลายเป็นดี",
            general: "ความไม่แน่นอนจะกลายมาเป็นโอกาสสร้างลาภก้อนโตให้กับคุณ ปฏิภาณไหวพริบโดดเด่น แก้ไขอุปสรรคเฉพาะหน้าเก่งจนผู้คนยกย่อง มีโอกาสได้เดินทางโยกย้ายเพื่อเปลี่ยนบรรยากาศชีวิต",
            career: "งานที่เกี่ยวข้องกับการให้คำแนะนำประสานงาน งานฟรีแลนซ์ งานสื่อสารการตลาด หรือการค้าขายต่างแดนจะเข้าทางคุณมากที่สุด พลังการเรียนรู้รวดเร็วช่วยให้จับงานยากได้ชิลๆ",
            finance: "รายได้หลายช่องทางผสมผสานกันอย่างลงตัว มีเกณฑ์ได้รับโชคส้มหล่นจากจ๊อบพิเศษ คอนเนคชั่นเพื่อนเก่าจะนำพางานสร้างเงินมาให้",
            luck: "ลาภลอยมักได้มาระหว่างการเดินทางไกลหรือคนต่างถิ่นแนะนำมาให้ เลขนำโชคมีความเกี่ยวข้องกับการย้าย ทะเบียนเดินทาง หรือสิ่งเคลื่อนที่",
            love: "ความรักมีความเป็นอิสระและผ่อนคลายสูงมาก หากมีอุปสรรคจะปรับความเข้าใจกันได้ด้วยการพูดคุยที่อิงจากความสบายใจของสองฝ่ายเป็นหลัก"
        }
    };

    // Helper functions for Zodiac calculators
    function getWesternSign(day, month) {
        if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return WESTERN_SIGNS[0];
        if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return WESTERN_SIGNS[1];
        if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return WESTERN_SIGNS[2];
        if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return WESTERN_SIGNS[3];
        if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return WESTERN_SIGNS[4];
        if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return WESTERN_SIGNS[5];
        if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return WESTERN_SIGNS[6];
        if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return WESTERN_SIGNS[7];
        if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return WESTERN_SIGNS[8];
        if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return WESTERN_SIGNS[9];
        if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return WESTERN_SIGNS[10];
        if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return WESTERN_SIGNS[11];
        return WESTERN_SIGNS[0];
    }

    function getSuriyartSign(day, month) {
        if ((month === 4 && day >= 13) || (month === 5 && day <= 13)) return THAI_SURIYART_SIGNS[0];
        if ((month === 5 && day >= 14) || (month === 6 && day <= 13)) return THAI_SURIYART_SIGNS[1];
        if ((month === 6 && day >= 14) || (month === 7 && day <= 14)) return THAI_SURIYART_SIGNS[2];
        if ((month === 7 && day >= 15) || (month === 8 && day <= 16)) return THAI_SURIYART_SIGNS[3];
        if ((month === 8 && day >= 17) || (month === 9 && day <= 16)) return THAI_SURIYART_SIGNS[4];
        if ((month === 9 && day >= 17) || (month === 10 && day <= 16)) return THAI_SURIYART_SIGNS[5];
        if ((month === 10 && day >= 17) || (month === 11 && day <= 15)) return THAI_SURIYART_SIGNS[6];
        if ((month === 11 && day >= 16) || (month === 12 && day <= 15)) return THAI_SURIYART_SIGNS[7];
        if ((month === 12 && day >= 16) || (month === 1 && day <= 14)) return THAI_SURIYART_SIGNS[8];
        if ((month === 1 && day >= 15) || (month === 2 && day <= 12)) return THAI_SURIYART_SIGNS[9];
        if ((month === 2 && day >= 13) || (month === 3 && day <= 13)) return THAI_SURIYART_SIGNS[10];
        if ((month === 3 && day >= 14) || (month === 4 && day <= 12)) return THAI_SURIYART_SIGNS[11];
        return THAI_SURIYART_SIGNS[0];
    }

    function getChineseBazi(day, month, yearBE) {
        let yearAD = yearBE - 543;
        // Bazi Solar year adjustments (Lichun starts around Feb 4)
        if (month === 1 || (month === 2 && day < 4)) {
            yearAD -= 1;
        }

        let stemIdx = (yearAD % 10);
        let branchIdx = (yearAD - 4) % 12;
        if (branchIdx < 0) branchIdx += 12;

        return {
            stem: CHINESE_STEMS[stemIdx],
            branch: CHINESE_BRANCHES[branchIdx]
        };
    }

    // 3. Form submission handling
    const form = document.getElementById('horoscope-form');
    const loadingView = document.getElementById('seal-loading-view');
    const resultDashboard = document.getElementById('result-dashboard');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Show loading seal animation, hide previous results
        loadingView.classList.remove('hidden');
        resultDashboard.classList.add('hidden');

        // Scroll to loading view smoothly on mobile
        loadingView.scrollIntoView({ behavior: 'smooth' });

        const day = parseInt(document.getElementById('birth-day').value);
        const month = parseInt(document.getElementById('birth-month').value);
        const year = parseInt(document.getElementById('birth-year').value);
        const time = document.getElementById('birth-time').value;
        const range = document.getElementById('prediction-range').value;
        const email = document.getElementById('user-email').value;

        // Perform calculation after 2.2 seconds simulation
        setTimeout(() => {
            calculateAlignment(day, month, year, time, email, range);
            
            // Hide loading, show dashboard
            loadingView.classList.add('hidden');
            resultDashboard.classList.remove('hidden');
            
            // Scroll to results
            resultDashboard.scrollIntoView({ behavior: 'smooth' });
        }, 2200);
    });

    function adjustPredictionForRange(text, range, domain) {
        const rangeNames = {
            day: "ในวันนี้",
            week: "ในสัปดาห์นี้",
            month: "ในรอบเดือนนี้",
            year: "ตลอดปีนี้"
        };
        
        const timePhrase = rangeNames[range] || "ช่วงนี้";
        
        let modified = text;
        modified = modified.replace(/ช่วงนี้/g, timePhrase);
        modified = modified.replace(/ระยะนี้/g, timePhrase);
        modified = modified.replace(/รอบปีนี้/g, timePhrase);
        modified = modified.replace(/ช่วงสัปดาห์นี้/g, timePhrase);
        modified = modified.replace(/ในวันนี้/g, timePhrase);
        
        if (range === 'day') {
            if (domain === 'general') return `💡 [ดวงรายวัน]: ${modified} วันนี้แนะนำให้เน้นตั้งสติจับทิศทางโอกาสสั้นๆ ประจำวันครับ`;
            if (domain === 'career') return `💼 [การงานวันนี้]: ${modified} มุ่งเน้นสะสางการเจรจาและการตัดสินใจเฉพาะหน้าให้เรียบร้อย`;
            if (domain === 'finance') return `💰 [การเงินวันนี้]: ${modified} ระวังรายจ่ายจุกจิกจากการตามใจตัวเองเป็นพิเศษใน 24 ชั่วโมงนี้`;
            if (domain === 'luck') return `🎲 [โชคลาภวันนี้]: ${modified} เลขโชคนำทางวันนี้จะสัมผัสได้ดีที่สุดผ่านการสังเกตสิ่งของหรือสัญลักษณ์รอบตัว`;
            if (domain === 'love') return `❤️ [ความรักวันนี้]: ${modified} มีแนวโน้มได้ความอบอุ่นหรือการเอาใจใส่จากคนรักหรือคนคุ้นเคยอย่างราบรื่น`;
        }
        else if (range === 'week') {
            if (domain === 'general') return `💡 [ดวงรายสัปดาห์]: ${modified} ภาพรวมใน 7 วันข้างหน้าขอให้รักษาสมดุลร่างกายและชีวิตอย่างสม่ำเสมอ`;
            if (domain === 'career') return `💼 [การงานรายสัปดาห์]: ${modified} งานทีมหรืองานวางแผนสั้นๆ จะเริ่มสอดประสานกันดีขึ้นตลอดสัปดาห์นี้`;
            if (domain === 'finance') return `💰 [การเงินรายสัปดาห์]: ${modified} แหล่งการเงินหมุนเวียนไหลลื่นตามเป้าที่ตั้งไว้ในสัปดาห์นี้ มีช่องทางเข้าพิเศษ`;
            if (domain === 'luck') return `🎲 [โชคลาภรายสัปดาห์]: ${modified} โชคลาภมีโอกาสแวะเวียนมาหาในช่วงวันกลางสัปดาห์เป็นต้นไป`;
            if (domain === 'love') return `❤️ [ความรักรายสัปดาห์]: ${modified} เป็นช่วงที่ดีในการพากันออกเดินทาง ท่องเที่ยวสั้นๆ หรือคุยกระชับใจกัน`;
        }
        else if (range === 'month') {
            if (domain === 'general') return `💡 [ดวงรายเดือน]: ${modified} ตลอดทั้งเดือนนี้ชะตาจะเข้าสู่จุดเปลี่ยนถ่ายพลังงานที่เสถียรและราบรื่นขึ้น`;
            if (domain === 'career') return `💼 [การงานรายเดือน]: ${modified} ผลงานในรอบเดือนนี้จะเป็นที่พึงพอใจและได้รับการโปรโมตส่งเสริมจากผู้ใหญ่`;
            if (domain === 'finance') return `💰 [การเงินรายเดือน]: ${modified} สถานภาพเงินทองในเดือนนี้ค่อนข้างสบายใจ หมุนเวียนได้คล่องตัวและปิดหนี้บางส่วนได้สำเร็จ`;
            if (domain === 'luck') return `🎲 [โชคลาภรายเดือน]: ${modified} โชคมงคลจะประดังเข้ามาหาคุณอย่างเป็นทางการจากทิศประจำธาตุเกิดตลอด 30 วันนี้`;
            if (domain === 'love') return `❤️ [ความรักรายเดือน]: ${modified} ความสัมพันธ์ตลอดเดือนนี้เป็นปึกแผ่นและอบอุ่นใจ มีการตกลงวางแผนชีวิตร่วมกันอย่างราบรื่น`;
        }
        else if (range === 'year') {
            if (domain === 'general') return `💡 [ดวงรายปี]: ${modified} ภาพรวม 12 เดือนนี้มีลักษณะสร้างความเติบโตที่มั่นคงระยะยาวสู่เป้าหมายชีวิตสำเร็จดีเยี่ยม`;
            if (domain === 'career') return `💼 [การงานรายปี]: ${modified} ตลอดปีนี้การขยับขยายหน้าที่การงานจะส่งผลกระทบยอดเยี่ยมและสร้างเกียรติยศชื่อเสียง`;
            if (domain === 'finance') return `💰 [การเงินรายปี]: ${modified} ทรัพย์สินปีนี้มีเกณฑ์งอกเงยสะสมชิ้นใหญ่ เช่น อสังหาฯ หรือสินทรัพย์ระยะยาวที่ทำกำไรมั่งคั่ง`;
            if (domain === 'luck') return `🎲 [โชคลาภรายปี]: ${modified} ตลอดทั้งปีนี้จะมีโอกาสทองก้อนโตพุ่งชน หรือได้รับผลประโยชน์มรดกตกทอดอย่างน่าชื่นใจ`;
            if (domain === 'love') return `❤️ [ความรักรายปี]: ${modified} ความสัมพันธ์มั่นคงระดับสร้างฐานรากชีวิตคู่ ชะตานำรักแท้ร่วมก้าวหน้าไปด้วยกัน`;
        }
        return modified;
    }

    function calculateAlignment(day, month, year, time, email, range) {
        // Calculate each system
        const western = getWesternSign(day, month);
        const bazi = getChineseBazi(day, month, year);
        const thai = getSuriyartSign(day, month);

        // Update single views
        document.getElementById('western-sign').textContent = `${western.symbol} ${western.name}`;
        document.getElementById('western-element').textContent = `ธาตุ: ${western.element} (${western.polar})`;

        document.getElementById('chinese-sign').textContent = `${bazi.branch.symbol} ${bazi.stem.name.split(" ")[0]} / ${bazi.branch.name.split(" ")[0]}`;
        document.getElementById('chinese-element').textContent = `ธาตุ: ${bazi.branch.element} (${bazi.stem.polar})`;

        document.getElementById('thai-sign').textContent = `${thai.symbol} ${thai.name}`;
        document.getElementById('thai-element').textContent = `ธาตุ: ${thai.element} (${thai.polar})`;

        // 3-System Alignment Engine
        let selectedForecast = null;
        let alignmentTitle = "";
        let alignmentSubtitle = "";
        let alignmentDescText = "";

        // Check 1: Direct Element Alignment (All three systems match Element)
        const isElementMatch = (western.element === thai.element) && 
                               ((western.element === bazi.stem.element) || (western.element === bazi.branch.element));

        // Check 2: Polar Energy Alignment (All three systems share Yin or Yang)
        const isPolarMatch = (western.polar === thai.polar) && (western.polar === bazi.stem.polar);

        // Check 3: Dynamic Quality Alignment (All three systems share Cardinal, Fixed, or Mutable)
        const isQualityMatch = (western.quality === thai.quality) && (western.quality === bazi.branch.quality);

        if (isElementMatch) {
            // Priority 1: Direct element alignment
            const matchedElement = western.element;
            selectedForecast = ELEMENT_PREDICTIONS[matchedElement];
            
            alignmentTitle = `🔮 ตรวจพบ! ${selectedForecast.title}`;
            alignmentSubtitle = `ดวงชะตาสามประสานผ่านวิถีแห่ง "ธาตุ${matchedElement}" ลิงก์ตรงกันอย่างสมบูรณ์แบบ`;
            alignmentDescText = `ระบบคำนวณพบจุดร่วมที่เหนือชั้น! ดวงแบบเบิร์ดชาร์ตของคุณตกในราศีธาตุ ${matchedElement} (${western.name}) ผสานกับคัมภีร์สุริยยาตร์ไทยธาตุ ${matchedElement} (${thai.name}) และความสอดคล้องกับเบญจธาตุจีนปีเกิดส่งอิทธิพลธาตุหนุน ${matchedElement} นับเป็นการจัดวางพลังงานชีวิตที่ส่งแรงขับดันถึงกันโดยตรง`;
        } 
        else if (isPolarMatch) {
            // Priority 2: Polar alignment
            const matchedPolar = western.polar;
            selectedForecast = ENERGY_PREDICTIONS[matchedPolar];
            
            alignmentTitle = `☯️ ตรวจพบ! ${selectedForecast.title}`;
            alignmentSubtitle = `ความสอดคล้องของกระแสพลังงาน "${matchedPolar === 'Yang' ? 'หยาง - ร้อน/ส่งออก' : 'หยิน - เย็น/ตั้งรับ'}" ทั่วทุกวิถี`;
            alignmentDescText = `ระบบคำนวณพบแรงสั่นสะเทือนชะตาชีวิตประสานกันผ่านขั้วพลังงาน ${matchedPolar === 'Yang' ? 'หยาง (สว่าง/คึกคัก/รุกคุม)' : 'หยิน (ลึกลับ/สงบ/ตั้งรับรอบคอบ)'} อย่างลงตัวระหว่างสามศาสตร์ สากล สุริยยาตร์ และจีน สร้างผลชะตาองค์รวมที่มีความคงเส้นคงวาและมั่นคงสูงมาก`;
        } 
        else if (isQualityMatch) {
            // Priority 3: Quality alignment
            const matchedQuality = western.quality;
            selectedForecast = DYNAMIC_PREDICTIONS[matchedQuality];
            
            alignmentTitle = `⚙️ ตรวจพบ! ${selectedForecast.title}`;
            alignmentSubtitle = `ชะตาสามศาสตร์ประสานที่พลวัตรชีวิตแบบ "${matchedQuality}"`;
            alignmentDescText = `โครงสร้างชะตากำเนิดของคุณมีความเหนียวแน่นในรูปแบบพลวัตร ${matchedQuality === 'Cardinal' ? 'ทวาร (เริ่ม/บุกเบิก)' : matchedQuality === 'Fixed' ? 'สถิร (สร้าง/รักษา)' : 'อุภย (เปลี่ยน/ปรับตัว)'} ทั้งสามมิติวิเคราะห์ ทำให้เป็นผู้มีรูปแบบพฤติกรรมและการพิชิตความสำเร็จที่ชัดเจนและมุ่งมั่นเด่นชัด`;
        } 
        else {
            // Fallback: supportive element cycle alignment (e.g. Fire supported by Air/Wood)
            // Or pick the dominant element between the three systems
            // Let's create a beautiful "Trident Synthesis" (ประสานสามดุลยภาพ)
            selectedForecast = ELEMENT_PREDICTIONS[western.element] || ELEMENT_PREDICTIONS["ดิน"];
            
            alignmentTitle = `🔱 ตรวจพบ! ไตรภาคีวัฏจักรประสานหนุน (Trident Harmony)`;
            alignmentSubtitle = "ธาตุกำเนิดสามศาสตร์โคจรรอบวัฏจักรส่งเสริมหนุนพลังงานซึ่งกันและกัน";
            alignmentDescText = `แม้ธาตุหลักทั้งสามระบบจะแตกต่างกัน แต่เกื้อหนุนประสานพลังได้อย่างสมดุล: สากลของคุณคือธาตุ ${western.element} เสริมส่งกำลังด้วยสุริยยาตร์ไทยธาตุ ${thai.element} และพลังแฝงของปีเกิดจีนสร้างแรงสั่นสะเทือนธาตุหนุนอันอุดมสมบูรณ์ ชะตาแบบนี้มักมีความสามารถหลากหลายและยืดหยุ่นสูง`;
        }

        // Adjust predictions based on the range (Day, Week, Month, Year)
        const adjustedGeneral = adjustPredictionForRange(selectedForecast.general, range, 'general');
        const adjustedCareer = adjustPredictionForRange(selectedForecast.career, range, 'career');
        const adjustedFinance = adjustPredictionForRange(selectedForecast.finance, range, 'finance');
        const adjustedLuck = adjustPredictionForRange(selectedForecast.luck, range, 'luck');
        const adjustedLove = adjustPredictionForRange(selectedForecast.love, range, 'love');

        // Inject HTML
        document.getElementById('alignment-title').textContent = alignmentTitle;
        document.getElementById('alignment-subtitle').textContent = alignmentSubtitle;
        document.getElementById('alignment-details').innerHTML = `<p>${alignmentDescText}</p>`;

        document.getElementById('predict-general').textContent = adjustedGeneral;
        document.getElementById('predict-career').textContent = adjustedCareer;
        document.getElementById('predict-finance').textContent = adjustedFinance;
        document.getElementById('predict-luck').textContent = adjustedLuck;
        document.getElementById('predict-love').textContent = adjustedLove;

        const rangeLabels = { day: "รายวัน", week: "รายสัปดาห์", month: "รายเดือน", year: "รายปี" };
        const label = rangeLabels[range] || "รายปี";

        // Store latest search in memory for email saving
        window.latestHoroscope = {
            email: email,
            birthDate: `${day}/${month}/${year} เวลา ${time} (ทำนายแบบ${label})`,
            alignment: alignmentTitle,
            general: adjustedGeneral,
            career: adjustedCareer,
            finance: adjustedFinance,
            luck: adjustedLuck,
            love: adjustedLove
        };
    }

    // 4. Honest Copy Horoscope Result to Clipboard (Zero Fake Email Simulation)
    const btnSendEmail = document.getElementById('btn-send-email');
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');

    btnSendEmail.addEventListener('click', async () => {
        if (!window.latestHoroscope) {
            showToast("กรุณาคำนวณดวงชะตาก่อนทำการคัดลอก", false);
            return;
        }
        const d = window.latestHoroscope;
        const summary = [
            `🔮 ผลพยากรณ์สามประสาน (${d.birthDate})`,
            `✨ ${d.alignment}`,
            `• ทั่วไป: ${d.general}`,
            `• การงาน: ${d.career}`,
            `• การเงิน: ${d.finance}`,
            `• โชคลาภ: ${d.luck}`,
            `• ความรัก: ${d.love}`,
            `— ดูดวงฟรีที่กองสุขฟาร์ม | LINE @val8437d`
        ].join("\n");
        try {
            await navigator.clipboard.writeText(summary);
            showToast("คัดลอกผลคำทำนายลงคลิปบอร์ดแล้ว!", true);
        } catch (err) {
            showToast("ไม่สามารถเข้าถึงคลิปบอร์ดได้ กรุณาคัดลอกด้วยตนเอง", false);
        }
    });

    function showToast(message, isSuccess) {
        toastMsg.textContent = message;
        if (isSuccess) {
            toast.querySelector('i').className = 'fa-solid fa-circle-check';
            toast.querySelector('i').style.color = '#2ed573';
        } else {
            toast.querySelector('i').className = 'fa-solid fa-triangle-exclamation';
            toast.querySelector('i').style.color = '#ff4757';
        }
        
        toast.classList.add('show');
        toast.classList.remove('hidden');
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.classList.add('hidden');
            }, 400);
        }, 3000);
    }
});
