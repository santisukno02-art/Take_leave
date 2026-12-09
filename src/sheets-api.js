export async function sheetRequest(action,payload={}){
 const response=await fetch('/api/sheets',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...payload}),cache:'no-store'});
 let data;try{data=await response.json()}catch{throw new Error('เซิร์ฟเวอร์ Google Sheets ยังไม่พร้อม')}
 if(!response.ok||!data.ok)throw new Error(data.error||data.message||'เชื่อมต่อ Google Sheets ไม่สำเร็จ');
 return data.data;
}
