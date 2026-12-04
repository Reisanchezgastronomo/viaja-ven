'use client';

import { useState } from 'react';
import ExperienceCard from '@/components/ExperienceCard';
import FiltersBar from '@/components/FiltersBar';
import Link from 'next/link';
import { getRouteBySlug } from '@/lib/mock/routes';
import { experiences } from '@/lib/mock/experiences';

export default function ExperienceExplorer({ slug }: { slug?: string }) {
    const route = getRouteBySlug(slug);
    const pool = route ? route.experienceSlugs.flatMap(slug => experiences.filter(item => item.slug === slug)) : experiences;
    const [activeCategory, setActiveCategory] = useState('all');


    const filtered =
        activeCategory === 'all'
            ? pool
            : pool.filter((e) => e.category === activeCategory);

    return (
        <div className="page-enter">
            {/* Header */}
            <div className="bg-surface border-b border-line">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-6">
                    <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">
                        Descubre
                    </p>
                    <h1 className="font-heading font-bold text-2xl sm:text-4xl text-[#1D2939] mb-2">
                        {route?.title || 'Explora experiencias'}
                    </h1>
                    <p className="text-sm text-text-muted max-w-md">
                        {route?.description || 'Descubre expresiones de identidad gastronómica del nodo Colonia Tovar.'}
                    </p>
                </div>

                <p className="mx-auto max-w-7xl px-4 pb-4 text-xs text-text-muted">Experiencias demostrativas; actores, disponibilidad y condiciones por validar. Fotografías reales de referencia; <a href="/images/identidad/creditos.html" className="underline">créditos y procedencia.</a></p>
                {route && <Link href={'/plan?ruta='+route.slug} className="mx-auto block max-w-7xl px-4 pb-4 font-semibold text-primary underline">Probar esta ruta en el planificador →</Link>}
                {route && <Link className="mx-auto block max-w-7xl px-4 pb-4 text-primary underline" href="/explore">Ver todas las experiencias</Link>}
                {/* Filters */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-5">
                    <FiltersBar
                        activeCategory={activeCategory}
                        onCategoryChange={setActiveCategory}
                    />
                </div>
            </div>

            {/* Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
                {filtered.length > 0 ? (
                    <div
                        key={activeCategory}
                        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
                    >
                        {filtered.map((exp) => (
                            <div key={exp.id}>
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
