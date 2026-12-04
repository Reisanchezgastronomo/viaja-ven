// Un único origen canónico para la página y todos sus metadatos de compartición.
export function siteOrigin(){
 const explicit=process.env.NEXT_PUBLIC_SITE_URL;
 const netlify=process.env.NETLIFY==='true' ? (process.env.CONTEXT==='production'?process.env.URL:process.env.DEPLOY_PRIME_URL||process.env.URL) : undefined;
 const vercel=process.env.VERCEL_ENV==='preview' ? 'https://viaja-venezuela-autentica.vercel.app' : undefined;
 return (netlify || vercel || explicit || 'https://viaja-ven-rei-sanchez.vercel.app').replace(/\/$/,'');
}
