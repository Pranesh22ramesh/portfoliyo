import type { Metadata } from 'next';
import './globals.css';
import { github, linkedin, profile, site } from '@/lib/portfolio';

const title = `${profile.name} | Software Engineering Portfolio`;
const description = 'Software engineering portfolio of Pranesh B R. Explore full stack projects, internship experience and npm and PyPI package risk research.';

export const metadata: Metadata = {
  metadataBase:new URL(site),
  title:{default:title,template:`%s | ${profile.name}`},
  description,
  icons:{icon:'/favicon.svg'},
  openGraph:{type:'website',url:site,title,description,images:[{url:'/opengraph-image',width:1200,height:630,alt:'Pranesh B R, software engineering portfolio'}]},
  twitter:{card:'summary_large_image',title,description,images:['/opengraph-image']},
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en" suppressHydrationWarning><body className="font-sans bg-background text-foreground">
    <script dangerouslySetInnerHTML={{__html:"try{const theme=localStorage.getItem('portfolio-color-scheme');if(theme==='dark'||theme==='light')document.documentElement.dataset.folioTheme=theme}catch(e){}"}}/>
    {children}
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
      '@context':'https://schema.org','@type':'Person',name:profile.name,alternateName:'Pranesh Ramesh',url:site,
      affiliation:{'@type':'CollegeOrUniversity',name:'Kongu Engineering College'},sameAs:[github,linkedin],
    })}}/>
  </body></html>;
}
