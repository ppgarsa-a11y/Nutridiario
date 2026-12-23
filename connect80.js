/* NutritionPeaks: minimal, local-only import. No credentials or external endpoints. */
const NPConnect=(()=>{
 const finite=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0;
 const dayOK=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(Date.parse(s+'T12:00:00Z'))&&new Date(s+'T12:00:00Z').toISOString().slice(0,10)===s;
 function kcal(value,unit){
  if(value==null||String(value).trim()==='')return null;
  let n=Number(String(value).replace(',','.'));if(!finite(n))return null;
  let u=String(unit||'').trim().toLowerCase();
  return u==='kcal'||u==='calorie'||u==='kilocalorie'?n:u==='kj'?n/4.184:null
 }
 function daily(text,day){
  let s=String(text).trim().replace(/^\uFEFF/,'');if(!s)throw Error('Introduce un total de energía activa.');
  if(/^\d+(?:[.,]\d+)?$/.test(s)){let n=kcal(s,'kcal');if(!dayOK(day)||n===null||n>50000)throw Error('Comprueba fecha y kcal.');return [{day,kcal:n}]}
  let lines=s.split(/\r?\n/).filter(l=>l.trim());const sep=lines[0].includes(';')?';':',';
  let cells=line=>line.split(sep).map(x=>x.trim().replace(/^"|"$/g,''));
  let h=cells(lines.shift()).map(x=>x.toLowerCase()),di=h.findIndex(x=>['fecha','date'].includes(x)),ki=h.findIndex(x=>['activas','active_kcal','kcal'].includes(x));
  if(di<0||ki<0||!lines.length)throw Error('Usa un número (kcal activas) o un CSV con cabecera fecha,activas.');
  let seen=new Set(),rows=[];
  for(let l of lines){let a=cells(l),d=a[di],n=kcal(a[ki],'kcal');if(!dayOK(d)||n===null||n>50000||seen.has(d))throw Error('Debe haber un solo total de kcal activas por día, con fecha AAAA-MM-DD.');seen.add(d);rows.push({day:d,kcal:n})}
  return rows.sort((a,b)=>a.day.localeCompare(b.day))
 }
 const attrs=s=>Object.fromEntries([...s.matchAll(/([A-Za-z][\w:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(m=>[m[1],(m[2]??m[3]).replace(/&amp;/g,'&')]));
 function epoch(s){return Date.parse(String(s||'').replace(/^(\d{4}-\d\d-\d\d) (\d\d:\d\d:\d\d) ([+-]\d\d)(\d\d)$/,'$1T$2$3:$4'))}
 function healthType(s){
  if(/Swimming/i.test(s))return 'Natación';if(/Cycling/i.test(s))return 'Ciclismo';if(/Running/i.test(s))return 'Carrera';if(/Strength|CoreTraining/i.test(s))return 'Fuerza';if(/Triathlon|Multisport/i.test(s))return 'Multideporte';return 'Otro'
 }
 function healthWorkouts(text,day){
  if(!dayOK(day))throw Error('Selecciona el día.');
  // Scan only Workout nodes. Do not retain, parse or transmit health measurements, GPS or other records.
  let rows=[],seen=new Set();
  for(let m of String(text).matchAll(/<Workout(?=\s|>)([^>]*?)(?:\/>|>([\s\S]*?)<\/Workout\s*>)/g)){
   let a=attrs(m[1]);if(a.startDate?.slice(0,10)!==day)continue;
   let start=epoch(a.startDate),end=epoch(a.endDate);if(!Number.isFinite(start)||!Number.isFinite(end)||end<=start)continue;
   let min=Number(a.duration),u=a.durationUnit;
   if(!finite(min)||!['min','s','hr'].includes(u))min=(end-start)/60000;else min*=u==='s'?1/60:u==='hr'?60:1;
   let stats=[];
   for(let st of (m[2]||'').matchAll(/<WorkoutStatistics(?=\s|>)([^>]*?)\/?\s*>/g)){let b=attrs(st[1]);if(b.type==='HKQuantityTypeIdentifierActiveEnergyBurned'){let n=kcal(b.sum,b.unit);if(n!==null)stats.push(n)}}
   // One explicitly active total is usable; multiple totals require review, never blindly sum.
   let k=stats.length===1?stats[0]:null;
   let legacy=kcal(a.totalEnergyBurned,a.totalEnergyBurnedUnit);
   let type=healthType(a.workoutActivityType),key=[start,end,type,a.sourceName,k].join('|');if(seen.has(key))continue;seen.add(key);
   rows.push({start,end,min:Math.round(min),type,source:String(a.sourceName||'Apple Salud').slice(0,50),kcal:k,legacy});
  }
  return rows.sort((a,b)=>a.start-b.start)
 }
 function overlapping(a,b){return a.start<b.end&&b.start<a.end}
 function totalWorkouts(rows){
  if(!rows.length)throw Error('Selecciona al menos un entrenamiento.');
  for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++)if(overlapping(rows[i],rows[j]))throw Error('Hay sesiones solapadas. Conserva una sola copia de cada actividad (p. ej. Garmin o Apple Watch).');
  let types=[...new Set(rows.map(r=>r.type))];
  return {type:types.length===1?types[0]:'Multideporte',min:rows.reduce((s,r)=>s+r.min,0),kcal:rows.every(r=>finite(r.kcal))?rows.reduce((s,r)=>s+r.kcal,0):null};
 }
 return {daily,healthWorkouts,totalWorkouts,overlapping,dayOK};
})();
if(typeof module!=='undefined')module.exports=NPConnect;
