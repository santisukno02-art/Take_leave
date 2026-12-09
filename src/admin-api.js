export async function employeeRequest(pin,action,payload={}) {
 const result=await fetch('/api/sheets',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,action,pin}),cache:'no-store'});
 let data;try{data=await result.json()}catch{throw new Error('เซิร์ฟเวอร์ Google Sheets ยังไม่พร้อม')}
 if(!result.ok||!data.ok)throw new Error(data.error||data.message||'ดำเนินการไม่สำเร็จ');
 return data.data;
}
