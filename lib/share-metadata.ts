/** URL de compartir: la tarjeta de una vista previa debe usar SU despliegue, no la producción antigua. */
export const publicSiteUrl = 'https://viaja-ven-rei-sanchez.vercel.app';
// Alias corto y estable asignado a la revisión VIAJA, sin números de despliegue.
export const activeSiteUrl =
    process.env.VERCEL_ENV === 'preview'
        ? 'https://viaja-gastro.vercel.app'
        : publicSiteUrl;

export const shareImageUrl = (destination: 'colonia' | 'costa' = 'colonia', routeSlug?: string) => {
    const extra = routeSlug ? `&ruta=${encodeURIComponent(routeSlug)}` : '';
    return `${activeSiteUrl}/api/og?destino=${destination}${extra}&v=6`;
};
