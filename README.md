# Take_leave — Google Sheets edition

ระบบปฏิทินลาเชื่อม Google Sheets ผ่าน Apps Script และ Vercel API proxy

## เชื่อม Google Sheet
1. เปิด Apps Script ที่ผูกกับ Google Sheet ใหม่ (หรือแก้ SPREADSHEET_ID ใน apps-script/Code.gs ให้เป็น ID ชีตของคุณ)
2. วางโค้ดจาก apps-script/Code.gs แล้วบันทึก
3. เลือกฟังก์ชัน setup แล้ว Run หนึ่งครั้ง เพื่อสร้างแท็บ employees, leave_types และ leave_requests และตั้งค่าประเภทลาตั้งต้น
4. Deploy > New deployment > Web app; Execute as: Me; Who has access: Anyone; Deploy และคัดลอก URL /exec
5. ตั้งค่า Environment Variable ชื่อ APPS_SCRIPT_URL ใน Vercel เป็น URL /exec แล้ว Redeploy

## Deploy เว็บ
อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ขึ้น GitHub และ Import repository ใน Vercel (Build: npm run build, Output: dist) ไม่ต้องตั้งค่า Supabase อีกต่อไป

API endpoint จะส่งคำขอผ่าน Vercel ไป Apps Script เพื่อหลีกเลี่ยงปัญหา CORS โดยตรงจากเบราว์เซอร์

## Admin
PIN เริ่มต้นใน Apps Script คือ 01 แก้ได้ที่ตัวแปร ADMIN_PIN ใน apps-script/Code.gs ก่อน Deploy

## ข้อมูล
ชื่อชีตและหัวคอลัมน์จะถูกสร้างโดย setup หากยังไม่มี ข้อมูลเก็บใน employees, leave_types, leave_requests. อย่าเปลี่ยนชื่อคอลัมน์โดยไม่แก้ Apps Script ด้วย
