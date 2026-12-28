import React, {type ReactNode} from 'react';
import {AbsoluteFill, Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp, q, p, mix, textWidth} from '../../motion';
import {S} from '../core/theme';
import {ProjectTag} from '../core/Packaging';
import {StarGain} from '../charts/Data';
import {SelectionWall,HighlightToGrid,QuestionLead} from './Editorial';

type Interval = {start:number; end:number};
type Region = [number,number,number,number];
type DatePair = {first:number;before:string;second:number;after:string};
type Boundary = {observed:string;question:string};
type Pose=[number,number,number,number,number,number,number];
type Note={at:number;box:Region;text?:string;image?:string;metric?:{value:number;unit?:string};rollMs?:number;tone:'ink'|'accent'|'muted';align:'left'|'center'|'right';poses?:Pose[]};
type Panel={type:'panel';view:Region;crop:Region;move?:{at:number;box:Region};notes:Note[]};
export type ShotLayer = Interval & (
  | Panel
  | {type:'boundary';box:Region;boundary:Boundary;marks:number[]}
  | {type:'dates';dates:DatePair;reveal:number}
  | {type:'relay';mode:'grid';box:Region;total:number}
  | {type:'relay';mode:'question';side:'left'|'right'}
  | {type:'relay';mode:'match';box:Region;target:Region}
  | {type:'selection';many:string;few:string;detail:string;marks:number[];tiles?:string[]}
  | {type:'push'|'focus'|'release';box:Region;amount?:number;inset?:boolean}
  | {type:'metric';side:'left'|'right';metric:{label:string;value:number;unit?:string;rank?:number;name?:string}}
  | {type:'tag';text:string;side:'left'|'right'}
);

export function EvidenceBoundary({box,boundary,marks=[],children,source}:{box:Region;boundary:Boundary;marks?:number[];children:ReactNode;source?:{w:number;h:number}}) {
  const t=useCurrentFrame()/useVideoConfig().fps;
  const [seen=34/30,ask=62/30]=marks;
  const fit=source?Math.min(1920/source.w,1080/source.h):1;
  const width=source?source.w*fit:1920,height=source?source.h*fit:1080;
  const dx=(1920-width)/2,dy=(1080-height)/2;
  const [x,y,w,h]=[dx+box[0]*width,dy+box[1]*height,box[2]*width,box[3]*height];
  const focus=q(t,seen-.95,seen-.61),lift=q(t,seen-.64,seen+.04);
  const scale=mix(1,Math.min(1000/w,786/h,2.2),lift);
  const left=mix(x,570-w*scale/2,lift),top=mix(y,472-h*scale/2,lift);
  const first=p(t,seen-.04,seen+.28),second=p(t,ask,ask+.34);
  // A single live source: mask the surrounding page before moving the crop.
  return <AbsoluteFill style={{background:S.bg,fontFamily:S.body,color:S.ink}}>
    <AbsoluteFill style={{transformOrigin:'0 0',transform:`translate(${left-x*scale}px,${top-y*scale}px) scale(${scale})`}}>
      {source?<div style={{position:'absolute',left:dx,top:dy,width,height}}>{children}</div>:children}
      <div style={{position:'absolute',left:x,top:y,width:w,height:h,borderRadius:9*focus,
        boxShadow:`0 0 0 2500px ${S.bg}`,opacity:.55*focus+.45*lift}}/>
    </AbsoluteFill>
    <Locator box={[left/1920,top/1080,w*scale/1920,h*scale/1080]} amount={focus*(1-lift)}/>
    <div style={{position:'absolute',left:1160,top:468,width:640,height:2,background:S.dark,transformOrigin:'left',
      transform:`scaleX(${q(t,seen+.2,ask)})`}}/>
    {[boundary.observed,boundary.question].map((label,i)=>{
      const show=i?second:first;
      return <div key={i} style={{position:'absolute',left:1160,top:228+i*310,opacity:show,
        transform:`translateY(${22*(1-show)}px)`,whiteSpace:'nowrap'}}>
        <div style={{fontSize:42,fontWeight:600,color:S.muted}}>
          {i?'Open question':'Observed'}
        </div>
        <div style={{fontSize:Math.min(82,630/textWidth(label,1)),marginTop:18,fontWeight:800,color:i?S.ink:S.accent}}>{label}</div>
      </div>;
    })}
  </AbsoluteFill>;
}

export function EvidenceDates({dates,reveal=.8,children}:{dates:DatePair;reveal?:number;children:ReactNode}) {
  const {fps}=useVideoConfig(),t=useCurrentFrame()/fps;
  const enter=q(t,-.12,.32),trace=q(t,.16,reveal),show=q(t,reveal-.08,reveal+.24);
  return <AbsoluteFill style={{background:'var(--mb-canvas, #101514)',fontFamily:S.body,color:'var(--mb-foreground, #f5f6f1)'}}>
    <div style={{position:'absolute',left:542,top:98,width:1312,height:738,overflow:'hidden',
      boxShadow:'0 14px 48px #0004',transform:`translateX(${14*(1-enter)}px)`}}>{children}</div>
    <svg width={1920} height={1080} style={{position:'absolute'}}>
      <path d={`M102 294 V${294+302*trace}`} stroke="#a5b5ae" strokeWidth={3}/>
      <circle cx={102} cy={294} r={10} fill="#f5f6f1" opacity={enter}/>
      <circle cx={102} cy={596} r={11} fill={S.accent} opacity={show}/>
    </svg>
    {[[dates.first,dates.before],[dates.second,dates.after]].map(([year,label],i)=>{
      const alpha=i?show:enter;
      return <div key={i} style={{position:'absolute',left:150,top:228+i*302,opacity:alpha,
        transform:`translateY(${10*(1-alpha)}px)`,whiteSpace:'nowrap'}}>
        <div style={{fontFamily:S.mono,fontWeight:700,fontSize:109,lineHeight:1.15,color:i?S.accent:'inherit'}}>{year}</div>
        <div style={{fontSize:Math.min(48,352/textWidth(String(label),1)),fontWeight:550,marginTop:9}}>{label}</div>
      </div>;
    })}
  </AbsoluteFill>;
}

function LiveInset({box:[x,y,w,h],show,children}:{box:Region;show:number;children:ReactNode}) {
  if(!show) return null;
  const cx=(x+w/2)*1920,cy=(y+h/2)*1080;
  const zoom=Math.min(2.6,1030/(1920*w+26),314/(1080*h+26));
  const width=Math.max(450,(1920*w+26)*zoom), height=Math.max(132,(1080*h+26)*zoom);
  const left=clamp(cx-width/2,94,1826-width);
  const top=cy<520?Math.min(854-height,cy+540*h+72):Math.max(184,cy-540*h-height-72);
  const ax=clamp(cx,left+24,left+width-24),ay=cy<520?top:top+height;
  return <AbsoluteFill style={{opacity:show}}>
    <svg width={1920} height={1080} style={{position:'absolute'}}>
      <path d={`M${cx} ${cy+(cy<520?1:-1)*(540*h+10)} L${ax} ${ay}`} stroke={S.accent} strokeWidth={4}
        pathLength={1} strokeDasharray={`${show} 1`}/>
    </svg>
    <div style={{position:'absolute',left,top,width,height,overflow:'hidden',borderRadius:12,
      transformOrigin:`${ax-left}px ${ay-top}px`,transform:`scale(${.84+.16*show})`,
      boxShadow:`0 0 0 4px ${S.accent},0 20px 50px #0007`}}>
      <div style={{position:'absolute',width:1920,height:1080,transformOrigin:'0 0',
        left:clamp(width/2-cx*zoom,width-1920*zoom,0),top:clamp(height/2-cy*zoom,height-1080*zoom,0),
        transform:`scale(${zoom})`}}>{children}</div>
    </div>
  </AbsoluteFill>;
}

export function SpeakerCredit({name,title,inline=false}:{name:string;title?:string;inline?:boolean}) {
  const frame=useCurrentFrame(),{fps}=useVideoConfig();
  const t=(frame+1)/fps, enter=p(t,0,.4), sub=p(t,.09,.48);
  if(inline)return <div style={{opacity:enter,transform:`translateX(${-26*(1-enter)}px)`,whiteSpace:'nowrap'}}>
    <b style={{fontSize:Math.min(52,625/textWidth(name,1))}}>{name}</b>
    {title&&<div style={{marginTop:6,color:S.muted,opacity:sub,fontSize:Math.min(34,625/textWidth(title,1))}}>{title}</div>}
  </div>;
  return <AbsoluteFill style={{fontFamily:S.body,color:'#fafbf6',whiteSpace:'nowrap',pointerEvents:'none'}}>
    <AbsoluteFill style={{background:'radial-gradient(ellipse 890px 390px at 0 0,#050807d9,transparent)',opacity:enter}}/>
    <div style={{position:'absolute',left:103,top:83,padding:'16px 30px 18px',lineHeight:1.26,
      background:'linear-gradient(105deg,#090e0dec,#111914d9)',boxShadow:'inset 0 1px #ffffff29,0 10px 32px #0002',
      borderRadius:8,opacity:enter,transform:`translateX(${-26*(1-enter)}px)`}}>
      <div style={{position:'absolute',left:0,top:22,bottom:22,width:5,background:S.accent,transformOrigin:'top',transform:`scaleY(${enter})`}}/>
      <div style={{fontWeight:750,fontSize:Math.min(48,640/textWidth(name,1))}}>{name}</div>
      {title && <div style={{marginTop:6,opacity:sub,transform:`translateY(${10*(1-sub)}px)`,fontWeight:500,
        fontSize:Math.min(32,640/textWidth(title,1)),color:'#d6ddd7'}}>{title}</div>}
    </div>
  </AbsoluteFill>;
}

function Metric({layer,show}:{layer:Extract<ShotLayer,{type:'metric'}>;show:number}) {
  const {fps}=useVideoConfig();
  const frame=useCurrentFrame();
  const {metric:m,side,start,end}=layer;
  if(!m.rank) {
    if(show<=0)return null;
    const t=(frame-start)/fps, rise=p(t,.04,.44), line=p(t,.06,.51);
    const maxDigits=m.value.toLocaleString('en-US').length;
    const unit=m.unit??'';
    const scale=Math.min(1,593/(maxDigits*105+textWidth(unit,82)+18));
    const value=m.value<10?m.value:Math.round(m.value*q(t,.04,.55));
    return <AbsoluteFill style={{opacity:show,fontFamily:S.body,color:'white',background:
      `radial-gradient(ellipse 905px 585px at ${side==='left'?'0%':'100%'} 66%,#070b09eb,#070b0999 51%,transparent 100%)`}}>
      <div style={{position:'absolute',[side]:103,bottom:260,display:'flex',flexDirection:'column',
        alignItems:side==='left'?'flex-start':'flex-end',textShadow:'0 3px 16px #000a'}}>
        <div style={{fontSize:39,fontWeight:600,display:'flex',alignItems:'center',gap:15}}>
          <div style={{height:4,width:54*line,background:S.accent}}/>{m.label}
        </div>
        <div style={{display:'flex',alignItems:'baseline',gap:18,lineHeight:1.06,marginTop:9,opacity:rise,
          transform:`translateY(${40*(1-rise)}px)`,whiteSpace:'nowrap'}}>
          <b style={{fontSize:172*scale,fontWeight:800,color:S.accent,fontVariantNumeric:'tabular-nums'}}>{value.toLocaleString('en-US')}</b>
          <span style={{fontSize:82*scale,fontWeight:700,opacity:p(t,.09,.42)}}>{unit}</span>
        </div>
      </div>
    </AbsoluteFill>;
  }
  const size=Math.min(45,460/Math.max(1,textWidth(m.name??'',1)));
  const cx=side==='left'?405:1515;
  return <AbsoluteFill style={{opacity:show,transform:`translateY(${22*(1-show)}px)`,fontFamily:S.body}}>
    <ProjectTag rank={m.rank} style={{position:'absolute',top:80,[side]:90,fontSize:size}}>{m.name}</ProjectTag>
    <StarGain at={start/fps+.22} out={end/fps} cx={cx} cy={251}
      value={m.value} label={m.label} size={48} suffix={m.unit} prefix="+"
      roll={.56} style={{boxShadow:'0 12px 32px #0003'}}/>
  </AbsoluteFill>;
}

export function Locator({box:[x,y,w,h],amount,canvas=[1920,1080]}:{box:Region;amount:number;canvas?:[number,number]}) {
  const inset=10+20*(1-amount);
  const width=canvas[0]*w+2*inset, height=canvas[1]*h+2*inset;
  const edge=Math.min(width*.29,height*.31,48);
  return <div style={{position:'absolute',left:canvas[0]*x-inset,top:canvas[1]*y-inset,width,height,opacity:amount,
    boxShadow:'0 0 0 2400px #070c095c,0 12px 32px #070c091c',borderRadius:10}}>
    {[0,1,2,3].map(i=><div key={i} style={{position:'absolute',width:edge,height:edge,
      [i%2?'right':'left']:0,[i>=2?'bottom':'top']:0,border:`5px solid ${S.accent}`,borderWidth:'5px 0 0 5px',
      borderTopLeftRadius:9,transform:`scale(${i%2?-1:1},${i>=2?-1:1})`,filter:'drop-shadow(0 1px 3px #0009)'}}/>)}
  </div>;
}

function noteMotion(poses:Pose[],frame:number,width:number,height:number) {
  const i=poses.findIndex(k=>k[0]>frame);
  if(i===0) return {opacity:0};
  const a=poses[i<0?poses.length-1:i-1], b=poses[i];
  const u=b?q(frame,a[0],b[0]):0;
  const [,x,y,scale,opacity,roll,tilt]=b?a.map((v,k)=>mix(v,b[k],u)):a;
  return {opacity,transform:`perspective(${Math.max(width,height)*1.3}px) translate(${x*width}px,${y*height}px) rotate(${roll}deg) rotateX(${tilt}deg) scale(${scale})`};
}

function EvidencePanel({view,crop,move,notes,children}:Panel & {children:ReactNode}) {
  const f=useCurrentFrame(),{width,height,fps}=useVideoConfig();
  const travel=move?q(f,move.at,move.at+.48*fps):0;
  const [x,y,w,h]=crop.map((v,i)=>mix(v,move?.box[i]??v,travel));
  const rect=([a,b,c,d]:Region)=>({left:a*width,top:b*height,width:c*width,height:d*height});
  return <AbsoluteFill style={{background:'#0c1011',color:'#f5f6f1',fontFamily:S.body}}>
    <div style={{position:'absolute',...rect(view),overflow:'hidden',borderRadius:18}}>
      <div style={{position:'absolute',width:`${100/w}%`,height:`${100/h}%`,left:`${-100*x/w}%`,top:`${-100*y/h}%`}}>
        {children}
      </div>
    </div>
    {notes.map((note,i)=>{
      const r=rect(note.box),show=note.at===0?1:p(f,note.at,note.at+.31*fps);
      const value=note.metric;
      const text=value?`${value.unit?'':'+'}${value.value.toLocaleString('en-US')}${value.unit??''}`:note.text??'';
      const fontSize=Math.min(r.height*.83,r.width/Math.max(.1,textWidth(text,1)*1.04));
      return <div key={i} style={{position:'absolute',...r,display:'flex',alignItems:'center',whiteSpace:'nowrap',
        justifyContent:note.align==='left'?'flex-start':note.align==='right'?'flex-end':'center',
        fontSize,fontWeight:note.tone==='muted'?520:780,lineHeight:1,color:note.tone==='accent'?S.accent:note.tone==='muted'?'#a7b4b5':'inherit',
        fontVariantNumeric:'tabular-nums',
        ...(note.poses?noteMotion(note.poses,f-note.at,width,height):{opacity:show,transform:`translateY(${Math.min(42,r.height*.65)*(1-show)}px)`})}}>
        {value && note.rollMs!==undefined?<StarGain inline at={note.at/fps} value={value.value} roll={note.rollMs/1000}/>:
          note.image?<Img src={note.image} style={{height:'100%',width:'100%',objectFit:'contain'}}/>:value?
          <span style={{clipPath:`inset(0 ${100*(1-show)}% 0 0)`}}>{text}</span>:text}
      </div>;
    })}
  </AbsoluteFill>;
}

// The image and its locator share a camera. Editorial labels stay in screen space.
export function ShotLayers({layers,children,matchFrame}:{layers:ShotLayer[];children:ReactNode;matchFrame?:ReactNode}) {
  const frame=useCurrentFrame(), {fps}=useVideoConfig();
  const panel=layers.find(l=>l.type==='panel');
  if(panel) return <EvidencePanel {...panel}>{children}</EvidencePanel>;
  const wall=layers.find(l=>l.type==='selection');
  if(wall) return <SelectionWall {...wall}>{children}</SelectionWall>;
  const dates=layers.find(l=>l.type==='dates');
  if(dates) return <EvidenceDates dates={dates.dates} reveal={dates.reveal/fps}>{children}</EvidenceDates>;
  const boundary=layers.find(l=>l.type==='boundary');
  if(boundary) return <EvidenceBoundary {...boundary}>{children}</EvidenceBoundary>;
  const amount=({start,end}:Interval)=>{
    const ramp=Math.min(fps*.2,(end-start)*.35);
    return p(frame+.5,start,start+ramp)*(1-q(frame+.5,end-ramp,end));
  };
  const camera=layers.find(l=>l.type==='release' && frame<l.end) ?? layers.find(l=>l.type==='push');
  const relay=layers.find(l=>l.type==='relay' && frame>=l.start);
  const progress=relay?(frame-relay.start)/(relay.end-relay.start-1):0;
  const tag=layers.find(l=>l.type==='tag');
  let z=1,tx=0,ty=0;
  if (camera && (camera.type==='push' || camera.type==='release')) {
    const [x,y,w,h]=camera.box;
    const travel=q(frame,camera.start,camera.end);
    const gain=(camera.amount??clamp(.42-.4*Math.max(w,h),.07,.36))*(camera.type==='release'?1-travel:travel);
    // Keep the locator's corner strokes on screen even near a crop boundary.
    const pivot=(start:number,span:number,axis:number)=>{
      const delta=Math.max(.000001,(camera.amount??.36)*span/2);
      const available=(margin:number)=>clamp((margin-48/axis)/delta);
      return start+span/2*(1+available(start)-available(1-start-span));
    };
    tx=-1920*gain*pivot(x,w,1920);ty=-1080*gain*pivot(y,h,1080);z=1+gain;
  }
  let handoff:ReactNode=null;
  if(relay?.type==='relay' && relay.mode==='match') {
    const [x,y,w,h]=relay.box,[a,b,c,d]=relay.target;
    const k=q(progress,0,1),scale=c/w;
    tx=mix(tx,1920*(a-x*scale),k);ty=mix(ty,1080*(b+d/2-(y+h/2)*scale),k);z=mix(z,scale,k);
    // Map the incoming first frame back into the outgoing control's coordinates.
    // A clipped reveal replaces the enlarged raster without ghosting the text.
    if(matchFrame && progress>.46) {
      const mx=1920*(x-a/scale),my=1080*(y+h/2-(b+d/2)/scale);
      const wipe=q(progress,.46,.88);
      handoff=<AbsoluteFill style={{transformOrigin:'0 0',transform:`translate(${mx}px,${my}px) scale(${1/scale})`,
        clipPath:`inset(0 0 0 ${100*(1-wipe)}%)`}}>{matchFrame}</AbsoluteFill>;
    }
  }
  const transform=`translate(${tx}px,${ty}px) scale(${z})`;
  // Match geometry at the cut; blending two typography rasters produces ghost text.
  return <AbsoluteFill style={{overflow:'hidden',background:relay?.type==='relay' && relay.mode==='match'?'#f8f6f3':undefined}}>
    <AbsoluteFill style={{transform,transformOrigin:'0 0'}}>
      {children}
      {handoff}
      {layers.map(l=>l.type==='focus' && <Locator key={l.type} box={l.box} amount={amount(l)}/>)}
    </AbsoluteFill>
    {layers.map(l=>l.type==='focus' && l.inset && <LiveInset key="inset" box={l.box}
      show={amount(l)*p(frame,l.start,l.start+Math.min(.28*fps,(l.end-l.start)*.38))}>{children}</LiveInset>)}
    {layers.map(l=>l.type==='metric' && <Metric key={l.type} layer={l} show={amount(l)}/>)}
    {layers.map(l=>l.type==='tag' && <div key={l.type} style={{position:'absolute',top:78,[l.side]:94,
      fontFamily:S.body,fontSize:42,fontWeight:700,color:'white',background:'#0b100ef2',padding:'14px 25px',borderRadius:7,boxShadow:'0 9px 28px #0003',
      borderLeft:`6px solid ${S.accent}`,opacity:amount(l),transform:`translateY(${17*(1-amount(l))}px)`}}>{l.text}</div>)}
    {relay?.type==='relay' && relay.mode==='grid' && <HighlightToGrid progress={progress} {...relay}/>}
    {relay?.type==='relay' && relay.mode==='question' && tag && <QuestionLead progress={progress} side={relay.side} label={tag.text}/>}
  </AbsoluteFill>;
}

export type GuideStep = Interval & {text:string};

// Mounted above the shot sequences: the progress line never restarts at an edit.
export function ContinuityGuide({steps}:{steps:GuideStep[]}) {
  const f=useCurrentFrame(), {fps}=useVideoConfig();
  const i=steps.findIndex(step=>f>=step.start && f<step.end);
  if(i<0) return null;
  const step=steps[i], previous=steps[i-1];
  const duration=steps.at(-1)!.end;
  const change=p(f,step.start,step.start+Math.min(.34*fps,(step.end-step.start)*.48));
  const opacity=p(f+.5,0,.24*fps)*(1-q(f,duration-.32*fps,duration));
  const width=120+41*((previous??step).text.length*(1-change)+step.text.length*change);
  return <div style={{position:'absolute',left:82,top:68,width,height:86,opacity,
    background:'#0d130fee',color:'white',borderRadius:8,overflow:'hidden',fontFamily:S.body,fontWeight:700}}>
    <div style={{position:'absolute',left:24,top:21,fontFamily:S.mono,color:S.accent,fontSize:34}}>{String(i+1).padStart(2,'0')}</div>
    {[previous,step].map((item,j)=>item && <div key={item.start} style={{position:'absolute',top:12,left:90,fontSize:40,
      transform:`translateY(${(j-change)*72}px)`,opacity:j?change:1-change}}>{item.text}</div>)}
    <div style={{position:'absolute',bottom:0,left:0,height:5,background:S.accent,width:`${100*(f+1)/duration}%`}}/>
  </div>;
}
