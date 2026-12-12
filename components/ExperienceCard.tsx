'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Experience } from '@/lib/types';
import { categoryLabel } from '@/lib/category-labels';
import { usePlan } from '@/lib/plan-context';

interface ExperienceCardProps {
  experience: Experience;
  showAddToPlan?: boolean;
}

/** Ficha sobria: imagen, contexto y acción. Sin puntuaciones o tarifas ficticias. */
export default function ExperienceCard({ experience, showAddToPlan = true }: ExperienceCardProps) {
  const { addExperience, removeExperience, isInPlan } = usePlan();
  const inPlan = isInPlan(experience.id);
  return (
    <article className="group flex min-w-0 flex-col border-b border-[#DCD2C8] bg-[#FFFCF8] pb-6">
      <Link href={`/x/${experience.slug}`} className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-dark">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#DED6CD]">
          <Image
            src={experience.imageUrl}
            alt={experience.title}
            quality={85}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transition-none"
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
          />
        </div>
        <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#720F22]">{categoryLabel(experience.category)}</p>
        <h3 className="mt-2 font-[family-name:var(--font-editorial)] text-[clamp(1.4rem,2vw,1.9rem)] leading-[1.14] text-[#30231E] group-hover:text-[#720F22]">
          {experience.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-[1.7] text-[#6D6058]">{experience.shortDescription}</p>
      </Link>
      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <Link href={`/x/${experience.slug}`} className="text-xs font-semibold text-[#720F22] underline underline-offset-4">
          Conocer más
        </Link>
        {showAddToPlan && (
          <button
            type="button"
            onClick={() => inPlan ? removeExperience(experience.id) : addExperience(experience)}
            className={`min-h-10 border px-3 text-xs font-semibold transition-colors ${inPlan
              ? 'border-[#720F22] bg-[#720F22] text-white'
              : 'border-[#720F22] text-[#720F22] hover:bg-[#720F22] hover:text-white'}`}
            aria-label={inPlan ? `Quitar ${experience.title} del plan` : `Añadir ${experience.title} al plan`}
            aria-pressed={inPlan}
          >
            {inPlan ? 'En mi plan ✓' : '+ Mi plan'}
          </button>
        )}
      </div>
    </article>
  );
}
