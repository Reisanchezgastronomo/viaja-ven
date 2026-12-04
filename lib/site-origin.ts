// Las vistas previas deben compartir su propia imagen, no la imagen de producción.
export function siteOrigin() {
 if (process.env.VERCEL_ENV === 'preview') {
  return 'https://' + (process.env.VERCEL_BRANCH_URL || 'viaja-ven-git-viaja-evolucion-2026-12-08-rei-sanchez.vercel.app');
 }
 return (process.env.NEXT_PUBLIC_SITE_URL || 'https://viaja-ven-rei-sanchez.vercel.app').replace(/\/$/,'');
}
