// Movilidad: modelos de servicios y prestadores de muestra, no itinerarios confirmados.
import {foodDestinations,foodNodeName,foodWhatsAppHref,type FoodNode} from './food-directory';
export const transportDestinations=foodDestinations;
export const transportKinds=[
  {id:'territorial',label:'Entre ciudades y destinos'},
  {id:'local',label:'Movilidad interna'},
  {id:'maritimo',label:'Traslados marítimos'},
  {id:'mulas',label:'Mulas 4×4'},
] as const;
export type TransportKind=typeof transportKinds[number]['id'];
export type TransportService={id:string;node:FoodNode;kind:TransportKind;title:string;provider:string;summary:string;details:string[];photo:string;status:'demo'};
export const transportServices:TransportService[]=[
  {id:'colonia-ciudades',node:'colonia',kind:'territorial',title:'Viajes desde la ciudad',provider:'Operador terrestre de muestra',summary:'Solicita un traslado hacia La Colonia Tovar desde Caracas, Maracay, Valencia u otro punto por acordar.',details:['Viaje de ida o ida y vuelta; punto de encuentro, horarios y capacidad por confirmar.','La conexión con la costa es una alternativa a estudiar según los accesos y el operador.'],photo:'entrada',status:'demo'},
  {id:'colonia-movilidad-interna',node:'colonia',kind:'local',title:'Movilidad en La Colonia Tovar',provider:'Transportista local de muestra',summary:'Conecta alojamientos, restaurantes, establecimientos y puntos de encuentro dentro del destino.',details:['Indica los puntos que quieres conectar.','Vehículo, trayecto, capacidad, horario y tarifa sujetos a coordinación.'],photo:'colonia',status:'demo'},
  {id:'colonia-mulas',node:'colonia',kind:'mulas',title:'Recorridos en mulas 4×4',provider:'Operador 4×4 de muestra',summary:'Descubre cómo los recorridos en vehículos conocidos localmente como mulas pueden conectar miradores, establecimientos y experiencias de montaña.',details:['Los recorridos en mulas 4×4 forman parte de la oferta turística identificada en La Colonia Tovar. Esta ficha es una demostración, no representa un prestador contratado.','Recorrido, accesos, vehículo habilitado, conductor, capacidad, condiciones del terreno y seguridad deberán verificarse antes de ofrecer el servicio.'],photo:'montana',status:'demo'},
  {id:'costa-ciudades',node:'costa',kind:'territorial',title:'Traslados terrestres del corredor',provider:'Operador terrestre de muestra',summary:'Consulta conexiones terrestres entre La Colonia Tovar, Costa de Maya y accesos del litoral, en ambos sentidos.',details:['Opciones desde Caracas, Maracay, Valencia o La Colonia Tovar, sujetas a disponibilidad y verificación de accesos.','No se presupone acceso terrestre directo a Cepe o Chuao; los tramos marítimos se coordinan aparte.'],photo:'chuao',status:'demo'},
  {id:'costa-movilidad-interna',node:'costa',kind:'local',title:'Movilidad entre experiencias',provider:'Transportista local de muestra',summary:'Solicita conexiones terrestres locales entre alojamientos, visitas y puntos de encuentro donde sean viables.',details:['El prestador debe comprobar acceso y condiciones del recorrido.','Las conexiones por mar se solicitan en el servicio marítimo.'],photo:'cacao',status:'demo'},
  {id:'costa-maritimo',node:'costa',kind:'maritimo',title:'Conexiones marítimas del corredor',provider:'Operador de lancha de muestra',summary:'Solicita conexiones entre Puerto Maya, Cepe, Chuao y Choroní, en cualquiera de los sentidos, según viabilidad.',details:['Selecciona los puntos de salida y llegada. Son referencias del corredor, no rutas regulares ni horarios confirmados.','Operador, embarque, navegación, clima, seguridad, permisos y tarifas deben confirmarse.'],photo:'lanchas',status:'demo'},
];
export type TransportSelection={nodo?:string;tipo?:string;servicio?:string;origen?:string;edicion?:string};
export function transportHref(s:TransportSelection={}){
 const p=new URLSearchParams({seccion:'transporte'});
 for(const k of ['nodo','tipo','servicio','origen','edicion'] as const) if(s[k]&&s[k]!=='all')p.set(k,s[k]!);
 return '/explore?'+p.toString();
}
export function selectedTransport(s:TransportSelection={}){
 return transportServices.filter(p=>(!s.nodo||s.nodo==='all'||p.node===s.nodo)&&(!s.tipo||s.tipo==='all'||p.kind===s.tipo)&&(!s.edicion||s.edicion===p.node+'-demo'));
}
export function transportKindName(kind:TransportKind){return transportKinds.find(k=>k.id===kind)!.label}
export const seaPoints=['Puerto Maya','Cepe','Chuao','Choroní'];
const cities=['Caracas','Maracay','Valencia'];
export function transportOrigins(s:TransportService){
 if(s.kind==='maritimo')return seaPoints;
 if(s.kind==='territorial')return [...cities,...(s.node==='costa'?['Colonia Tovar','Costa de Maya','Puerto Maya','Choroní']:['Puerto Maya','Choroní']),'Otro punto por acordar'];
 return [];
}
export function transportArrivals(s:TransportService){
 if(s.kind==='maritimo')return seaPoints;
 if(s.kind==='territorial')return s.node==='colonia'?['Colonia Tovar']:['Colonia Tovar','Costa de Maya','Puerto Maya','Choroní','Otro acceso por acordar'];
 return [];
}
export type TransportRequest={salida:string;llegada:string;fecha:string;hora:string;personas:string;modalidad:'ida'|'ida-vuelta'|'recorrido';regreso:string;notas:string};
export function initialTransportRequest(s:TransportService):TransportRequest{
 return {salida:'',llegada:s.kind==='territorial'&&s.node==='colonia'?'Colonia Tovar':'',fecha:'',hora:'',personas:'2',modalidad:s.kind==='mulas'?'recorrido':'ida',regreso:'',notas:''};
}
function validDate(v:string){if(!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;let d=new Date(v+'T00:00:00Z');return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===v}
export function validateTransportRequest(s:TransportService,r:TransportRequest){
 if(!r.salida.trim())return s.kind==='mulas'?'Indica el punto de encuentro.':'Indica el punto de salida.';
 if(s.kind!=='mulas'&&!r.llegada.trim())return 'Indica el punto de llegada.';
 if(r.salida.trim().toLocaleLowerCase()===r.llegada.trim().toLocaleLowerCase())return 'Los puntos de salida y llegada deben ser distintos.';
 const origins=transportOrigins(s),arrivals=transportArrivals(s);
 if(origins.length&&!origins.includes(r.salida))return 'Selecciona un punto de salida válido.';
 if(arrivals.length&&!arrivals.includes(r.llegada))return 'Selecciona un punto de llegada válido.';
 if(!validDate(r.fecha))return 'Indica una fecha válida.';
 if(!Number.isInteger(Number(r.personas))||Number(r.personas)<1||Number(r.personas)>200)return 'Indica entre 1 y 200 personas.';
 if(s.kind==='mulas'&&r.modalidad!=='recorrido')return 'Selecciona un recorrido.';
 if(s.kind!=='mulas'&&!['ida','ida-vuelta'].includes(r.modalidad))return 'Indica si necesitas ida o ida y vuelta.';
 if(r.modalidad==='ida-vuelta'&&(!validDate(r.regreso)||r.regreso<r.fecha))return 'La fecha de regreso debe ser igual o posterior a la ida.';
 return '';
}
export function transportRequestText(s:TransportService,r:TransportRequest,source?:string,edition?:string){
 return ['¡Hola! Me gustaría consultar un servicio de movilidad a través de VIAJA.','',
 'Destino: '+foodNodeName(s.node),'Servicio: '+s.title,'Prestador: '+s.provider,
 ...(edition?['Edición de muestra: '+edition]:[]),...(source==='viajacon'?['Origen de la solicitud: VIAJACon Venezuela']:[]),
 (s.kind==='mulas'?'Punto de encuentro: ':'Salida: ')+r.salida,
 ...(r.llegada.trim()?[(s.kind==='mulas'?'Recorrido de interés: ':'Llegada: ')+r.llegada]:[]),
 'Fecha: '+r.fecha,...(r.hora?['Hora preferida: '+r.hora]:[]),'Personas: '+r.personas,
 'Modalidad: '+({ida:'Solo ida','ida-vuelta':'Ida y vuelta',recorrido:'Recorrido guiado'}[r.modalidad]),
 ...(r.modalidad==='ida-vuelta'?['Fecha de regreso: '+r.regreso]:[]),...(r.notas.trim()?['Comentarios: '+r.notas.trim()]:[]),'',
 'Solicitud de prueba: el prestador, el trayecto, la disponibilidad y la tarifa no están confirmados. No confirma reserva ni pago.'].join('\n');
}
export const transportBusinessContactHref=foodWhatsAppHref('Hola Rei, ofrezco servicios de transporte o movilidad local. Quisiera comercializarlos en VIAJA y conocer las posibilidades de participar en VIAJACon.');
