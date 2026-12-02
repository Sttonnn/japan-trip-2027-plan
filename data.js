const points = {
 bkk:['สนามบินสุวรรณภูมิ','Suvarnabhumi Airport BKK'], nrt:['สนามบินนาริตะ','Narita International Airport NRT'],
 kawa:['สถานีคาวากุจิโกะ','Kawaguchiko Station'], fuji:['Fujikawaguchiko Resort Hotel','Fuji Kawaguchiko Resort Hotel 4902-2 Funatsu'],
 hoto:['Hoto Fudo · หน้าสถานี','Hoto Fudo Kawaguchiko Ekimae'], lawson:['Lawson · หน้าสถานีคาวากุจิโกะ','Lawson Kawaguchiko Station'],
 oike:['สวนโออิเกะ','Oike Park Kawaguchiko'], bridge:['สะพานคาวากุจิโกะโอฮาชิ','Kawaguchiko Ohashi Bridge'],
 fujisan:['สถานีฟูจิซัง','Fujisan Station Yamanashi'], uotami:['Uotami · บุฟเฟต์เบียร์','Uotami Fujisan Ekimae Fujiyoshida'],
 busta:['Busta Shinjuku','Shinjuku Expressway Bus Terminal Busta Shinjuku'],
 hotel:['Hotel LiVEMAX Ueno-Ekimae','Hotel LiVEMAX Ueno Ekimae 4-12-2 Higashi-Ueno'],
 asakusa:['อาซากุสะ · เซ็นโซจิและนากามิเสะ','Senso-ji Temple Asakusa Nakamise'],
 sky:['Shibuya Sky','Shibuya Sky Tokyo'], hachiko:['ฮาจิโกะ','Hachiko Memorial Statue Shibuya'],
 crossing:['ห้าแยกชิบูย่า','Shibuya Scramble Crossing'], shibuya:['ชิบูย่า','Shibuya Station Tokyo'],
 shinjuku:['ชินจูกุ','Shinjuku Station Tokyo'], kabukicho:['คาบุกิโจและก็อดซิลลา','Godzilla Head Kabukicho Tokyo'],
 park:['สวนอุเอโนะ','Ueno Park Tokyo'], zoo:['สวนสัตว์อุเอโนะ','Ueno Zoo Tokyo'],
 tsukiji:['ตลาดสึกิจิรอบนอก','Tsukiji Outer Market'], kamiyacho:['สถานีคามิยาโจ','Kamiyacho Station Tokyo'],
 azabudai:['Azabudai Hills','Azabudai Hills Tokyo'], zojoji:['วัดโซโจจิ','Zojo-ji Temple Tokyo'],
 shiba:['สวนชิบะ','Shiba Park Tokyo'], tower:['โตเกียวทาวเวอร์','Tokyo Tower Main Deck'],
 ginza:['กินซ่า','Ginza Tokyo'], jr:['สถานี JR อุเอโนะ','JR Ueno Station Tokyo'],
 gala:['GALA Yuzawa','Gala Yuzawa Snow Resort'], gondola:['กอนโดลา GALA Yuzawa','GALA Yuzawa Gondola'], tokyo:['สถานีโตเกียว · JR','Tokyo Station JR'],
 takeya:['TAKEYA','TAKEYA Takeya 4-33-2 Taito Tokyo'], ameyoko:['อาเมะโยโกะ','Ameyoko Shopping Street Ueno'],
 okachimachi:['โอคาจิมาจิ','Okachimachi Station Tokyo'], keisei:['สถานี Keisei Ueno','Keisei Ueno Station'],
 harry:['Warner Bros. Studio Tour Tokyo','Warner Bros Studio Tour Tokyo Making of Harry Potter'],
 yokohama:['โยโกฮามะ','Yokohama Minato Mirai'], kamakura:['คามาคุระ','Kamakura Station Japan'], teamlab:['teamLab','teamLab Planets Tokyo']
};
const modes = {
 flight:['เครื่องบิน','#6b54c5'], bus:['รถบัส','#1069bb'], jr:['JR / รถไฟ','#087869'],
 metro:['เมโทร','#bd4a27'], walk:['เดิน','#566776'], taxi:['แท็กซี่','#a64175'], gondola:['กอนโดลา','#a26a10'],
 unknown:['รอยืนยันพาหนะ','#758394'], mix:['เดิน + รถไฟ','#087869']
};
const days = [
 {d:12,weekday:'อังคาร',name:'Departure',title:'ออกเดินทางจากกรุงเทพฯ',tag:'BANGKOK → NARITA',cover:'bkk', intro:'ขึ้นเครื่องคืนวันที่ 12 ถึงญี่ปุ่นเช้าวันถัดไป', stay:'พักบนเครื่อง', routes:[
  ['bkk'],['nrt','flight',null,'5 ชม. 45 นาที']
 ],events:[['23:45','ZIPAIR ZG52 · สุวรรณภูมิ → นาริตะ','bkk','ถึง 07:30 น. วันที่ 13 ตามเวลาญี่ปุ่น']]},
 {d:13,weekday:'พุธ',name:'Fuji Day',title:'ฟูจิ คาวากุจิโกะ และโฮโตร้อน ๆ',tag:'KAWAGUCHIKO',cover:'winter',intro:'จากนาริตะตรงสู่คาวากุจิโกะ เดินรอบทะเลสาบก่อนปิดวันด้วยมื้อเย็นที่ Uotami',stay:'Fujikawaguchiko Resort Hotel · คืนวันที่ 13', routes:[
  ['nrt'],['kawa','bus','193.6 กม.','215 นาที'],['fuji','unknown','900 ม.','5–15 นาที'],['hoto','walk','1 กม.','15 นาที'],['lawson','walk','300 ม.','5 นาที'],['oike','walk','1.5–2 กม.','20–25 นาที'],['bridge','walk','500 ม.','7 นาที'],['fuji','taxi','2.5–3 กม.','10–15 นาที'],['kawa','mix',null,null,'ช่วงโรงแรม → สถานีคาวากุจิโกะ → สถานีฟูจิซัง รวม 4 กม. / 25–40 นาที'],['fujisan','jr'],['uotami','unknown'],['fuji','taxi','3–4 กม.','10–15 นาที']
 ],events:[
  ['07:30','ถึงสนามบินนาริตะ','nrt'],['09:00','อาหารเช้า'],['10:30–14:05','Highway Bus ไปคาวากุจิโกะ','kawa','เวลาตาม Master Plan · ตารางที่เผยแพร่ระบุ 10:30 ที่ T2 และ 10:35 ที่ T1 ตรวจอาคารและรอบของวันจริงก่อนจอง'],['14:20','ฝากกระเป๋าที่โรงแรม','fuji'],['14:45','กินโฮโตที่ Hoto Fudo','hoto'],['15:25','แวะ Lawson','lawson'],['15:45','เดินไปสวนโออิเกะ','oike'],['16:10','เที่ยวสวนโออิเกะ','oike'],['16:25','ชมวิวที่สะพานโอฮาชิ','bridge'],['17:15','นั่งแท็กซี่กลับโรงแรม','fuji'],['17:30','เช็กอินและแช่น้ำร้อน','fuji'],['18:30','เดินและต่อรถไฟไปสถานีฟูจิซัง','fujisan','ผ่านสถานีคาวากุจิโกะ'],['19:15–22:15','Uotami Beer Buffet','uotami'],['22:30','นั่งแท็กซี่กลับโรงแรม','fuji']
 ]},
 {d:14,weekday:'พฤหัสบดี',name:'Tokyo City',title:'จากฟูจิสู่แสงไฟโตเกียว',tag:'ASAKUSA · SHIBUYA · SHINJUKU',cover:'crossing',intro:'เช้าชมฟูจิก่อนเดินทางเข้าเมือง บ่ายเที่ยวอาซากุสะและขึ้น Shibuya Sky',stay:'Hotel LiVEMAX Ueno-Ekimae · ตามแผน รอยืนยันการจอง',routes:[
  ['fuji'],['kawa','unknown'],['busta','bus','ประมาณ 100–110 กม.','105–125 นาที'],['hotel','unknown'],['asakusa','unknown'],['shibuya','metro',null,'35–40 นาที','Ginza Line'],['shinjuku','unknown'],['hotel','unknown']
 ],events:[
  ['07:30','ชมฟูจิจากบริเวณที่พัก','fuji'],['08:00','อาหารเช้า'],['09:15','เช็กเอาต์จากโรงแรม','fuji'],['09:30','ไปสถานีคาวากุจิโกะ','kawa'],['10:10–12:15','Highway Bus ไป Busta Shinjuku','busta'],['13:00','ฝากกระเป๋าที่ย่านอุเอโนะ','hotel'],['13:30','อาหารกลางวัน'],['14:30','อาซากุสะ · เซ็นโซจิ · นากามิเสะ','asakusa'],['15:45','ขึ้น Ginza Line ไปชิบูย่า','shibuya'],['16:30','Shibuya Sky','sky','เผื่อเวลาให้เข้าก่อนพระอาทิตย์ตก'],['17:45','ฮาจิโกะและห้าแยกชิบูย่า','hachiko','', ['crossing']],['18:00','ช้อปปิ้ง','shibuya'],['19:30','Beer Buffet',null,'ร้านรอยืนยัน'],['21:00','ชินจูกุ · คาบุกิโจ · ก็อดซิลลา','kabukicho'],['22:30','กลับโรงแรมอุเอโนะ','hotel']
 ]},
 {d:15,weekday:'ศุกร์',name:'Zoo & Tower',title:'สวนสัตว์อุเอโนะถึงโตเกียวทาวเวอร์',tag:'UENO · TSUKIJI · GINZA',cover:'tower',intro:'สวนสัตว์ช่วงเช้า อาหารทะเลมื้อเที่ยง และชมโตเกียวทาวเวอร์เปิดไฟช่วงเย็น',stay:'Hotel LiVEMAX Ueno-Ekimae · ตามแผน รอยืนยันการจองต่อเนื่อง',routes:[
  ['hotel'],['park','unknown'],['zoo','unknown'],['tsukiji','metro',null,'25–30 นาที'],['azabudai','metro',null,null,'เมโทรไปสถานีคามิยาโจตามไทม์ไลน์'],['zojoji','unknown'],['shiba','unknown'],['tower','unknown'],['ginza','unknown'],['hotel','unknown']
 ],events:[
  ['08:00','อาหารเช้า'],['09:00','สวนอุเอโนะ','park'],['09:30–12:00','สวนสัตว์อุเอโนะ','zoo'],['12:15','ขึ้นเมโทรไปสึกิจิ','tsukiji'],['12:45','อาหารทะเลที่ตลาดสึกิจิ','tsukiji'],['14:00','ขึ้นเมโทรไปคามิยาโจ','kamiyacho'],['14:30','Azabudai Hills','azabudai'],['15:30','วัดโซโจจิและสวนชิบะ','zojoji','',['shiba']],['16:15','Tokyo Tower Main Deck','tower'],['16:50','ชมพระอาทิตย์ตกโดยประมาณ','tower'],['17:45','ถ่ายรูปโตเกียวทาวเวอร์ตอนเปิดไฟ','tower'],['18:30','เดินเที่ยวกินซ่า','ginza'],['19:30','ยากินิกุและบุฟเฟต์เบียร์','ginza','ร้านรอยืนยัน'],['21:30','กลับโรงแรมอุเอโนะ','hotel']
 ]},
 {d:16,weekday:'เสาร์',name:'Snow Day',title:'เล่นหิมะที่ GALA Yuzawa',tag:'GALA YUZAWA · SHINJUKU',cover:'gala',intro:'นั่งชินคันเซ็นไปเล่นหิมะและเลื่อนหิมะ แล้วกลับมาใช้ช่วงเย็นที่ชินจูกุ',stay:'Hotel LiVEMAX Ueno-Ekimae · คืนวันที่ 16',routes:[
  ['hotel'],['jr','unknown'],['gala','jr'],['tokyo','jr'],['shinjuku','unknown'],['hotel','unknown']
 ], local:[['กอนโดลาขึ้นและลงเขา','gondola','gala']],events:[
  ['06:45','อาหารเช้า'],['07:30','ขึ้นชินคันเซ็นจาก JR Ueno','jr'],['09:00','ถึง GALA Yuzawa','gala'],['09:15','เช่าอุปกรณ์','gala'],['10:00','ขึ้นกอนโดลา','gondola'],['10:30','เล่นหิมะและเลื่อนหิมะ','gala','ไม่เน้นสกี'],['12:00','อาหารกลางวัน','gala'],['13:00','ถ่ายรูปวิวหิมะ','gala'],['14:30','ลงเขาและคืนอุปกรณ์','gala'],['15:30','ขึ้นชินคันเซ็นกลับโตเกียว','tokyo'],['17:30','ช้อปปิ้งที่ชินจูกุ','shinjuku'],['19:30','ยากินิกุและบุฟเฟต์เบียร์','shinjuku','ร้านรอยืนยัน'],['21:00','คาบุกิโจและก็อดซิลลา','kabukicho'],['22:00','กลับโรงแรมอุเอโนะ','hotel']
 ]},
 {d:17,weekday:'อาทิตย์',name:'Fly Home',title:'ช้อปอุเอโนะแล้วบินกลับกรุงเทพฯ',tag:'UENO → NARITA → BANGKOK',cover:'ameyoko',intro:'ซื้อของฝากแถวอุเอโนะ เก็บกระเป๋า แล้วออกไปนาริตะด้วย Skyliner',stay:'เช็กเอาต์จาก Hotel LiVEMAX Ueno-Ekimae',routes:[
  ['hotel'],['takeya','walk','1 กม.','15 นาที'],['ameyoko','walk','500 ม.','7 นาที'],['hotel','walk','800 ม.','12–15 นาที'],['keisei','walk','800 ม.','12–15 นาที'],['nrt','jr',null,'45–50 นาที','Keisei Skyliner · รถไฟเอกชน'],['bkk','flight',null,'7 ชม. 15 นาที']
 ],events:[
  ['07:30','จัดกระเป๋าที่โรงแรม','hotel'],['08:00','อาหารเช้า'],['08:30','เช็กเอาต์และฝากกระเป๋า','hotel'],['08:45','เดินไปโอคาจิมาจิ','okachimachi'],['09:00','ซื้อของที่ TAKEYA','takeya'],['10:00','เดินตลาดอาเมะโยโกะ','ameyoko'],['11:00','อาหารกลางวัน'],['11:40','กลับไปรับกระเป๋าที่โรงแรม','hotel'],['12:00','ไปสถานี Keisei Ueno','keisei'],['12:20–12:40','เป้าหมายขึ้น Skyliner','keisei'],['13:05–13:30','ถึงสนามบินนาริตะ','nrt'],['13:30','เช็กอินเที่ยวบิน','nrt'],['14:30','Duty Free','nrt'],['16:00','เตรียมขึ้นเครื่องตาม boarding pass','nrt'],['17:00','ZIPAIR ZG51 · นาริตะ → สุวรรณภูมิ','nrt','ถึงกรุงเทพฯ 22:15 น. ตามเวลาไทย']
 ]}
];
const backups = [
 ['harry','กิจกรรมในร่ม · ตรวจรอบและตั๋วก่อนเลือก'],
 ['yokohama','เปลี่ยนเมืองเที่ยว · เลือกจุดในร่มตามสภาพอากาศ'],
 ['kamakura','ทริปเมืองใกล้ ๆ · เหมาะเมื่อเส้นทางและสภาพอากาศเอื้อ'],
 ['teamlab','กิจกรรมในร่ม · Master Plan ยังไม่ระบุสาขา ยืนยันก่อนจอง']
];
const checkGroups = [
  {
    "title": "โรงแรมและการยืนยันแผน",
    "due": "2–10 ธันวาคม 2026",
    "items": [
      "ส่ง Master Plan ให้สมาชิก Confirm ทุกวัน",
      "ตรวจสอบตั๋วเครื่องบิน ZIPAIR ขาไป ZG52 และขากลับ ZG51",
      "ตรวจสอบชื่อผู้เดินทางให้ตรงกับ Passport",
      "ตรวจสอบค่าใช้จ่ายและเงื่อนไขลดวันพัก Kawaguchiko เหลือ 1 คืน",
      "จอง Hotel Livemax Ueno-ekimae เพิ่มคืนวันที่ 14 ม.ค.",
      "ปรับการจอง Kawaguchiko ให้ Check-out วันที่ 14 ม.ค.",
      "ยืนยันห้องพัก Ueno ต่อเนื่อง 14–17 ม.ค. สำหรับ 2 คน",
      "ตรวจสอบขนาดเตียงและจำนวนผู้เข้าพัก",
      "สอบถามบริการฝากกระเป๋าและรถรับส่งโรงแรม"
    ]
  },
  {
    "title": "จองตั๋วเดินทาง",
    "due": "13–17 ธันวาคม 2026 เป็นต้นไป",
    "items": [
      "จอง Highway Bus Narita → Kawaguchiko วันที่ 13 ม.ค. รอบเป้าหมาย 10:30",
      "จอง Highway Bus Kawaguchiko → Shinjuku วันที่ 14 ม.ค. รอบสาย",
      "เปรียบเทียบ JR Tokyo Wide Pass กับตั๋วรถไฟแยก",
      "จอง Shinkansen Ueno → GALA Yuzawa วันที่ 16 ม.ค.",
      "จอง Shinkansen GALA Yuzawa → Tokyo รอบบ่าย",
      "จอง Keisei Skyliner วันที่ 17 ม.ค. รอบเป้าหมาย 12:20–12:40",
      "เตรียมบัตร Suica หรือ PASMO สำหรับเดินทางในเมือง"
    ]
  },
  {
    "title": "จองสถานที่และกิจกรรม",
    "due": "ธันวาคม 2026 – ต้นมกราคม 2027",
    "items": [
      "จอง Shibuya Sky วันที่ 14 ม.ค. รอบก่อนพระอาทิตย์ตก",
      "ตรวจสอบตั๋วและวันเปิด Ueno Zoo วันที่ 15 ม.ค.",
      "เตรียมตั๋ว Tokyo Tower Main Deck วันที่ 15 ม.ค.",
      "ตรวจสอบแพ็กเกจ Gondola + Snow Play ที่ GALA Yuzawa",
      "ตรวจสอบการเช่ารองเท้าและชุดเล่นหิมะ",
      "ตรวจสอบ Harry Potter และ teamLab สำหรับแผนสำรอง"
    ]
  },
  {
    "title": "ร้านอาหารและ Beer Buffet",
    "due": "ภายใน 5 มกราคม 2027",
    "items": [
      "เลือกร้าน Uotami Fujisan Station วันที่ 13 ม.ค.",
      "เลือกร้าน Beer Buffet ย่าน Shibuya วันที่ 14 ม.ค.",
      "เลือกร้าน Yakiniku + Beer Buffet ย่าน Ginza วันที่ 15 ม.ค.",
      "เลือกร้าน Yakiniku + Beer Buffet ย่าน Shinjuku วันที่ 16 ม.ค.",
      "ตรวจสอบว่า Nomihoudai รวมเบียร์สดและเงื่อนไขเวลาหรือไม่",
      "จองร้านที่จำเป็นล่วงหน้า"
    ]
  },
  {
    "title": "เอกสารและการเงิน",
    "due": "ภายใน 5 มกราคม 2027",
    "items": [
      "ตรวจสอบ Passport และอายุคงเหลือ",
      "ตรวจสอบเงื่อนไขการเข้าญี่ปุ่นสำหรับผู้ถือ Passport ไทย",
      "ซื้อประกันการเดินทางที่ครอบคลุมกิจกรรมเล่นหิมะ",
      "ลงทะเบียน Visit Japan Web ก่อนเดินทาง",
      "สรุปค่าใช้จ่ายจริงเทียบงบที่ตั้งไว้",
      "แลกเงินเยนและเตรียมบัตร Travel Card",
      "ตรวจสอบวงเงินและการใช้งานบัตรต่างประเทศ",
      "บันทึกเอกสารการจองทั้งหมดแบบ Offline",
      "ซื้อ eSIM หรือ SIM Internet สำหรับ 2 คน"
    ]
  },
  {
    "title": "เสื้อผ้าและสัมภาระ",
    "due": "ภายใน 10 มกราคม 2027",
    "items": [
      "ตรวจสอบน้ำหนักสัมภาระ ZIPAIR ทั้งขาไปและขากลับ",
      "ซื้อหรือเพิ่มน้ำหนักกระเป๋าหากจำเป็น",
      "เตรียม Heattech และเสื้อกันหนาว",
      "เตรียมเสื้อกันลมและกันน้ำ",
      "เตรียมกางเกงกันหนาว ถุงมือ หมวก ผ้าพันคอ",
      "เตรียมรองเท้ากันลื่นและถุงเท้าหนา",
      "เตรียมแผ่นให้ความร้อน Kairo",
      "เตรียมยาประจำตัว ลิปมัน และครีมบำรุงผิว",
      "เตรียมปลั๊กไฟ Type A และสายชาร์จ",
      "ตรวจสอบ Power Bank ตามข้อกำหนดสายการบิน",
      "เผื่อพื้นที่กระเป๋าสำหรับ Shopping วันสุดท้าย"
    ]
  },
  {
    "title": "Final Check ก่อนขึ้นเครื่อง",
    "due": "11–12 มกราคม 2027",
    "items": [
      "ตรวจสอบพยากรณ์อากาศ Fuji, Tokyo และ GALA Yuzawa",
      "ตรวจสอบสถานะรถไฟ รถบัส และลานเล่นหิมะ",
      "ตรวจสอบเวลาและ Terminal ของ ZIPAIR",
      "ตรวจสอบ QR Code และตั๋วทุกใบ",
      "ดาวน์โหลด Google Maps แบบ Offline",
      "ตรวจสอบการชำระเงินโรงแรมและตั๋วทั้งหมด",
      "เตรียมการเดินทางไปสุวรรณภูมิ ถึงประมาณ 20:30 น.",
      "ตรวจสอบ Passport กระเป๋า เงิน และโทรศัพท์ก่อนออกจากบ้าน"
    ]
  }
];
const sources = [
 ['Fujikyu Bus','https://bus.fujikyu.co.jp/en/highway/narita-fujisan/'],
 ['JR Tokyo Wide Pass','https://www.jreast.co.jp/en/multi/pass/tokyowidepass.html'],
 ['GALA Yuzawa','https://gala.co.jp/en/'],['Tokyo Tower','https://ticket.tokyotower.co.jp/en/'],
 ['Keisei Skyliner','https://www.keisei.co.jp/keisei/tetudou/skyliner/us/'],
 ['Warner Bros. Studio Tour Tokyo','https://www.wbstudiotour.jp/en/'],
 ['Uotami Fuji-san','https://shop.monteroza.co.jp/detail/802595/'],['Shibuya Sky','https://www.shibuya-scramble-square.com/sky/'],['Ueno Zoo','https://www.tokyo-zoo.net/en/ueno/']
];
