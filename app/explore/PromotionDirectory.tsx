'use client';
import {zoowaArt} from '@/lib/editorial-media';
import CommercialTerms from '@/components/CommercialTerms';
import {zoowaReference} from '@/lib/mock/food-directory';
import Link from 'next/link';
import Image from 'next/image';
import {useRouter,useSearchParams} from 'next/navigation';
import CatalogFilter from '@/components/CatalogFilter';
import {foodNodeName,promotionEdition} from '@/lib/mock/food-directory';
import {promotionDestinations,promotionKinds,promotionHref,selectedPromotions,promotionKindName,promotionTargetHref,promotionBusinessContactHref,type Promotion,type PromotionSelection} from '@/lib/mock/promotion-directory';

const photos:Record<string,{url:string;alt:string;author?:string;source?:string;license?:string;licenseUrl?:string;caption:string}>={
 strudel:zoowaArt,
 colonia:{url:'https://commons.wikimedia.org/wiki/Special:FilePath/Colonia%20Tovar%2C%20estado%20Aragua%2C%20Venezuela.jpg',alt:'Paisaje y arquitectura de La Colonia Tovar',source:'https://commons.wikimedia.org/wiki/File:Colonia_Tovar,_estado_Aragua,_Venezuela.jpg',author:'Aldo Sánchez',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',caption:'Imagen del territorio'},
 montana:{url:'https://commons.wikimedia.org/wiki/Special:FilePath/Paisajes%2C%20Colonia%20Tovar.JPG',alt:'Paisaje de montaña de La Colonia Tovar',source:'https://commons.wikimedia.org/wiki/File:Paisajes%2C_Colonia_Tovar.JPG',author:'Rasiel Morella',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',caption:'Imagen del territorio'},
 pescado:{url:'https://upload.wikimedia.org/wikipedia/commons/1/15/Plato_de_pescado_frito_con_arepa.jpg',alt:'Pescado frito con arepa',source:'https://commons.wikimedia.org/wiki/File:Plato_de_pescado_frito_con_arepa.jpg',author:'Wilfredor',license:'CC0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',caption:'Imagen referencial de Isla Margarita'},
 chuao:{url:'https://upload.wikimedia.org/wikipedia/commons/0/02/Cacao_Chuao_1.jpg',alt:'Plaza tradicional de Chuao',source:'https://commons.wikimedia.org/wiki/File:Cacao_Chuao_1.jpg',author:'Bucare2011',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',caption:'Imagen del territorio'},
 cacao:{url:'https://upload.wikimedia.org/wikipedia/commons/d/d6/Cacao_en_la_hacienda_de_Cacao_de_Chuao.jpg',alt:'Cacao en una hacienda de Chuao',source:'https://commons.wikimedia.org/wiki/File:Cacao_en_la_hacienda_de_Cacao_de_Chuao.jpg',author:'Isamarvda',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',caption:'Imagen del territorio'},
};
function PromotionPhoto({promotion:p}:{promotion:Promotion}){
 const photo=photos[p.photo];
 return <figure className="m-0"><div className="relative aspect-[4/3] overflow-hidden bg-[#DED6CD]"><Image src={photo.url} alt={photo.alt} fill quality={85} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transition-none"/></div><figcaption className="mt-1 text-xs text-text-muted">{photo.caption}{photo.author&&<> · <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.author}</a> · <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a> · encuadre adaptado</>}</figcaption></figure>;
}
export default function PromotionDirectory(){
 const params=useSearchParams(),router=useRouter();
 const selection:PromotionSelection=Object.fromEntries(['nodo','tipo','promocion','origen','edicion'].map(k=>[k,params.get(k)||undefined]));
 const node=promotionDestinations.find(n=>n.id===selection.nodo)?.id||'all';
 const kind=promotionKinds.find(k=>k.id===selection.tipo)?.id||'all';
 const selected=selectedPromotions({nodo:node,tipo:kind,edicion:selection.edicion});
 const promotion=selected.find(p=>p.id===selection.promocion);
 if(promotion)return <div className="page-enter pt-16">
  <div className="bg-[#F3F0E9] border-b border-line"><div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8">
   <Link href={promotionHref({...selection,promocion:undefined})} className="text-sm font-semibold text-primary-dark underline underline-offset-4">← Ofertas</Link>
   <p className="mt-6 mb-4 text-xs font-semibold text-primary uppercase tracking-[0.22em]">{foodNodeName(promotion.node)} · {promotionKindName(promotion.kind)}</p>
   <h1 className="font-[family-name:var(--font-editorial)] font-normal text-4xl sm:text-6xl text-[#30231E] mb-2">{promotion.title}</h1>
   <p className="text-base text-text-main max-w-2xl leading-relaxed">{promotion.summary}</p>
   <p className="mt-4 text-sm text-text-muted">{promotionEdition(promotion)?'Propuesta de edición':'Consulta todo el año'} · Beneficio, vigencia y disponibilidad por confirmar.</p>
  </div></div>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid gap-8 lg:grid-cols-2">
   <div><PromotionPhoto promotion={promotion}/><h2 className="mt-6 text-2xl font-normal text-[#30231E]">Beneficio propuesto</h2><p className="mt-4 text-sm leading-relaxed text-text-main">{promotion.benefit}</p>{promotion.id==='colonia-saborea-mas'&&<p className="mt-4 font-semibold text-primary-dark">Zoowa Kaffee · {zoowaReference.amount} {zoowaReference.unit}<span className="block text-xs font-normal text-text-muted">{zoowaReference.status}</span></p>}</div>
   <section className="order-first lg:order-none border border-line bg-[#FFFCF8] p-6 sm:p-8">
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-primary-dark">Consulta en VIAJA</p>
    <h2 className="text-2xl font-normal text-[#30231E]">Elige cómo disfrutarla</h2>
    <p className="mt-3 text-sm text-text-muted">Elige el servicio: VIAJA coordina una cotización con las inclusiones, el precio total y el beneficio propuesto, antes de contratar.</p>
    <CommercialTerms section="ofertas" includes={promotion.benefit}/>
    <div className="mt-6 space-y-3">{promotion.targets.map((target,i)=><Link key={target} href={promotionTargetHref(promotion,target,selection.origen)} className="flex min-h-12 items-center justify-center bg-primary-dark px-5 py-3 text-center font-medium text-white hover:bg-primary">{promotion.links[i]}</Link>)}</div>
    <p className="mt-4 text-xs text-text-muted">No hay descuentos, códigos promocionales, precios ni cupos confirmados. La solicitud no constituye reserva ni pago.</p>
   </section>
  </div>
 </div>;
 return <div className="page-enter pt-16">
  <div className="bg-[#F3F0E9] border-b border-line">
   <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-6">
    <p className="text-xs font-semibold text-primary uppercase tracking-[0.22em] mb-4">VIAJA · Beneficios y escapadas</p>
    <h1 className="font-[family-name:var(--font-editorial)] font-normal text-4xl sm:text-6xl text-[#30231E] mb-2">Ofertas y <span className="text-[#A52E25]">atracciones</span></h1>
    <p className="text-base text-text-main max-w-2xl leading-relaxed">Combina más por tu viaje: menús de precio cerrado, escapadas con experiencias y actividades especiales. Consulta qué incluye cada propuesta y su precio total antes de contratar.</p>
    <p className="mt-4 text-sm text-text-muted">Propuestas durante todo el año y de temporada VIAJACon. Beneficios, participantes, fechas y precios por confirmar.</p>
   </div>
   <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-7">
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1 xl:gap-6">
     <CatalogFilter title="Destino" label="Filtrar por destino" value={node} onChange={n=>router.push(promotionHref({nodo:n,origen:selection.origen}))} options={[{value:'all',label:'Todos los destinos'},...promotionDestinations.map(n=>({value:n.id,label:n.name}))]}/>
     <CatalogFilter title="¿Qué quieres disfrutar?" label="Filtrar por oferta" value={kind} onChange={k=>router.push(promotionHref({...selection,nodo:node,tipo:k,promocion:undefined}))} options={[{value:'all',label:'Todas'},...promotionKinds.map(k=>({value:k.id,label:k.label}))]}/>
    </div>
    {selection.edicion&&<Link href={promotionHref({nodo:node})} className="mt-3 inline-block text-sm text-primary-dark underline">Ver todas las propuestas del destino</Link>}
   </div>
  </div>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
   {selected.length?<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">{selected.map(p=><PromotionCard key={p.id} promotion={p} selection={selection}/>)}</div>:<div className="text-center py-16"><h2 className="text-xl text-[#30231E]">No hay propuestas para esta selección.</h2><Link href={promotionHref()} className="mt-4 inline-block text-sm font-semibold text-primary-dark underline">Ver todas</Link></div>}
   <aside className="mt-12 border-t border-line pt-7 sm:flex sm:items-center sm:justify-between sm:gap-6"><div><h2 className="text-lg font-medium text-[#30231E]">¿Quieres incorporar una oferta?</h2><p className="mt-2 text-sm text-text-muted">Presenta un beneficio comercial verificable, sus condiciones y vigencia para comercializarlo en VIAJA durante la temporada o todo el año.</p></div><a href={promotionBusinessContactHref} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-primary-dark underline underline-offset-4 sm:mt-0">Presenta tu oferta</a></aside>
  </div>
 </div>;
}
function PromotionCard({promotion:p,selection}:{promotion:Promotion;selection:PromotionSelection}){
 const href=promotionHref({...selection,nodo:p.node,promocion:p.id});
 return <article className="group flex min-w-0 flex-col border-b border-[#DCD2C8] bg-[#FFFCF8] pb-6"><PromotionPhoto promotion={p}/><p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#720F22]">{foodNodeName(p.node)} · {promotionKindName(p.kind)}</p><h2 className="mt-2 font-[family-name:var(--font-editorial)] text-[clamp(1.4rem,2vw,1.9rem)] leading-[1.14] text-[#30231E]"><Link href={href}>{p.title}</Link></h2><p className="mt-3 text-sm leading-[1.7] text-[#6D6058]">{p.summary}</p>{p.id==='colonia-saborea-mas'&&<p className="mt-3 text-sm font-semibold text-primary-dark">Zoowa Kaffee · {zoowaReference.amount} {zoowaReference.unit}<span className="block text-xs font-normal text-text-muted">{zoowaReference.status}</span></p>}<p className="mt-4 text-xs text-text-muted">{promotionEdition(p)?'Temporada VIAJACon':'Consulta todo el año'} · Beneficio y vigencia por confirmar</p><Link href={href} className="mt-auto self-start pt-5 text-sm font-semibold text-[#720F22] underline underline-offset-4">Ver propuesta</Link></article>;
}
