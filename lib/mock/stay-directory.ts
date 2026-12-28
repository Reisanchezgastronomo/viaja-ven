// Alojamiento: prestadores de muestra, ofertas permanentes y propuestas de edición.
import {foodDestinations, foodNodeName, foodWhatsAppHref, promotionRequestLine, type FoodNode} from './food-directory';

export const stayDestinations=foodDestinations;
export const stayKinds=[{id:'hotel',label:'Hoteles'},{id:'posada',label:'Posadas'},{id:'cabana',label:'Cabañas'}] as const;
type StayKind=typeof stayKinds[number]['id'];
export const stayOffers=[
  {id:'estancia',title:'Solo alojamiento',description:'Consulta una estancia en cualquier época del año, independiente de VIAJACon.'},
  {id:'quedate-a-disfrutar',title:'Quédate a disfrutar',description:'Propuesta de alojamiento vinculada a la temporada VIAJACon. Condiciones y tarifa por acordar.'},
  {id:'escapada-de-identidad',title:'Escapada de identidad',description:'Alojamiento y propuestas de turismo gastronómico: menús, recorridos o actividades. Inclusiones y tarifa por acordar.'},
] as const;
export type StayOfferId=typeof stayOffers[number]['id'];
export type StayOffer={id:StayOfferId;edition?:string};
export type StayProvider={id:string;name:string;node:FoodNode;kind:StayKind;description:string;offers:StayOffer[];status:'demo'};
function offers(node:FoodNode):StayOffer[]{return [{id:'estancia'},{id:'quedate-a-disfrutar',edition:node+'-demo'},{id:'escapada-de-identidad',edition:node+'-demo'}]}
export const stayProviders:StayProvider[]=[
  {id:'colonia-hotel-demo',name:'Hotel de muestra',node:'colonia',kind:'hotel',description:'Una estancia en la montaña para disfrutar la cocina, el patrimonio y los recorridos de La Colonia Tovar.',offers:offers('colonia'),status:'demo'},
  {id:'colonia-posada-demo',name:'Posada de muestra',node:'colonia',kind:'posada',description:'Hospitalidad local, tradiciones y tiempo para descubrir los sabores y oficios del territorio.',offers:offers('colonia'),status:'demo'},
  {id:'colonia-cabana-demo',name:'Cabaña de muestra',node:'colonia',kind:'cabana',description:'Una escapada de montaña para parejas, familias o pequeños grupos con experiencias a medida.',offers:offers('colonia'),status:'demo'},
  {id:'costa-posada-demo',name:'Posada de muestra',node:'costa',kind:'posada',description:'Una estancia de litoral para descubrir los pueblos, el cacao y la cocina del corredor Puerto Maya, Cepe, Chuao y Choroní.',offers:offers('costa'),status:'demo'},
  {id:'costa-cabana-demo',name:'Cabaña de muestra',node:'costa',kind:'cabana',description:'Una escapada costera para combinar descanso, gastronomía y recorridos del territorio.',offers:offers('costa'),status:'demo'},
];
export type StaySelection={nodo?:string;tipo?:string;oferta?:string;prestador?:string;origen?:string;edicion?:string;promocion?:string};
export function stayHref(s:StaySelection={}){
  const p=new URLSearchParams({seccion:'alojamiento'});
  for(const k of ['nodo','tipo','oferta','prestador','origen','edicion','promocion'] as const) if(s[k]&&s[k]!=='all')p.set(k,s[k]!);
  return '/explore?'+p.toString();
}
export function selectedStays(s:StaySelection={}){
  return stayProviders.filter(p=>(!s.nodo||s.nodo==='all'||p.node===s.nodo)&&(!s.tipo||s.tipo==='all'||p.kind===s.tipo)&&p.offers.some(o=>(!s.oferta||s.oferta==='all'||o.id===s.oferta)&&(!s.edicion||o.edition===s.edicion)));
}
export function stayKindName(kind:StayKind){return {hotel:'Hotel',posada:'Posada',cabana:'Cabaña'}[kind]}
export function stayOfferDefinition(id:StayOfferId){return stayOffers.find(o=>o.id===id)!}
export type StayRequest={entrada:string;salida:string;huespedes:string;habitaciones:string;notas:string};
function validDate(value:string){if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const d=new Date(value+'T00:00:00Z');return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===value}
export function validateStayRequest(r:StayRequest){
  if(!validDate(r.entrada)||!validDate(r.salida))return 'Indica las fechas de entrada y salida.';
  if(r.salida<=r.entrada)return 'La salida debe ser posterior a la entrada.';
  if(!Number.isInteger(Number(r.huespedes))||Number(r.huespedes)<1||Number(r.huespedes)>200)return 'Indica entre 1 y 200 huéspedes.';
  if(!Number.isInteger(Number(r.habitaciones))||Number(r.habitaciones)<1||Number(r.habitaciones)>Number(r.huespedes))return 'Indica entre 1 y el número de huéspedes en habitaciones o unidades.';
  return '';
}
export function stayNights(r:StayRequest){return Math.round((Date.parse(r.salida+'T00:00:00Z')-Date.parse(r.entrada+'T00:00:00Z'))/86400000)}
export function stayRequestText(p:StayProvider,o:StayOffer,r:StayRequest,source?:string,promotion?:string){
  return ['¡Hola! Me gustaría consultar disponibilidad de alojamiento a través de VIAJA.','',
    'Destino: '+foodNodeName(p.node),'Alojamiento: '+p.name,'Propuesta: '+stayOfferDefinition(o.id).title,
    ...promotionRequestLine(promotion,p.node,'alojamiento',o.id,o.edition),
    ...(o.edition?['Edición de muestra: '+o.edition]:[]),...(source==='viajacon'?['Origen de la solicitud: VIAJACon Venezuela']:[]),
    'Entrada: '+r.entrada,'Salida: '+r.salida,'Noches: '+stayNights(r),'Huéspedes: '+r.huespedes,'Habitaciones o unidades: '+r.habitaciones,
    ...(r.notas.trim()?['Comentarios: '+r.notas.trim()]:[]),'','Solicitud de prueba: el prestador, la tarifa, las inclusiones y la disponibilidad no están confirmados. No confirma reserva ni pago.'].join('\n');
}
export const stayBusinessContactHref=foodWhatsAppHref('Hola Rei, tengo un hotel, posada o cabaña. Quisiera comercializar estancias en VIAJA y conocer las posibilidades de participar en VIAJACon.');
