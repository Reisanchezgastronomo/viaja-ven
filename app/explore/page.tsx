import type { Metadata } from 'next';
import ExploreClient from './ExploreClient';
import { routes } from '@/lib/mock/routes';
import { activeSiteUrl, publicSiteUrl, shareImageUrl } from '@/lib/share-metadata';

type Search = { route?: string | string[]; seccion?: string | string[] };
type Props = { searchParams: Promise<Search> };

/** Cada enlace compartido identifica su ruta, sin duplicar el explorador. */
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const query = await searchParams;
  const slug = Array.isArray(query.route) ? query.route[0] : query.route;
  const route = routes.find((item) => item.slug === slug);
  const isFood = query.seccion === 'comer';
  const isProgram = query.seccion === 'programacion';
  const isStay = query.seccion === 'alojamiento';
  const isTransport = query.seccion === 'transporte';
  const isMice = query.seccion === 'mice';
  const isPromotion = query.seccion === 'ofertas';
  const pagePath = isMice ? '/explore?seccion=mice' : isPromotion ? '/explore?seccion=ofertas' : isTransport ? '/explore?seccion=transporte' : isStay ? '/explore?seccion=alojamiento' : isProgram ? '/explore?seccion=programacion' : isFood ? '/explore?seccion=comer' : route ? `/explore?route=${encodeURIComponent(route.slug)}` : '/explore';
  const title = isMice ? 'VIAJA MICE · Programas corporativos | Turismo gastronómico' : isPromotion ? 'VIAJA · Ofertas y atracciones | Turismo gastronómico' : isTransport ? 'VIAJA · Transporte | Turismo gastronómico' : isStay ? 'VIAJA · Alojamiento | Turismo gastronómico' : isProgram ? 'VIAJA · Programación | Turismo gastronómico' : isFood ? 'VIAJA · Dónde comer | Turismo gastronómico' : route
    ? `VIAJA · ${route.title} | La Colonia Tovar`
    : 'VIAJA · Experiencias gastronómicas | La Colonia Tovar';
  const description = isMice ? 'Experiencias patrimoniales y culturales a través del turismo gastronómico para hoteles, reuniones, congresos e incentivos. Solicita tu programa en VIAJA.' : isPromotion ? 'Descubre propuestas gastronómicas, estancias y actividades para disfrutar más de los destinos.' : isTransport ? 'Consulta traslados hacia destinos, movilidad interna y conexiones marítimas en VIAJA.' : isStay ? 'Descubre hoteles, posadas y cabañas. Consulta estancias y escapadas en VIAJA.' : isProgram ? 'Descubre talleres, recorridos, mesas y encuentros de turismo gastronómico. Consulta actividades en VIAJA.' : isFood ? 'Descubre establecimientos, menús, meriendas y productos de origen. Solicita disponibilidad en VIAJA.' : route
    ? route.description
    : 'Café + Bakery, cocina tradicional coloniera y experiencias gastronómicas de La Colonia Tovar. Explora y selecciona tu recorrido.';
  const image = shareImageUrl('colonia', route?.slug);
  return {
    title,
    description,
    alternates: { canonical: publicSiteUrl + pagePath },
    openGraph: {
      title, description,
      url: activeSiteUrl + pagePath,
      siteName: 'VIAJA · Venezuela Auténtica',
      images: [{ url: image, width: 1200, height: 630, alt: title, type: 'image/jpeg' }],
      locale: 'es_VE',
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default function ExplorePage() {
  return <ExploreClient />;
}
