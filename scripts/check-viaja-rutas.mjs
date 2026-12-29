import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

// Contrato de regresión para VIAJA: una sola plataforma, tres rutas y motor conservado.
const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');

const routeSource = read('lib/mock/routes.ts');

const pictureSource = read('lib/mock/experiences.ts');
const timelineSource = read('components/ItineraryTimeline.tsx');
const itineraryPageSource = read('app/itinerary/[id]/page.tsx');
const detailPageSource = read('app/x/[slug]/page.tsx');
assert.equal((pictureSource.match(/imageCredit: \{/g) || []).length, 13,
  'Las trece fotografías Wikimedia del catálogo deben conservar atribución y licencia.');

// La fotografía de VIAJA debe representar el alimento/bebida ofrecido y despertar interés por la ruta.
for (const [slug, file] of [
  ['charcuteria-coloniera', 'Wurstplatte%20from%20The%20Student%20Prince'],
  ['panaderia-herencia-alemana', 'Rye%20bread%20Roggenbengel'],
  ['fresas-de-montana', 'Fresas%20y%20moras%20en%20la%20Colonia%20Tovar'],
  ['conservas-de-montana', 'Home-canned%20strawberry%20jam'],
  ['mesa-sabores-tradicionales', 'German%20cuisine%20at%20MUC'],
  ['chocolate-artesanal', 'Chocolate%20tempering%201'],
]) {
  const at = pictureSource.indexOf("slug: '" + slug + "'");
  assert.ok(at >= 0 && pictureSource.slice(at, at + 1200).includes(file),
    'La ficha debe usar una imagen gastronómica pertinente: ' + slug);
}
assert.match(read('components/ExperienceCard.tsx'), /quality=\{85\}/,
  'La fotografía principal del explorador debe servirse con calidad superior.');
assert.match(read('next.config.ts'), /qualities: \[75, 85\]/,
  'El optimizador debe admitir explícitamente la calidad de las tarjetas.');

assert.match(pictureSource, /StreetShops\.jpg/, 'El mercado debe mostrar vendedores reales de La Colonia Tovar.');
assert.doesNotMatch(pictureSource, /photo-1558642452-9d2a7deb7f62/,
  'Eliminar la imagen de miel de la experiencia cervecera.');
assert.doesNotMatch(pictureSource, /photo-1506905925346-21bda4d32df4/,
  'No mostrar Alpes como paisaje de La Colonia Tovar.');
assert.match(timelineSource, /categoryLabel\(item\.experience\.category\)/,
  'El resumen debe traducir la categoría interna a Café + Bakery.');
assert.match(itineraryPageSource, /selectedRoute\.title/,
  'Conservar el contexto de ruta en el itinerario.');
assert.match(detailPageSource, /experience\.imageCredit\.licenseUrl/,
  'Mostrar licencias de las imágenes introducidas.');

const experienceSource = read('lib/mock/experiences.ts');
const plannerSource = read('app/plan/page.tsx');
const exploreSource = read('app/explore/ExploreClient.tsx');
const exploreMetadataSource = read('app/explore/page.tsx');
const planContextSource = read('lib/plan-context.tsx');
const coastSource = read('app/destinos/costa-araguena/page.tsx');

const experienceSlugs = [...experienceSource.matchAll(/^\s*slug: '([^']+)',/gm)].map(m => m[1]);
assert.equal(experienceSlugs.length, 16, 'Se conservan 16 perfiles editoriales.');
assert.equal(new Set(experienceSlugs).size, 16, 'No existen perfiles duplicados.');

const routeMatches = [...routeSource.matchAll(/slug: '([^']+)',\s*\n\s*title: '([^']+)',[\s\S]*?experienceSlugs: \[([\s\S]*?)\]/g)];
assert.equal(routeMatches.length, 3, 'Se conservan tres rutas.');
const expectedTitles = new Set(['Café + Bakery', 'Cocina tradicional coloniera', 'La Colonia en familia']);
const allOptions = [];
const expectedRouteCounts = { 'cafe-strudel': 4, 'comida-tipica': 6, 'en-familia': 7 };
for (const [, slug, title, content] of routeMatches) {
  assert.ok(expectedTitles.has(title), 'Título de ruta desconocido: ' + title);
  const choices = [...content.matchAll(/'([^']+)'/g)].map(m => m[1]);
  assert.equal(choices.length, expectedRouteCounts[slug], 'Número de alternativas por ruta: ' + slug);
  assert.equal(new Set(choices).size, choices.length, 'No duplicar una experiencia DENTRO de su propia ruta: ' + slug);
  for (const option of choices) {
    assert.ok(experienceSlugs.includes(option), 'Opción ausente del catálogo: ' + option);
    allOptions.push(option);
  }
}
assert.equal(new Set(allOptions).size, 16, 'Los 16 perfiles originales deben seguir accesibles en las rutas.');
assert.equal(allOptions.length, 17, 'Una experiencia puede estar en dos rutas si tiene sentido gastronómico.');
assert.equal(allOptions.filter(slug => slug === 'strudel-de-manzana').length, 2,
  'El strudel puede formar parte tanto de Café + Bakery como de En familia.');
assert.match(routeSource, /imageUrl: '\/images\/experiences\/strudel-manzana\.png'/, 'Preservar foto del strudel.');

assert.match(experienceSource, /Panadería artesanal tradicional alemana/);
assert.match(experienceSource, /Sauerteig/);
assert.match(experienceSource, /fermentaciones prolongadas/);
assert.doesNotMatch(experienceSource, /\brating:|\breviewCount:|\bpricePerPerson:/, 'No publicar puntuaciones ni tarifas simuladas.');
assert.match(plannerSource, /routeAlternatives\.map/);
assert.match(plannerSource, /import Image from 'next\/image'/, 'El paso 2 debe emplear la fotografía de cada experiencia.');
assert.equal((plannerSource.match(/src=\{exp\.imageUrl\}/g) || []).length, 2,
  'Fotos tanto en selección por ruta como en selección libre.');
assert.match(plannerSource, /alt=\{exp\.title\}/, 'Cada fotografía debe identificar su experiencia.');
assert.match(plannerSource, /aria-pressed=\{checked\}/, 'La selección de cada tarjeta debe mostrarse y ser accesible.');
assert.match(plannerSource, /routeAlternatives\.map\(exp =>/, 'Las tres rutas comparten un único componente visual.');
assert.match(plannerSource, /className="grid gap-4" role="group" aria-label=\{`Alternativas de/, 'Presentación editorial uniforme.');

assert.match(plannerSource, /selectedRoute\.experienceSlugs\.includes/);
assert.match(plannerSource, /REMOVE_EXPERIENCE/);
assert.match(exploreSource, /START_ROUTE/);
assert.match(exploreSource, /useSearchParams/);
assert.match(exploreMetadataSource, /generateMetadata/, 'Cada ruta comparte sus propios metadatos.');
assert.match(exploreMetadataSource, /shareImageUrl\('colonia', route\?\.slug\)/, 'Cada ruta usa tarjeta específica.');
assert.match(planContextSource, /case 'START_ROUTE'/);
assert.doesNotMatch(coastSource, /href="\/plan"/, 'Costa conceptual no debe abrir un planificador coloniero.');

// El corredor reemplaza los tres ejes genéricos: mismo destino, cinco núcleos, fuentes y fotos verificables.
assert.equal((coastSource.match(/\{place:'/g) || []).length, 5);
for (const name of ['La Colonia Tovar','Costa de Maya · Puerto Maya','Cepe','Chuao','Choroní']) assert.ok(coastSource.includes(name));
assert.match(coastSource, /Cacao_Chuao_1\.jpg/);
assert.match(coastSource, /<figcaption/);
assert.match(coastSource, /CC BY-SA 4\.0/);
assert.match(coastSource, /CC BY-SA 3\.0/);
assert.doesNotMatch(coastSource, /Bah%C3%ADa_de_Cata/);
assert.match(coastSource, /programHref\(\{nodo:c.node,actividad:c.activity/);
assert.match(coastSource, /prestadores, precios y traslados aún por confirmar/);
assert.doesNotMatch(coastSource, /\/explore\?route=/, 'No enviar al planificador coloniero con itinerarios ficticios.');
assert.match(read('app/destinos/montana-cacao-y-mar/page.tsx'), /export \{ default, metadata \} from '\.\.\/costa-araguena\/page'/);
assert.match(read('app/page.tsx'), /href="\/destinos\/montana-cacao-y-mar"/);
process.stdout.write('VIAJA · Corredor: 5 núcleos, trazabilidad, fuentes, fotos pertinentes y navegación comercial: OK\n');

process.stdout.write('VIAJA · 3 rutas, 16 experiencias, 17 asignaciones coherentes y reuso: OK\n');




// Regression funcional: ejecutar el motor TypeScript real con los datos del repositorio.
// Detecta precisamente el defecto reportado: elegir Café + Bakery y recibir Oktoberfest.
function loadTypeScript(file, moduleDeps = {}) {
  const source = read(file);
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
      jsx: ts.JsxEmit.ReactJSX,
    },
    fileName: file,
  }).outputText;
  const module = { exports: {} };
  const requireLocal = (name) => {
    if (Object.hasOwn(moduleDeps, name)) return moduleDeps[name];
    throw new Error('Dependencia inesperada en test VIAJA: ' + name);
  };
  new Function('require', 'module', 'exports', compiled)(requireLocal, module, module.exports);
  return module.exports;
}

const exModule = loadTypeScript('lib/mock/experiences.ts');
const routesModule = loadTypeScript('lib/mock/routes.ts');
const { generateItinerary } = loadTypeScript('lib/mock/recommend.ts', {
  './experiences': exModule,
  './routes': routesModule,
});
const { experiences: currentExperiences } = exModule;
const { routes: currentRoutes } = routesModule;

// Puerta de aceptación de rutas independientes: la landing no puede ocultar
// los accesos y las rutas deben ser páginas propias, también en enlace directo.
const routeCardCode = read('components/RouteCard.tsx');
const homeCode = read('app/page.tsx');
const routesPageCode = read('app/rutas/[slug]/page.tsx');
assert.ok(routeCardCode.includes('href={`/rutas/${encodeURIComponent(route.slug)}`}'),
  'Cada tarjeta debe enlazar a la URL independiente de su ruta.');
assert.ok(routesPageCode.includes('generateStaticParams()'),
  'Las tres rutas deben generarse como páginas reales.');
assert.ok(routesPageCode.includes('dynamicParams = false'),
  'Un slug inexistente no debe confundirse con otra ruta.');
assert.ok(routesPageCode.includes('<ExploreRoute routeSlug={route.slug} />'),
  'La ficha independiente debe mostrar únicamente sus propias experiencias.');
assert.ok(exploreSource.includes("const routeSlug = useSearchParams().get('route')") && exploreSource.includes('function LegacyRouteExplore()'),
  'Conservar enlaces anteriores de explorador con parámetro route.');
assert.ok(exploreSource.includes('export function ExploreRoute({ routeSlug }') &&
          !exploreSource.split('function ExploreContent({ routeSlug }')[1].includes('useSearchParams'),
  'La ruta estática no debe requerir JavaScript para resolver el slug.');
assert.ok(!exploreSource.includes('ref={gridRef}') && !exploreSource.includes('className="reveal grid'),
  'Una animación no puede dejar la cuadrícula invisible al cambiar de ruta.');
assert.ok(!homeCode.includes('ref={routesRef}'),
  'Las tres tarjetas principales deben seguir visibles aunque falle IntersectionObserver.');
for (const route of currentRoutes) {
  const url = '/rutas/' + route.slug;
  assert.ok(url.length > 8 && route.experienceSlugs.length === expectedRouteCounts[route.slug],
    'Ruta individual incompleta: ' + url);
  assert.ok(route.experienceSlugs.every(slug => currentExperiences.some(e => e.slug === slug)),
    'La ruta enlaza a una experiencia ausente: ' + url);
}
process.stdout.write('VIAJA · rutas directas /rutas/<slug>, legado y tarjetas visibles: OK\\n');

const selections = {
  date: '2026-12-12',
  timeOfDay: 'mañana',
  groupSize: 2,
  interests: ['café y postres'],
  budget: 'medio',
  pace: 'balanceado',
};

const byId = (id) => currentExperiences.find((e) => e.id === id);
const staleSelected = [
  { ...byId('3'), title: 'Restaurante Bergland', slug: 'restaurante-bergland' },
  { ...byId('4'), title: 'Café Mühstall', slug: 'cafe-muhstall' },
  { ...byId('12'), title: 'Oktoberfest Platter', slug: 'oktoberfest-platter' },
];

const cafeRoute = currentRoutes.find(r => r.slug === 'cafe-strudel');
const cafeResult = generateItinerary(selections, staleSelected, cafeRoute.slug);
assert.deepEqual(
  cafeResult.items.map(i => i.experience.slug),
  ['cafe-de-montana'],
  'Conservar sólo el café seleccionado; nunca Bergland/Oktoberfest de datos anteriores.'
);
assert.equal(cafeResult.items[0].experience.title, 'Café de origen', 'Rehidratar catálogo vigente.');
assert.equal(cafeResult.items[0].time, '08:00', 'El horario de mañana debe empezar a las 08:00.');

const unwanted = generateItinerary(selections, [byId('3'), byId('12')], cafeRoute.slug);
assert.equal(unwanted.items.length, 0, 'Si no eligió una alternativa Café + Bakery, no rellenar con otras rutas.');

for (const route of currentRoutes) {
  const allowed = new Set(route.experienceSlugs);
  const chosen = route.experienceSlugs.map(slug => currentExperiences.find(e => e.slug === slug));
  assert.equal(chosen.length, expectedRouteCounts[route.slug]);
  for (const exp of chosen) {
    assert.ok(exp && exp.imageUrl && exp.title && exp.shortDescription,
      'Cada alternativa en ' + route.title + ' debe tener fotografía, título y descripción.');
  }
  const output = generateItinerary(selections, [...chosen, byId('3'), byId('12')], route.slug);
  assert.equal(output.items.length, chosen.length, 'La ruta respeta sus alternativas y deduplica.');
  assert.ok(output.items.every(i => allowed.has(i.experience.slug)), 'El itinerario no mezcla rutas.');
  // Misma fuente editorial del explorador al paso 2 y al itinerario final.
  for (const item of output.items) {
    const source = chosen.find(e => e.id === item.experience.id);
    assert.equal(item.experience.imageUrl, source.imageUrl,
      'Fotografía inalterada en todo el recorrido: ' + route.title);
    assert.equal(item.experience.title, source.title,
      'Título inalterado en todo el recorrido: ' + route.title);
  }
}

// Selección libre de categorías mixtas: la elección explícita prevalece.
const generic = generateItinerary(selections, staleSelected, null);
assert.deepEqual(generic.items.map(i => i.experience.id), ['3', '4', '12'],
  'El plan libre conserva las experiencias elegidas en sus categorías.');
assert.deepEqual(generic.items.map(i => i.experience.title),
  ['Cocina de herencia alemana', 'Café de origen', 'Mesa de sabores tradicionales'],
  'Las selecciones se reconcilian con el catálogo vigente, no nombres antiguos.');

// Sin selección explícita, la recomendación respeta los intereses del grupo.
const recommended = generateItinerary(selections, [], null);
assert.ok(recommended.items.length > 0, 'Recomendación por interés disponible.');
assert.ok(recommended.items.every(i => i.experience.category === 'café y postres'),
  'Sin selección explícita no se mezclan intereses ajenos.');

const planCode = read('lib/plan-context.tsx');
assert.match(planCode, /STORAGE_KEY = 'viaja-plan-v2'/, 'El caché anterior debe quedar aislado.');
assert.match(planCode, /const validItinerary =/, 'Revalidar itinerarios guardados.');
assert.match(planCode, /case 'START_FREE_PLAN':/, 'Continuar desde selección libre sin borrar experiencias.');
assert.match(exploreSource, /Continuar al planificador/, 'El explorador debe mostrar el siguiente paso.');
assert.match(exploreSource, /selectedInView\.length > 0/, 'El CTA aparece tras la primera elección.');
assert.match(plannerSource, /state\.selectedExperiences\.length > 0/, 'El segundo paso muestra las experiencias ya elegidas.');
assert.match(plannerSource, /Sólo aparecerán estas experiencias/, 'Confirmar qué incluye el itinerario.');
assert.match(read('lib/types.ts'), /START_FREE_PLAN/, 'La acción existe en el contrato del plan.');
assert.match(plannerSource, /generateItinerary\(selections, state\.selectedExperiences, state\.selectedRouteSlug\)/);

process.stdout.write('VIAJA · 3 rutas aisladas y selección libre mixta; persistencia, horario y CTA: OK\n');


// Reproducir el recorrido de selección usando el reducer REAL del componente.
// No basta con una captura o comprobar la presencia de un botón en el código.
const stateMachine = loadTypeScript('lib/plan-context.tsx', {
  react: { createContext: () => ({}) },
  'react/jsx-runtime': { jsx: () => null, jsxs: () => null },
  '@/lib/mock/experiences': exModule,
  '@/lib/mock/routes': routesModule,
});
const { planReducer, initialState } = stateMachine;
assert.equal(typeof planReducer, 'function', 'Debe poder probarse el reducer real.');
const dispatch = (state, type, payload) => planReducer(state, payload === undefined ? { type } : { type, payload });

let freeState = dispatch(initialState, 'ADD_EXPERIENCE', byId('4'));
freeState = dispatch(freeState, 'ADD_EXPERIENCE', byId('3'));
assert.equal(freeState.selectedExperiences.length, 2, 'Dos clics + Mi plan añaden dos experiencias.');
freeState = dispatch(freeState, 'START_FREE_PLAN');
assert.equal(freeState.selectedRouteSlug, null, 'Continuar desde catálogo libre elimina el contexto de ruta anterior.');
assert.deepEqual(freeState.selectedExperiences.map(e => e.id), ['4','3'], 'Continuar no borra la selección libre.');
freeState = dispatch(freeState, 'REMOVE_EXPERIENCE', '3');
assert.deepEqual(freeState.selectedExperiences.map(e => e.id), ['4'], 'Quitar elimina únicamente esa experiencia.');
const freeResult = generateItinerary(selections, freeState.selectedExperiences, freeState.selectedRouteSlug);
assert.deepEqual(freeResult.items.map(i => i.experience.title), ['Café de origen'], 'Generar incluye exactamente lo escogido.');

let routeState = dispatch(initialState, 'ADD_EXPERIENCE', byId('3'));
routeState = dispatch(routeState, 'ADD_EXPERIENCE', byId('4'));
routeState = dispatch(routeState, 'START_ROUTE', { slug: cafeRoute.slug, experienceSlugs: cafeRoute.experienceSlugs });
assert.equal(routeState.selectedRouteSlug, cafeRoute.slug, 'La ruta queda fijada.');
assert.deepEqual(routeState.selectedExperiences.map(e => e.id), [],
  'Iniciar una ruta debe limpiar TODAS las elecciones anteriores, incluidas las compartidas.');
routeState = dispatch(routeState, 'ADD_EXPERIENCE', byId('4'));
routeState = dispatch(routeState, 'ADD_EXPERIENCE', byId('10'));
routeState = dispatch(routeState, 'PREPARE_ROUTE_PLAN', {
  slug: cafeRoute.slug, experienceSlugs: cafeRoute.experienceSlugs,
});
const routeResult = generateItinerary(selections, routeState.selectedExperiences, routeState.selectedRouteSlug);
assert.deepEqual(routeResult.items.map(i => i.experience.id), ['4','10'],
  'Continuar la misma ruta conserva café y panadería elegidos ahora.');
assert.equal(routeResult.items[0].time, '08:00', 'Se mantiene el horario seleccionado.');


// Regresión reportada por el fundador: café → finalizar → familia / tradicional.
// Se prueba el reducer REAL; las coincidencias entre rutas no arrastran selección.
const familyRoute = currentRoutes.find(r => r.slug === 'en-familia');
const traditionalRoute = currentRoutes.find(r => r.slug === 'comida-tipica');
let visit = dispatch(initialState, 'START_ROUTE', { slug: cafeRoute.slug, experienceSlugs: cafeRoute.experienceSlugs });
visit = dispatch(visit, 'SET_DATE', '2026-12-19');
visit = dispatch(visit, 'SET_TIME_OF_DAY', 'mañana');
visit = dispatch(visit, 'ADD_EXPERIENCE', byId('4'));
visit = dispatch(visit, 'ADD_EXPERIENCE', byId('14'));
visit = dispatch(visit, 'PREPARE_ROUTE_PLAN', { slug: cafeRoute.slug, experienceSlugs: cafeRoute.experienceSlugs });
let cafeDone = generateItinerary(visit.selections, visit.selectedExperiences, visit.selectedRouteSlug);
visit = dispatch(visit, 'SET_ITINERARY', cafeDone);
assert.equal(visit.itinerary.items.length, 2);
const cafeItineraryId = visit.itinerary.id;
visit = dispatch(visit, 'START_ROUTE', { slug: familyRoute.slug, experienceSlugs: familyRoute.experienceSlugs });
assert.equal(visit.selectedRouteSlug, familyRoute.slug);
assert.equal(visit.selectedExperiences.length, 0, 'Familia comienza sin café ni strudel del recorrido anterior.');
assert.equal(visit.itinerary, null, 'El itinerario Café anterior desaparece al entrar en Familia.');
assert.equal(visit.savedAt, null);
assert.equal(visit.selections.date, null, 'No heredar fecha anterior de Café.');
assert.equal(visit.selections.timeOfDay, null, 'No heredar horario anterior de Café.');
visit = dispatch(visit, 'ADD_EXPERIENCE', currentExperiences.find(e => e.slug === familyRoute.experienceSlugs[0]));
visit = dispatch(visit, 'PREPARE_ROUTE_PLAN', { slug: familyRoute.slug, experienceSlugs: familyRoute.experienceSlugs });
let familyDone = generateItinerary(selections, visit.selectedExperiences, visit.selectedRouteSlug);
assert.equal(familyDone.items.length, 1);
assert.ok(familyDone.items.every(item => familyRoute.experienceSlugs.includes(item.experience.slug)));
visit = dispatch(visit, 'SET_ITINERARY', familyDone);
assert.notEqual(visit.itinerary.id, cafeItineraryId, 'Cada plan tiene identidad propia.');
visit = dispatch(visit, 'START_ROUTE', { slug: traditionalRoute.slug, experienceSlugs: traditionalRoute.experienceSlugs });
assert.equal(visit.selectedExperiences.length, 0, 'Tradicional nunca hereda la selección de Familia.');
assert.equal(visit.itinerary, null, 'Tradicional no muestra el último resultado de Familia.');
// Un enlace antiguo/directo debe abrir la ruta, y continuar conserva sólo la elección de esa misma ruta.
let legacy = dispatch(initialState, 'ADD_EXPERIENCE', byId('3'));
legacy = dispatch(legacy, 'PREPARE_ROUTE_PLAN', { slug: familyRoute.slug, experienceSlugs: familyRoute.experienceSlugs });
assert.equal(legacy.selectedExperiences.length, 0,
  'Acceso a otra ruta desde un estado viejo no puede transportar selección.');
const reloaded = JSON.parse(JSON.stringify(dispatch(visit, 'ADD_EXPERIENCE', byId('6'))));
assert.equal(reloaded.selectedRouteSlug, traditionalRoute.slug,
  'El contexto de ruta sobrevive a una recarga serializada.');
assert.equal(reloaded.itinerary, null);
assert.ok(routeCardCode.includes("onClick={() => dispatch({") && routeCardCode.includes("type: 'START_ROUTE'"),
  'La tarjeta cambia el contexto de inmediato, antes de navegar al enlace.');
assert.ok(exploreSource.includes('state.selectedRouteSlug !== selectedRoute.slug || state.itinerary') &&
  exploreSource.includes("type: 'START_ROUTE'"),
  'Enlace directo/legado reinicia una ruta anterior o un itinerario completado.');
assert.ok(exploreSource.includes("type: 'PREPARE_ROUTE_PLAN'"),
  'Planificar dentro de la misma ruta no debe borrar las nuevas elecciones.');
process.stdout.write('VIAJA · regresión crítica Café → Familia → Tradicional, guardado y enlaces: OK\\n');


const bySlug = (slug) => currentExperiences.find(e => e.slug === slug);
assert.deepEqual(cafeRoute.experienceSlugs, [
  'cafe-de-montana', 'strudel-de-manzana', 'panaderia-herencia-alemana', 'selva-negra-tradicion',
], 'Café + Bakery sigue exactamente como fue aprobada.');
assert.deepEqual(traditionalRoute.experienceSlugs, [
  'charcuteria-coloniera', 'bratwurst-tradicional', 'cocina-herencia-alemana',
  'mesa-sabores-tradicionales', 'maridajes-de-malta', 'cultura-cervecera-montana',
], 'La cocina tradicional reutiliza sus seis experiencias originales.');
assert.deepEqual(familyRoute.experienceSlugs, [
  'mercado-productos-locales', 'fresas-de-montana', 'conservas-de-montana',
  'chocolate-artesanal', 'strudel-de-manzana', 'mesa-para-compartir', 'paisajes-y-miradores',
], 'La ruta familiar reutiliza siete experiencias del catálogo, incluida la de Café.');
let shared = dispatch(initialState, 'START_ROUTE', { slug: cafeRoute.slug, experienceSlugs: cafeRoute.experienceSlugs });
shared = dispatch(shared, 'ADD_EXPERIENCE', bySlug('strudel-de-manzana'));
shared = dispatch(shared, 'START_ROUTE', { slug: familyRoute.slug, experienceSlugs: familyRoute.experienceSlugs });
assert.equal(shared.selectedExperiences.length, 0,
  'La experiencia compartida (strudel) NO se arrastra al abrir En familia.');
shared = dispatch(shared, 'ADD_EXPERIENCE', bySlug('strudel-de-manzana'));
shared = dispatch(shared, 'ADD_EXPERIENCE', bySlug('fresas-de-montana'));
shared = dispatch(shared, 'PREPARE_ROUTE_PLAN', { slug: familyRoute.slug, experienceSlugs: familyRoute.experienceSlugs });
assert.deepEqual(shared.selectedExperiences.map(e => e.slug), ['strudel-de-manzana','fresas-de-montana'],
  'Una vez elegidas en la ruta familiar, las dos experiencias sí se conservan al planificar.');
const familySharedItinerary = generateItinerary(selections, shared.selectedExperiences, shared.selectedRouteSlug);
assert.deepEqual(familySharedItinerary.items.map(i => i.experience.slug), ['strudel-de-manzana','fresas-de-montana']);
process.stdout.write('VIAJA · catálogo intacto, ruta Café intacta, Tradicional/Familia complementadas y reuso aislado: OK\\n');

process.stdout.write('VIAJA · Flujo real del estado + Mi plan → Continuar → Quitar → Generar, libre y ruta: OK\n');


// Auditoría final de funciones visibles en un demostrador comercial.
const calendar = loadTypeScript('lib/calendar.ts');
const december = { year: 2026, month: 11 };
assert.deepEqual(calendar.shiftCalendarMonth(december, 1), {year: 2027, month: 0},
  'El calendario avanza de diciembre a enero del siguiente año.');
assert.deepEqual(calendar.shiftCalendarMonth({year: 2027, month: 0}, -1), december,
  'El calendario retrocede de enero a diciembre.');
const referenceDay = new Date(2026, 11, 11, 13, 30, 0);
assert.ok(calendar.isPreviousMonthDisabled(december, referenceDay),
  'No se debe retroceder antes del mes presente.');
assert.ok(!calendar.isPreviousMonthDisabled({year: 2027, month: 0}, referenceDay),
  'Sí se puede retroceder desde un mes futuro.');
assert.ok(calendar.isCalendarDateInPast(2026, 11, 10, referenceDay),
  'Días anteriores quedan deshabilitados.');
assert.ok(!calendar.isCalendarDateInPast(2026, 11, 12, referenceDay),
  'El día siguiente sí está disponible.');
assert.ok(!calendar.isCalendarDateInPast(2027, 0, 10, referenceDay),
  'Se pueden elegir fechas en 2027.');
assert.match(plannerSource, /setSelectedMonth\(current => shiftCalendarMonth\(current, 1\)\)/,
  'El botón de mes siguiente debe activar la navegación.');
assert.match(plannerSource, /isCalendarDateInPast\(selectedMonth.year, selectedMonth.month, day, todayDate\)/,
  'Bloqueo de fecha comparando mes y año, no sólo el día.');


assert.match(itineraryPageSource, /const shareItinerary = async/,
  'Compartir tiene un mecanismo de salida.');
assert.match(itineraryPageSource, /navigator\.share\(/,
  'Se conserva compartir nativo.');
assert.match(itineraryPageSource, /navigator\.clipboard\.writeText\(summary\)/,
  'Existe alternativa para copiar el resumen.');
assert.doesNotMatch(itineraryPageSource, /url: window\.location\.href/,
  'No enviar URLs que dependen de datos locales de otro navegador.');
assert.doesNotMatch(itineraryPageSource, /onSwap=/,
  'No presentar botones para acciones inoperantes.');
assert.doesNotMatch(itineraryPageSource, /onViewLocation=/,
  'No prometer una ubicación real en perfiles que son conceptuales.');
assert.match(itineraryPageSource, /href="\/plan\?source=edit"/,
  'El usuario puede volver a editar su plan.');

process.stdout.write('VIAJA · Regresión de cierre: calendario futuro, compartir y acciones reales: OK\n');

// El flujo de ejemplo no debe prometer reservas ni respuesta efectiva por correo.
assert.match(plannerSource, /Solicitar cotización/, 'El CTA del plan solicita una cotización, no una reserva.');
assert.doesNotMatch(plannerSource, /Te contactaremos para confirmar/, 'No prometer contacto inexistente.');
assert.match(itineraryPageSource, /Solicitar cotización/, 'El CTA del itinerario conserva la misma denominación.');
const modalSource = read('components/ConfirmationModal.tsx');
assert.match(modalSource, /foodWhatsAppHref\(whatsappMessage\)/, 'El plan conserva el mismo canal asistido que las siete secciones.');
assert.match(modalSource, /no confirma disponibilidad, reserva ni cobro/);
assert.doesNotMatch(modalSource, /Te responderemos en pocas horas/, 'El formulario no envía correos reales.');
assert.match(modalSource, /No se ha enviado ninguna solicitud/, 'El resultado sigue informando claramente.');


// Enlaces breves para compartir sin hash de despliegue ni nueva página duplicada.
const coastShortcut = read('app/costa/page.tsx');
assert.match(coastShortcut, /export \{ default, metadata \} from '\.\.\/destinos\/costa-araguena\/page'/);
const metadataSource = read('app/layout.tsx');
const ogSource = read('app/api/og/route.tsx');
const coastalPage = read('app/destinos/costa-araguena/page.tsx');
assert.match(metadataSource, /shareImageUrl\("colonia"\)/);
assert.match(coastalPage, /shareImageUrl\('costa'\)/);
assert.match(metadataSource, /summary_large_image/);
assert.match(coastalPage, /summary_large_image/);
assert.match(ogSource, /"destino"\) === "costa"/);
assert.match(ogSource, /"strudel-manzana\.png"/);
assert.match(ogSource, /Cacao_Chuao_1\.jpg/);
assert.match(read('lib/share-metadata.ts'), /VERCEL_ENV === 'preview'/);
assert.match(ogSource, /routes\.find\(\(item\) => item\.slug === url\.searchParams\.get\("ruta"\)\)/, 'La imagen OG interpreta el slug de la ruta.');
assert.match(ogSource, /loadRoutePhoto\(route\.imageUrl\)/, 'La imagen de ruta debe corresponder a su fotografía.');
assert.match(metadataSource, /VIAJA \| Turismo gastronómico · Venezuela Auténtica/, 'Portada de VIAJA con nombre de plataforma.');

/**
 * G056 · Regresión del defecto reportado en el flujo real:
 * generar → ver resultado → elegir WhatsApp/correo → volver a Experiencias.
 * La versión previa sólo probaba cambio de ruta; nunca salida final.
 */
let completed = dispatch(initialState, 'START_ROUTE', {
  slug: cafeRoute.slug, experienceSlugs: cafeRoute.experienceSlugs,
});
completed = dispatch(completed, 'ADD_EXPERIENCE', byId('4'));
completed = dispatch(completed, 'ADD_EXPERIENCE', byId('14'));
completed = dispatch(completed, 'SET_DATE', '2026-12-20');
const completedItinerary = generateItinerary(selections, completed.selectedExperiences, completed.selectedRouteSlug);
completed = dispatch(completed, 'SET_ITINERARY', completedItinerary);
assert.equal(completed.itinerary.items.length, 2, 'El resumen debe existir antes de finalizar.');
const finished = dispatch(completed, 'CLEAR_PLAN');
assert.equal(finished.itinerary, null, 'Al finalizar no debe quedar el itinerario anterior.');
assert.equal(finished.selectedRouteSlug, null, 'Al finalizar se libera el contexto anterior.');
assert.deepEqual(finished.selectedExperiences, [], 'Al finalizar quedan cero tarjetas marcadas.');
assert.equal(finished.selections.date, null, 'La fecha anterior también se borra.');
assert.equal(finished.savedAt, null, 'El estado persistido no conserva resultados anteriores.');
const nextFamily = dispatch(finished, 'START_ROUTE', {
  slug: familyRoute.slug, experienceSlugs: familyRoute.experienceSlugs,
});
assert.equal(nextFamily.selectedExperiences.length, 0);
assert.equal(nextFamily.itinerary, null);
assert.equal(nextFamily.selectedRouteSlug, familyRoute.slug);
assert.match(exploreSource, /else if \(state\.itinerary\) \{\s*dispatch\(\{ type: 'CLEAR_PLAN' \}\)/,
  'Volver a Experiencias después de completar un itinerario debe reiniciar el plan.');
assert.match(exploreSource, /state\.selectedRouteSlug !== selectedRoute\.slug \|\| state\.itinerary/,
  'Volver por Atrás a la ruta original debe limpiar la selección terminada.');
assert.match(read('components\/layout\/Header.tsx'), /const leaveCompletedItinerary = \(\) => \{\s*if \(state\.itinerary\) dispatch\(\{ type: 'CLEAR_PLAN' \}\)/,
  'Navegar con la cabecera debe limpiar un itinerario ya terminado.');
assert.match(modalSource, /Finalizar recorrido y explorar otras experiencias/,
  'WhatsApp, correo y formulario deben ofrecer salida clara de la demostración.');
assert.match(plannerSource, /onFinish=\{\(\) => \{\s*dispatch\(\{ type: 'CLEAR_PLAN' \}\)/,
  'La vista final del plan debe reiniciar el estado al elegir Finalizar.');
assert.match(itineraryPageSource, /onFinish=\{\(\) => \{\s*dispatch\(\{ type: 'CLEAR_PLAN' \}\)/,
  'La vista de itinerario detallado también debe reiniciar al finalizar.');
const allFamilyChoices = familyRoute.experienceSlugs.map(slug => currentExperiences.find(e => e.slug === slug));
assert.equal(allFamilyChoices.length, 7);
assert.ok(allFamilyChoices.every(Boolean), 'Familia debe tener sus siete fichas reales del catálogo.');
const familyDirectPage = read('app/rutas/[slug]/page.tsx');
assert.match(familyDirectPage, /<ExploreRoute routeSlug=\{route\.slug\} \/>/,
  'El enlace de Familia debe resolver las siete experiencias desde su propio slug.');
process.stdout.write('VIAJA · CIERRE REAL WhatsApp/correo → Experiencias: cero selecciones, nuevas rutas limpias: OK\\n');


/** G056: las rutas son recorridos; los filtros son sólo categorías de descubrimiento. */
const filterLabels = read('components/FiltersBar.tsx');
const categoryLabels = read('lib/category-labels.ts');
const headerCode = read('components/layout/Header.tsx');
assert.match(homeCode, /Rutas gastronómicas · La Colonia Tovar/,
  'La portada presenta los recorridos como rutas gastronómicas.');
assert.match(homeCode, /routes\.map\(route => [`]/,
  'Las cantidades de experiencias deben provenir de los datos vigentes, no de textos fijos.');
assert.doesNotMatch(homeCode, /Cuatro etapas por recorrido/,
  'No repetir el conteo obsoleto de cuatro etapas para todas las rutas.');
assert.match(homeCode, /Explorar por categorías/,
  'La portada diferencia explícitamente el explorador por categorías.');
assert.match(exploreSource, /Rutas gastronómicas · Recorridos preparados/,
  'El catálogo ofrece las tres rutas preparadas como opción distinta.');
assert.match(exploreSource, /Explorar por categorías · Experiencias individuales/,
  'El catálogo distingue sus filtros de las rutas completas.');
assert.match(exploreSource, /routes\.map\(route => \(/,
  'El catálogo enlaza dinámicamente las tres rutas existentes.');
assert.match(exploreSource, /href=\{[`]\/rutas\/\$\{route\.slug\}[`]\}/,
  'Cada acceso desde el catálogo abre la página propia de la ruta.');
assert.match(filterLabels, /'café y postres', label: 'Café, pan y dulces'/,
  'El filtro del catálogo no debe suplantar el nombre de la ruta Café + Bakery.');
assert.match(filterLabels, /'familiar', label: 'Mercado local'/,
  'El filtro de una sola experiencia no se confunde con En familia.');
assert.match(categoryLabels, /'café y postres': 'Café, pan y dulces'/,
  'Las fichas no deben mostrar una categoría con nombre de ruta.');
const navDefinition = read('lib/viaja-navigation.ts');
assert.match(navDefinition, /label: 'Experiencias y rutas', href: '\/explore'/,
  'La cabecera agrupa categorías y rutas mediante el mismo catálogo.');
assert.match(headerCode, /viajaNavigation\(isCostaConcept\)/,
  'La cabecera utiliza navegación compartida y conserva contexto territorial.');
assert.match(homeCode, /viajaSections\.map/,
  'La portada y cabecera comparten los mismos siete accesos.');
assert.match(homeCode, /id="rutas"/,
  'Las tres rutas existentes conservan su acceso directo de portada.');
assert.match(plannerSource, /onFinish=\{\(\) => \{\s*dispatch\(\{ type: 'CLEAR_PLAN' \}\)/,
  'La distinción editorial no puede romper el cierre del itinerario.');
process.stdout.write('VIAJA · navegación: tres rutas visibles, filtros distintos, conteos dinámicos y motor intacto: OK\\n');


/** G056: una única URL canónica y tarjeta JPEG liviana para mensajería. */
const sharingSource = read('lib/share-metadata.ts');
assert.match(sharingSource, /publicSiteUrl = 'https:\/\/viaja-venezuela\.vercel\.app'/,
  'La URL canónica no debe llevar al dominio viejo o a un hash de despliegue.');
assert.match(sharingSource, /&v=8/,
  'Las tarjetas optimizadas deben tener un nuevo identificador de caché.');
assert.match(ogSource, /import sharp from "sharp"/,
  'El endpoint OpenGraph necesita compresión JPEG.');
assert.match(ogSource, /\.jpeg\(\{ quality: 76, chromaSubsampling: "4:2:0" \}\)/,
  'La imagen compartida conserva el diseño y se comprime en JPEG.');
assert.match(ogSource, /"Content-Type": "image\/jpeg"/,
  'El servidor declara el tipo real de la imagen.');
for (const f of ['app/layout.tsx', 'app/explore/page.tsx', 'app/rutas/[slug]/page.tsx',
  'app/destinos/costa-araguena/page.tsx']) {
  assert.match(read(f), /type: ['"]image\/jpeg['"]/,
    'Todos los metadatos OG deben declarar el mismo formato JPEG: ' + f);
}
assert.match(ogSource, /"strudel-manzana\.png"/,
  'Las fotos editoriales de las tarjetas se conservan sin reemplazos.');
process.stdout.write('VIAJA · WhatsApp: alias y canonical único, JPEG optimizado, OG coherente: OK\\n');


/** G056: un CTA, dos entradas, experiencias primero, datos de visita después. */
const planUI = read('app/plan/page.tsx');
const headerUI = read('components/layout/Header.tsx');
assert.match(planUI, /function PlanFlow\(\)/);
assert.match(planUI, /source !== 'route' && source !== 'selection' && source !== 'edit'/);
assert.match(planUI, /Elegir una ruta gastronómica/);
assert.match(planUI, /Crear mi propio recorrido/);
assert.match(planUI, /stepLabels = \['Experiencias', 'Fecha, horario y personas'/);
assert.match(planUI, /Step 1: Experiences & interests/);
assert.match(planUI, /Step 2: Date, time & group/);
assert.match(planUI, /needsRecommendationOptions \? goToStep\(3\) : handleGenerateItinerary\(\)/);
assert.match(planUI, /step === 3 && needsRecommendationOptions && !showResult/);
assert.doesNotMatch(headerUI, /label: 'Planificar', href: '\/plan'/);
assert.match(headerUI, /Crear mi recorrido/);
assert.match(read('app/page.tsx'), /Crear mi recorrido →/);
assert.match(exploreSource, /router\.push\('\/plan\?source=selection'\)/);
assert.match(exploreSource, /router\.push\('\/plan\?source=route'\)/);
assert.match(read('app/x/[slug]/page.tsx'), /href="\/plan\?source=selection"/);
assert.match(itineraryPageSource, /href="\/plan\?source=edit"/);
assert.match(planUI, /onFinish=\{\(\) => \{\s*dispatch\(\{ type: 'CLEAR_PLAN' \}\)/);
process.stdout.write('VIAJA · UX: rutas o selección libre, experiencias primero, sin CTA redundantes: OK\\n');

assert.match(planUI, /\(source === 'route' \|\| source === 'selection'\) && state\.selectedExperiences\.length > 0 \? 2 : 1/,
  'Si el visitante ya eligió experiencias, el plan salta directo a fecha y horario; no vuelve a pedir las mismas.');
assert.match(planUI, />Crear mi recorrido<\/h1>/, 'La portada del plan debe usar el nombre de la única acción.');
process.stdout.write('VIAJA · UX: evitar selección repetida cuando la ruta ya fue elegida: OK\\n');

const nextConfigSource = read('next.config.ts');
assert.match(nextConfigSource, /type: "host", value: "viaja-gastro\.vercel\.app"/,
  'El alias anterior conserva redirección por hostname y no se pierde en un despliegue.');
assert.match(nextConfigSource, /destination: "https:\/\/viaja-venezuela\.vercel\.app\/:path\*"/,
  'La redirección conserva los enlaces de rutas, experiencias y parámetros.');
assert.match(nextConfigSource, /permanent: true/, 'Redirección editorial estable y permanente.');
process.stdout.write('VIAJA · enlace antiguo redirige de forma permanente y conserva rutas: OK\\n');

process.stdout.write('VIAJA · enlace /costa y metadatos sociales por destino: OK\n');

// Precisión comercial: compartir hipótesis de precio sin convertirlas en tarifa.
const foodPrecision = read('lib/mock/food-directory.ts');
assert.match(foodPrecision,/US\$ 9,99/);
assert.match(foodPrecision,/Precio objetivo de demostración/);
assert.match(foodPrecision,/Precio objetivo consultado:/);
for (const path of ['app/page.tsx','app/explore/FoodDirectory.tsx','app/explore/ProgramDirectory.tsx','app/explore/PromotionDirectory.tsx']) {
  const source=read(path);assert.match(source,/zoowaReference\.amount/);assert.match(source,/zoowaReference\.status/);
}
assert.match(homeCode,/US\$ 100/);assert.match(homeCode,/US\$ 90/);assert.match(homeCode,/US\$ 10/);assert.match(homeCode,/Simulación aritmética/);
const photoPrecision=read('lib/editorial-media.ts');
for (const f of ['transporte-minibus','transporte-mulas','transporte-pittier','colonia-portada','cocina-litoral']) {
  assert.ok(photoPrecision.includes('/images/editorial/'+f+'.webp'));
}
process.stdout.write('VIAJA · precisión precio-valor, economía demostrativa y activos con procedencia: OK\n');
