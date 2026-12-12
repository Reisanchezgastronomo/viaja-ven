'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { RoutePreset } from '@/lib/types';
import { usePlan } from '@/lib/plan-context';

interface RouteCardProps {
  route: RoutePreset;
  index?: number;
}

/** Una experiencia editorial, no una tarjeta promocional. */
export default function RouteCard({ route, index = 0 }: RouteCardProps) {
  const { dispatch } = usePlan();
  return (
    <Link
      href={`/rutas/${encodeURIComponent(route.slug)}`}
      onClick={() => dispatch({
        type: 'START_ROUTE',
        payload: { slug: route.slug, experienceSlugs: route.experienceSlugs },
      })}
      className="group block min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-dark"
      aria-label={`Explorar la ruta ${route.title}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#D9D0C7]">
        <Image
          src={route.imageUrl}
          alt={route.slug === 'comida-tipica'
            ? 'Rodilla de cerdo con chucrut, imagen culinaria referencial de la tradición alemana'
            : route.slug === 'cafe-strudel'
              ? 'Strudel de manzana, fotografía gastronómica de la ruta Café + Bakery'
              : 'Paisaje de entrada a La Colonia Tovar, ruta familiar'}
          fill
          priority={index === 0}
          unoptimized={route.imageUrl.includes('wikimedia.org')}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transition-none"
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
        />
        <span className="absolute left-5 top-5 bg-[#FFFCF8] px-3 py-1.5 text-[11px] font-semibold tracking-[0.13em] text-[#720F22]">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="border-b border-[#C9BEB3] pb-6 pt-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#720F22]">Ruta gastronómica</span>
          <span className="text-xs text-[#6D6058]">{route.experienceSlugs.length} experiencias</span>
        </div>
        <h3 className="font-[family-name:var(--font-editorial)] text-[clamp(1.85rem,2.7vw,2.55rem)] font-normal leading-[1.1] text-[#30231E] group-hover:text-[#720F22]">
          {route.title}
        </h3>
        <p className="mt-3 min-h-[3.25rem] max-w-sm text-sm leading-[1.7] text-[#62564C]">{route.description}</p>
        <span className="mt-5 inline-flex items-center gap-3 text-[13px] font-semibold text-[#720F22]">
          Descubrir la ruta
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
        </span>
      </div>
    </Link>
  );
}
