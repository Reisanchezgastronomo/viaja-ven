// Propuestas comerciales de edición; no se publican ahorros, precios ni vigencias ficticias.
import {foodDestinations,foodWhatsAppHref,promotionCatalog,promotionEdition} from './food-directory';
export const promotionDestinations=foodDestinations;
export const promotionKinds=[
 {id:'gastronomia',label:'Gastronomía'},
 {id:'estancias',label:'Alojamiento + experiencias'},
 {id:'atracciones',label:'Atracciones y actividades'},
] as const;
type PromotionCore=typeof promotionCatalog[number];
type PromotionId=PromotionCore['id'];
type PromotionDetails={summary:string;benefit:string;links:readonly string[];photo:string};
const details:Record<PromotionId,PromotionDetails>={
 'colonia-estancia-todo-el-ano':{summary:'Consulta alojamiento en la montaña y añade experiencias patrimoniales a tu plan.',benefit:'Propuesta de estancia independiente de una temporada. VIAJA coordina condiciones y complementos solicitados; no anuncia descuento.',links:['Consultar alojamiento'],photo:'colonia'},
 'costa-estancia-todo-el-ano':{summary:'Consulta alojamiento en el corredor y complementa la visita con gastronomía, cacao y patrimonio.',benefit:'Propuesta de estancia independiente de una temporada. VIAJA coordina condiciones y complementos solicitados; no anuncia descuento.',links:['Consultar alojamiento'],photo:'chuao'},
 'colonia-saborea-mas':{summary:'Descubre los menús especiales de edición y la merienda tradicional Zoowa Kaffee.',benefit:'Menú especial o Zoowa Kaffee con composición y precio cerrado de temporada; puedes comparar establecimientos antes de contratar. Condiciones por acordar.',links:['Ver menús VIAJACon','Ver la merienda Zoowa Kaffee'],photo:'strudel'},
 'colonia-quedate-y-explora':{summary:'Combina tu estancia en la montaña con rutas, meriendas y actividades de turismo gastronómico.',benefit:'Alojamiento + experiencias en una cotización conjunta; revisa noches, actividades y precio total antes de contratar. Tarifa y condiciones por acordar.',links:['Ver alojamientos y escapadas'],photo:'colonia'},
 'colonia-descubre-el-destino':{summary:'Amplía tu visita con recorridos de identidad y oficios vivos de La Colonia Tovar.',benefit:'Una condición especial para visitar o participar en actividades seleccionadas; modalidad del beneficio, prestador y disponibilidad por acordar.',links:['Del mercado a la mesa','El oficio del horno'],photo:'montana'},
 'costa-saborea-mas':{summary:'Descubre menús de identidad costera y sabores de origen vinculados al cacao de Chuao.',benefit:'Menús y propuestas de origen de precio cerrado o beneficio especial, sujetos a acuerdo con cocinas y productores. Sin descuentos ni precios anunciados.',links:['Ver menús del litoral','Ver cacao y sabores de origen'],photo:'pescado'},
 'costa-quedate-y-explora':{summary:'Combina alojamiento con patrimonio, gastronomía y actividades del corredor costero.',benefit:'Alojamiento + experiencias de cacao y mar en una cotización conjunta, con traslados opcionales. Inclusiones, tarifa y condiciones por acordar.',links:['Ver alojamientos y escapadas'],photo:'chuao'},
 'costa-descubre-el-destino':{summary:'Descubre el cacao de Chuao y la conexión cultural entre montaña y mar.',benefit:'Un beneficio comercial por negociar en actividades seleccionadas del corredor; no supone un itinerario, traslado o entrada confirmados.',links:['Cacao, origen y oficio','Montaña, Cacao y Mar · Recorrido de identidad'],photo:'cacao'},
};
export type Promotion=PromotionCore&PromotionDetails;
export const promotions:Promotion[]=promotionCatalog.map(p=>({...p,...details[p.id]}));
export type PromotionSelection={nodo?:string;tipo?:string;promocion?:string;origen?:string;edicion?:string};
export function promotionHref(s:PromotionSelection={}){
 const p=new URLSearchParams({seccion:'ofertas'});
 for(const k of ['nodo','tipo','promocion','origen','edicion'] as const)if(s[k]&&s[k]!=='all')p.set(k,s[k]!);
 return '/explore?'+p.toString();
}
export function selectedPromotions(s:PromotionSelection={}){
 return promotions.filter(p=>(!s.nodo||s.nodo==='all'||p.node===s.nodo)&&(!s.tipo||s.tipo==='all'||p.kind===s.tipo)&&(!s.edicion||s.edicion===promotionEdition(p)));
}
export function promotionKindName(k:Promotion['kind']){return promotionKinds.find(v=>v.id===k)!.label}
export function promotionTargetHref(p:Promotion,target:string,source?:string){
 if(!(p.targets as readonly string[]).includes(target))return promotionHref({nodo:p.node});
 const query=new URLSearchParams({seccion:p.section,nodo:p.node,[p.section==='programacion'?'actividad':'oferta']:target,promocion:p.id});
 const edition=promotionEdition(p);if(edition)query.set('edicion',edition);
 if(source==='viajacon')query.set('origen',source);
 return '/explore?'+query.toString();
}
export const promotionBusinessContactHref=foodWhatsAppHref('Hola Rei, quisiera proponer una oferta para VIAJA y VIAJACon. Puedo presentar el servicio, beneficio comercial, condiciones y vigencia para su evaluación.');
