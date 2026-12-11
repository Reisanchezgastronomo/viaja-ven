'use client';

import Image from 'next/image';
import type { Experience } from '@/lib/types';
import { usePlan } from '@/lib/plan-context';

interface ExperienceCardProps {
    experience: Experience;
    showAddToPlan?: boolean;
}

const priceTierLabel: Record<string, string> = {
    económico: '$',
    medio: '$$',
    premium: '$$$',
};

export default function ExperienceCard({
    experience,
    showAddToPlan = true,
}: ExperienceCardProps) {
    const { addExperience, removeExperience, isInPlan } = usePlan();
    const inPlan = isInPlan(experience.id);

    return (
        <div className="group overflow-hidden border border-line bg-[#FFFCF8] transition-colors hover:border-primary-soft">
            {/* Image container */}
            <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                    src={experience.imageUrl}
                    alt={experience.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 80vw, (max-width: 1024px) 33vw, 25vw"
                />
            </div>

            {/* Content */}
            <div className="px-5 py-5">
                <h3 className="font-heading font-normal text-[22px] text-[#30231E] leading-tight line-clamp-2 group-hover:text-primary-dark transition-colors">
                    {experience.title}
                </h3>
                <p className="text-sm text-text-muted mt-3 line-clamp-2 leading-relaxed">
                    {experience.shortDescription}
                </p>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-line">
                    <span className="text-xs font-semibold tracking-[0.08em] uppercase text-text-muted">
                        {priceTierLabel[experience.priceTier]}
                    </span>
                    {showAddToPlan && (
                        <button
                            onClick={() =>
                                inPlan
                                    ? removeExperience(experience.id)
                                    : addExperience(experience)
                            }
                            className={`cursor-pointer w-9 h-9 border border-line flex items-center justify-center transition-colors duration-200 ${inPlan
                                ? 'bg-primary text-white scale-100 hover:bg-primary-dark'
                                : 'bg-surface text-text-muted hover:bg-primary/10 hover:text-primary hover:scale-105'
                                }`}
                            aria-label={inPlan ? 'Quitar del plan' : 'Agregar al plan'}
                        >
                            {inPlan ? (
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M4 8h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                </svg>
                            ) : (
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M8 4v8M4 8h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                </svg>
                            )}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
