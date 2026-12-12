import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ExploreClient from '@/app/explore/ExploreClient';
import { routes } from '@/lib/mock/routes';
import { activeSiteUrl, publicSiteUrl, shareImageUrl } from '@/lib/share-metadata';

type Props = { params: Promise<{ slug: string }> };

// Una URL independiente por ruta. No depende de parámetros de búsqueda,
// animaciones de entrada ni del estado previo del navegador.
export const dynamicParams = false;

export function generateStaticParams() {
  return routes.map((route) => ({ slug: route.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const route = routes.find((item) => item.slug === slug);
  if (!route) return { title: 'Ruta no encontrada | VIAJA' };

  const path = `/rutas/${route.slug}`;
  const title = `VIAJA · ${route.title} | La Colonia Tovar`;
  const image = shareImageUrl('colonia', route.slug);

  return {
    title,
    description: route.description,
    alternates: { canonical: publicSiteUrl + path },
    openGraph: {
      title,
      description: route.description,
      url: activeSiteUrl + path,
      siteName: 'VIAJA · Venezuela Auténtica',
      images: [{ url: image, width: 1200, height: 630, alt: title, type: 'image/png' }],
      locale: 'es_VE',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: route.description,
      images: [image],
    },
  };
}

export default async function RoutePage({ params }: Props) {
  const { slug } = await params;
  const route = routes.find((item) => item.slug === slug);
  if (!route) notFound();
  return <ExploreClient fixedRouteSlug={route.slug} />;
}
