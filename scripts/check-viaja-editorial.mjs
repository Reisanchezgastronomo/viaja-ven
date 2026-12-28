import assert from 'node:assert/strict';
import fs from 'node:fs';
import { registerHooks } from 'node:module';
registerHooks({resolve(specifier,context,nextResolve){if(['./food-directory','../editorial-media'].includes(specifier)&&context.parentURL?.endsWith('/program-directory.ts'))return nextResolve(specifier+'.ts',context);return nextResolve(specifier,context);}});
const {zoowaArt,territoryPhotos}=await import('../lib/editorial-media.ts');
const {programActivities}=await import('../lib/mock/program-directory.ts');
const home=fs.readFileSync('app/page.tsx','utf8');
assert(home.includes('Tricolor venezolano con ocho estrellas')&&home.includes('venezuela-autentica-original.png'));
const stars=home.match(/\[\s*\[263,129\].*?\]\s*\.map/s);assert(stars);assert.equal((stars[0].match(/\[\d+,\d+\]/g)||[]).length,8);
assert(home.includes('Zoowa Kaffee')&&home.includes('zoowaArt.url'));
const zoowa=programActivities.find(a=>a.id==='zoowa-kaffee');assert.equal(zoowa.title,'Zoowa Kaffee');assert(zoowa.details.join(' ').includes('reconocimiento'));assert.equal(zoowa.photo.url,zoowaArt.url);assert(fs.statSync('public'+zoowaArt.url).size>0);assert(zoowaArt.caption.includes('Ilustración'));
for(const photo of Object.values(territoryPhotos)){assert(photo.url.startsWith('https://upload.wikimedia.org/'));assert(photo.source.includes('commons.wikimedia.org/wiki/File:'));assert(photo.author&&photo.licenseUrl&&photo.license);}
for(const file of ['app/programas/maestros-cafe-horno/page.tsx','app/explore/MiceDirectory.tsx']){const s=fs.readFileSync(file,'utf8');assert(s.includes('Zoowa Kaffee · Merienda de tradición coloniera')&&s.includes('reconocimiento')&&s.includes('precio común'));}
assert(fs.readFileSync('app/explore/MiceDirectory.tsx','utf8').includes('turismo de reuniones, viajes de incentivo, congresos y exposiciones'));
assert(programActivities.find(a=>a.id==='cepe-cacao-y-mar').photo.url===territoryPhotos.cepe.url);
assert(programActivities.find(a=>a.id==='choroni-memoria-y-mesa').photo.url===territoryPhotos.choroni.url);
console.log('OK: ocho estrellas, activo original, Zoowa y reconocimiento, fuentes y licencias, MICE y corredor.');
