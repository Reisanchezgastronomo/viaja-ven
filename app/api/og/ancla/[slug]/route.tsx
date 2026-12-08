import { ImageResponse } from 'next/og';
import { getAnchorProposal } from '@/lib/anchor-proposals';
import { ogArtwork } from '@/lib/og-art';
export const runtime='nodejs';
export const dynamic='force-static';
export function generateStaticParams(){return [{slug:'charcuteria-tovar'},{slug:'latino-aleman'}]}
export async function GET(_req:Request,{params}:{params:Promise<{slug:string}>}){
 const p=getAnchorProposal((await params).slug);
 if(!p)return new Response('Not found',{status:404});
 const artwork=p.artwork.match(/^\/images\/identidad\/([a-z]+)\.webp$/)?.[1]||'charcuteria';
 const src=await ogArtwork(artwork);
 return new ImageResponse(
 <div style={{display:'flex',width:1200,height:630,background:'#F7F1E7',color:'#26372F',fontFamily:'sans-serif'}}>
  <div style={{display:'flex',flexDirection:'column',width:545,padding:'43px 32px 35px 40px',justifyContent:'space-between',borderLeft:'12px solid #A5472F'}}>
   <div style={{display:'flex',fontSize:22,letterSpacing:1.6,fontWeight:700}}>VENEZUELA AUTÉNTICA</div>
   <div style={{display:'flex',flexDirection:'column',gap:10}}>
    <div style={{display:'flex',fontSize:39,color:'#A5472F',fontWeight:700}}>VIAJA con</div>
    <div style={{display:'flex',fontSize:p.company.length>22?47:63,fontWeight:800,lineHeight:1.03,letterSpacing:-1.6}}>{p.company}</div>
    <div style={{display:'flex',fontSize:30,marginTop:19,lineHeight:1.18,color:'#625D54'}}>{p.headline}</div>
   </div>
   <div style={{display:'flex',flexDirection:'column',gap:10,borderTop:'1px solid #D5C9B7',paddingTop:18}}>
    <div style={{display:'flex',fontSize:22,fontWeight:700,color:'#A5472F'}}>Nodo turístico · {p.node}</div>
    <div style={{display:'flex',fontSize:18,color:'#625D54'}}>Propuesta demostrativa de empresa ancla</div>
   </div>
  </div>
  <div style={{display:'flex',width:655,height:630,position:'relative',overflow:'hidden'}}>
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <img src={src} width={655} height={630} style={{objectFit:'cover'}} alt=""/>
   <div style={{display:'flex',position:'absolute',bottom:0,left:0,width:655,padding:'18px 22px',background:'#A5472F',color:'#FFFCF6',fontSize:20,fontWeight:700}}>Identidad · Experiencia · Negocio</div>
  </div>
 </div>,{width:1200,height:630,headers:{'Cache-Control':'public, max-age=3600, s-maxage=86400'}});
}
