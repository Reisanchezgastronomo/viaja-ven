import assert from 'node:assert/strict';
import fs from 'node:fs';
const {viajaSections,viajaNavigation,activeViajaSection}=await import('../lib/viaja-navigation.ts');
assert.deepEqual(viajaSections.map(x=>x.label),['Dónde comer','Experiencias y rutas','Programación','Alojamiento','Transporte','Ofertas','MICE']);
assert.equal(new Set(viajaSections.map(x=>x.href)).size,7);
for(const s of viajaSections){
 if(s.id==='experiencias')assert.equal(activeViajaSection('/explore',null,false),s.id);
 else assert.equal(activeViajaSection('/explore',s.id,false),s.id);
}
assert.equal(activeViajaSection('/rutas/cafe-strudel',null,false),'experiencias');
assert.equal(activeViajaSection('/programas/maestros-cafe-horno',null,false),'programacion');
assert(viajaNavigation(true).filter(x=>x.id!=='experiencias').every(x=>x.href.endsWith('&nodo=costa')));
assert(viajaNavigation(true).find(x=>x.id==='experiencias').href.includes('montana-cacao-y-mar#explorar'));
const home=fs.readFileSync('app/page.tsx','utf8'),head=fs.readFileSync('components/layout/Header.tsx','utf8');
assert(home.includes('venezuela-autentica-original.png'));assert(fs.statSync('public/brand/venezuela-autentica-original.png').size>0);
assert(home.includes('href="#para-empresas"')&&home.includes('id="para-empresas"'));
assert(head.includes('aria-current={isActive')&&head.includes('100dvh-4rem'));
assert(head.includes('inert={!mobileOpen}')&&head.includes('aria-controls="viaja-menu-movil"'));
assert(home.includes('Colonia%20Tovar%2C%20estado%20Aragua%2C%20Venezuela.jpg'));
console.log('OK: 7 secciones comunes, contexto corredor, navegación activa, acceso empresarial, activo original y menú móvil.');
