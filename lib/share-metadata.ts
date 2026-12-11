/** URL de compartir: la tarjeta de una vista previa debe usar SU despliegue, no la producción antigua. */
export const publicSiteUrl = 'https://viaja-ven-rei-sanchez.vercel.app';
export const activeSiteUrl =
    process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : publicSiteUrl;

export const shareImageUrl = (destination: 'colonia' | 'costa' = 'colonia') =>
    `${activeSiteUrl}/api/og?destino=${destination}&v=5`;
