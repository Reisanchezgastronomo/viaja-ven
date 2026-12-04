import { ImageResponse } from 'next/og';
import { ogArtwork } from '@/lib/og-art';
export const runtime='nodejs';
export const dynamic='force-static';
export async function GET(){
 const [charcuteria,agricultura,bakery]=await Promise.all(['charcuteria','agricultura','bakery'].map(ogArtwork));
 return new ImageResponse(
 <div style={{display:'flex',width:1200,height:630,background:'#F7F1E7',color:'#26372F',fontFamily:'sans-serif'}}>
  <div style={{display:'flex',flexDirection:'column',width:535,padding:'44px 30px 34px 40px',justifyContent:'space-between',borderLeft:'12px solid #A5472F'}}>
   <div style={{display:'flex',fontSize:21,letterSpacing:1.6,color:'#26372F',fontWeight:700}}>VENEZUELA AUTÉNTICA</div>
   <div style={{display:'flex',flexDirection:'column',gap:12}}>
    <div style={{display:'flex',fontSize:102,fontWeight:800,lineHeight:1,letterSpacing:-4}}>VIAJA</div>
    <div style={{display:'flex',fontSize:35,fontWeight:700,lineHeight:1.15}}>Plataforma de turismo gastronómico</div>
    <div style={{display:'flex',fontSize:26,fontWeight:600,lineHeight:1.18,color:'#A5472F',marginTop:8}}>Transformamos territorios en destinos de valor.</div>
   </div>
   <div style={{display:'flex',flexDirection:'column',gap:9,borderTop:'1px solid #D5C9B7',paddingTop:16}}>
    <div style={{display:'flex',fontSize:19,fontWeight:700,color:'#A5472F'}}>Experiencias · Rutas · Identidad · Negocio</div>
    <div style={{display:'flex',fontSize:16,color:'#625D54'}}>Dirección Ejecutiva · INTEGRA · Sello Valor · SCI</div>
   </div>
  </div>
  <div style={{display:'flex',flexDirection:'column',width:665,height:630,background:'#F7F1E7',gap:5}}>
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <img src={charcuteria} width={665} height={365} style={{objectFit:'cover'}} alt=""/>
   <div style={{display:'flex',gap:5}}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={agricultura} width={330} height={260} style={{objectFit:'cover'}} alt=""/>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={bakery} width={330} height={260} style={{objectFit:'cover'}} alt=""/>
   </div>
  </div>
 </div>,{width:1200,height:630,headers:{'Cache-Control':'public, max-age=3600, s-maxage=86400'}});
}
