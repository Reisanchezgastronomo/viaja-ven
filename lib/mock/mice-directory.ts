// VIAJA MICE: programas corporativos de muestra, independientes de una edición VIAJACon.
// Se articulan las actividades existentes; no se crean proveedores ni reservas ficticios.
import { foodNodeName, foodWhatsAppHref, type FoodNode } from './food-directory';
import { programActivities, programHref } from './program-directory';

export const miceModalities = [
  { id: 'exclusivas', label: 'Experiencias exclusivas' },
  { id: 'recorridos', label: 'Recorridos patrimoniales' },
  { id: 'incentivos', label: 'Programas de incentivos' },
  { id: 'personalizados', label: 'Programas personalizados' },
] as const;
export type MiceModality = typeof miceModalities[number]['id'];
export type MiceProgram = {
  id: string; title: string; modality: MiceModality; nodes: FoodNode[];
  summary: string; format: string; audience: string; activities: string[];
  photo: string; recommendedServices: MiceService[];
};
export const miceServices = [
  'Experiencias guiadas', 'Gastronomía y degustaciones', 'Alojamiento', 'Transporte terrestre', 'Conexiones marítimas',
] as const;
export type MiceService = typeof miceServices[number];
export const micePrograms: MiceProgram[] = [
  {id:'maestros-cafe-horno',title:'Maestros del café y del horno',modality:'exclusivas',nodes:['colonia'],
    summary:'Descubre la tradición del café, el oficio del horno y Zoowa Kaffee, la merienda coloniera, a través de sus productos y maestros.',
    format:'Sesión privada o media jornada · por diseñar',audience:'Grupos corporativos, acompañantes y reuniones',
    activities:['del-cafetal-a-la-taza','el-oficio-del-horno','zoowa-kaffee'],photo:'zoowa-kaffee',
    recommendedServices:['Experiencias guiadas','Gastronomía y degustaciones']},
  {id:'memoria-coloniera',title:'Sabores y memoria de La Colonia',modality:'recorridos',nodes:['colonia'],
    summary:'Del paisaje agrícola a la cocina de herencia: una lectura de la identidad coloniera a través de sus productos y maestros.',
    format:'Media jornada o jornada · por diseñar',audience:'Delegados de congresos, convenciones y huéspedes',
    activities:['del-mercado-a-la-mesa','mesa-de-herencia','el-oficio-del-horno'],photo:'del-mercado-a-la-mesa',
    recommendedServices:['Experiencias guiadas','Gastronomía y degustaciones','Transporte terrestre']},
  {id:'cacao-cultura-mar',title:'Cacao, cultura y mar',modality:'incentivos',nodes:['costa'],
    summary:'Un incentivo de identidad venezolana: Chuao y su patrimonio cacaotero, los saberes de Cepe y las mesas del litoral.',
    format:'Jornada o escapada · por diseñar',audience:'Viajes de incentivo, equipos y grupos internacionales',
    activities:['cacao-origen-oficio','cepe-cacao-y-mar','cocina-del-litoral','choroni-memoria-y-mesa'],photo:'cacao-origen-oficio',
    recommendedServices:['Experiencias guiadas','Gastronomía y degustaciones','Transporte terrestre']},
  {id:'programa-a-medida',title:'Tu grupo, su propia experiencia',modality:'personalizados',nodes:['colonia','costa'],
    summary:'Combina oficios, gastronomía, patrimonio y hospitalidad en función de tu agenda, presupuesto y objetivo empresarial.',
    format:'Desde una sesión hasta varios días · por diseñar',audience:'Hoteles, agencias, organizadores y empresas',
    activities:['zoowa-kaffee','costa-maya-cafe-y-cultivos','encuentro-montana-mar','cacao-origen-oficio'],photo:'del-cafetal-a-la-taza',
    recommendedServices:['Experiencias guiadas','Gastronomía y degustaciones']},
];
export const miceEventTypes=['Reunión empresarial','Viaje de incentivo','Congreso o convención','Feria o exposición','Programa para huéspedes','Otro grupo corporativo'] as const;
export const miceBuyerTypes=['Hotel o alojamiento','Organizador de eventos','Empresa','Agencia u operador','Institución','Otro'] as const;
export const miceTimings=['Antes del evento','Durante el evento','Después del evento','Independiente de un evento'] as const;
export const miceDurations=['Una sesión','Media jornada','Una jornada','Varios días','Por definir'] as const;
export type MiceSelection = { nodo?:string; modalidad?:string; programa?:string; origen?:string };
export function miceHref(selection:MiceSelection={}) {
  const q = new URLSearchParams({seccion:'mice'});
  for (const key of ['nodo','modalidad','programa','origen'] as const) {
    if(selection[key] && selection[key] !== 'all') q.set(key,selection[key]!);
  }
  return '/explore?'+q.toString();
}
export function selectMicePrograms({nodo,modalidad}:MiceSelection={}) {
  return micePrograms.filter(p=>(!nodo || nodo==='all'||p.nodes.includes(nodo as FoodNode)) && (!modalidad||modalidad==='all'||p.modality===modalidad));
}
export function getProgramActivities(program:MiceProgram) {
  return program.activities.map(id=>programActivities.find(a=>a.id===id)).filter((a):a is (typeof programActivities)[number]=>!!a);
}
export function activityLink(id:string,programaMice?:string) {
  const a=programActivities.find(p=>p.id===id);
  return a?programHref({nodo:a.node,actividad:a.id,origen:'mice',programaMice}):undefined;
}
export type MiceRequest = {
  organization:string; buyer:string; eventType:string; timing:string; destination:string; date:string; people:string;
  duration:string; services:MiceService[]; notes:string;
};
export function createMiceRequest(program:MiceProgram, node?:string):MiceRequest {
  return {organization:'',buyer:'',eventType:'',timing:'Independiente de un evento',destination:node && program.nodes.includes(node as FoodNode)?node:program.nodes.length===1?program.nodes[0]:'',date:'',people:'',duration:'Por definir',services:[...program.recommendedServices],notes:''};
}
export function validateMiceRequest(program:MiceProgram, r:MiceRequest) {
  if(!r.organization.trim()) return 'Indica el nombre de la organización.';
  if(!miceBuyerTypes.some(x=>x===r.buyer)) return 'Selecciona el tipo de organización.';
  if(!miceEventTypes.some(x=>x===r.eventType)) return 'Selecciona el tipo de grupo.';
  if(!program.nodes.includes(r.destination as FoodNode) && !(program.nodes.length>1 && r.destination==='ambos')) return 'Selecciona un destino.';
  if(!Number.isInteger(Number(r.people)) || Number(r.people)<1 || Number(r.people)>10000) return 'Indica un número de participantes entre 1 y 10.000.';
  if(r.date && (!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||!Number.isFinite(Date.parse(r.date)))) return 'Indica una fecha válida.';
  if(!miceTimings.some(x=>x===r.timing)||!miceDurations.some(x=>x===r.duration)) return 'Selecciona el momento y la duración.';
  if(!r.services.length || !r.services.every(s=>miceServices.includes(s))) return 'Selecciona al menos un servicio.';
  return '';
}
export function miceRequestText(program:MiceProgram,r:MiceRequest,source?:string) {
  const destination=r.destination==='ambos'?'Colonia Tovar + Montaña, Cacao y Mar':foodNodeName(r.destination as FoodNode);
  return ['¡Hola! Quisiera solicitar una propuesta corporativa a través de VIAJA MICE.','',
    'Programa de interés: '+program.title,'Organización: '+r.organization.trim(),'Tipo de organización: '+r.buyer,
    'Grupo: '+r.eventType,'Momento: '+r.timing,'Destino: '+destination,'Fecha preferida: '+(r.date||'Por definir'),
    'Participantes: '+r.people,'Duración: '+r.duration,'Servicios: '+r.services.join(', '),
    ...(source==='viajacon'?['Origen de la solicitud: VIAJACon Venezuela']:[]),
    ...(r.notes.trim()?['Necesidades y comentarios: '+r.notes.trim()]:[]),'',
    'Solicito una cotización con disponibilidad, condiciones y desglose de servicios.',
    'Solicitud de demostración: no confirma disponibilidad, contratación ni pago.'].join('\n');
}
export const micePartnerHref=foodWhatsAppHref('Hola Rei, quisiera conocer cómo integrar mis servicios o contratar programas corporativos a través de VIAJA MICE.');
