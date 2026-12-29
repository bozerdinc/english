(function(root){
'use strict';
const POS={n:'İsim',adj:'Sıfat',v:'Fiil',adv:'Zarf',phr:'İfade',idm:'Kalıp ifade'};
const types={et:'İngilizce → Türkçe',te:'Türkçe → İngilizce',ed:'İngilizce → İngilizce tanım'};
const norm=s=>String(s||'').normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ');
const key=w=>[w.grade,w.unit,norm(w.en),w.pos].join('|');
const targetKey=w=>[w.grade,norm(w.en),w.pos].join('|');
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const variants=s=>String(s).split(/[;,/]/).map(t=>t.trim().toLocaleLowerCase('tr-TR').replace(/\s+/g,' ')).filter(Boolean);
const groups=['join|participate','journey|trip|boat ride|sightseeing','tourist attraction|tourist spots|historical site','ancient|historical/ancient ruin','location|historical site','arrive home|return home','get dressed|put clothes on','occasionally|sometimes|rarely','neatly|carefully','attractive|good-looking|handsome|pretty','calm|peaceful|quiet','clever|smart','kind|gentle|polite|generous','fair|pale|blond(e)','look (like)|seem|sound','native|native language','get back to|return home','carpet|rug','cushion|pillow','advise|counsel','design|develop|invent','organise|manage|tidy up','lessen|reduce','protect|save|prevent','hot|spicy','local|regional','discover|explore|research','clever|smart|intelligent','survival|existence','control|manage|check','horror|thriller','science fantasy|science fiction','space adventure|space explorations','business office|law firm|accounting firm|architecture firm','savoury|tender','film|cartoon|documentary','stylistic|stylish|attractive','serious|dedicated','accept|agree','refuse|decline','hire|employ','achieve|attain|reach an aim|reach goals|achieve success','career|job|occupation','skill|ability|talent|professional skill','hobby|pastime|leisure|free time|spare time','friend|true friend|real friend|good friend|best friend|close friend|buddy|pal|true companion','friendship|relationship|bond|strong connection','sad|upset|depressed|worried|anxious','happy|overjoyed|excited','furious|angry','brave|courageous|heroic','reliable|trustworthy|loyal','polite|kind|friendly|respectful','rude|impolite|unfriendly','optimistic|positive','famous|well-known','award|prize|medal','salary|income|earnings','talk on the phone|phone','job hunting|door-to-door job hunting','pass away|die','globe-riding|zorbing','sailboarding|windsurfing','kitesurfing|kiteboarding','paragliding|parasailing','idea|opinion|suggestion','comment|opinion|quote','mistake|error','tolerance|respect','advice|recommendation','interview|job interview','teamwork|collaborate','build|construct|establish|found|set up','repair|restore','sightseeing tour|trip|journey','section|part','mount|mountain','hospitability|hospitality','neighbours|neighbors','personal statement|cover letter','charger|phone charger','good at|keen on|interested in','be good at|be skilled at','be fond of|be keen on|be interested in|be crazy about','take part|join|participate','feel blue|under the weather','make a decision|reach a decision|make up your mind|make a choice','tell a lie|lie','congrats!|congratulations!','creative|original','unusual|extraordinary','amazing|fantastic|wonderful|terrific|marvellous|fabulous|incredible|excellent'].map(s=>s.split('|'));
function conflict(a,b){return norm(a.en)===norm(b.en)||variants(a.tr).some(x=>variants(b.tr).includes(x))||(a.definition&&b.definition&&norm(a.definition)===norm(b.definition))||groups.some(g=>g.includes(norm(a.en))&&g.includes(norm(b.en)))}
const value=(w,t)=>t==='et'?w.tr:t==='te'?w.en:w.definition;
function make(w,t,pool,optionCount=4,slot){const correct=value(w,t), chosen=[];if(!correct)return null;for(const other of shuffle(pool)){if(!value(other,t)||other.pos!==w.pos||conflict(w,other)||chosen.some(x=>conflict(x,other)||norm(value(x,t))===norm(value(other,t))))continue;chosen.push(other);if(chosen.length===optionCount-1)break}if(chosen.length<optionCount-1)return null;const opts=shuffle(chosen.map(x=>value(x,t)));const index=slot??Math.floor(Math.random()*optionCount);opts.splice(index,0,correct);return {word:w,t,prompt:t==='te'?w.tr:w.en,options:opts,answer:index}}
function spread(candidates){const map=new Map();for(const w of shuffle(candidates)){if(!map.has(w.unit))map.set(w.unit,[]);map.get(w.unit).push(w)}const buckets=shuffle([...map.values()]),result=[];while(buckets.some(b=>b.length))for(const b of buckets)if(b.length)result.push(b.pop());return result}
function quiz(pool,counts={et:20,te:20,ed:10},n=4,typeFilter='all'){let qs=[],used=new Set(); const total=['et','te','ed'].reduce((s,t)=>s+counts[t],0);let slots=shuffle(Array.from({length:total},(_,i)=>i%n)), k=0; const candidates=pool.filter(x=>typeFilter==='all'||x.pos===typeFilter);for(const t of ['ed','et','te']){let made=0;for(const w of spread(candidates)){if(made>=counts[t])break;if(used.has(targetKey(w)))continue;const q=make(w,t,pool,n,slots[k]);if(!q)continue;qs.push(q);used.add(targetKey(w));made++;k++}if(made<counts[t])throw Error(types[t]+' için yeterli benzersiz kelime / aynı türde çeldirici yok. Ünite veya soru sayısını değiştirin. ('+made+'/'+counts[t]+')')}return qs.sort((a,b)=>['et','te','ed'].indexOf(a.t)-['et','te','ed'].indexOf(b.t))}
// One canonical quiz, four permutations. Keep question-type sections for compact printing.
function forms(base){
 const letters=['A','B','C','D'],out=Object.fromEntries(letters.map(l=>[l,[]]));
 const entries=base.map((q,i)=>({...q,sourceId:i,options:[...q.options]}));
 // Allocate distinct correct letters for each question, balancing the distribution across forms.
 const bins=Array.from({length:4},(_,i)=>shuffle(entries.filter(q=>q.answer===i)));
 const slots=new Map();
 while(bins.some(b=>b.length)){
  const shifts=shuffle([1,2,3]);
  for(const bin of bins){if(!bin.length)continue;const q=bin.pop();slots.set(q.sourceId,[q.answer,...shifts.map(s=>(q.answer+s)%4)])}
 }
 // Randomized matching avoids any question sharing a position with another form in
 // sections of at least four questions, rather than exposing a fixed rotation pattern.
 function distinctOrder(group,prior){
  const n=group.length;if(n<4)return group.slice(prior.length%n).concat(group.slice(0,prior.length%n));
  const matched=Array(n).fill(null);
  function assign(q,visited){
   for(const i of shuffle(Array.from({length:n},(_,j)=>j))){
    if(visited.has(i)||prior.some(p=>p[i].sourceId===q.sourceId))continue;
    visited.add(i);if(!matched[i]||assign(matched[i],visited)){matched[i]=q;return true}
   }
   return false;
  }
  for(const q of shuffle(group))if(!assign(q,new Set()))throw Error('Kitapçık sıralaması oluşturulamadı.');
  return matched;
 }
 for(const t of ['et','te','ed']){
  const group=entries.filter(q=>q.t===t);if(!group.length)continue;
  const prior=[];
  for(let f=0;f<letters.length;f++){
   const ordered=f===0?group:distinctOrder(group,prior);prior.push(ordered);
   out[letters[f]].push(...ordered.map(q=>{
    const answer=slots.get(q.sourceId)[f],options=f===0?[...q.options]:shuffle(q.options.filter((_,i)=>i!==q.answer));
    if(f!==0)options.splice(answer,0,q.options[q.answer]);
    return {...q,options,answer};
   }));
  }
 }
 return out;
}
function replaceFormQuestion(all,sourceId,newQ){
 for(const [letter,qs] of Object.entries(all)){
  const i=qs.findIndex(q=>q.sourceId===sourceId);if(i<0)throw Error('Kitapçık eşleştirme hatası.');
  const old=qs[i],options=shuffle(newQ.options.filter((_,j)=>j!==newQ.answer));options.splice(old.answer,0,newQ.options[newQ.answer]);
  qs[i]={...newQ,sourceId,options,answer:old.answer};
 }
}
function zipgrade(all,penalty=false){
 const records=['Key,Question Number,Response/Mapping,Point Value'];
 for(const [letter,qs] of Object.entries(all)){
  if(qs.length>100)throw Error('ZipGrade en fazla 100 soruluk form destekler.');
  const points=100/qs.length,fmt=n=>String(Number(n.toFixed(8)));
  qs.forEach((q,i)=>{records.push([letter,i+1,String.fromCharCode(65+q.answer),fmt(points)].join(','));if(penalty)records.push([letter,i+1,'[a&i]',fmt(-points/2)].join(','))});
 }
 return records.join('\r\n')+'\r\n';
}
function clean(rows){const seen=new Set();return rows.map((x,i)=>{const w={grade:Number(x.grade),unit:Number(x.unit),en:String(x.en||'').trim(),pos:norm(x.pos),tr:String(x.tr||'').trim(),definition:String(x.definition||'').trim(),example:String(x.example||'').trim()};if(![9,10,11,12].includes(w.grade)||!Number.isInteger(w.unit)||w.unit<1||!w.en||!POS[w.pos]||!w.tr)throw Error((i+2)+'. satır: eksik veya geçersiz alan.');if(seen.has(key(w)))throw Error((i+2)+'. satır: yinelenen kelime.');seen.add(key(w));return w})}
const engine={POS,types,norm,key,targetKey,shuffle,conflict,make,quiz,forms,replaceFormQuestion,zipgrade,clean};if(typeof module!=='undefined')module.exports=engine;else root.Engine=engine;
})(typeof window==='undefined'?globalThis:window);
