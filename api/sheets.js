export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({ok:false,error:'Method not allowed'});
 const endpoint=process.env.APPS_SCRIPT_URL;
 if(!endpoint||!endpoint.startsWith('https://script.google.com/macros/s/')||!endpoint.endsWith('/exec'))return res.status(503).json({ok:false,error:'กรุณาตั้งค่า APPS_SCRIPT_URL ใน Vercel ให้เป็น Web App URL ที่ลงท้าย /exec'});
 try{
  const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(req.body||{})});
  const text=await response.text();let data;try{data=JSON.parse(text)}catch{return res.status(502).json({ok:false,error:'Apps Script ส่งคำตอบไม่ถูกต้อง กรุณาตรวจ URL และ Deploy Web App'})}
  if(!response.ok)return res.status(502).json({ok:false,error:data.message||'เรียก Apps Script ไม่สำเร็จ'});
  return res.status(200).json(data);
 }catch(error){console.error('Sheets proxy failed:',error.message);return res.status(502).json({ok:false,error:'เชื่อมต่อ Apps Script ไม่ได้ ตรวจ URL และการ Deploy'})}
}
