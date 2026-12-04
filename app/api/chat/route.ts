import { email } from '@/lib/portfolio';

const replies = [
  { terms:/resume|about|profile/i, text:'Download Pranesh’s [Resume](/resume.pdf) or read his [profile](/).' },
  { terms:/skill|stack|react|python/i, text:'See [Technical skills](/#skills) for frontend, mobile, backend, cloud and applied ML.' },
  { terms:/project|work|code/i, text:'See [Selected work](/#work) for case studies and GitHub repositories.' },
  { terms:/intern|job|experience/i, text:'Pranesh was a Full Stack Developer Intern at JAC MediaLand and a Software Developer Intern at Twincord. See [Experience](/#experience).' },
  { terms:/course|award|certif/i, text:'See [Certifications](/#credentials) for certificate images and issuer links.' },
  { terms:/contact|email/i, text:'Reach Pranesh by [email](mailto:'+email+') or visit [Contact](/#contact).' },
];

export async function POST(request:Request) {
  try {
    const body=await request.json();
    const message=Array.isArray(body?.messages)?body.messages[body.messages.length-1]?.content:undefined;
    if(typeof message!=='string'||message.length>2000)return new Response('Invalid message.',{status:400});
    const text=replies.find(entry=>entry.terms.test(message))?.text??'Open the [portfolio](/) for projects, education, experience and credentials.';
    return new Response('data: '+JSON.stringify({type:'content_block_delta',delta:{text}})+'\n\ndata: [DONE]\n\n',
      {headers:{'Content-Type':'text/event-stream; charset=utf-8','Cache-Control':'no-store'}});
  } catch {
    return new Response('Invalid request.',{status:400});
  }
}
