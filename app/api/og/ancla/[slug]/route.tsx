import { ImageResponse } from 'next/og';
import { getAnchorProposal } from '@/lib/anchor-proposals';
export const runtime='edge';
export async function GET(_req:Request,{params}:{params:Promise<{slug:string}>}){
 const p=getAnchorProposal((await params).slug);
 if(!p)return new Response('Not found',{status:404});
 return new ImageResponse(
 <div style={{width:1200,height:630,display:'flex',position:'relative',overflow:'hidden',background:'#16352F',color:'#F6F1E7',padding:'48px 56px',fontFamily:'sans-serif'}}>
  <div style={{position:'absolute',right:-95,top:-105,width:660,height:660,borderRadius:'50%',border:'2px solid #6E7757',display:'flex'}}/>
  <div style={{position:'absolute',right:-45,top:-55,width:560,height:560,borderRadius:'50%',border:'1px solid #6E7757',display:'flex'}}/>
  <div style={{display:'flex',flexDirection:'column',justifyContent:'space-between',width:'100%'}}>
   <div style={{display:'flex',alignItems:'center',gap:15,color:'#E0C38A',fontSize:21,fontWeight:700,letterSpacing:2}}><div style={{display:'flex',width:12,height:12,background:'#E0C38A',borderRadius:6}}/>VENEZUELA AUTÉNTICA</div>
   <div style={{display:'flex',flexDirection:'column',gap:10,maxWidth:1050}}>
    <div style={{display:'flex',fontSize:38,color:'#E0C38A'}}>VIAJA con</div>
    <div style={{display:'flex',fontSize:p.company.length>22?74:88,fontWeight:800,letterSpacing:-2,lineHeight:1.04}}>{p.company}</div>
    <div style={{display:'flex',fontSize:35,marginTop:16,maxWidth:850,lineHeight:1.2}}>{p.headline}</div>
   </div>
   <div style={{display:'flex',borderTop:'1px solid #8E9271',paddingTop:20,justifyContent:'space-between',alignItems:'center'}}>
    <div style={{display:'flex',flexDirection:'column',gap:6}}><div style={{display:'flex',fontSize:23,color:'#E0C38A'}}>Nodo turístico · {p.node}</div><div style={{display:'flex',fontSize:19}}>Propuesta demostrativa de empresa ancla</div></div>
    <div style={{display:'flex',fontSize:20,color:'#E0C38A'}}>Identidad · Experiencia · Negocio</div>
   </div>
  </div>
 </div>,{width:1200,height:630,headers:{'Cache-Control':'public, max-age=0, s-maxage=3600'}});
}
