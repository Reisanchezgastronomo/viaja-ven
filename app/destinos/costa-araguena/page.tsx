import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { activeSiteUrl, publicSiteUrl, shareImageUrl } from '@/lib/share-metadata';

export const metadata: Metadata = {
  title: 'Costa Aragüeña | VIAJA · Turismo gastronómico',
  description: 'Cacao de Chuao, cocina del litoral y la conexión montaña-mar. Descubre la identidad gastronómica de Costa Aragüeña con VIAJA.',
  alternates: { canonical: publicSiteUrl + '/destinos/costa-araguena' },
  openGraph: {
    title: 'VIAJA · Costa Aragüeña | Cacao, cocina y cultura del mar',
    description: 'Del cacao de Chuao a la cocina del litoral. Tres ejes para descubrir un territorio con identidad.',
    url: activeSiteUrl + '/destinos/costa-araguena',
    siteName: 'VIAJA · Venezuela Auténtica',
    images: [{ url: shareImageUrl('costa'), width: 1200, height: 630, alt: 'VIAJA · Costa Aragüeña, cacao de Chuao y turismo gastronómico', type: 'image/jpeg' }],
    locale: 'es_VE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VIAJA · Costa Aragüeña | Turismo gastronómico',
    description: 'Cacao, cocina del litoral y encuentro montaña-mar.',
    images: [shareImageUrl('costa')],
  },
};

const visiones = [
  {
    numero: '01',
    titulo: 'Cacao, origen y oficio',
    texto: 'El origen, los saberes y las expresiones culturales vinculadas al cacao de la costa.',
    imagen: 'https://upload.wikimedia.org/wikipedia/commons/d/d6/Cacao_en_la_hacienda_de_Cacao_de_Chuao.jpg',
    alt: 'Mazorca madura de cacao rojo en el árbol de una hacienda de Chuao, estado Aragua',
    pie: 'Cacao de Chuao · Aragua',
  },
  {
    numero: '02',
    titulo: 'Cocina del litoral',
    texto: 'Productos, preparaciones y oficios que expresan la identidad del litoral aragüeño.',
    imagen: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Plato_de_pescado_frito_con_arepa.jpg',
    alt: 'Plato de pescado frito con arepa, limón y vegetales, referencia gastronómica costera venezolana',
    pie: 'Cocina costera venezolana · Imagen referencial',
  },
  {
    numero: '03',
    titulo: 'Encuentro montaña y mar',
    texto: 'Una mirada regional que enlaza identidades distintas sin uniformar sus experiencias.',
    imagen: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Bah%C3%ADa_de_Cata%2C_Costas_de_Aragua.jpg',
    alt: 'Montañas verdes de la costa de Aragua rodeando las aguas de Bahía de Cata',
    pie: 'Bahía de Cata · Montaña y mar',
  },
];

export default function CostaAraguenaPage() {
  return (
    <div className="page-enter bg-[#FFFCF8]">
      <section className="bg-[#F3F0E9]">
        <div className="mx-auto grid min-h-[610px] max-w-[1720px] grid-cols-1 lg:grid-cols-[45%_55%]">
          <div className="flex items-center px-6 pb-16 pt-32 sm:px-12 lg:py-32 lg:pl-[max(3rem,calc((100vw-1280px)/2))] lg:pr-10">
            <div className="max-w-xl">
              <p className="mb-7 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary-dark">VIAJA · Venezuela Auténtica</p>
              <h1 className="font-[family-name:var(--font-editorial)] text-[clamp(3.2rem,5.3vw,6rem)] font-normal leading-[1.04] tracking-[-0.035em] text-[#30231E]">
                VIAJA con<br />la Costa Aragüeña
              </h1>
              <p className="mt-8 max-w-lg text-base leading-[1.9] text-[#51443C] sm:text-lg">
                Entre cacao, tradición y mar. Otra manera de descubrir el territorio a través de su identidad gastronómica.
              </p>
              <a href="#explorar" className="mt-10 inline-flex min-h-12 items-center bg-[#720F22] px-7 text-sm font-semibold text-white hover:bg-[#8A1528]">
                Descubrir el territorio <span className="ml-3" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="relative min-h-[360px] overflow-hidden bg-[#B2C4C2] sm:min-h-[480px] lg:min-h-[660px]">
            <Image
              src="https://upload.wikimedia.org/wikipedia/commons/0/02/Cacao_Chuao_1.jpg"
              alt="Granos de cacao secándose al sol en la plaza tradicional de Chuao, estado Aragua, Venezuela"
              fill
              unoptimized
              priority
              sizes="(max-width: 1023px) 100vw, 55vw"
              className="object-cover"
            />
            <div className="absolute bottom-0 inset-x-0 bg-[#251A13]/55 px-5 py-3 text-xs text-white">Cacao de Chuao · Costa Aragüeña</div>
          </div>
        </div>
      </section>
      <section className="border-b border-line bg-[#F3F0E9]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-6 py-6">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-dark">Destinos en VIAJA</span>
          <Link href="/#rutas" className="text-sm text-text-main hover:text-primary">La Colonia Tovar ↗</Link>
          <span className="border-b border-primary-dark pb-1 text-sm font-semibold text-text-main">Costa Aragüeña</span>
          <span className="ml-auto text-xs text-text-muted">Un solo sistema de exploración</span>
        </div>
      </section>
      <section id="explorar" className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.21em] text-primary">Una región · Identidades propias</p>
        <h2 className="max-w-3xl font-[family-name:var(--font-editorial)] text-4xl leading-tight text-[#30231E] sm:text-6xl">
          Cacao, cocina y cultura del mar.
        </h2>
        <p className="mt-7 max-w-3xl text-base leading-relaxed text-text-main sm:text-lg">
          Descubre cómo el cacao, los productos del mar y las tradiciones locales pueden inspirar experiencias gastronómicas con identidad propia. Esta mirada territorial presenta tres posibles ejes de experiencias gastronómicas de Costa Aragüeña.
        </p>
        <div className="mt-14 grid gap-9 border-t border-line pt-10 md:grid-cols-3">
          {visiones.map((v) => (
            <article key={v.numero} className="flex min-w-0 flex-col border-b border-line pb-7">
              <figure className="mb-7">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#DDD4C8]">
                  <Image
                    src={v.imagen}
                    alt={v.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-[11px] tracking-[0.03em] text-[#6D6058]">{v.pie}</figcaption>
              </figure>
              <span className="text-xs font-semibold tracking-[0.16em] text-primary">{v.numero}</span>
              <h3 className="mt-4 font-[family-name:var(--font-editorial)] text-[clamp(1.8rem,2.6vw,2.4rem)] font-normal leading-[1.14] text-[#30231E]">{v.titulo}</h3>
              <p className="mt-4 max-w-sm text-sm leading-[1.8] text-text-muted">{v.texto}</p>
              {v.numero === '01' && (
                <p className="mt-4 max-w-sm text-xs leading-[1.8] text-text-muted">
                  En 2026, Chuao fue reconocido por ONU Turismo entre los <em>Best Tourism Villages</em>, una distinción a su identidad territorial y patrimonio vivo.{' '}
                  <a href="https://tourism-villages.unwto.org/es/villages/chuao/" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary-dark underline underline-offset-4 hover:text-primary">
                    Conocer el reconocimiento oficial ↗
                  </a>
                </p>
              )}
            </article>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap items-center gap-6 border-t border-line pt-8">
          <Link href="/#rutas" className="inline-flex min-h-12 items-center bg-primary-dark px-7 text-sm font-semibold text-white hover:bg-primary">
            Explorar VIAJA con La Colonia Tovar ↗
          </Link>
          <span className="max-w-sm text-xs leading-relaxed text-text-muted">
            La Costa desarrolla aquí sus líneas de experiencia; La Colonia Tovar dispone del planificador interactivo.
          </span>
        </div>
        <div className="mt-10 border-t border-line pt-6 text-[11px] leading-[1.85] text-text-muted" aria-label="Créditos de fotografías de Costa Aragüeña">
          Fotografías y licencias:
          {' '}<a className="underline underline-offset-2" href="https://commons.wikimedia.org/wiki/File:Cacao_Chuao_1.jpg" target="_blank" rel="noopener noreferrer">Bucare2011, cacao de Chuao</a>
          {' '}(<a className="underline underline-offset-2" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>);
          {' '}<a className="underline underline-offset-2" href="https://commons.wikimedia.org/wiki/File:Cacao_en_la_hacienda_de_Cacao_de_Chuao.jpg" target="_blank" rel="noopener noreferrer">Isamarvda, cacao en hacienda</a>
          {' '}(<a className="underline underline-offset-2" href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>);
          {' '}<a className="underline underline-offset-2" href="https://commons.wikimedia.org/wiki/File:Plato_de_pescado_frito_con_arepa.jpg" target="_blank" rel="noopener noreferrer">Wilfredor, cocina venezolana</a>
          {' '}(<a className="underline underline-offset-2" href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">CC0</a>; fotografía tomada en Isla Margarita, usada como referencia del producto, no de un establecimiento de Aragua);
          {' '}<a className="underline underline-offset-2" href="https://commons.wikimedia.org/wiki/File:Bah%C3%ADa_de_Cata,_Costas_de_Aragua.jpg" target="_blank" rel="noopener noreferrer">Carlos E. Pérez S. L., Bahía de Cata</a>
          {' '}(<a className="underline underline-offset-2" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>).
          Ajustes de encuadre para esta presentación editorial.
        </div>
      </section>
    </div>
  );
}
