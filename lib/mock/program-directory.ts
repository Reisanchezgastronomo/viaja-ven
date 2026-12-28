// Programación VIAJACon: catálogo de propuestas de la edición, no agenda confirmada.
// Los identificadores y recorridos no duplican el catálogo patrimonial existente.
import { zoowaArt, territoryPhotos } from '../editorial-media';
import {foodDestinations, foodNodeName, foodHref, foodWhatsAppHref, promotionRequestLine, type FoodNode, type FoodRequest} from './food-directory';

export const programKinds = [
  {id:'zoowa',label:'Meriendas'},
  {id:'oficios',label:'Oficios vivos'},
  {id:'recorridos',label:'Recorridos de identidad'},
  {id:'mesas',label:'Mesas de origen'},
  {id:'encuentros',label:'Encuentros de maestros'},
  {id:'mercado',label:'Mercado Vivo'},
] as const;
export type ProgramKind = typeof programKinds[number]['id'];
export type ProgramActivity = {
  id:string; title:string; node:FoodNode; kind:ProgramKind; edition:string;
  type:string; summary:string; details:string[]; photoExperience?:string;
  photo?:{url:string;alt:string;caption:string;source?:string;author?:string;license?:string;licenseUrl?:string};
  route?:string; foodOffer?:string; status:'propuesta';
};

export const programActivities: ProgramActivity[] = [
  {id:'zoowa-kaffee',title:'Zoowa Kaffee',node:'colonia',kind:'zoowa',edition:'colonia-demo',type:'Merienda tradicional · precio fijo y reconocimiento',summary:'La tradición coloniera del café de la tarde, compartido con pan, queso, mantequilla, dulces y conservas. Una historia de hospitalidad que sigue viva.',details:['Propuesta de merienda con composición mínima común y libertad creativa de cada establecimiento.','Durante una edición VIAJACon, se propone un precio fijo común y un concurso con reconocimiento a la mejor Zoowa Kaffee. Bases, criterios, precio y participantes por confirmar; el reconocimiento no sustituye Sello Valor.','Consulta las ofertas de los establecimientos desde Dónde comer.'],photo:zoowaArt,photoExperience:'strudel-de-manzana',foodOffer:'zoowa-kaffee',status:'propuesta'},
  {id:'del-cafetal-a-la-taza',title:'Del cafetal a la taza',node:'colonia',kind:'oficios',edition:'colonia-demo',type:'Oficios vivos · café',summary:'Del origen del grano al aroma de una taza: conoce el trabajo de productores y maestros del café.',details:['Interpretación del origen, transformación y degustación guiada.','Sesiones para pequeños grupos; anfitrión, fecha, cupo y precio por confirmar.'],photoExperience:'cafe-de-montana',route:'cafe-strudel',status:'propuesta'},
  {id:'el-oficio-del-horno',title:'El oficio del horno',node:'colonia',kind:'oficios',edition:'colonia-demo',type:'Oficios vivos · panadería',summary:'Entra al obrador y descubre cómo se elabora un pan o dulce de tradición coloniera.',details:['Elaboración guiada de pan o strudel con un maestro del oficio.','Degustación y producto para llevar cuando se acuerde; sede, fecha y cupo por confirmar.'],photoExperience:'panaderia-herencia-alemana',route:'cafe-strudel',status:'propuesta'},
  {id:'del-mercado-a-la-mesa',title:'Del mercado a la mesa',node:'colonia',kind:'recorridos',edition:'colonia-demo',type:'Recorrido de identidad',summary:'De los cultivos a la plaza y la mesa: descubre las cosechas, las conservas y la memoria de quienes las producen.',details:['Visita interpretativa, productos de temporada y degustación.','Recupera el catálogo de experiencias y el recorrido familiar existente en VIAJA.'],photoExperience:'fresas-de-montana',route:'en-familia',status:'propuesta'},
  {id:'mesa-de-herencia',title:'Mesa de herencia',node:'colonia',kind:'mesas',edition:'colonia-demo',type:'Mesa de origen',summary:'Una mesa especial para descubrir recetas de herencia, productos de origen y las historias que los unen.',details:['Cocina tradicional coloniera, productos trazables y propuestas de autor.','Menú, precio fijo, anfitrión y cupos por acordar.'],photoExperience:'cocina-herencia-alemana',route:'comida-tipica',status:'propuesta'},
  {id:'encuentro-cocinas-territorios',title:'Encuentro de cocinas y territorios',node:'colonia',kind:'encuentros',edition:'colonia-demo',type:'Encuentro de maestros',summary:'Maestros de distintos oficios y territorios crean una experiencia conjunta de edición especial.',details:['Cocineros y productores colaboran en un menú o encuentro de cupos limitados.','Realización sujeta a coproducción, preventa y financiación; sin participantes ni fechas confirmados.'],photoExperience:'mesa-para-compartir',status:'propuesta'},
  {id:'mercado-vivo',title:'Mercado Vivo',node:'colonia',kind:'mercado',edition:'colonia-demo',type:'Encuentro de productores',summary:'Sabores de temporada, productores, artesanos y pequeñas cocinas en una jornada de descubrimiento y venta directa.',details:['Selección de productores, actividades de oficio y aprovechamiento de infraestructura de un anfitrión.','Espacio, permisos, operadores, financiación y fecha por confirmar.'],photoExperience:'mercado-productos-locales',status:'propuesta'},
  {id:'cacao-origen-oficio',title:'Cacao, origen y oficio',node:'costa',kind:'oficios',edition:'costa-demo',type:'Oficios vivos · cacao',summary:'Descubre los saberes vinculados al cacao de Chuao, su origen, transformación y expresiones culturales.',details:['Chuao: cultura cacaotera, saberes comunitarios y reconocimiento Best Tourism Villages 2026 de ONU Turismo. Interpretación con portadores locales, por acordar.','Operador, acceso, cupo, precio y fecha por confirmar.'],photo:{url:'https://upload.wikimedia.org/wikipedia/commons/d/d6/Cacao_en_la_hacienda_de_Cacao_de_Chuao.jpg',alt:'Cacao en una hacienda de Chuao',caption:'Cacao de Chuao · imagen de referencia',source:'https://commons.wikimedia.org/wiki/File:Cacao_en_la_hacienda_de_Cacao_de_Chuao.jpg',author:'Isamarvda',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'},status:'propuesta'},
  {id:'cocina-del-litoral',title:'Cocina del litoral',node:'costa',kind:'mesas',edition:'costa-demo',type:'Mesa de origen · litoral',summary:'Descubre productos, técnicas y oficios que expresan la identidad del litoral aragüeño.',details:['Propuesta para desarrollar menús y encuentros de cocina en el corredor Puerto Maya, Cepe, Chuao y Choroní.','Operadores, trazabilidad, logística y precios pendientes de acuerdo.'],photo:{url:'https://upload.wikimedia.org/wikipedia/commons/1/15/Plato_de_pescado_frito_con_arepa.jpg',alt:'Pescado frito con arepa, referencia gastronómica venezolana',caption:'Cocina costera venezolana · imagen referencial de Isla Margarita',source:'https://commons.wikimedia.org/wiki/File:Plato_de_pescado_frito_con_arepa.jpg',author:'Wilfredor',license:'CC0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'},status:'propuesta'},
  {id:'encuentro-montana-mar',title:'Montaña, Cacao y Mar · Recorrido de identidad',node:'costa',kind:'recorridos',edition:'costa-demo',type:'Recorrido de identidad · corredor',summary:'Conecta La Colonia Tovar con Costa de Maya, Puerto Maya, Cepe, Chuao y Choroní a través del patrimonio y la gastronomía.',details:['Propuesta de corredor en ambos sentidos: desde la montaña hacia la costa o desde la costa hacia La Colonia.','Itinerario, prestadores, traslados terrestres y marítimos, fechas y tarifas pendientes de validación. No es una ruta reservable ni un recorrido confirmado.'],photoExperience:'paisajes-y-miradores',status:'propuesta'},
  {id:'costa-maya-cafe-y-cultivos',title:'Café y cultivos de Costa de Maya',node:'costa',kind:'oficios',edition:'costa-demo',type:'Oficios vivos · agricultura',summary:'Descubre la tradición cafetalera del eje de Maya y los cultivos de la vertiente costera.',details:['Interpretar el paisaje productivo, café, aguacate y otros cultivos con productores locales.','Visita y degustación candidatas, sujetas a consentimiento, trazabilidad, accesos y capacidad.'],photoExperience:'cafe-de-montana',status:'propuesta'},
  {id:'cepe-cacao-y-mar',title:'Cepe · Cacao y mar',node:'costa',kind:'oficios',edition:'costa-demo',type:'Oficios vivos · cacao y pesca',summary:'Conoce la memoria de las haciendas cacaoteras y el papel de la pesca en la vida local.',details:['Propuesta de encuentro con portadores de saberes, relato del cacao y cocina de origen.','Prestadores, actividades y traslados marítimos por validar; participación comunitaria por acordar.'],photo:territoryPhotos.cepe,status:'propuesta'},
  {id:'choroni-memoria-y-mesa',title:'Choroní · Memoria y mesa',node:'costa',kind:'recorridos',edition:'costa-demo',type:'Recorrido de identidad · historia',summary:'Del desembarco de los colonos en 1843 al paisaje cultural de las haciendas cacaoteras.',details:['Interpretación histórica y encuentro gastronómico candidato, sin reproducir un supuesto itinerario histórico.','Anfitriones, productos, horarios, precio y capacidad por confirmar.'],photo:territoryPhotos.choroni,status:'propuesta'},
];

export {foodDestinations as programDestinations};
export function programScope(a:ProgramActivity) { return ['zoowa-kaffee','encuentro-cocinas-territorios','mercado-vivo'].includes(a.id)?'edicion':'permanente'; }
export type ProgramSelection = {nodo?:string; tipo?:string; actividad?:string; origen?:string; edicion?:string; promocion?:string; programaMice?:string; alcance?:string};
export function programHref(s:ProgramSelection = {}) {
  const p = new URLSearchParams({seccion:'programacion'});
  for(const key of ['nodo','tipo','actividad','origen','edicion','promocion','programaMice','alcance'] as const) if(s[key] && s[key] !== 'all') p.set(key,s[key]!);
  return '/explore?' + p.toString();
}
export function selectedActivities({nodo,tipo,edicion,alcance}:ProgramSelection) {
  return programActivities.filter(a=>(!nodo||nodo==='all'||a.node===nodo)&&(!tipo||tipo==='all'||a.kind===tipo)&&(!edicion||a.edition===edicion)&&(!alcance||alcance==='all'||programScope(a)===alcance));
}
export function programFoodHref(a:ProgramActivity,source?:string) {
  return a.foodOffer ? foodHref({nodo:a.node,oferta:a.foodOffer,origen:source||'viajacon',edicion:a.edition}) : undefined;
}
export function validateProgramRequest(r:FoodRequest) {
  if(r.fecha && !/^\d{4}-\d{2}-\d{2}$/.test(r.fecha)) return 'Selecciona una fecha válida.';
  if(!Number.isInteger(Number(r.personas)) || Number(r.personas)<1 || Number(r.personas)>200) return 'Indica un número de personas entre 1 y 200.';
  return '';
}
export function programRequestText(a:ProgramActivity,r:FoodRequest,source?:string,promotion?:string) {
  return ['¡Hola! Me gustaría consultar una actividad a través de VIAJA.','',
    'Actividad: '+a.title,'Destino: '+foodNodeName(a.node),
    ...(source==='viajacon'||programScope(a)==='edicion'||!!promotionRequestLine(promotion,a.node,'programacion',a.id,a.edition).length?['Edición de muestra: '+a.edition]:['Modalidad: consulta independiente de la temporada']),
    ...promotionRequestLine(promotion,a.node,'programacion',a.id,a.edition),
    ...(source==='viajacon'?['Origen de la solicitud: VIAJACon Venezuela']:source==='mice'?['Origen de la solicitud: VIAJA MICE']:[]),
    'Fecha preferida: '+(r.fecha||'Por definir'),...(r.hora?['Hora preferida: '+r.hora]:[]),'Personas: '+r.personas,
    ...(r.notas.trim()?['Comentarios: '+r.notas.trim()]:[]),'',
    'Solicitud de prueba: programación, disponibilidad y precio no confirmados. No confirma reserva ni entrada.'].join('\n');
}
export const programBusinessContactHref=foodWhatsAppHref('Hola Rei, quisiera proponer una actividad de turismo gastronómico para la programación de VIAJACon y comercializarla a través de VIAJA.');
