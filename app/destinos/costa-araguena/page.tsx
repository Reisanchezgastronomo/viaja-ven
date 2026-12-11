import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Costa Aragüeña | VIAJA · Venezuela Auténtica',
  description: 'Cacao, tradición y cultura gastronómica de la Costa Aragüeña dentro de VIAJA.',
};

const visiones = [
  { numero: '01', titulo: 'Cacao y territorio', texto: 'El origen, los saberes y las expresiones culturales vinculadas al cacao de la costa.' },
  { numero: '02', titulo: 'Cocina de costa', texto: 'Productos, preparaciones y oficios que expresan la identidad del litoral aragüeño.' },
  { numero: '03', titulo: 'Conexión montaña y mar', texto: 'Una mirada regional que enlaza identidades distintas sin uniformar sus experiencias.' },
];

export default function CostaAraguenaPage() {
  return (
    <div className="page-enter bg-[#FFFCF8]">
      <section className="relative isolate flex min-h-[550px] h-[75vh] max-h-[800px] items-center overflow-hidden">
        <div role="img" aria-label="Costa de Chuao en Aragua, Venezuela" className="absolute inset-0 bg-cover bg-center" style={{backgroundImage:"url('https://commons.wikimedia.org/wiki/Special:FilePath/Chuao.jpg')"}} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#24140F]/90 via-[#24140F]/60 to-[#24140F]/10" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-20 sm:px-10">
          <p className="mb-7 text-xs font-semibold uppercase tracking-[0.25em] text-[#F5E2D7]">VIAJA · Aragua · Destinos de valor</p>
          <h1 className="max-w-4xl font-[family-name:var(--font-editorial)] text-[clamp(3.3rem,6.4vw,6.4rem)] font-normal leading-[1.02] tracking-[-0.025em] text-white">
            VIAJA con<br/>la Costa Aragüeña
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-white/90 sm:text-xl">
            Del cacao al mar. Una identidad gastronómica que merece ser descubierta, compartida y conectada.
          </p>
          <a href="#explorar" className="mt-10 inline-flex min-h-12 items-center bg-[#F3F0E9] px-7 text-sm font-semibold text-[#30231E] transition hover:bg-white">
            Descubrir el territorio <span className="ml-3" aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="absolute bottom-5 right-6 max-w-[65%] text-right text-[10px] text-white/85">Fotografía: Isamarvda · Wikimedia Commons, CC BY-SA · Chuao, Aragua</p>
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
          Costa Aragüeña es la segunda aplicación territorial que estamos preparando para VIAJA.
          Esta muestra presenta los ejes de exploración que podrán organizarse como rutas usando
          el mismo sistema de experiencias y planificación que ya existe en La Colonia Tovar.
        </p>
        <div className="mt-14 grid gap-9 border-t border-line pt-10 md:grid-cols-3">
          {visiones.map((v) => (
            <article key={v.numero} className="space-y-4">
              <span className="text-xs font-semibold tracking-[0.16em] text-primary">{v.numero}</span>
              <h3 className="font-[family-name:var(--font-editorial)] text-3xl font-normal text-[#30231E]">{v.titulo}</h3>
              <p className="max-w-sm text-sm leading-relaxed text-text-muted">{v.texto}</p>
            </article>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap items-center gap-6 border-t border-line pt-8">
          <Link href="/#rutas" className="inline-flex min-h-12 items-center bg-primary-dark px-7 text-sm font-semibold text-white hover:bg-primary">
            Explorar el demostrador de rutas ↗
          </Link>
          <span className="max-w-sm text-xs leading-relaxed text-text-muted">
            La estructura interactiva de VIAJA se mantiene. Los recorridos de esta costa se incorporarán tras su curaduría territorial.
          </span>
        </div>
      </section>
    </div>
  );
}
