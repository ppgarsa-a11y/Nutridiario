/* NutritionPeaks 8.1 · Local-first community; no server or private diary export. */
(function(root,factory){const v=factory();if(typeof module==='object'&&module.exports)module.exports=v;else root.NPCommunity=v})(typeof self!=='undefined'?self:this,function(){
 'use strict';
 const challenges=[
  {id:'plan',name:'Plan con cabeza',symbol:'calendar',color:'blue',target:1,description:'Guarda una planificación de entrenamiento y tus preferencias de alimentación.',source:'Automático · planificación'},
  {id:'cook',name:'Cocina en equipo',symbol:'fork',color:'teal',target:3,description:'Prepara una comida que disfrutes en tres días distintos, a tu ritmo.',source:'Confirmación personal',action:'He preparado una comida'},
  {id:'recovery',name:'Recuperación inteligente',symbol:'heart',color:'violet',target:2,description:'Dedica dos días a preparar tu recuperación: comida, descanso y bienestar.',source:'Confirmación personal',action:'He cuidado mi recuperación'},
  {id:'hydration',name:'Listo para salir',symbol:'drop',color:'sky',target:2,description:'Prepara tus bebidas y avituallamiento en dos ocasiones distintas.',source:'Confirmación personal',action:'He preparado mi avituallamiento'},
  {id:'listen',name:'Escucha a tu cuerpo',symbol:'pulse',color:'teal',target:1,description:'Guarda un ensayo digestivo con tus sensaciones, sean positivas o no.',source:'Automático · ensayo guardado'},
  {id:'race',name:'Rumbo a la meta',symbol:'flag',color:'gold',target:1,description:'Guarda una estrategia nutricional de competición adaptable a ti.',source:'Automático · estrategia guardada'}
 ];
 const byId=id=>challenges.find(c=>c.id===id);
 const clean=(x,max)=>typeof x==='string'?x.replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,max):'';
 const dayOK=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+'T12:00:00Z'))&&new Date(s+'T12:00:00Z').toISOString().slice(0,10)===s;
 const idOK=s=>typeof s==='string'&&/^[a-zA-Z0-9_-]{8,70}$/.test(s);
 function marksFor(raw,id,now){return [...new Set((Array.isArray(raw?.[id])?raw[id]:[]).filter(s=>dayOK(s)&&s<=now))].sort()}
 function progress({marks={},plan={},db={},strategy=null,now}){
  const hasPlan=!!plan.diet&&(Object.entries(plan.days||{}).some(([d,v])=>dayOK(d)&&Array.isArray(v)&&v.some(x=>Number(x?.min)>0))||Array.isArray(plan.routine)&&plan.routine.some(v=>Array.isArray(v)&&v.some(x=>Number(x?.min)>0)));
  const trial=Object.entries(db||{}).some(([d,x])=>dayOK(d)&&d<=now&&x?.trial?.min>0&&['good','mild','bad'].includes(x.trial.gut)&&x.trial.actual!=null&&Number.isFinite(Number(x.trial.actual)));
  const race=!!(strategy?.name&&dayOK(strategy.date)&&Array.isArray(strategy.legs)&&strategy.legs.some(l=>l.min>0));
  return challenges.map(c=>{const dates=marksFor(marks,c.id,now),n=c.id==='plan'?Number(hasPlan):c.id==='listen'?Number(trial):c.id==='race'?Number(race):dates.length;return {...c,count:Math.min(n,c.target),earned:n>=c.target,markedToday:dates.includes(now)}});
 }
 function toggleMark(marks,id,now){if(!byId(id)?.action||!dayOK(now))throw Error('Reto no válido.');let dates=marksFor(marks,id,now);return {...marks,[id]:dates.includes(now)?dates.filter(d=>d!==now):[...dates,now]}}
 // Only portable post fields, not private records. Imported identities are not verified.
 function validatePost(raw){
  if(!raw||raw.v!==1||!idOK(raw.id)||!byId(raw.badge)||!dayOK(raw.day))throw Error('No es una publicación de logro válida.');
  const alias=clean(raw.alias,28),note=clean(raw.note,180);
  if(!alias)throw Error('Falta el alias.');
  return {v:1,id:raw.id,badge:raw.badge,alias,note,day:raw.day};
 }
 function shareURL(post,base){
  const safe=validatePost(post),url=new URL(base);
  url.hash=new URLSearchParams({logro:JSON.stringify(safe)}).toString();return url.href;
 }
 function parseShare(value){
  if(typeof value!=='string'||value.length>8000)throw Error('Enlace demasiado largo.');
  let u;try{u=new URL(value.trim())}catch{throw Error('Pega el enlace completo de una publicación.')}
  if(!['https:','http:'].includes(u.protocol))throw Error('Enlace no válido.');
  const payload=new URLSearchParams(u.hash.slice(1)).get('logro');if(!payload)throw Error('No contiene un logro de NutritionPeaks.');
  try{return validatePost(JSON.parse(payload))}catch(e){throw Error('La publicación no es válida o está incompleta.')}
 }
 return {challenges,byId,clean,dayOK,marksFor,progress,toggleMark,validatePost,shareURL,parseShare};
});
