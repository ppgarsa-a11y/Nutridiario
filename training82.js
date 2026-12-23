/* Minimal planned-session state and import validation. No credentials. */
(function(root,factory){let api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.NPTraining=api})(typeof self!=='undefined'?self:this,function(){
 const sources={trainingpeaks:'TrainingPeaks',garmin:'Garmin Connect',other:'Calendario / archivo',manual:'Confirmación personal',routine:'Semana habitual'};
 const signature=rows=>JSON.stringify((rows||[]).map(r=>[String(r.type||''),Number(r.min)||0,String(r.time||''),String(r.effort||''),Number(r.kcal)||null]));
 function state(plan,day,rows){
  const dated=Object.hasOwn(plan.days||{},day),meta=plan.dayMeta82?.[day],valid=dated&&meta&&meta.signature===signature(rows);
  if(!Array.isArray(rows))return {kind:'missing',label:'Sin confirmar',source:'Aún no hay entrenamientos previstos para esta fecha.'};
  if(valid){let source=sources[meta.source]||sources.other;return {kind:meta.confirmed?'confirmed':'imported',label:meta.confirmed?'Confirmado':'Importado',source:source+(meta.updated?' · '+meta.updated.slice(0,16).replace('T',' '):'')+(meta.confirmed?' · revisado por ti':' · pendiente de confirmar')}}
  return {kind:'review',label:'Por confirmar',source:dated?'Plan guardado · revisa si ha cambiado':'Semana habitual · confirma la sesión de este día'};
 }
 function assign(plan,day,rows,source,confirmed,stamp){
  const clean=rows.map(({time,type,min,effort,kcal})=>({time:type==='Descanso'?'':String(time||''),type,min:Number(min),effort:String(effort||'Sin definir'),kcal:kcal==null||kcal===''?null:Number(kcal)})).sort((a,b)=>a.time.localeCompare(b.time));
  if(clean.some(r=>!['Natación','Ciclismo','Carrera','Fuerza','Multideporte','Otro'].includes(r.type)||!Number.isInteger(r.min)||r.min<1||r.min>1440||r.kcal!=null&&(!Number.isFinite(r.kcal)||r.kcal<=0||r.kcal>99999)||r.time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.time)))throw Error('Revisa deporte, hora, minutos y kcal previstas de cada sesión.');
  let old=plan.days?.[day];
  if(signature(old)!==signature(clean)){
   for(let field of ['extras','amounts'])for(let k of Object.keys(plan[field]||{}))if(k.startsWith(day+'|')&&/^(Antes|En ruta|Después) · /.test(k.slice(day.length+1)))delete plan[field][k];
   if(plan.swaps?.[day])for(let k of Object.keys(plan.swaps[day]))if(/^(Antes|En ruta|Después) · /.test(k))delete plan.swaps[day][k];
  }
  (plan.days??={})[day]=clean;(plan.dayMeta82??={})[day]={source,confirmed:Boolean(confirmed),updated:stamp,signature:signature(clean)};plan.weeks={};return clean;
 }
 function providerURL(raw){
  let u;try{u=new URL(String(raw).trim().replace(/^webcal:\/\//i,'https://'))}catch{throw Error('Introduce un enlace de calendario HTTPS válido.')}
  let h=u.hostname.toLowerCase(),provider=/(^|\.)trainingpeaks\.com$/.test(h)?'trainingpeaks':/(^|\.)garmin\.com$/.test(h)?'garmin':null;
  if(u.protocol!=='https:'||!provider||u.username||u.password||u.port)throw Error('Solo se aceptan enlaces HTTPS de TrainingPeaks o Garmin, sin credenciales de inicio de sesión.');
  return {url:u.href,provider}
 }
 // Daily sport energy is never added again to the full day's active energy.
 function mealEnergy(planned,actual){
  let p=Number(planned)||0,a=actual?.kcal==null?null:Number(actual.kcal);
  if(!Number.isFinite(a)||a<0)a=null;
  if(a!=null&&actual.complete82===true&&!actual.missing)return {value:a,source:'real'};
  if(a!=null&&a>=p)return {value:a,source:actual.missing?'real parcial':'real registrado'};
  return {value:Math.max(0,p),source:p>0?'previsto':'sin dato'};
 }
 return {sources,signature,state,assign,providerURL,mealEnergy};
});
