'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import ExperienceCard from '@/components/ExperienceCard';
import FiltersBar from '@/components/FiltersBar';
import { useScrollReveal } from '@/lib/useScrollReveal';
import { experiences } from '@/lib/mock/experiences';
import { routes } from '@/lib/mock/routes';
import { usePlan } from '@/lib/plan-context';

export default function ExplorePage() {
    return (
        <Suspense fallback={<div className="mx-auto max-w-7xl px-6 py-24 text-text-muted">Preparando experiencias…</div>}>
            <ExploreContent />
        </Suspense>
    );
}

function ExploreContent() {
    const [activeCategory, setActiveCategory] = useState('all');
    // La ruta de la URL cambia también al usar atrás/adelante o elegir otra tarjeta.
    const routeSlug = useSearchParams().get('route');
    const router = useRouter();
    const { dispatch } = usePlan();
    const gridRef = useScrollReveal<HTMLDivElement>({ staggerChildren: true, staggerDelay: 60 });

    const selectedRoute = routes.find((r) => r.slug === routeSlug);
    const filtered = selectedRoute
        ? selectedRoute.experienceSlugs.map((slug) => experiences.find((e) => e.slug === slug)).filter((e): e is (typeof experiences)[number] => Boolean(e))
        : activeCategory === 'all'
            ? experiences
            : experiences.filter((e) => e.category === activeCategory);

    const planificarRuta = () => {
        if (!selectedRoute) return;
        // La elección del visitante inicia un plan nuevo; no mezcla nodos ni rutas anteriores.
        // La misma estructura de tres pasos recibe el tema de la ruta.
        // Las etapas son alternativas, no una selección forzada de las cuatro.
        dispatch({
            type: 'START_ROUTE',
            payload: { slug: selectedRoute.slug, experienceSlugs: selectedRoute.experienceSlugs },
        });
        router.push('/plan');
    };

    return (
        <div className="page-enter">
            {/* Header */}
            <div className="bg-[#F3F0E9] border-b border-line">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-6">
                    <p className="text-xs font-semibold text-primary uppercase tracking-[0.22em] mb-4">
                        {selectedRoute ? 'VIAJA con La Colonia Tovar' : 'Descubre'}
                    </p>
                    <h1 className="font-[family-name:var(--font-editorial)] font-normal text-4xl sm:text-6xl text-[#30231E] mb-2">
                        {selectedRoute ? selectedRoute.title : 'Explora experiencias'}
                    </h1>
                    <p className="text-base text-text-main max-w-2xl leading-relaxed">
                        {selectedRoute ? selectedRoute.description : 'Explora propuestas de gastronomía y territorio para incluirlas en tu recorrido.'}
                    </p>
                </div>

                {/* La ruta seleccionada mantiene sus paradas; los filtros siguen disponibles en exploración libre. */}
                {selectedRoute ? (
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 pb-7 sm:px-6">
                        <span className="text-sm text-text-muted">{filtered.length} etapas en la ruta de muestra</span>
                        <button onClick={planificarRuta} className="inline-flex min-h-11 items-center bg-primary-dark px-5 text-sm font-semibold text-white transition hover:bg-primary">
                            Planificar esta ruta ↗
                        </button>
                        <Link href="/explore" className="text-sm font-medium text-primary underline underline-offset-4">Explorar todas las experiencias</Link>
                    </div>
                ) : (
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-5">
                        <FiltersBar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
                    </div>
                )}
            </div>

            {/* Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
                {filtered.length > 0 ? (
                    <div
                        key={selectedRoute?.slug || activeCategory}
                        ref={gridRef}
                        className="reveal grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
                    >
                        {filtered.map((exp) => (
                            <div key={exp.id} className="reveal-child">
                                <ExperienceCard experience={exp} />
                            </div>
                        ))}
                    </div>
                ) : (
                    /* Empty state */
                    <div className="text-center py-24">
                        <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-primary/5 to-accent-hot/5 flex items-center justify-center">
                            <svg width="32" height="32" viewBox="0 0 28 28" fill="none">
                                <path d="M12 3a9 9 0 110 18 9 9 0 010-18zM22 22l-4-4" stroke="#98A2B3" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                        </div>
                        <h3 className="font-heading font-semibold text-lg text-[#1D2939] mb-2">
                            No encontramos experiencias
                        </h3>
                        <p className="text-sm text-text-muted max-w-sm mx-auto">
                            Intenta con otra categoría para descubrir más opciones.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
