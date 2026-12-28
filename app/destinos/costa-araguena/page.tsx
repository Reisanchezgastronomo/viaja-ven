import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { activeSiteUrl, publicSiteUrl, shareImageUrl } from '@/lib/share-metadata';
import { territoryPhotos } from '@/lib/editorial-media';
import { programHref } from '@/lib/mock/program-directory';

const path = '/destinos/montana-cacao-y-mar';
const title = 'Montaña, Cacao y Mar';
const description = 'De La Colonia Tovar a Choroní: historias, cultivos, cacao, oficios y cultura a través del turismo gastronómico.';
export const metadata: Metadata = {
  title: title + ' | VIAJA · Turismo gastronómico',
  description,
  alternates: { canonical: publicSiteUrl + path },
  openGraph: { title: 'VIAJA · ' + title, description, url: activeSiteUrl + path, siteName: 'VIAJA · Venezuela Auténtica', images: [{ url: shareImageUrl('costa'), width: 1200, height: 630, alt: 'Cacao de Chuao · Montaña, Cacao y Mar', type: 'image/jpeg' }], locale: 'es_VE', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'VIAJA · ' + title, description, images: [shareImageUrl('costa')] },
};

const chapters = [
  {place:'La Colonia Tovar',title:'La mesa coloniera',history:'Fundada el 8 de abril de 1843 como proyecto de colonización agrícola. Su patrimonio alimentario integra una historia de migración, adaptación, agricultura y oficios.',experience:'Merienda Zoowa Kaffee, café, obradores y cocina de tradición coloniera.',links:[{label:'Fundación Empresas Polar',url:'https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/colonia-tovar/'}],activity:'zoowa-kaffee',node:'colonia'},
  {place:'Costa de Maya · Puerto Maya',title:'Del cultivo al litoral',history:'El eje de Maya tiene tradición cafetalera documentada; en la zona costera se cultivan aguacate, plátano y cambur. Puerto Maya fue el acceso inicialmente previsto para los inmigrantes de 1843.',experience:'Café, cultivos y memoria de la conexión entre la montaña y el Caribe, con productores y portadores locales.',links:[{label:'Academia de Ciencias Físicas, Matemáticas y Naturales',url:'https://acfiman.org/wp-content/uploads/2023/02/bacfiman77.1.9.pdf'},{label:'Biblioteca Biográfica Venezolana · Agustín Codazzi',url:'https://d3olc33sy92l9e.cloudfront.net/wp-content/uploads/2025/05/Agustin-Codazzi-BBV-Vol.-37-Juan-J.-Perez-Rancel.pdf'},{label:'Uso sostenible del agua en Tovar',url:'https://agua.org.mx/wp-content/uploads/2015/06/uso-sostenible-del-agua-dulce_Tovar-Aragua-Venezuela.pdf'}],activity:'costa-maya-cafe-y-cultivos',node:'costa'},
  {place:'Cepe',title:'Cacao y mar',history:'La FAO documentó en 2024 la recuperación de la actividad cacaotera de Cepe y la importancia de la pesca para su economía familiar. Su memoria incluye el trabajo de personas afrodescendientes esclavizadas en las haciendas coloniales.',experience:'Encuentro de saberes sobre cacao, pesca y cocina local, diseñado con la comunidad.',links:[{label:'FAO · El renacer del cacao en Cepe',url:'https://www.fao.org/venezuela/noticias/detail-events/fr/c/1730799/'}],activity:'cepe-cacao-y-mar',node:'costa'},
  {place:'Chuao',title:'Cacao como patrimonio vivo',history:'Más de cuatro siglos de tradición cacaotera documentada. En 2026 recibió el reconocimiento Best Tourism Villages de ONU Turismo, junto a otras 48 comunidades.',experience:'Origen, cultivo, fermentación, secado y transformación del cacao, respetando la identidad comunitaria.',links:[{label:'ONU Turismo · Chuao',url:'https://tourism-villages.unwto.org/es/villages/chuao/'},{label:'UNESCO · Hacienda Chuao, lista indicativa',url:'https://whc.unesco.org/en/tentativelists/1635/'}],activity:'cacao-origen-oficio',node:'costa'},
  {place:'Choroní',title:'Memoria y mesa',history:'En 1843 los inmigrantes que fundaron La Colonia Tovar desembarcaron en Choroní. Sus haciendas cacaoteras conservan una importante historia de paisaje productivo.',experience:'Recorrido interpretativo de memoria territorial y una mesa de cocina del litoral.',links:[{label:'Biblioteca Biográfica Venezolana · Agustín Codazzi',url:'https://d3olc33sy92l9e.cloudfront.net/wp-content/uploads/2025/05/Agustin-Codazzi-BBV-Vol.-37-Juan-J.-Perez-Rancel.pdf'},{label:'University of Oregon · Cacao Haciendas in Choroní',url:'https://scholarsbank.uoregon.edu/items/d5b1c242-f4fd-440d-bdf4-42974a2cb4b1'}],activity:'choroni-memoria-y-mesa',node:'costa'},
] as const;

const sections = [
  {label:'Dónde comer',text:'Mesas de origen y cocina del litoral.',section:'comer'},
  {label:'Programación',text:'Oficios vivos, cacao, café y recorridos.',section:'programacion'},
  {label:'Alojamiento',text:'Posadas, cabañas y escapadas.',section:'alojamiento'},
  {label:'Transporte',text:'Movilidad terrestre y marítima.',section:'transporte'},
  {label:'Ofertas',text:'Propuestas combinadas por acordar.',section:'ofertas'},
  {label:'MICE',text:'Programas patrimoniales para grupos corporativos.',section:'mice'},
] as const;

export default function CorridorPage() {
  return (
    <div className="page-enter bg-[#FFFCF8]">
      <section className="bg-[#F3F0E9]">
        <div className="mx-auto grid min-h-[610px] max-w-[1720px] grid-cols-1 lg:grid-cols-[45%_55%]">
          <div className="flex items-center px-6 pb-16 pt-32 sm:px-12 lg:py-32 lg:pl-[max(3rem,calc((100vw-1280px)/2))] lg:pr-10">
            <div className="max-w-xl">
              <p className="mb-7 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary-dark">VIAJA · Turismo gastronómico</p>
              <h1 className="font-[family-name:var(--font-editorial)] text-[clamp(3.1rem,5vw,5.8rem)] font-normal leading-[1.04] tracking-[-0.035em] text-[#30231E]"><span className="text-[#785319]">Montaña,</span><br/><span className="text-[#78452E]">Cacao</span> y <span className="text-[#245886]">Mar</span></h1>
              <p className="mt-8 max-w-lg font-[family-name:var(--font-editorial)] text-2xl leading-snug text-[#392C26]">Un corredor de patrimonio vivo, de La Colonia Tovar al Caribe.</p>
              <p className="mt-5 text-base leading-[1.85] text-[#51443C]">Descubre la historia de las comunidades a través del café, el cacao, los cultivos, los oficios y la cocina del litoral.</p>
              <a href="#explorar" className="mt-9 inline-flex min-h-12 items-center bg-[#720F22] px-7 text-sm font-semibold text-white hover:bg-[#8A1528]">Explorar el corredor ↗</a>
              <p className="mt-4 text-xs leading-relaxed text-text-muted">Demostrador patrimonial. Experiencias y servicios por validar.</p>
            </div>
          </div>
          <figure className="relative m-0 min-h-[360px] overflow-hidden bg-[#B2C4C2] sm:min-h-[480px] lg:min-h-[660px]">
            <Image src="https://upload.wikimedia.org/wikipedia/commons/0/02/Cacao_Chuao_1.jpg" alt="Cacao secándose en la plaza de Chuao, Aragua" fill unoptimized priority sizes="(max-width: 1023px) 100vw, 55vw" className="object-cover"/>
            <figcaption className="absolute bottom-0 inset-x-0 bg-[#251A13]/65 px-5 py-3 text-xs text-white">Chuao · Patio de secado de cacao</figcaption>
          </figure>
        </div>
      </section>
      <section id="explorar" className="scroll-mt-20 mx-auto max-w-7xl px-6 py-16 sm:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.19em] text-primary-dark">Un corredor, cinco núcleos patrimoniales</p>
        <h2 className="mt-4 max-w-4xl font-[family-name:var(--font-editorial)] text-4xl leading-tight text-[#30231E] sm:text-5xl">Historias que se viven a través de sus sabores.</h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-text-main">Descubre cada territorio por separado o combina experiencias en ambos sentidos. No es necesario realizar el corredor completo.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-line py-5 text-sm font-semibold text-primary-dark" aria-label="Núcleos del corredor en ambos sentidos">
          {chapters.map((c,i)=><span key={c.place} className="inline-flex flex-wrap items-center gap-3">{i>0&&<span aria-hidden="true" className="text-text-muted">↔</span>}<a href={'#nucleo-'+i}>{c.place}</a></span>)}
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2">
          {chapters.map((c,i)=><article key={c.place} id={'nucleo-'+i} className="scroll-mt-24 flex flex-col border-t border-line pt-6">
            {i===0&&<figure className="relative mb-6 aspect-[16/8] overflow-hidden bg-[#DED6CD]"><Image src="https://commons.wikimedia.org/wiki/Special:FilePath/Colonia%20Tovar%2C%20estado%20Aragua%2C%20Venezuela.jpg" alt="Paisaje y arquitectura de La Colonia Tovar" fill unoptimized sizes="(max-width: 767px) 100vw, 50vw" className="object-cover"/><figcaption className="absolute bottom-0 inset-x-0 bg-[#251A13]/65 px-4 py-2 text-xs text-white">Colonia Tovar · Aragua</figcaption></figure>}
            {i===3&&<figure className="relative mb-6 aspect-[16/8] overflow-hidden bg-[#DED6CD]"><Image src="https://upload.wikimedia.org/wikipedia/commons/d/d6/Cacao_en_la_hacienda_de_Cacao_de_Chuao.jpg" alt="Mazorca de cacao en una hacienda de Chuao" fill unoptimized sizes="(max-width: 767px) 100vw, 50vw" className="object-cover"/><figcaption className="absolute bottom-0 inset-x-0 bg-[#251A13]/65 px-4 py-2 text-xs text-white">Cacao de Chuao · Aragua</figcaption></figure>}
            {(i===2||i===4)&&(()=>{const photo=i===2?territoryPhotos.cepe:territoryPhotos.choroni;return <figure className="mb-6"><div className="relative aspect-[16/8] overflow-hidden bg-[#DED6CD]"><Image src={photo.url} alt={photo.alt} fill sizes="(max-width:767px) 100vw,50vw" quality={85} className="object-cover"/></div><figcaption className="mt-1 text-xs text-text-muted">{photo.caption} · <a className="underline" href={photo.source}>{photo.author}</a> · <a className="underline" href={photo.licenseUrl}>{photo.license}</a> · encuadre adaptado</figcaption></figure>})()}
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary-dark">{c.place}</p>
            <h3 className="mt-3 font-[family-name:var(--font-editorial)] text-3xl leading-tight text-[#30231E]">{c.title}</h3>
            <p className="mt-4 text-sm leading-[1.8] text-text-main">{c.history}</p>
            <p className="mt-5 text-sm leading-[1.8] text-text-main"><strong className="text-primary-dark">Experiencia propuesta:</strong> {c.experience}</p>
            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-xs text-text-muted">{c.links.map(l=><a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{l.label} ↗</a>)}</div>
            <Link href={programHref({nodo:c.node,actividad:c.activity,origen:'viajacon'})} className="mt-auto self-start pt-6 text-sm font-semibold text-primary-dark underline underline-offset-4">Ver experiencia ↗</Link>
          </article>)}
          <article className="flex flex-col justify-center bg-[#F3F0E9] px-6 py-8 sm:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary-dark">Sello Valor · Curaduría</p>
            <h3 className="mt-3 font-[family-name:var(--font-editorial)] text-3xl leading-tight text-[#30231E]">Tradición, excelencia e inmersión.</h3>
            <p className="mt-5 text-sm leading-relaxed text-text-main">Cada experiencia se desarrolla desde evidencia histórica, participación voluntaria de las comunidades, trazabilidad y capacidad operativa. Esta muestra no acredita prestadores ni garantiza la realización de las actividades.</p>
            <Link href={programHref({nodo:'costa',actividad:'encuentro-montana-mar',origen:'viajacon'})} className="mt-6 self-start text-sm font-semibold text-primary-dark underline underline-offset-4">Consultar el recorrido completo ↗</Link>
          </article>
        </div>
      </section>
      <section className="border-y border-line bg-[#F3F0E9]">
        <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
          <h2 className="font-[family-name:var(--font-editorial)] text-3xl text-[#30231E] sm:text-4xl">Organiza tu experiencia con VIAJA.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-main">Consulta las propuestas del corredor desde la misma plataforma. Disponibilidad, prestadores, precios y traslados aún por confirmar.</p>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {sections.map(s=><Link key={s.section} href={'/explore?seccion='+s.section+'&nodo=costa'+(s.section==='mice'?'':'&origen=viajacon')} className="border border-line bg-[#FFFCF8] p-5 transition hover:border-primary-dark">
              <h3 className="font-semibold text-primary-dark">{s.label} ↗</h3><p className="mt-2 text-sm leading-relaxed text-text-muted">{s.text}</p>
            </Link>)}
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-6 py-8 text-[11px] leading-[1.8] text-text-muted" aria-label="Créditos fotográficos">
        Fotografías: <a href="https://commons.wikimedia.org/wiki/File:Colonia_Tovar,_estado_Aragua,_Venezuela.jpg" className="underline">Aldo Sánchez · Colonia Tovar</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/" className="underline">CC BY-SA 3.0</a>); <a href="https://commons.wikimedia.org/wiki/File:Cacao_Chuao_1.jpg" className="underline">Bucare2011 · Chuao</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/" className="underline">CC BY-SA 4.0</a>); <a href="https://commons.wikimedia.org/wiki/File:Cacao_en_la_hacienda_de_Cacao_de_Chuao.jpg" className="underline">Isamarvda · Cacao</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/" className="underline">CC BY-SA 3.0</a>). Encuadres adaptados.
      </div>
    </div>
  );
}
