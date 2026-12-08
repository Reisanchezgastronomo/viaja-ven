import type { Category, Experience, Itinerary, PlanSelections } from '@/lib/types';

// Una ficha por interlocutor. La página, la imagen social, el planificador y el contacto son comunes.
// Los datos de la ruta son hipótesis: no publicar como alianzas ni aceptar reservas.
export type AnchorProposal = {
 slug: string; company: string; node: string; segment: string; headline: string;
 context: string; promise: string; routeTitle: string; artwork: string;
 benefits: { title: string; detail: string }[];
 stops: { title: string; detail: string; minutes: number; category: Category }[];
 source: { label: string; url: string }; website: string;
 logo?: string;
};
const proposals: AnchorProposal[] = [{
 slug: 'charcuteria-tovar',
 company: 'Charcutería Tovar',
 node: 'Colonia Tovar',
 segment: 'Charcutería · identidad y origen',
 headline: 'Tu marca, protagonista de un destino de valor.',
 context: 'La tradición de los embutidos de origen alemán de Charcutería Tovar y su presencia en el mercado nacional son el punto de partida de esta propuesta.',
 promise: 'Convertir la identidad de tu marca en una experiencia que conecte productos, personas y territorio, con oportunidades de venta y posicionamiento más allá de la visita.',
 routeTitle: 'Del origen a la mesa',
 artwork: '/images/identidad/charcuteria.webp',
 benefits: [
  { title: 'Más oportunidades de venta', detail: 'Degustaciones, selecciones de productos y compras vinculadas a la experiencia.' },
  { title: 'Marketing de identidad', detail: 'Una narrativa de marca que pueda llegar también a consumidores de todo el país, sin depender de que visiten la Colonia.' },
  { title: 'Protagonismo territorial', detail: 'Una experiencia con tu empresa como punto de partida y llegada, articulando otros actores del nodo.' },
 ],
 stops: [
  { title: 'Charcutería Tovar · Bienvenida', detail: 'Conocer la identidad de la marca y la tradición de sus productos. Formato y espacio por acordar.', minutes: 25, category: 'Charcutería artesanal' },
  { title: 'Origen y territorio', detail: 'Relacionar ingredientes, oficios y cultura local mediante un actor del clúster por seleccionar.', minutes: 35, category: 'Agricultura e identidad productiva' },
  { title: 'Sabores complementarios', detail: 'Una degustación articulada con panadería u otro productor del nodo, por definir.', minutes: 35, category: 'Bakery artesanal local' },
  { title: 'Charcutería Tovar · Regreso a la marca', detail: 'Selección y posible compra de productos; continuidad de la relación con el consumidor.', minutes: 25, category: 'Charcutería artesanal' },
 ],
 source: { label: 'Historia de la empresa', url: 'https://charcuteriatovar.com.ve/comp/' },
 website: 'https://charcuteriatovar.com.ve/productos/',
}, {
 slug: 'latino-aleman',
 company: 'Latino Alemán',
 node: 'Colonia Tovar',
 segment: 'Café + bakery · operación delegada y ancla potencial',
 headline: 'De un espacio disponible a una operación que genere valor.',
 context: 'Latino Alemán tiene antecedente público como restaurante del sector Carrillo. Se evalúa generar ingresos y autonomía económica con una operación simplificada, conservando las alternativas de la propiedad: actividad propia, venta o futuro proyecto hotelero; sin prometer valoración ni financiación.',
 promise: 'Explorar una operación café + bakery simple y rentable, dirigida profesionalmente sin arrendar el inmueble. Puede financiarse mediante acuerdos según los recursos disponibles; el negocio ancla VIAJA es una posibilidad posterior, no una obligación.',
 routeTitle: 'Del café al nodo gastronómico',
 artwork: '/images/identidad/bakery.webp',
 benefits: [
  { title: 'Un modelo operativo medible', detail: 'Menú reducido, fichas, productividad, servicio, ventas netas, contribución y caja, con responsables definidos.' },
  { title: 'Propiedad sin gestión cotidiana', detail: 'La propiedad conserva sus activos e identidad; la dirección profesional se negocia por contrato, recursos y autoridad.' },
  { title: 'Ancla sólo después de validar', detail: 'El punto físico puede apoyar experiencias, relaciones y comercialización VIAJA cuando exista una operación viable y acuerdos legítimos.' },
 ],
 stops: [
  { title: 'Café y panadería · primer contacto', detail: 'Posible degustación y venta propia en un formato inicial que requiere validación operativa.', minutes: 25, category: 'Café de origen y cultura cafetera' },
  { title: 'Producto y territorio', detail: 'Interpretación de café y panificación junto a productores autorizados, por confirmar.', minutes: 30, category: 'Bakery artesanal local' },
  { title: 'Experiencia de autor', detail: 'Actividad demostrativa con cupo y operación por definir, sin reservas disponibles.', minutes: 35, category: 'Café de origen y cultura cafetera' },
  { title: 'Regreso al punto ancla', detail: 'Selección de productos y continuidad comercial voluntaria, sólo tras acuerdo.', minutes: 20, category: 'Bakery artesanal local' },
 ],
 source: { label: 'Antecedente público del restaurante', url: 'https://infoguia.com/is.asp?ciud=97&clte=99648261&emp=latino-aleman-colonia-tovar' },
 website: 'https://infoguia.com/is.asp?ciud=97&clte=99648261&emp=latino-aleman-colonia-tovar',
}];
export function getAnchorProposal(slug: string | null | undefined) {
 return proposals.find(p => p.slug === slug);
}
export function anchorPath(p: AnchorProposal) { return '/con/' + p.slug; }
export function anchorMessage(p: AnchorProposal) {
 return 'Hola, Rei. Vi la propuesta demostrativa VIAJA con ' + p.company + ' (' + p.node + '). Me interesa conversar sobre la oportunidad de empresa ancla. Referencia: VIAJA-ANCLA-' + p.slug + '.';
}
export function proposalExperiences(p: AnchorProposal): Experience[] {
 return p.stops.map((s,i)=>({
  id: p.slug+'-'+(i+1), slug:p.slug+'-'+(i+1), title:s.title, category:s.category,
  tags:[p.segment], durationMinutes:s.minutes, locationName:p.node+' · punto demostrativo por acordar',
  priceTier:'medio', imageUrl:p.artwork, description:s.detail, shortDescription:s.detail,
  includes:[], idealFor:[], rating:0, reviewCount:0,
 }));
}
export function generateAnchorItinerary(p: AnchorProposal, selections: PlanSelections): Itinerary {
 const start = { mañana: 480, mediodía: 660, tarde: 840 };
 let minute = start[selections.timeOfDay || 'mañana'];
 const buffer = selections.pace === 'relajado' ? 30 : selections.pace === 'intenso' ? 15 : 20;
 const experiences = proposalExperiences(p);
 const items = experiences.map((experience,i)=>{
  const time = String(Math.floor(minute/60)).padStart(2,'0')+':'+String(minute%60).padStart(2,'0');
  minute+=experience.durationMinutes+buffer;
  return {id:'item-'+(i+1),time,experience,notes:'Demostración; condiciones por acordar'};
 });
 return {
  id:'itin-'+Date.now(), proposalSlug:p.slug, date:selections.date || new Date().toISOString().slice(0,10),
  groupSize:selections.groupSize, pace:selections.pace||'balanceado', budget:selections.budget||'medio',
  items,totalDuration:experiences.reduce((s,e)=>s+e.durationMinutes,0)+(items.length-1)*buffer,
 };
}
