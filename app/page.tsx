'use client';
import CaptacionSCI from "../components/CaptacionSCI";

import { useState } from 'react';
import Button from '@/components/ui/Button';
import ExperienceCard from '@/components/ExperienceCard';
import RouteCard from '@/components/RouteCard';
import SearchOverlay from '@/components/SearchOverlay';
import { useScrollReveal } from '@/lib/useScrollReveal';
import { getTrendingExperiences } from '@/lib/mock/experiences';
import { routes } from '@/lib/mock/routes';

const trending = getTrendingExperiences();


const VALUE_CHAIN = [
  { title: 'Identidad', detail: 'Patrimonio gastronómico y singularidad de cada destino.' },
  { title: 'Operación', detail: 'Mejoras empresariales y estándares compartidos mediante INTEGRA.' },
  { title: 'Experiencia', detail: 'Rutas preparadas y evaluación privada Sello Valor en desarrollo.' },
];

export default function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false);

  const trendingRef = useScrollReveal<HTMLElement>({ staggerChildren: true, staggerDelay: 100 });
  const routesRef = useScrollReveal<HTMLDivElement>({ staggerChildren: true, staggerDelay: 120 });
  const whyRef = useScrollReveal<HTMLElement>({ staggerChildren: true, staggerDelay: 100 });
  const ctaRef = useScrollReveal<HTMLElement>();

  return (
    <>
      <div className="page-enter">
        {/* Hero editorial | un solo núcleo VIAJA, nodo activo La Colonia Tovar */}
        <section className="relative isolate flex min-h-[610px] h-[82vh] max-h-[850px] items-center overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url('https://commons.wikimedia.org/wiki/Special:FilePath/Colonia%20tovar.JPG')"}} role="img" aria-label="Arquitectura tradicional de La Colonia Tovar y sus montañas" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#20140F]/90 via-[#20140F]/65 to-[#20140F]/10" />
          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-20 sm:px-10">
            <div className="max-w-[690px]">
              <p className="mb-7 text-xs font-semibold tracking-[0.25em] uppercase text-[#F5E2D7]">VIAJA · Venezuela Auténtica</p>
              <h1 className="font-[family-name:var(--font-editorial)] text-[#FFFAF1] text-[clamp(3.3rem,6.3vw,6.5rem)] leading-[1.03] font-normal tracking-[-0.025em]">
                VIAJA con<br/>La Colonia Tovar
              </h1>
              <p className="mt-8 max-w-[500px] text-base sm:text-xl leading-relaxed text-white/90">
                Sabores de montaña, tradiciones y experiencias para descubrir un territorio a tu propio ritmo.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#rutas" className="inline-flex min-h-12 items-center justify-center bg-[#F3F0E9] px-7 text-sm font-semibold text-[#30231E] transition hover:bg-white">Explorar las rutas <span className="ml-3" aria-hidden="true">↗</span></a>
                <button onClick={() => setSearchOpen(true)} className="inline-flex min-h-12 items-center justify-center border border-white/70 px-7 text-sm font-semibold text-white transition hover:bg-white/10">Buscar experiencias</button>
              </div>
            </div>
          </div>
          <p className="absolute bottom-5 right-6 max-w-[65%] text-right text-[10px] text-white/85">Fotografía: Dal89 · Wikimedia Commons, dominio público · La Colonia Tovar</p>
        </section>

        {/* Selección de nodo sin duplicar plataforma, menú ni planificador */}
        <section aria-label="Destinos VIAJA" className="border-b border-line bg-[#F3F0E9]">
          <div className="mx-auto max-w-7xl px-5 py-6 sm:px-6 sm:py-7 flex flex-wrap items-center gap-x-8 gap-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-dark">Descubre Aragua</span>
            <a href="#rutas" className="border-b border-primary-dark pb-1 text-sm font-semibold text-[#30231E]">La Colonia Tovar</a>
            <a href="/destinos/costa-araguena" className="pb-1 text-sm text-[#30231E] hover:text-primary">Costa Aragüeña <span aria-hidden="true">↗</span></a>
            <span className="ml-auto text-xs text-text-muted">Una plataforma · Destinos con identidad</span>
          </div>
        </section>

        <section aria-label="Sobre el ecosistema" className="border-y border-line bg-white px-4 py-7 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-semibold text-gray-900">VIAJA es parte de Venezuela Auténtica</p>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-text-muted">
              Explora rutas, conoce experiencias y organiza tu visita. La Colonia Tovar es nuestro primer escenario territorial;
              la Costa Aragüeña amplía la mirada a otra identidad gastronómica, dentro de la misma plataforma.
            </p>
            <div className="mt-3 flex flex-wrap gap-5 text-sm font-semibold">
              <a href="/venezuela-en-una-taza" className="text-primary underline underline-offset-4">Venezuela en una taza · Cuaderno interactivo</a>
              <a href="https://reisanchez-direccion-ejecutiva.netlify.app" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Dirección responsable</a>
              <a href="https://integra-operacion-mvp.vercel.app" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">INTEGRA · Transformación operativa</a>
            </div>
          </div>
        </section>

        {/* ── Trending this weekend ── */}
        <section ref={trendingRef} className="reveal max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Tendencia</p>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-gray-900">
                Experiencias de muestra
              </h2>
              <p className="text-sm text-text-muted mt-2 max-w-md">
                Una selección editorial para inspirar tu próxima visita.
              </p>
            </div>
            <Button href="/explore" variant="ghost" size="sm" className="hidden sm:inline-flex group">
              Ver todo
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="ml-1 transition-transform group-hover:translate-x-1">
                <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Button>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 sm:grid sm:grid-cols-3 lg:grid-cols-4 sm:overflow-visible scrollbar-hide">
            {trending.map((exp) => (
              <div key={exp.id} className="reveal-child min-w-[220px] sm:min-w-0">
                <ExperienceCard experience={exp} />
              </div>
            ))}
          </div>

          <div className="sm:hidden text-center mt-4">
            <Button href="/explore" variant="ghost" size="sm">
              Ver todo →
            </Button>
          </div>
        </section>

        {/* ── Curated Routes ── */}
        <section id="rutas" className="bg-surface py-16 sm:py-24">
          <div ref={routesRef} className="reveal max-w-7xl mx-auto px-4 sm:px-6">
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Rutas curadas</p>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-3">
              La Colonia Tovar, a través de sus sabores
            </h2>
            <p className="text-sm text-text-muted mb-10 max-w-lg">
              Tres maneras de acercarse a la identidad y gastronomía de La Colonia. Selecciona una ruta y comienza a explorar.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {routes.map((route) => (
                <div key={route.id} className="reveal-child">
                  <RouteCard route={route} />
                </div>
              ))}
            </div>

            <div className="text-center mt-10">
              <Button href="/explore" variant="secondary">
                Ver todas las rutas
              </Button>
            </div>
          </div>
        </section>

        {/* ── Social proof / stats ── */}
        <section ref={whyRef} className="reveal max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Venezuela Auténtica · Destinos de Valor</p>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-gray-900">
              Todo en un solo lugar
            </h2>
          </div>

          {/* Tres pilares del proyecto; no cifras ficticias de negocio */}
          <div className="grid gap-4 mb-14 md:grid-cols-3">
            {VALUE_CHAIN.map((item) => (
              <div key={item.title} className="reveal-child rounded-2xl border border-line p-5 text-center">
                <p className="font-heading font-bold text-lg text-gray-900">{item.title}</p>
                <p className="mt-2 text-xs text-text-muted">{item.detail}</p>
              </div>
            ))}
          </div>

          {/* Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                ),
                title: 'Planifica rápido',
                text: 'Crea tu itinerario en minutos, sin llamadas ni mensajes interminables.',
              },
              {
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 3a9 9 0 110 18 9 9 0 010-18z" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                ),
                title: '100% local',
                text: 'Mostramos cómo podrían organizarse experiencias elegibles tras su verificación operativa.',
              },
              {
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                ),
                title: 'Tu plan, tu ritmo',
                text: 'Tu itinerario se adapta a tu tiempo, presupuesto y estilo.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="reveal-child flex flex-col items-center text-center p-8 rounded-2xl bg-surface border border-line/50 hover:border-primary-soft/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/10 to-accent-hot/10 flex items-center justify-center mb-5 text-primary">
                  {item.icon}
                </div>
                <h3 className="font-heading font-semibold text-base text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mx-auto max-w-3xl px-5 text-white"><CaptacionSCI /></div>
        {/* ── Bottom CTA ── */}
        <section
          ref={ctaRef}
          className="reveal relative overflow-hidden py-20 sm:py-28 bg-[#720F22]"
        >

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="font-[family-name:var(--font-display)] italic font-bold text-2xl sm:text-4xl lg:text-5xl text-white mb-4">
              Una experiencia a tu manera
            </h2>
            <p className="text-white/70 mb-10 max-w-md mx-auto text-base sm:text-lg">
              Elige tus intereses, selecciona una fecha y organiza tu recorrido por La Colonia Tovar.
            </p>
            <Button href="/plan" size="lg" className="btn-glow !bg-white !text-primary-dark font-bold hover:!bg-white/90">
              Crear mi plan →
            </Button>
          </div>
        </section>
      </div>

      {/* Search Overlay */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
