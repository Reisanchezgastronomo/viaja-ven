import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
registerHooks({resolve(specifier,context,nextResolve){if(specifier==='../editorial-media'&&context.parentURL?.endsWith('/program-directory.ts'))return nextResolve(specifier+'.ts',context);if(specifier==='./food-directory'&&context.parentURL?.includes('/lib/mock/'))return nextResolve(specifier+'.ts',context);return nextResolve(specifier,context)}});
const {promotions,selectedPromotions,promotionHref,promotionTargetHref,promotionBusinessContactHref}=await import('../lib/mock/promotion-directory.ts');
const {foodProviders,foodRequestText,promotionReference,foodHref}=await import('../lib/mock/food-directory.ts');
const {stayProviders,stayRequestText,stayHref}=await import('../lib/mock/stay-directory.ts');
const {programActivities,programRequestText,programHref}=await import('../lib/mock/program-directory.ts');
assert.equal(promotions.length,8);assert.equal(new Set(promotions.map(p=>p.id)).size,8);
assert.equal(selectedPromotions({nodo:'colonia'}).length,4);assert.equal(selectedPromotions({nodo:'costa'}).length,4);assert.equal(selectedPromotions({tipo:'gastronomia'}).length,2);assert.equal(selectedPromotions({edicion:'colonia-demo'}).length,3);
const r={fecha:'2027-03-15',hora:'',personas:'2',notas:''};
const s={entrada:'2027-03-15',salida:'2027-03-17',huespedes:'2',habitaciones:'1',notas:''};
let n=0;
for(const p of promotions.filter(p=>!p.id.endsWith('-todo-el-ano'))){
 assert.equal(p.targets.length,p.links.length);
 assert.equal(new URL(promotionHref({nodo:p.node,promocion:p.id}),'https://viaja-venezuela.vercel.app').searchParams.get('promocion'),p.id);
 for(const target of p.targets){
  const edition=p.node+'-demo';const q=new URL(promotionTargetHref(p,target,'viajacon'),'https://viaja-venezuela.vercel.app').searchParams;
  assert.equal(q.get('seccion'),p.section);assert.equal(q.get('promocion'),p.id);assert.equal(q.get('edicion'),edition);assert.equal(q.get('origen'),'viajacon');
  assert.equal(q.get(p.section==='programacion'?'actividad':'oferta'),target);
  assert(promotionReference(p.id,p.node,p.section,target,edition));assert.equal(promotionReference(p.id,p.node,p.section,target,undefined),undefined);assert.equal(promotionReference(p.id,p.node==='colonia'?'costa':'colonia',p.section,target,edition),undefined);
  let text='';
  if(p.section==='comer'){
   const provider=foodProviders.find(a=>a.node===p.node&&a.offers.some(o=>o.id===target&&o.edition===edition));assert(provider);const offer=provider.offers.find(o=>o.id===target&&o.edition===edition);text=foodRequestText(provider,offer,r,'viajacon',p.id);
   assert(new URL(foodHref({nodo:p.node,oferta:target,prestador:provider.id,edicion:edition,promocion:p.id}),'https://viaja-venezuela.vercel.app').searchParams.get('promocion')===p.id);
   assert(!foodRequestText(provider,offer,r).includes('Promoción consultada'));
  }else if(p.section==='alojamiento'){
   const provider=stayProviders.find(a=>a.node===p.node&&a.offers.some(o=>o.id===target&&o.edition===edition));assert(provider);const offer=provider.offers.find(o=>o.id===target&&o.edition===edition);text=stayRequestText(provider,offer,s,undefined,p.id);
   assert(new URL(stayHref({nodo:p.node,oferta:target,prestador:provider.id,edicion:edition,promocion:p.id}),'https://viaja-venezuela.vercel.app').searchParams.get('promocion')===p.id);
  }else{
   const activity=programActivities.find(a=>a.node===p.node&&a.id===target&&a.edition===edition);assert(activity);text=programRequestText(activity,r,'viajacon',p.id);
   assert(new URL(programHref({nodo:p.node,actividad:target,edicion:edition,promocion:p.id}),'https://viaja-venezuela.vercel.app').searchParams.get('promocion')===p.id);
  }
  assert(text.includes('Promoción consultada: '+p.title));assert(text.includes(p.id));assert(text.includes('beneficio por acordar'));assert(text.includes('No confirma')||text.includes('no confirma'));n++;
 }
}
assert(new URL(promotionBusinessContactHref).searchParams.get('text').includes('vigencia'));
for(const p of promotions.filter(p=>p.id.endsWith('-todo-el-ano'))){
 const q=new URL(promotionTargetHref(p,'estancia'),'https://viaja-venezuela.vercel.app').searchParams;
 assert.equal(q.get('edicion'),null);assert.equal(q.get('oferta'),'estancia');assert.equal(q.get('promocion'),p.id);
 const prestador=stayProviders.find(x=>x.node===p.node);const offer=prestador.offers.find(o=>o.id==='estancia');
 assert(stayRequestText(prestador,offer,s,undefined,p.id).includes(p.id));
 assert(promotionReference(p.id,p.node,'alojamiento','estancia',undefined));assert(!promotionReference(p.id,p.node,'alojamiento','estancia',p.node+'-demo'));
}
console.log('OK: 6 propuestas de edición y 2 autónomas, '+n+' destinos funcionales, atribución por servicio/nodo, sin beneficiarios ni descuentos ficticios.');
