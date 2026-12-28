import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
registerHooks({resolve(specifier,context,nextResolve){if(specifier==='../editorial-media'&&context.parentURL?.endsWith('/program-directory.ts'))return nextResolve(specifier+'.ts',context);if(specifier==='./food-directory'&&context.parentURL?.endsWith('/program-directory.ts'))return nextResolve(specifier+'.ts',context);return nextResolve(specifier,context);}});
const {programActivities,selectedActivities,programHref,programFoodHref,validateProgramRequest,programRequestText,programBusinessContactHref}=await import('../lib/mock/program-directory.ts');
assert.equal(programActivities.length,13);assert.equal(new Set(programActivities.map(a=>a.id)).size,13);
assert.equal(selectedActivities({nodo:'colonia'}).length,7);assert.equal(selectedActivities({nodo:'costa'}).length,6);
assert.equal(selectedActivities({nodo:'colonia',tipo:'oficios'}).length,2);assert.equal(selectedActivities({nodo:'costa',tipo:'oficios'}).length,3);
assert.equal(selectedActivities({edicion:'colonia-demo'}).length,7);assert.equal(selectedActivities({edicion:'costa-demo'}).length,6);
for(const id of ['costa-maya-cafe-y-cultivos','cepe-cacao-y-mar','choroni-memoria-y-mesa','encuentro-montana-mar','cacao-origen-oficio']){
 const item=programActivities.find(a=>a.id===id);
 assert(item&&item.node==='costa'&&item.status==='propuesta');
 assert(programRequestText(item,{fecha:'',hora:'',personas:'2',notas:''},'viajacon').includes('Montaña, Cacao y Mar'));
}
const a=programActivities.find(a=>a.id==='del-cafetal-a-la-taza');
const zoowa=programActivities.find(a=>a.id==='zoowa-kaffee');
assert.equal(new URL(programFoodHref(zoowa),'https://viaja-venezuela.vercel.app').searchParams.get('oferta'),'zoowa-kaffee');
assert.equal(programFoodHref(a),undefined);
assert.equal(new URL(programHref({actividad:a.id,origen:'viajacon',edicion:a.edition}),'https://viaja-venezuela.vercel.app').searchParams.get('actividad'),a.id);
const request={fecha:'',hora:'',personas:'2',notas:'Consulta'};assert.equal(validateProgramRequest(request),'');assert(validateProgramRequest({...request,personas:'0'}));
const msg=programRequestText(a,request,'viajacon');assert(msg.includes('Fecha preferida: Por definir'));assert(msg.includes(a.title));assert(msg.includes('Origen de la solicitud: VIAJACon Venezuela'));assert(msg.includes('No confirma reserva ni entrada'));
assert(new URL(programBusinessContactHref).searchParams.get('text').includes('VIAJACon'));
console.log('OK: 13 propuestas, filtros, edición, Zoowa sin duplicar, consulta de actividad, origen comercial y acceso productor.');
