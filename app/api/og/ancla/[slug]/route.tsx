import { ImageResponse } from 'next/og';
import { getAnchorProposal } from '@/lib/anchor-proposals';
import { ogArtwork } from '@/lib/og-art';
export const runtime='nodejs';
export const dynamic='force-static';
export function generateStaticParams(){return [{slug:'charcuteria-tovar'}]}
export async function GET(_req:Request,{params}:{params:Promise<{slug:string}>}){
 const p=getAnchorProposal((await params).slug);
 if(!p)return new Response('Not found',{status:404});
 const artwork=p.artwork.match(/^\/images\/identidad\/([a-z]+)\.webp$/)?.[1]||'charcuteria';
 const src=await ogArtwork(artwork);
 return new ImageResponse(
 <div style={{display:'flex',width:1200,height:630,background:'#16352F',color:'#F6F1E7',fontFamily:'sans-serif'}}>
  <div style={{display:'flex',flexDirection:'column',width:715,padding:'48px 42px 38px 55px',justifyContent:'space-between'}}>
   <div style={{display:'flex',fontSize:23,letterSpacing:2,color:'#E0C38A',fontWeight:700}}>VENEZUELA AUTÉNTICA</div>
   <div style={{display:'flex',flexDirection:'column',gap:10}}>
    <div style={{display:'flex',fontSize:44,color:'#E0C38A',fontWeight:600}}>VIAJA con</div>
    <div style={{display:'flex',fontSize:p.company.length>22?56:72,fontWeight:800,lineHeight:1.03,letterSpacing:-2}}>{p.company}</div>
    <div style={{display:'flex',fontSize:33,marginTop:20,lineHeight:1.18}}>{p.headline}</div>
   </div>
   <div style={{display:'flex',flexDirection:'column',gap:9,borderTop:'1px solid #81947F',paddingTop:19}}>
    <div style={{display:'flex',fontSize:23,color:'#E0C38A'}}>Nodo turístico · {p.node}</div>
    <div style={{display:'flex',fontSize:18}}>Propuesta demostrativa de empresa ancla</div>
   </div>
  </div>
  <div style={{display:'flex',width:485,height:630,position:'relative',overflow:'hidden'}}>
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <img src={src} width={485} height={630} style={{objectFit:'cover'}} alt=""/>
   <div style={{display:'flex',position:'absolute',bottom:0,left:0,width:485,padding:'15px 20px',background:'#16352F',color:'#E0C38A',fontSize:16}}>Identidad · Experiencia · Negocio</div>
  </div>
 </div>,{width:1200,height:630,headers:{'Cache-Control':'public, max-age=3600, s-maxage=86400'}});
}
