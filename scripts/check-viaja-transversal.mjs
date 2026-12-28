import assert from 'node:assert/strict';
import fs from 'node:fs';
import {registerHooks} from 'node:module';
registerHooks({resolve(specifier,context,nextResolve){if(specifier==='../editorial-media'&&context.parentURL?.endsWith('/program-directory.ts'))return nextResolve(specifier+'.ts',context);if(/^\.\/(food-directory|program-directory|mice-directory)$/.test(specifier)&&context.parentURL?.includes('/lib/mock/'))return nextResolve(specifier+'.ts',context);return nextResolve(specifier,context)}});
const {programActivities,programScope,selectedActivities,programRequestText}=await import('../lib/mock/program-directory.ts');
const {micePrograms,activityLink,getProgramActivities}=await import('../lib/mock/mice-directory.ts');
const p=micePrograms.find(x=>x.id==='maestros-cafe-horno');assert.equal(getProgramActivities(p).length,3);
assert.equal(selectedActivities({alcance:'permanente'}).length,10);assert.equal(selectedActivities({alcance:'edicion'}).length,3);
const cafe=programActivities.find(a=>a.id==='del-cafetal-a-la-taza');
assert.equal(programScope(cafe),'permanente');assert(!programRequestText(cafe,{fecha:'',hora:'',personas:'2',notas:''}).includes('Edición de muestra'));
assert(programRequestText(cafe,{fecha:'',hora:'',personas:'2',notas:''},'mice').includes('VIAJA MICE'));
assert.equal(new URL(activityLink(cafe.id,p.id),'https://viaja-venezuela.vercel.app').searchParams.get('programaMice'),p.id);
for(const [file,section] of [['app/explore/FoodDirectory.tsx','comer'],['app/explore/ProgramDirectory.tsx','programacion'],['app/explore/StayDirectory.tsx','alojamiento'],['app/explore/TransportDirectory.tsx','transporte'],['app/explore/PromotionDirectory.tsx','ofertas'],['app/explore/MiceDirectory.tsx','mice'],['app/x/[slug]/page.tsx','experiencia'],['app/explore/ExploreClient.tsx','ruta'],['app/programas/maestros-cafe-horno/page.tsx','integral']]){
 assert(fs.readFileSync(file,'utf8').includes('section="'+section+'"'),file);
}
const terms=fs.readFileSync('components/CommercialTerms.tsx','utf8');
for(const field of ['Qué incluye','Precio','Capacidad y disponibilidad','Quién responde','evaluación pendiente','No hay cobro ni reserva automática'])assert(terms.includes(field));
const product=fs.readFileSync('app/programas/maestros-cafe-horno/page.tsx','utf8');
assert(product.includes('CatalogRequest'));assert(product.includes('miceHref'));assert(product.includes('Complementos:'));assert(product.includes('no confirma reserva ni pago'));
console.log('OK: condiciones comunes en las siete áreas y rutas, actividades independientes y de edición, retorno MICE, programa integral y cotización de muestra.');
