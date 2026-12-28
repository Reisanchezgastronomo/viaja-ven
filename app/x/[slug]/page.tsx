'use client';

import CommercialTerms from '@/components/CommercialTerms';
import { use, useState, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Toast from '@/components/ui/Toast';
import ExperienceCard from '@/components/ExperienceCard';
import { getExperienceBySlug, experiences } from '@/lib/mock/experiences';
import { categoryLabel } from '@/lib/category-labels';
import { usePlan } from '@/lib/plan-context';

interface ExperienceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default function ExperienceDetailPage({ params }: ExperienceDetailPageProps) {
  const { slug } = use(params);
  const experience = getExperienceBySlug(slug);
  const { addExperience, removeExperience, isInPlan } = usePlan();
  const [showToast, setShowToast] = useState(false);

  const handleTogglePlan = useCallback(() => {
    if (!experience) return;
    if (isInPlan(experience.id)) {
      removeExperience(experience.id);
    } else {
      addExperience(experience);
      setShowToast(true);
    }
  }, [experience, isInPlan, addExperience, removeExperience]);

  if (!experience) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h1 className="font-[family-name:var(--font-editorial)] text-4xl">Experiencia no encontrada</h1>
        <p className="my-6 text-text-muted">La experiencia que buscas no está disponible.</p>
        <Button href="/explore">Explorar experiencias</Button>
      </div>
    );
  }

  const inPlan = isInPlan(experience.id);
  const similar = experiences.filter((e) => e.category === experience.category && e.id !== experience.id).slice(0, 3);
  const duration = experience.durationMinutes >= 60
    ? `${Math.round(experience.durationMinutes / 60 * 10) / 10} h aprox.`
    : `${experience.durationMinutes} min aprox.`;

  return (
    <div className="page-enter bg-[#FFFCF8]">
      <nav aria-label="Migas de pan" className="mx-auto max-w-7xl px-6 pb-5 pt-7 text-xs text-[#6D6058]">
        <Link href="/" className="hover:text-primary-dark">VIAJA</Link>
        <span className="px-2">/</span>
        <Link href="/explore" className="hover:text-primary-dark">Experiencias</Link>
        <span className="px-2">/</span>
        <span aria-current="page" className="text-[#30231E]">{experience.title}</span>
      </nav>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[53%_47%] lg:gap-14 lg:pb-14">
        <div className="relative min-h-[330px] overflow-hidden bg-[#E0D8CE] sm:min-h-[520px]">
          <Image
            src={experience.imageUrl}
            alt={experience.title}
            quality={85}
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 53vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center py-5 lg:pr-10">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-dark">
            {categoryLabel(experience.category)} · La Colonia Tovar
          </p>
          <h1 className="font-[family-name:var(--font-editorial)] text-[clamp(2.75rem,5vw,5.8rem)] font-normal leading-[1.04] tracking-[-0.03em] text-[#30231E]">
            {experience.title}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-[1.85] text-[#51443C] sm:text-lg">
            {experience.shortDescription}
          </p>
          <div className="mt-9 grid grid-cols-2 gap-5 border-y border-line py-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-text-muted">Tiempo estimado</p>
              <p className="mt-2 text-sm font-semibold text-[#30231E]">{duration}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-text-muted">Ideal para</p>
              <p className="mt-2 text-sm font-semibold text-[#30231E]">{experience.idealFor.join(' · ')}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleTogglePlan}
              aria-pressed={inPlan}
              className="inline-flex min-h-12 items-center justify-center bg-[#720F22] px-6 text-sm font-semibold text-white hover:bg-[#8A1528]"
            >
              {inPlan ? 'Quitar del plan' : 'Añadir a mi recorrido'}
            </button>
            <Link href="/plan?source=selection" className="inline-flex min-h-12 items-center justify-center border-b border-primary-dark px-3 text-sm font-semibold text-primary-dark">
              Abrir planificador ↗
            </Link>
          </div>
          <p className="mt-4 max-w-md text-xs leading-relaxed text-[#6D6058]">
            Recorrido ilustrativo para explorar posibilidades. La selección no confirma disponibilidad ni precio.
          </p>
          <CommercialTerms section="experiencia"/>
          {experience.imageCredit && (
            <p className="mt-3 max-w-lg text-[11px] leading-relaxed text-[#6D6058]">
              Fotografía referencial: <a href={experience.imageCredit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{experience.imageCredit.author}</a>
              {' · '}<a href={experience.imageCredit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{experience.imageCredit.license}</a>
              {' · '}Recorte adaptable; la imagen no acredita un proveedor local.
            </p>
          )}
        </div>
      </section>

      <section className="border-t border-line bg-[#F3F0E9] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[36%_64%] md:gap-16">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.19em] text-primary-dark">El valor de conocer</p>
            <h2 className="mt-5 font-[family-name:var(--font-editorial)] text-4xl font-normal leading-[1.1] text-[#30231E] sm:text-5xl">
              Más allá de una parada.
            </h2>
          </div>
          <div className="space-y-7">
            <p className="max-w-2xl text-base leading-[1.95] text-[#51443C]">{experience.description}</p>
            <div className="border-t border-line pt-7">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-dark">Temas de esta experiencia</p>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {experience.tags.map((tag) => (
                  <span key={tag} className="border-b border-[#C7B8AA] pb-1 text-sm text-[#51443C]">{tag}</span>
                ))}
              </div>
            </div>
            <p className="text-xs text-text-muted">Contexto territorial: {experience.locationName}.</p>
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
          <p className="text-[11px] font-semibold uppercase tracking-[0.19em] text-primary-dark">Sigue explorando</p>
          <h2 className="mt-4 mb-10 font-[family-name:var(--font-editorial)] text-4xl font-normal text-[#30231E] sm:text-5xl">
            Otras experiencias para descubrir
          </h2>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((item) => <ExperienceCard key={item.id} experience={item} />)}
          </div>
        </section>
      )}

      <Toast message="Experiencia añadida a tu plan" isVisible={showToast} onDismiss={() => setShowToast(false)} />
    </div>
  );
}
