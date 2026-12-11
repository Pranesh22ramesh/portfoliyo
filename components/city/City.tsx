'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { BookOpen, Camera, Car, Compass, FileText, Flag, Gauge, Map, Settings, Smartphone, Star, Volume2, VolumeX } from 'lucide-react';
import { bounds, columns, distance, districts, parking, pets, spawn, stamps, streets, type District, type DistrictId } from '@/lib/city';
import { roadRoute as route } from '@/lib/city-route';
import { neighbors, type Neighbor } from '@/lib/neighbors';
import { emptyInput, type InputKey } from '@/lib/city-motion';
import type { Game, Preferences, Snapshot, Stats } from './engine';
import { roomLabels as roomTitle, type RoomId } from '@/lib/rooms';
import { canCompleteMission, missions, type Mission, type MissionId } from '@/lib/missions';
import { startAudio } from './audio';
import { credentials, profile, projects } from '@/lib/portfolio';
import { ProjectDetail, CredentialDetail } from './PortfolioDetail';
import { Portfolio } from './Portfolio';
import { Directory } from './Directory';

const defaults:Preferences={quality:'medium',light:'cycle',audio:false,color:'#ff664d',seenIntro:false};
const paint=['#ff664d','#5cb6ff','#a994ff','#8ce2a4','#ffc556','#eef3ff'];
const initial:Snapshot={...spawn,speed:0,driving:true,health:100,water:0,near:null,neighbor:-1,pet:-1,night:false,height:0,room:null,pace:'idle'};
const directions:Record<string,InputKey>={KeyW:'up',ArrowUp:'up',KeyS:'down',ArrowDown:'down',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',Space:'brake',ShiftLeft:'sprint',ShiftRight:'sprint',KeyX:'walk'};
const aliases:Record<string,string>={education:'university',certifications:'achievements',about:'home'};
type Detail = {kind:'project'|'credential';id:string;origin:DistrictId};
type Panel = 'phone'|'detail'|'directory'|'resume'|'map'|'settings'|'passport'|'photo'|'tutorial'|'destination'|'pet'|'neighbor';
const prefKey='developer-world-preferences-v1', progressKey='developer-world-passport-v1', missionKey='developer-world-missions-v1';
function load(key:string):unknown { try{return JSON.parse(localStorage.getItem(key)??'null');}catch{return null;} }
function save(key:string,value:unknown) {try{localStorage.setItem(key,JSON.stringify(value));}catch{/* storage may be disabled */}}
function savedPrefs():Preferences{
  const p=load(prefKey) as Partial<Preferences>|null;
  return {
    quality:p?.quality==='low'||p?.quality==='high'?p.quality:defaults.quality,
    light:p?.light==='day'||p?.light==='night'?p.light:defaults.light,
    audio:p?.audio===true, color:paint.includes(p?.color??'')?p!.color!:defaults.color, seenIntro:p?.seenIntro===true,
  };
}
function CityMap({hud,goal,select}:{hud:Snapshot;goal?:District;select?:(d:District)=>void}){
  const height=bounds.bottom-bounds.top, width=bounds.right-bounds.left;
  const {x,z}=hud;
  const waypoints=useMemo(()=>goal?route({x,z},goal):[],[x,z,goal]);
  const points=waypoints.map(p=>p.x+','+p.z).join(' ');

  return <svg viewBox={`${bounds.left} ${bounds.top} ${width} ${height}`} className="dw-minimap" role={select?'group':'img'} aria-label="City map">
    <rect x={bounds.left} y={bounds.top} width={width} height={height} fill="#193633"/>
    <rect x={bounds.left} y="-8" width={width} height="16" fill="#357d83"/>
    {streets.map(z=><path key={z} d={`M${bounds.left} ${z}H${bounds.right}`} stroke="#74867a" strokeWidth="5"/>)}
    {columns.map(x=><path key={x} d={`M${x} ${bounds.top}V${bounds.bottom}`} stroke="#74867a" strokeWidth="5"/>)}
    <ellipse cx="61" cy="-57" rx="9" ry="7" fill="#357d83"/>
    <rect x="50" y="-39" width="20" height="18" rx="4" fill="#527457"/>
    {districts.filter(d=>d.id!=='park').map(d=><rect key={d.id} x={d.x-7.7} y={d.z-6.7} width="15.4" height="13.4" rx="1" fill="#36584d" stroke="#9aaa8b" strokeWidth=".6"/>)}
    {points&&<polyline points={points} fill="none" stroke="#ffcf62" strokeWidth="1.9" strokeLinejoin="round"/>}
    {select&&waypoints.slice(1,-1).map((p,i)=><circle key={i} cx={p.x} cy={p.z} r="1" fill="#f8dc85" pointerEvents="none"/>)}
    {districts.map(d=><g key={d.id} role={select?'button':undefined} tabIndex={select?0:undefined} aria-label={d.name}
      onClick={select?()=>select(d):undefined} onKeyDown={select?e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(d);}}:undefined}>
      <title>{d.name}</title><circle cx={d.x} cy={d.z} r={select?6:4} fill={d.color} stroke="#142c39" strokeWidth="1.2"/>
    </g>)}
    <path d="M0 -5L4 4L0 2L-4 4Z" fill="white" stroke="#102a3d" strokeWidth=".7" transform={`translate(${hud.x} ${hud.z}) rotate(${180-hud.angle*180/Math.PI})`}/>
  </svg>;
}

export function City(){
  const host=useRef<HTMLDivElement>(null), shell=useRef<HTMLElement>(null), dialog=useRef<HTMLDialogElement>(null);
  const game=useRef<Game|null>(null), input=useRef(emptyInput()), audio=useRef<ReturnType<typeof startAudio>|null>(null);
  const [hud,setHUD]=useState(initial), [stats,setStats]=useState<Stats>(), [prefs,setPrefs]=useState(defaults);
  const preferences=useRef(defaults), seen=useRef(new Set<DistrictId>());
  const [visited,setVisited]=useState<DistrictId[]>([]), [panel,setPanel]=useState<Panel|null>(null);
  const [mission,setMission]=useState<Mission>();
  const [finished,setFinished]=useState<MissionId[]>([]);
  const missionRef=useRef<Mission|undefined>(undefined);
  const finishedRef=useRef<MissionId[]>([]);
  const orbit=useRef<{id:number;x:number}|null>(null);
  const [detail,setDetail]=useState<Detail>();
  const [selected,setSelected]=useState<District>(districts[0]), [goal,setGoal]=useState<District>();
  const [status,setStatus]=useState<'idle'|'loading'|'ready'|'error'>('idle'), [attempt,setAttempt]=useState(0);
  const [note,setNote]=useState(''), [pet,setPet]=useState(0), [angle,setAngle]=useState(1.3);
  const [neighbor,setNeighbor]=useState<Neighbor>();
  const [photoZoom,setPhotoZoom]=useState(1);
  const [cockpit,setCockpit]=useState(false);
  const [stick,setStick]=useState({x:0,z:0});
  const noteTimer=useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [hasIntro,setHasIntro]=useState(false);
  const previousFocus=useRef<HTMLElement|null>(null);

  const inform=useCallback((message:string)=>{
    setNote(message); clearTimeout(noteTimer.current);
    noteTimer.current=setTimeout(()=>setNote(''),3000);
  },[]);
  const visit=useCallback((id:DistrictId)=>{
    if(seen.current.has(id))return;
    seen.current.add(id); const list=Array.from(seen.current); setVisited(list); save(progressKey,list);
  },[]);
  const patch=useCallback((next:Partial<Preferences>)=>{
    const p={...preferences.current,...next}; preferences.current=p; setPrefs(p); save(prefKey,p); game.current?.settings(p);
    if(next.audio && !audio.current) {
      try{audio.current=startAudio();}
      catch{inform('Audio is unavailable in this browser.'); const muted={...p,audio:false}; preferences.current=muted; setPrefs(muted); save(prefKey,muted);}
    }
    if(next.audio===false)audio.current?.update(0,false,false,false);
  },[inform]);
  const open=useCallback((p:Panel)=>{Object.assign(input.current,emptyInput()); setStick({x:0,z:0});setPanel(p);},[]);
  const openDistrict=useCallback((d:District)=>{
    setSelected(d);visit(d.id);open('destination');
    window.history.replaceState(null,'','#'+d.id);
  },[open,visit]);
  const openDetail=useCallback((kind:Detail['kind'],id:string)=>{
    setDetail({kind,id,origin:selected.id});open('detail');
    window.history.replaceState(null,'','#'+kind+'/'+id);
  },[open,selected.id]);
  const closePanel=useCallback(()=>{
    setPanel(null);
    if(window.location.hash)window.history.replaceState(null,'',window.location.pathname+window.location.search);
  },[]);
  useEffect(()=>{
    const p=savedPrefs();preferences.current=p;setPrefs(p);
    const history=load(missionKey);
    if(Array.isArray(history)){finishedRef.current=missions.filter(m=>history.includes(m.id)).map(m=>m.id);setFinished(finishedRef.current);}
    const values=load(progressKey);
    if(Array.isArray(values)){seen.current=new Set(districts.filter(d=>values.includes(d.id)).map(d=>d.id));setVisited(Array.from(seen.current));}
    const followLink=()=>{
      const hash=location.hash.slice(1);
      const [kind,id]=hash.split('/');
      if(kind==='project'&&projects.some(p=>p.id===id)||kind==='credential'&&credentials.some(c=>c.id===id)){
        setDetail({kind:kind as Detail['kind'],id,origin:kind==='credential'?'achievements':'projects'});open('detail');return;
      }
      const target=districts.find(d=>d.id===(aliases[hash]??hash));
      if(target){setSelected(target);open('destination');}
      else if(hash==='recruiter'||hash==='portfolio')open('directory');
      else if(hash==='resume')open('resume');
      else closePanel();
    };
    followLink();
    window.addEventListener('hashchange',followLink);
    setAttempt(1);
    const enableSavedAudio=()=>{
      if(preferences.current.audio&&!audio.current){try{audio.current=startAudio();}catch{patch({audio:false});}}
    };
    document.addEventListener('pointerdown',enableSavedAudio);
    document.addEventListener('keydown',enableSavedAudio);
    const silence=()=>{Object.assign(input.current,emptyInput());setStick({x:0,z:0});if(document.hidden)audio.current?.update(0,false,false,false);};
    document.addEventListener('visibilitychange',silence);
    window.addEventListener('blur',silence);
    return ()=>{window.removeEventListener('hashchange',followLink);document.removeEventListener('pointerdown',enableSavedAudio);document.removeEventListener('keydown',enableSavedAudio);document.removeEventListener('visibilitychange',silence);window.removeEventListener('blur',silence);audio.current?.destroy();audio.current=null;clearTimeout(noteTimer.current);};
  },[closePanel,open,patch]);
  useEffect(()=>{
    if(!attempt||!host.current)return;
    let cancelled=false, introTimer:ReturnType<typeof setTimeout>;
    let instance:Game|undefined, observer:IntersectionObserver|undefined;
    setStatus('loading');
    void import('./engine').then(({startWorld})=>{
      if(cancelled||!host.current)return;
      const intro=!preferences.current.seenIntro;
      instance=startWorld(host.current,input.current,preferences.current,{
        ready(){
          setStatus('ready');
          if(intro&&!preferences.current.seenIntro){
            setHasIntro(true);
            introTimer=setTimeout(()=>{
              if(preferences.current.seenIntro)return;
              setHasIntro(false);patch({seenIntro:true});
              if(visible.current&&!activePanel.current)open('tutorial');
            },3800);
          }
        },
        lost(){setStatus('error'); setHasIntro(false); audio.current?.update(0,false,false,false); clearTimeout(introTimer);},
        update(s){
          setHUD(s);audio.current?.update(s.speed,preferences.current.audio,s.driving,!s.room&&Math.abs(s.z)<15);
          const active=missionRef.current;
          if(active&&canCompleteMission(active,s.near,Boolean(s.room))){
            missionRef.current=undefined;setMission(undefined);
            if(!finishedRef.current.includes(active.id)){
              finishedRef.current=[...finishedRef.current,active.id];
              setFinished(finishedRef.current);save(missionKey,finishedRef.current);
            }
            inform('Mission complete: '+active.title);
          }
        },
        stats:setStats,open:openDistrict,visit,
        pet(index){setPet(index); open('pet');},
        neighbor(person){setNeighbor(person);open('neighbor');},note:inform,
      });
      game.current=instance;
      instance.pause(Boolean(activePanel.current));
      if(shell.current && 'IntersectionObserver' in window){
        observer=new IntersectionObserver(([entry])=>{
          visible.current=entry.isIntersecting;
          instance?.pause(!entry.isIntersecting||(Boolean(activePanel.current)&&activePanel.current!=='photo'));
          if(!entry.isIntersecting){Object.assign(input.current,emptyInput());audio.current?.update(0,false,false,false);}
        },{threshold:.08});
        observer.observe(shell.current);
      }
    }).catch(()=>{if(!cancelled)setStatus('error');});
    return ()=>{cancelled=true;clearTimeout(introTimer);observer?.disconnect();instance?.destroy();game.current=null;};
  },[attempt,inform,open,openDistrict,patch,visit]);
  const visible=useRef(true), activePanel=useRef<Panel|null>(null);
  useEffect(()=>{if(status==='ready')game.current?.cockpit(cockpit);},[cockpit,status]);
  useEffect(()=>{
    activePanel.current=panel;
    const el=dialog.current;
    if(panel&&!el?.open){previousFocus.current=document.activeElement as HTMLElement;el?.showModal();}
    if(!panel&&el?.open){el.close();previousFocus.current?.focus({preventScroll:true});}
    if(panel&&el?.open)el.scrollTop=0;
    game.current?.pause(!visible.current||(Boolean(panel)&&panel!=='photo'));
    game.current?.photo(panel==='photo'?angle:null,photoZoom);
    if(panel&&panel!=='photo')audio.current?.update(0,false,false,false);
  },[panel,angle,photoZoom]);
  useEffect(()=>{
    const handle=(e:KeyboardEvent)=>{
      if(e.type==='keyup'){if(directions[e.code])input.current[directions[e.code]]=false;return;}
      if(!game.current||!visible.current||panel||e.altKey||e.ctrlKey||e.metaKey)return;
      const target=e.target as HTMLElement;
      if(target.closest('input,select,textarea,[contenteditable]'))return;
      if(!shell.current?.contains(target)&&target!==document.body&&target!==document.documentElement)return;
      if(target.closest('button,a')&&(e.code==='Space'||e.code.startsWith('Arrow')))return;
      const direction=directions[e.code];
      if(direction){ e.preventDefault(); input.current[direction]=true; }
      if(e.repeat)return;
      if(e.code==='Space')game.current.jump();
      if(e.code==='KeyE')game.current.interact();
      if(e.code==='KeyF')game.current.vehicle();
      if(e.code==='KeyM')open('map');
      if(e.code==='KeyP')open('phone');
      if(e.code==='Escape')open('settings');
      if(e.code==='KeyR'){game.current.travel();inform('Returned to the city entrance.');}
    };
    window.addEventListener('keydown',handle);window.addEventListener('keyup',handle);
    return ()=>{window.removeEventListener('keydown',handle);window.removeEventListener('keyup',handle);};
  },[panel,open,inform]);
  function skip(){game.current?.skip();setHasIntro(false);patch({seenIntro:true});}
  function teleport(){game.current?.travel(selected);closePanel();shell.current?.focus({preventScroll:true});}
  function acceptMission(pick:Mission){
    const target=districts.find(d=>d.id===pick.district);
    if(!target)return;
    missionRef.current=pick;setMission(pick);
    setGoal(target);game.current?.gps(target);closePanel();
    inform(pick.title+': GPS set to '+target.name+'.');
  }
  function clearGPS(){
    if(missionRef.current?.district===goal?.id){missionRef.current=undefined;setMission(undefined);}
    setGoal(undefined);game.current?.gps();
  }
  function enterRoom(id:RoomId){game.current?.enterRoom(id);closePanel();shell.current?.focus({preventScroll:true});}
  function chooseGPS(){setGoal(selected);game.current?.gps(selected);closePanel();shell.current?.focus({preventScroll:true});inform('GPS route set to '+selected.name+'.');}
  function joystick(e:PointerEvent<HTMLDivElement>){
    const rect=e.currentTarget.getBoundingClientRect(),dx=e.clientX-rect.left-rect.width/2,dz=e.clientY-rect.top-rect.height/2;
    const factor=Math.min(1,32/(Math.hypot(dx,dz)||1));
    setStick({x:dx*factor,z:dz*factor});
    Object.assign(input.current,{up:dz<-11,down:dz>11,left:dx<-11,right:dx>11});
  }
  function releaseStick(){setStick({x:0,z:0});Object.assign(input.current,{up:false,down:false,left:false,right:false});}
  const near=districts.find(d=>d.id===hud.near);
  const outside=districts.find(d=>d.id===hud.room);
  const mapPose=outside?{...hud,...parking(outside)}:hud;
  const remaining=goal?distance(mapPose,parking(goal)):0;
  const arrived=Boolean(goal&&remaining<=5);
  const project=detail?.kind==='project'?projects.find(p=>p.id===detail.id):undefined;
  const credential=detail?.kind==='credential'?credentials.find(c=>c.id===detail.id):undefined;
  const title=panel==='phone'?'Field phone':panel==='detail'?(project?.title??credential?.title??'Details'):panel==='directory'?'Destination directory':panel==='resume'?'Resume':panel==='destination'?selected.name:panel==='pet'?pets[pet].name:panel==='neighbor'?neighbor?.name:
    panel==='map'?'City map':panel==='settings'?'Settings':panel==='passport'?'Developer Passport':panel==='photo'?'Photo mode':'Driving tutorial';
  return <section id="world" ref={shell} tabIndex={0} className="dw-world" data-pace={hud.pace} data-room={hud.room??undefined} aria-label="Developer World driving game">
    <div ref={host} className="dw-canvas" onContextMenu={e=>e.preventDefault()}
      onPointerDown={e=>{
        shell.current?.focus({preventScroll:true});
        if(e.button===2||e.pointerType==='touch'){
          e.currentTarget.setPointerCapture(e.pointerId);orbit.current={id:e.pointerId,x:e.clientX};
        }
      }}
      onPointerMove={e=>{
        if(orbit.current?.id!==e.pointerId)return;
        game.current?.look((orbit.current.x-e.clientX)*.008);
        orbit.current.x=e.clientX;
      }}
      onPointerUp={()=>{orbit.current=null;}} onPointerCancel={()=>{orbit.current=null;}} onLostPointerCapture={()=>{orbit.current=null;}}/>
    <div className="dw-shade"/>
    <div className="dw-world-head">
      <div className="dw-world-title" data-in-motion={status==='ready'&&(hud.speed>5||Boolean(near)||Boolean(hud.room))}><p className="dw-kicker"><Compass size={15}/> {profile.name}</p><h1>Developer World<span>.</span></h1><p className="dw-subtitle">Explore the town or open the destination directory.</p></div>
      <div className="dw-toolbar" aria-label="Game tools">
        <button type="button" onClick={()=>open('phone')} title="Field phone" aria-label="Field phone"><Smartphone size={18}/><span>Phone</span></button>
        <button type="button" onClick={()=>open('directory')} title="Destination directory" aria-label="Destination directory"><BookOpen size={18}/><span>Directory</span></button>
        <button type="button" onClick={()=>open('resume')} title="Resume" aria-label="Resume"><FileText size={18}/><span>Resume</span></button>
        <button type="button" onClick={()=>open('map')} title="City map"><Map size={18}/><span>Map</span></button>
        <button className="dw-toolbar-passport" type="button" onClick={()=>open('passport')} title="Passport"><Star size={18}/><span>Passport</span></button>
        <button type="button" onClick={()=>open('settings')} title="Settings"><Settings size={18}/><span>Settings</span></button>
      </div>
    </div>
    {status!=='ready'&&<div className="dw-loader" role="status">
      {status==='loading'?<><progress aria-label="Loading 3D city"/><span>Loading the city…</span></>:<>
        <strong>{status==='error'?'3D is unavailable':'Explore the city'}</strong>
        <button className="dw-button dw-primary" onClick={()=>setAttempt(n=>n+1)}>{status==='error'?'Retry 3D':'Start driving'}</button><button className="dw-button" onClick={()=>open('directory')}>Browse destinations</button>
      </>}
    </div>}
    {status==='ready'&&<>
      <p className="dw-location"><span aria-hidden="true"/>{hud.room?roomTitle[hud.room]:near?.name??(hud.z>7?'Southbank':hud.z< -7?'Northbank':'River crossing')}</p>
      <div className="dw-hud">
        {!hud.room&&<button className="dw-map-button" onClick={()=>open('map')} aria-label="Open city map"><CityMap hud={hud} goal={goal}/></button>}
        <div className="dw-speed" aria-label={Math.round(hud.speed)+' kilometres per hour'}><Gauge size={19}/><strong>{Math.round(hud.speed)}</strong><span>km/h</span><i style={{width:Math.min(100,hud.speed/86*100)+'%'}} aria-hidden="true"/></div>
        {hud.driving&&hud.health<100&&<div className="dw-condition" role="status">Vehicle {Math.round(hud.health)}% <button onClick={()=>game.current?.repair()}>Repair</button></div>}
        {hud.driving&&hud.water>.1&&<div className="dw-condition" role="status">Water hazard <button onClick={()=>game.current?.recover()}>Recover</button></div>}
      </div>
      <div className="dw-game-actions">
        {hud.room?<button onClick={()=>game.current?.exitRoom()}>Exit building</button>:<button onClick={()=>{game.current?.vehicle();shell.current?.focus();}}><Car size={17}/>{hud.driving?'Exit car':'Enter car'}</button>}
        {!hud.room&&<button title={hud.neighbor>=0?'Talk to '+neighbors[hud.neighbor].name:undefined} onClick={()=>{game.current?.interact();shell.current?.focus();}}><Flag size={17}/>{hud.pet>=0?'Pet':near||hud.neighbor>=0?'Talk':'Interact'}</button>}
        <button title="Photo mode" aria-label="Photo mode" onClick={()=>{setAngle(hud.angle+.8);setPhotoZoom(1);open('photo');}}><Camera size={17}/></button>
      </div>
      {goal&&!hud.room&&<div className="dw-gps"><Flag size={15}/>{arrived?'Arrived: ':''}{goal.name}{!arrived&&<small>{Math.ceil(remaining)} m</small>}<button aria-label="Clear GPS" onClick={clearGPS}>×</button></div>}
      {mission&&<p className="dw-mission-chip"><Flag size={14}/> {mission.title}</p>}
      <div className="dw-control-hint">
        <kbd>WASD</kbd> {hud.driving?'Drive':'Move'} <kbd>Space</kbd> {hud.driving?'Brake':'Jump'}
        {hud.driving?<><kbd>F</kbd> Exit</>:<><kbd>Shift</kbd> Sprint <kbd>X</kbd> Walk</>} <kbd>P</kbd> Phone
      </div>
      <div className="dw-touch">
        <div className="dw-stick" aria-label="Touch joystick" onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);joystick(e);}}
          onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))joystick(e);}} onPointerUp={releaseStick} onPointerCancel={releaseStick} onLostPointerCapture={releaseStick}>
          <span style={{transform:`translate(${stick.x}px,${stick.z}px)`}}/>
        </div>
        {!hud.driving?<div className="dw-walk-touch">
          <button onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);input.current.sprint=true;}}
            onLostPointerCapture={()=>{input.current.sprint=false;}}>Sprint</button>
          <button onClick={()=>game.current?.jump()}>Jump</button>
        </div>:<button onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);input.current.brake=true;}}
          onPointerUp={()=>{input.current.brake=false;}} onPointerCancel={()=>{input.current.brake=false;}} onLostPointerCapture={()=>{input.current.brake=false;}}>Brake</button>}
      </div>
    </>}
    {hasIntro&&<button className="dw-skip dw-button" onClick={skip}>Skip intro</button>}
    {note&&<p className="dw-toast" role="status">{note}</p>}
    <dialog ref={dialog} aria-labelledby="dw-dialog-title" className={panel==='photo'?'dw-dialog dw-photo':'dw-dialog'} onCancel={e=>{e.preventDefault();closePanel();}} onClick={e=>{if(e.target===e.currentTarget)closePanel();}}>
      <div className="dw-dialog-inner">
        <div className="dw-dialog-head"><h2 id="dw-dialog-title">{title}</h2><button aria-label="Close panel" onClick={closePanel}>×</button></div>
        {panel==='phone'&&<>
          <div className="dw-phone-apps">
            <button onClick={()=>open('directory')}>Directory</button><button onClick={()=>open('map')}>Map</button>
            <button onClick={()=>open('resume')}>Resume</button><button onClick={()=>open('passport')}>Passport</button>
            <button onClick={()=>openDistrict(districts.find(d=>d.id==='projects')!)}>Projects</button>
            <button onClick={()=>openDistrict(districts.find(d=>d.id==='contact')!)}>Contact</button>
            <button onClick={()=>open('settings')}>Settings</button>
            <a className="dw-button" href="/">Portfolio trail</a>
          </div>
          <h3>Optional missions</h3>
          <ul className="dw-missions">{missions.map(item=><li key={item.id}>
            <div><strong>{item.title}</strong><p>{item.brief}</p></div>
            <button type="button" disabled={status!=='ready'||mission?.id===item.id||finished.includes(item.id)} onClick={()=>acceptMission(item)}>
              {finished.includes(item.id)?'Completed':mission?.id===item.id?'Active':'Set mission GPS'}
            </button>
          </li>)}</ul>
        </>}
        {panel==='detail'&&<>
          {project&&<ProjectDetail project={project}/>}
          {credential&&<CredentialDetail credential={credential}/>}
          <div className="dw-actions"><button onClick={()=>openDistrict(districts.find(d=>d.id===detail?.origin)!)}>Back to destination</button></div>
        </>}
        {panel==='directory'&&<Directory onSelect={openDistrict}/>}
        {panel==='resume'&&<>
          <div className="dw-actions"><a className="dw-button dw-primary" href="/resume.pdf" download>Download Resume</a><a href="/resume.pdf" target="_blank" rel="noreferrer">Open PDF in new tab</a></div>
          <iframe className="dw-resume-preview" title={`${profile.name} Resume`} src="/resume.pdf#view=FitH"/>
        </>}
        {panel==='map'&&<>
          <div className="dw-map-layout"><CityMap hud={mapPose} goal={goal} select={setSelected}/>
            <div className="dw-district-list">{districts.map(d=><button key={d.id} aria-pressed={selected.id===d.id} style={{'--district':d.color} as CSSProperties} onClick={()=>setSelected(d)}>{d.name}</button>)}</div>
          </div>
          <div className="dw-actions"><button onClick={()=>openDistrict(selected)}>Open {selected.name}</button><button disabled={status!=='ready'} onClick={chooseGPS}>Set GPS</button><button disabled={status!=='ready'} className="dw-button dw-primary" onClick={teleport}>Fast travel</button></div>
        </>}
        {panel==='destination'&&<><blockquote><strong>{selected.host}</strong><p>“{selected.line}”</p></blockquote><Portfolio id={selected.id} onDetail={openDetail}/><div className="dw-actions"><button onClick={()=>open('directory')}>All destinations</button><a href={'#'+selected.id} aria-label={'Direct link to '+selected.name}>Section link</a>{selected.id==='garage'&&<button onClick={()=>open('settings')}>Customize car</button>}
          {(selected.id==='garage'||selected.id==='research')&&<button disabled={status!=='ready'} onClick={()=>enterRoom(selected.id as RoomId)}>Enter building</button>}</div></>}
        {panel==='pet'&&<p>{pets[pet].line}</p>}
        {panel==='neighbor'&&neighbor&&<blockquote className="dw-neighbor-dialogue" style={{borderLeftColor:neighbor.color}}>
          <strong>{neighbor.role}</strong><p>{neighbor.line}</p>
        </blockquote>}
        {panel==='tutorial'&&<><Portfolio id="garage"/><div className="dw-actions"><button className="dw-button dw-primary" onClick={closePanel}>Start driving</button><button onClick={()=>open('directory')}>Browse destinations</button></div></>}
        {panel==='passport'&&<>
          <label className="dw-passport">{visited.length} of {districts.length} destinations visited<progress max={districts.length} value={visited.length}/></label>
          <ul className="dw-stamps">{stamps.map(([id,label])=><li key={id}>{visited.includes(id)?'✓':'○'} {label}</li>)}<li>{visited.length===districts.length?'✓':'○'} World Explorer</li></ul>
        </>}
        {panel==='settings'&&<>
          <div className="dw-settings">
            <label>Graphics<select aria-label="Graphics" value={prefs.quality} onChange={e=>patch({quality:e.target.value as Preferences['quality']})}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label>
            <label>Lighting<select aria-label="Lighting" value={prefs.light} onChange={e=>patch({light:e.target.value as Preferences['light']})}><option value="cycle">Day / night cycle</option><option value="day">Day</option><option value="night">Night</option></select></label>
            <button aria-pressed={prefs.audio} onClick={()=>patch({audio:!prefs.audio})}>{prefs.audio?<Volume2 size={17}/>:<VolumeX size={17}/>} Audio {prefs.audio?'on':'off'}</button>
            <button aria-pressed={cockpit} onClick={()=>setCockpit(value=>!value)}>Cockpit camera</button>
          </div>
          <fieldset className="dw-paint"><legend>Supercar paint</legend>{paint.map((c,i)=><button key={c} aria-label={['Coral','Sky blue','Lavender','Mint','Gold','White'][i]} aria-pressed={prefs.color===c} style={{background:c}} onClick={()=>patch({color:c})}/>)}</fieldset>
          <div className="dw-actions"><button onClick={()=>open('tutorial')}>Controls</button><button onClick={()=>open('map')}>Navigation</button><button disabled={status!=='ready'} onClick={()=>{game.current?.travel();setPanel(null);}}>Reset vehicle</button><a href="/">Professional portfolio</a></div>
          {stats&&<p className="dw-stats" data-testid="world-performance">{stats.fps} FPS · worst frame {stats.frame} ms · {stats.draws} draws · {stats.triangles} triangles · {stats.scale}× render scale</p>}
        </>}
        {panel==='photo'&&<>
          <label className="dw-search">Camera angle<input aria-label="Camera angle" type="range" min="-3.15" max="9.43" step=".04" value={angle} onChange={e=>setAngle(Number(e.target.value))}/></label>
          <label className="dw-search">Camera zoom<input aria-label="Camera zoom" type="range" min="1" max="2.75" step=".05" value={photoZoom} onChange={e=>setPhotoZoom(Number(e.target.value))}/></label>
          <button className="dw-button dw-primary" onClick={()=>{const url=game.current?.capture();if(url){const a=document.createElement('a');a.href=url;a.download='developer-world.png';a.click();}}}>Download photo</button>
        </>}
      </div>
    </dialog>
  </section>;
}
