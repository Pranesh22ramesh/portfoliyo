import { ImageResponse } from 'next/og';

export const alt='Pranesh B R — Engineer in motion, software engineering portfolio';
export const size={width:1200,height:630};
export const contentType='image/png';

export default function OpenGraphImage(){
  return new ImageResponse(<div style={{width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'center',padding:'74px 84px',background:'#111312',color:'#f2eee4',position:'relative',overflow:'hidden'}}>
    <div style={{position:'absolute',right:'80px',top:'-150px',width:'690px',height:'690px',border:'1px solid #ffffff2a',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center'}}><div style={{width:'535px',height:'535px',border:'1px dashed #ffffff30',borderRadius:'50%',display:'flex'}}/><div style={{position:'absolute',right:'12px',top:'355px',width:'13px',height:'13px',borderRadius:'50%',background:'#ef5136',display:'flex'}}/></div>
    <div style={{display:'flex',fontSize:20,letterSpacing:5,color:'#c5c0b5'}}>PR / SOFTWARE ENGINEERING PORTFOLIO</div>
    <div style={{display:'flex',fontSize:112,fontWeight:700,letterSpacing:-8,marginTop:27}}>Engineer <span style={{color:'#ef5136'}}>.</span></div>
    <div style={{display:'flex',fontSize:83,fontFamily:'Georgia',fontStyle:'italic',letterSpacing:-5,color:'#d5cfc2',marginTop:-5}}>in motion</div>
    <div style={{display:'flex',marginTop:29,fontSize:25,color:'#c5c0b5'}}>Pranesh B R · Full stack development · Applied machine learning</div>
    <div style={{display:'flex',position:'absolute',bottom:'52px',left:'84px',fontSize:16,letterSpacing:3,color:'#ef5136'}}>PR</div>
  </div>,size);
}
