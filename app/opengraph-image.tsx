import { ImageResponse } from 'next/og';
import { profile } from '@/lib/portfolio';

export const alt = 'Pranesh B R, full stack developer and M.Sc. Software Systems student';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', background: '#160f28', color: '#fff5ed', padding: 76 }}>
      <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, borderTop: '3px solid #c3f580', paddingTop: 32 }}>
        <div style={{ display: 'flex', fontSize: 22, letterSpacing: 4, color: '#f4be78' }}>SOFTWARE ENGINEERING PORTFOLIO</div>
        <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, letterSpacing: -5, marginTop: 25 }}>{profile.name.toUpperCase()}</div>
        <div style={{ display: 'flex', marginTop: 8, fontSize: 36, color: '#c3f580' }}>Full stack developer</div>
        <div style={{ display: 'flex', marginTop: 24, fontSize: 24, color: '#d5c9df' }}>{profile.location}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#c3f580', color: '#160f28', width: 172, height: 172, fontSize: 72, fontWeight: 700, letterSpacing: -5 }}>PB</div>
    </div>,
    size,
  );
}
