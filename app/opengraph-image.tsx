import { ImageResponse } from 'next/og';

export const alt='Pranesh B R, software engineering portfolio';
export const size={width:1200,height:630};
export const contentType='image/png';

export default function OpenGraphImage(){
  return new ImageResponse(<div style={{width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'center',padding:'90px',background:'#f5f3ed',color:'#203b32',borderTop:'22px solid #203b32'}}>
    <div style={{display:'flex',fontSize:30,letterSpacing:5,color:'#425c4e'}}>SOFTWARE ENGINEERING PORTFOLIO</div>
    <div style={{display:'flex',fontSize:112,fontWeight:700,letterSpacing:-7}}>Pranesh B R<span style={{color:'#a7432b'}}>.</span></div>
    <div style={{display:'flex',fontSize:35,color:'#425c4e'}}>Full stack development, software projects and research</div>
  </div>,size);
}
