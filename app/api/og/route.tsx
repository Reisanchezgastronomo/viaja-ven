import { ImageResponse } from 'next/og';
import { ogArtwork } from '@/lib/og-art';
export const runtime='nodejs';
export const dynamic='force-static';

export async function GET(){
 const [charcuteria,agricultura,cafe]=await Promise.all(['charcuteria','agricultura','cafe'].map(ogArtwork));
 return new ImageResponse(
 <div style={{display:'flex',width:1200,height:630,position:'relative',background:'#16352F',color:'#F6F1E7',fontFamily:'sans-serif'}}>
  <div style={{display:'flex',flexDirection:'column',width:708,padding:'48px 45px 39px 56px',justifyContent:'space-between'}}>
   <div style={{display:'flex',fontSize:24,letterSpacing:2,color:'#E0C38A',fontWeight:700}}>VENEZUELA AUTÉNTICA</div>
   <div style={{display:'flex',flexDirection:'column'}}>
    <div style={{display:'flex',fontSize:110,fontWeight:800,lineHeight:1,letterSpacing:-4}}>VIAJA</div>
    <div style={{display:'flex',fontSize:39,fontWeight:700,lineHeight:1.16,marginTop:18}}>Plataforma de turismo gastronómico</div>
    <div style={{display:'flex',fontSize:29,lineHeight:1.18,color:'#E0C38A',marginTop:22}}>Transformamos territorios en destinos de valor.</div>
   </div>
   <div style={{display:'flex',flexDirection:'column',gap:10,borderTop:'1px solid #81947F',paddingTop:20}}>
    <div style={{display:'flex',fontSize:23,color:'#E0C38A'}}>Experiencias · Rutas · Identidad · Negocio</div>
    <div style={{display:'flex',fontSize:17}}>Dirección Ejecutiva · INTEGRA · Sello Valor · SCI</div>
   </div>
  </div>
  <div style={{display:'flex',flexDirection:'column',width:492,height:630,background:'#BFA16B',padding:0,gap:3}}>
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <img src={charcuteria} width={492} height={355} style={{objectFit:'cover'}} alt=""/>
   <div style={{display:'flex',gap:3}}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={agricultura} width={244} height={272} style={{objectFit:'cover'}} alt=""/>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={cafe} width={245} height={272} style={{objectFit:'cover'}} alt=""/>
   </div>
  </div>
 </div>,{width:1200,height:630,headers:{'Cache-Control':'public, max-age=3600, s-maxage=86400'}});
}
