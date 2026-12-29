// Donde comer: establecimientos y ofertas son entidades distintas.
// Cada oferta pertenece a un establecimiento y, opcionalmente, a una edición.
// Estos registros son demostrativos, no establecimientos ni reservas confirmadas.
export const foodDestinations = [
  { id: 'colonia', name: 'Colonia Tovar' },
  { id: 'costa', name: 'Montaña, Cacao y Mar' },
] as const;
export type FoodNode = typeof foodDestinations[number]['id'];
// Hipótesis comercial para la edición de muestra: no es una tarifa ni se cobra.
export const zoowaReference = {
  amount: 'US$ 9,99',
  unit: 'por persona',
  status: 'Precio objetivo de demostración · por acordar',
  includes: 'Café, pan artesanal, queso, mantequilla o conserva y un dulce de tradición.',
  condition: 'Composición mínima propuesta y precio común sujetos a acuerdo con los establecimientos de VIAJACon.',
} as const;
export const foodOffers = [
  { id: 'menu-viajacon', title: 'Menús VIAJACon', pricing: 'Precio fijo por menú, por acordar', node: 'colonia' },
  { id: 'zoowa-kaffee', title: 'Zoowa Kaffee · Merienda tradicional', pricing: 'Merienda a precio fijo común, por acordar', node: 'colonia' },
  { id: 'cafe-bakery-origen', title: 'Café, Bakery y productos de origen', pricing: 'Precio y oferta por confirmar', node: 'colonia' },
  { id: 'menus-litoral', title: 'Menús del litoral', pricing: 'Precio fijo por menú, por acordar', node: 'costa' },
  { id: 'cacao-origen', title: 'Cacao y sabores de origen', pricing: 'Precio y oferta por confirmar', node: 'costa' },
  { id: 'consumo', title: 'Carta habitual', pricing: 'Según condiciones del prestador, por confirmar', node: null },
] as const;
export type FoodOfferId = typeof foodOffers[number]['id'];
export type ProviderOffer = { id: FoodOfferId; edition?: string; description: string };
export type FoodProvider = {
  id: string; name: string; node: FoodNode; kind: 'Restaurante' | 'Cafetería' | 'Panadería' | 'Productor';
  description: string; photoExperience: string; offers: ProviderOffer[]; status: 'demo';
};
export const foodProviders: FoodProvider[] = [
  { id: 'colonia-restaurante-demo', name: 'Restaurante de muestra', node: 'colonia', kind: 'Restaurante', description: 'Cocina de identidad coloniera, menús de edición y servicio de mesa.', photoExperience: 'cocina-herencia-alemana', status: 'demo', offers: [
    { id: 'menu-viajacon', edition: 'colonia-demo', description: 'Menú de edición especial; platos, bebida, precio y horarios por acordar.' },
    { id: 'zoowa-kaffee', edition: 'colonia-demo', description: 'Merienda de identidad y hospitalidad; composición y precio común por acordar.' },
    { id: 'consumo', description: 'Solicitud de mesa para consumo habitual, independiente de la temporada.' },
  ] },
  { id: 'colonia-cafeteria-demo', name: 'Cafetería de muestra', node: 'colonia', kind: 'Cafetería', description: 'Café de origen, productos de obrador y meriendas de montaña.', photoExperience: 'cafe-de-montana', status: 'demo', offers: [
    { id: 'zoowa-kaffee', edition: 'colonia-demo', description: 'Merienda de café y productos de obrador; precio fijo común por acordar.' },
    { id: 'cafe-bakery-origen', edition: 'colonia-demo', description: 'Especialidades de café y panadería durante la edición.' },
    { id: 'consumo', description: 'Solicitud de mesa para consumo habitual, independiente de la temporada.' },
  ] },
  { id: 'colonia-panaderia-demo', name: 'Panadería de muestra', node: 'colonia', kind: 'Panadería', description: 'Tradición del horno, strudel y productos artesanales.', photoExperience: 'strudel-de-manzana', status: 'demo', offers: [
    { id: 'cafe-bakery-origen', edition: 'colonia-demo', description: 'Productos de obrador e identidad para conocer o consumir; condiciones por confirmar.' },
    { id: 'consumo', description: 'Solicitud de productos para consumo habitual; disponibilidad por confirmar.' },
  ] },
  { id: 'costa-cocina-demo', name: 'Cocina del litoral de muestra', node: 'costa', kind: 'Restaurante', description: 'Propuesta de cocina de identidad costera; posible incorporación futura.', photoExperience: '', status: 'demo', offers: [
    { id: 'menus-litoral', edition: 'costa-demo', description: 'Menú de identidad del litoral; platos, precio y condiciones por acordar.' },
    { id: 'consumo', description: 'Solicitud de mesa independiente de una futura edición.' },
  ] },
  { id: 'costa-cacao-demo', name: 'Productor de cacao de muestra', node: 'costa', kind: 'Productor', description: 'Productos de origen y elaboración de cacao; posible incorporación futura.', photoExperience: 'chocolate-artesanal', status: 'demo', offers: [
    { id: 'cacao-origen', edition: 'costa-demo', description: 'Productos y degustaciones de cacao; condiciones por confirmar.' },
    { id: 'consumo', description: 'Solicitud de productos independientemente de una futura edición.' },
  ] },
];

// Las promociones de temporada remiten a servicios ya existentes.
// Referencia validada por nodo, edición y servicio para no atribuir beneficios ajenos.
export const promotionCatalog = [
  {id:'colonia-saborea-mas',node:'colonia',kind:'gastronomia',title:'Saborea más',section:'comer',targets:['menu-viajacon','zoowa-kaffee']},
  {id:'colonia-quedate-y-explora',node:'colonia',kind:'estancias',title:'Quédate y explora',section:'alojamiento',targets:['escapada-de-identidad']},
  {id:'colonia-descubre-el-destino',node:'colonia',kind:'atracciones',title:'Descubre el destino',section:'programacion',targets:['del-mercado-a-la-mesa','el-oficio-del-horno']},
  {id:'costa-saborea-mas',node:'costa',kind:'gastronomia',title:'Saborea más',section:'comer',targets:['menus-litoral','cacao-origen']},
  {id:'costa-quedate-y-explora',node:'costa',kind:'estancias',title:'Quédate y explora',section:'alojamiento',targets:['escapada-de-identidad']},
  {id:'costa-descubre-el-destino',node:'costa',kind:'atracciones',title:'Descubre el destino',section:'programacion',targets:['cacao-origen-oficio','encuentro-montana-mar']},
  {id:'colonia-estancia-todo-el-ano',node:'colonia',kind:'estancias',title:'Escapada de montaña a tu medida',section:'alojamiento',targets:['estancia']},
  {id:'costa-estancia-todo-el-ano',node:'costa',kind:'estancias',title:'Escapada de cacao y mar a tu medida',section:'alojamiento',targets:['estancia']},
] as const;
export function promotionEdition(p:typeof promotionCatalog[number]){return p.id.endsWith('-todo-el-ano')?undefined:p.node+'-demo';}
export function promotionReference(id:string|undefined,node:FoodNode,section:string,target:string,edition?:string){
  const promotion=promotionCatalog.find(p=>p.id===id&&p.node===node&&p.section===section&&(p.targets as readonly string[]).includes(target)&&edition===promotionEdition(p));
  return promotion ? promotion.title+' ('+promotion.id+') · beneficio por acordar' : undefined;
}
export function promotionRequestLine(id:string|undefined,node:FoodNode,section:string,target:string,edition?:string){
  const reference=promotionReference(id,node,section,target,edition);
  return reference ? ['Promoción consultada: '+reference] : [];
}

export type FoodSelection = { nodo?: string; oferta?: string; prestador?: string; origen?: string; edicion?: string; promocion?: string };
export function foodHref(s: FoodSelection = {}) {
  const p = new URLSearchParams({ seccion: 'comer' });
  for (const id of ['nodo', 'oferta', 'prestador', 'origen', 'edicion', 'promocion'] as const) {
    if (s[id] && s[id] !== 'all') p.set(id, s[id]!);
  }
  return '/explore?' + p.toString();
}
export function selectedProviders({nodo, oferta, edicion}: FoodSelection) {
  return foodProviders.filter(p => (!nodo || nodo === 'all' || p.node === nodo) && p.offers.some(o =>
    (!oferta || oferta === 'all' || o.id === oferta) && (!edicion || o.edition === edicion)));
}
export function foodOffer(provider: FoodProvider, offerId?: string) {
  return provider.offers.find(offer => offer.id === offerId);
}
export function foodOfferDefinition(id: FoodOfferId) {
  return foodOffers.find(o => o.id === id)!;
}
export function foodNodeName(node: FoodNode) {
  return foodDestinations.find(n => n.id === node)!.name;
}
export type FoodRequest = { fecha: string; hora: string; personas: string; notas: string };
export function validateFoodRequest(r: FoodRequest) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.fecha)) return 'Selecciona una fecha.';
  if (!Number.isInteger(Number(r.personas)) || Number(r.personas) < 1 || Number(r.personas) > 200) return 'Indica un número de personas entre 1 y 200.';
  return '';
}
export function foodRequestText(provider: FoodProvider, offer: ProviderOffer, request: FoodRequest, source?: string, promotion?: string) {
  return [
    '¡Hola! Me gustaría confirmar disponibilidad a través de VIAJA.', '',
    'Destino: ' + foodNodeName(provider.node),
    'Establecimiento: ' + provider.name,
    'Oferta: ' + foodOfferDefinition(offer.id).title,
    ...(offer.id === 'zoowa-kaffee' ? ['Precio objetivo consultado: '+zoowaReference.amount+' '+zoowaReference.unit+' (referencia de demostración; por confirmar).'] : []),
    ...promotionRequestLine(promotion,provider.node,'comer',offer.id,offer.edition),
    ...(offer.edition ? ['Edición de muestra: ' + offer.edition] : []),
    ...(source === 'viajacon' ? ['Origen de la solicitud: VIAJACon Venezuela'] : []),
    '📅 Fecha: ' + request.fecha,
    ...(request.hora ? ['Hora: ' + request.hora] : []),
    '👥 Personas: ' + request.personas,
    ...(request.notas.trim() ? ['Comentarios: ' + request.notas.trim()] : []),
    '', 'Solicitud de prueba: no confirma reserva ni precio.',
  ].join('\n');
}

// Mismo canal de contacto público que VIAJA utiliza en su pie de página.
// Enviar el mensaje siempre es una decisión del usuario en WhatsApp.
export function foodWhatsAppHref(message: string) {
  return 'https://wa.me/573019900983?text=' + encodeURIComponent(message);
}
export const foodBusinessContactHref = foodWhatsAppHref('Hola Rei, tengo un establecimiento y quisiera conocer cómo participar en VIAJACon y comercializar mi oferta en VIAJA.');
