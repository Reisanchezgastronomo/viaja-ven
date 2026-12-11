import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Contrato de regresión para VIAJA: una sola plataforma, tres rutas y motor conservado.
const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');

const routeSource = read('lib/mock/routes.ts');
const experienceSource = read('lib/mock/experiences.ts');
const plannerSource = read('app/plan/page.tsx');
const exploreSource = read('app/explore/page.tsx');
const planContextSource = read('lib/plan-context.tsx');
const coastSource = read('app/destinos/costa-araguena/page.tsx');

const experienceSlugs = [...experienceSource.matchAll(/^\s*slug: '([^']+)',/gm)].map(m => m[1]);
assert.equal(experienceSlugs.length, 16, 'Se conservan 16 perfiles editoriales.');
assert.equal(new Set(experienceSlugs).size, 16, 'No existen perfiles duplicados.');

const routeMatches = [...routeSource.matchAll(/slug: '([^']+)',\s*\n\s*title: '([^']+)',[\s\S]*?experienceSlugs: \[([\s\S]*?)\]/g)];
assert.equal(routeMatches.length, 3, 'Se conservan tres rutas.');
const expectedTitles = new Set(['Café + Bakery', 'Cocina tradicional coloniera', 'La Colonia en familia']);
const allOptions = [];
for (const [, slug, title, content] of routeMatches) {
  assert.ok(expectedTitles.has(title), 'Título de ruta desconocido: ' + title);
  const choices = [...content.matchAll(/'([^']+)'/g)].map(m => m[1]);
  assert.equal(choices.length, 4, 'Cada ruta mantiene cuatro opciones: ' + slug);
  for (const option of choices) {
    assert.ok(experienceSlugs.includes(option), 'Opción ausente del catálogo: ' + option);
    allOptions.push(option);
  }
}
assert.equal(new Set(allOptions).size, allOptions.length, 'Las rutas no deben mezclar ni duplicar alternativas.');
assert.match(routeSource, /imageUrl: '\/images\/experiences\/strudel-manzana\.png'/, 'Preservar foto del strudel.');

assert.match(experienceSource, /Panadería artesanal tradicional alemana/);
assert.match(experienceSource, /Sauerteig/);
assert.match(experienceSource, /fermentaciones prolongadas/);
assert.doesNotMatch(experienceSource, /\brating:|\breviewCount:|\bpricePerPerson:/, 'No publicar puntuaciones ni tarifas simuladas.');
assert.match(plannerSource, /routeAlternatives\.map/);
assert.match(plannerSource, /selectedRoute\.experienceSlugs\.includes/);
assert.match(plannerSource, /REMOVE_EXPERIENCE/);
assert.match(exploreSource, /START_ROUTE/);
assert.match(exploreSource, /useSearchParams/);
assert.match(planContextSource, /case 'START_ROUTE'/);
assert.doesNotMatch(coastSource, /href="\/plan"/, 'Costa conceptual no debe abrir un planificador coloniero.');

process.stdout.write('VIAJA · 3 rutas, 12 alternativas propias y contexto de plan coherente: OK\n');
