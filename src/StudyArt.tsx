import React, {useId} from 'react';
import type {Preset} from './registry/catalog';
import {clamp, ease, formats, studyFor} from './studies';
import {blend} from './core/theme';

const ink='#141519', white='#fffdf5';
const range=(n:number)=>Array.from({length:n},(_,i)=>i);
const out=(t:number)=>1-(1-clamp(t))**3;
const fit=(s:string,max:number,w:number)=>Math.min(max,w/Math.max(1,[...s].reduce((sum,c)=>sum+(/[MW@%]/.test(c)?.94:/[il1. ]/.test(c)?.32:/[^\x00-\x7f]/.test(c)?1:.64),0)));

// The same normalized artwork renders on the gallery clock and the Remotion timeline.
export function StudyArt({preset,progress}:{preset:Preset;progress:number}) {
  const id=useId().replace(/:/g,'');
  const {component,params:p,accent:a,curve,format='16:9'}=preset;
  const [width,height]=formats[format];
  const w=1000,h=1000*height/width, cy=h/2, portrait=h>1100, wide=h<800;
  const timed=(t:number)=>!curve||curve==='Natural'?out(t):ease(t,curve);
  const t=clamp(progress);
  const title=String(p.title);
  let bg=ink;
  let art:React.ReactNode;
  if(component==='Rise'){
    bg=a;
    const v=+p.value, decimals=String(v).split('.')[1]?.length??0;
    const elapsed=(t*studyFor(component)!.seconds*1000-100)/+p.roll;
    const r=curve==='Natural'?ease(elapsed,'Glide'):timed(elapsed);
    const unit=String(p.unit), number=(r*v).toFixed(decimals);
    const size=fit(v.toFixed(decimals)+unit,wide?265:300,865);
    const top=cy-(wide?156:portrait?440:300),bottom=2*cy-top;
    art=<g fill={ink}>
      <g transform={`translate(84 ${top})`}>
        <path d="M1 19 L32 -12 M4 -12 H32 V16" fill="none" stroke={ink} strokeWidth="7"/>
        <text x="58" y="17" fontSize="40" fontWeight="550">{p.label}</text>
      </g>
      <text x="490" y={cy+size*.35} fontSize={size} fontWeight="600" textAnchor="middle" style={{fontVariantNumeric:'tabular-nums'}}>{number}<tspan fontSize={size*.63}>{unit}</tspan></text>
      {range(61).map(i=>{
        const lift=22*Math.max(0,1-Math.abs(r*60-i)/3)*Math.sin(r*Math.PI);
        return <rect key={i} x={81+i*13.85} width="5" y={bottom-(i%5===0?32:16)-lift} height={(i%5===0?54:38)+lift} opacity={i/60<=r?1:.23}/>;
      })}
      <path transform={`translate(${83+831*r} ${bottom-45})`} d="M0 0L-13 -19H13Z"/>
    </g>;
  } else if(component==='Folio'){
    bg=blend(a,'#111053',.70);
    const fan=timed(t/.63),text=timed((t-.12)/.47);
    const x=wide?768:500,y=wide?cy:cy-(portrait?315:205),radius=wide?312:portrait?425:254;
    art=<g fill={white}>
      <g transform={`translate(${x} ${y}) rotate(${-35+fan*84+t*15})`}>
        {range(32).map(i=>{
          const angle=360*i/32;
          const length=radius*(.77+.22*Math.cos(i*Math.PI/8+fan*2));
          return <path key={i} transform={`rotate(${angle*(.16+.84*fan)})`} fill={blend(a,bg,(i%8)/10)}
            d={`M0 -36 L${length} -65 L${length*.95} 7 L0 36Z`}/>;
        })}
      </g>
      <g transform={`translate(${wide?67:500} ${wide?cy:cy+(portrait?370:254)})`} textAnchor={wide?'start':'middle'}>
        <text y="-148" fontSize="32">Chapter {p.rank} of {p.total}</text>
        <text y={83+(1-text)*45} fontSize="284" fontFamily="Georgia,serif" fontStyle="italic">{String(p.rank).padStart(2,'0')}</text>
        <text y="186" opacity={text} fontSize={fit(title,48,wide?394:860)}>{title}</text>
      </g>
    </g>;
  } else if(component==='Orbit'){
    const data=[+p.a,+p.b,100-+p.a-+p.b], labels=[p.one,p.two,p.three];
    const pick=+p.pick,enter=timed(t/.53), focus=timed((t-.33)/.33);
    const x=wide?300:500,y=wide?cy:cy-(portrait?304:210),scale=wide?1:portrait?1.48:1.04;
    art=<g>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        {data.map((v,i)=>{
          const start=data.slice(0,i).reduce((s,d)=>s+d,0)*3.6-90;
          const angle=(start+v*1.8)*Math.PI/180, pull=pick===i?22*focus:0;
          const length=Math.max(0,Math.min(v*3.6,enter*360-start-90)-Math.min(3,v));
          return <circle key={i} r="165" fill="none" stroke={i===pick?a:blend(a,ink,.42+.26*focus+i*.06)}
            strokeWidth={i===pick?95+focus*15:95} pathLength="360" strokeDasharray={`${length} 361`}
            transform={`translate(${pull*Math.cos(angle)} ${pull*Math.sin(angle)}) rotate(${start})`}/>;
        })}
      </g>
      <g transform={`translate(${wide?574:500} ${wide?cy:cy+(portrait?348:224)})`}>
        <text fill={a} textAnchor={wide?'start':'middle'} y="-18" fontSize="141" fontWeight="600">{Math.round(data[pick]*enter)}%</text>
        {labels.map((label,i)=><g key={i} transform={`translate(${wide?0:-240} ${45+i*(wide?54:65)})`} fill={pick===i?a:'#aaaab3'}>
          <circle cx="9" cy="-11" r={pick===i?9+3*focus:7}/>
          <text x="35" fontSize={fit(String(label),wide?35:42,wide?227:316)}>{label}</text>
          <text x={wide?357:480} textAnchor="end" fontSize={wide?32:40}>{data[i]}%</text>
        </g>)}
      </g>
    </g>;
  } else if(component==='Aftertype'){
    bg=a;
    const size=fit(title,wide?245:290,855);
    const pitch=(wide?41:portrait?111:65)*4/+p.layers;
    art=<g fontFamily="Georgia,serif" fontStyle="italic" textAnchor="middle" fontWeight="bold" fontSize={size}>
      {range(+p.layers*2+1).map(i=>{
        const j=i-+p.layers;
        const rise=timed((t-.025*Math.abs(j))/.5);
        return <text key={i} x={500+Math.sign(j)*80*(1-rise)} y={cy+size*.3+j*pitch*rise}
          fill={j?'none':ink} stroke={ink} strokeWidth={j?2:0} opacity={j?.65-.075*Math.abs(j):1}>{title}</text>;
      })}
    </g>;
  } else if(component==='Traverse'){
    bg=a;
    const n=+p.blades;
    const wipe=(i:number)=>ease((t-.13-i/n*.39)/.37,curve==='Natural'?'Glide':curve);
    const exit=timed((t-.12)/.24),enter=timed((t-.57)/.27);
    const lines=range(n).map(i=><rect key={i} x={w*i/n} width={w/n+.5} y={h*(1-wipe(i))} height={h}/>);
    art=<g textAnchor="middle" fontWeight="700">
      <defs><clipPath id={id}>{lines}</clipPath></defs>
      <circle cx="500" cy={cy} r={wide?207:362} fill={ink}/>
      <text x="500" y={cy+45-60*exit} opacity={1-exit} fill={a} fontSize={fit(String(p.from),149,wide?373:640)}>{p.from}</text>
      <g clipPath={`url(#${id})`}>
        <rect width={w} height={h} fill={ink}/><circle cx="500" cy={cy} r={wide?207:362} fill={a}/>
        <text x="500" y={cy+45+60*(1-enter)} opacity={enter} fill={ink} fontSize={fit(String(p.to),149,wide?373:640)}>{p.to}</text>
      </g>
    </g>;
  } else if(component==='Signal'){
    bg=blend(a,white,.85);
    const phase=(curve==='Natural'?t-.04*Math.sin(t*Math.PI*2):ease(t,curve))*Math.PI*2;
    art=<g fill={ink}>
      <text x="64" y={h*.15} fontSize={fit(title,40,870)} fontWeight="600">{title}</text>
      {range(115).map(i=>{
        const x=i/114,u=Math.PI*x;
        const e=Math.pow(Math.sin(u),.65),wave=Math.sin(u*+p.cycles+phase);
        const len=9+h*.49*+p.amplitude/100*e*(.08+.92*Math.abs(wave));
        return <rect key={i} x={60+7.68*i} width="5.5" rx="2.75" y={cy-len/2} height={len} fill={i/114<t?ink:blend(a,ink,.22)}/>;
      })}
      <path d={`M64 ${h*.85} H936`} stroke={ink} strokeWidth="2"/>
      <circle cx={64+t*872} cy={h*.85} r="12"/>
    </g>;
  } else if(component==='Typeset'){
    const lines=[String(p.first),String(p.second)];
    const size=Math.min(...lines.map(line=>fit(line,wide?210:270,855)));
    const gap=wide?size:portrait?size*1.45:size*1.15;
    art=<g fontSize={size} fontWeight="700">
      {lines.map((line,i)=>{
        const slide=timed((t*2800-i*+p.delay)/1050);
        const y=cy+(i-.5)*gap+size*.32;
        return <g key={i}>
          <clipPath id={id+i}><rect y={y-.78*size} width={w} height={size}/></clipPath>
          <g clipPath={`url(#${id+i})`}>
            <text x={i?928:65} y={y+size*(1-slide)} textAnchor={i?'end':'start'} fill={i?a:white}>{line}</text>
          </g>
        </g>;
      })}
    </g>;
  } else if(component==='Aperture'){
    bg=blend(a,white,.75);
    const n=+p.rings;
    const cross=(i:number)=>ease((t-.08-i*.36/n)/.46,curve==='Natural'?'Glide':curve);
    const size=fit(String(p.from)+String(p.to),wide?280:365,1430);
    art=<g textAnchor="middle" fontFamily="Georgia,serif" fontStyle="italic" fontSize={size}>
      <text x="500" y={cy+size*.3} fill={ink}>{p.from}</text>
      {range(n+1).map(i=><circle key={i} cx={500+(1-cross(i))*340} cy={cy} r={Math.hypot(500,cy)*cross(i)+1}
        fill={i===n?ink:blend(a,ink,.72*i/n)}/>)}
      <text x="500" y={cy+size*.3} fill={a} opacity={timed((t-.63)/.25)}>{p.to}</text>
    </g>;
  } else {
    const phase=(curve==='Natural'?t+.045*Math.sin(t*Math.PI*2):ease(t,curve))*2*Math.PI;
    const density=+p.density;
    art=<g fill={ink}>
      <text x="58" y={h*.155} fontSize={fit(title,wide?58:79,870)} fill={white}>{title}</text>
      {range(density).map(i=>{
        const z=i/(density-1),base=h*(.62+z*.36);
        const lift=h*.4*+p.height/100;
        const x=480+165*Math.sin(z*4+phase);
        const y=base-lift*(1+.32*Math.sin(z*6-phase));
        return <path key={i} stroke={a} strokeWidth={wide?2.5:4}
          d={`M-5 ${base} Q${x-200} ${base} ${x-120} ${(y+base)/2} T${x} ${y} C${x+115} ${y} ${x+125} ${base} 1005 ${base} V${h+5} H-5Z`}/>;
      })}
    </g>;
  }
  return <svg aria-hidden="true" viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" style={{display:'block',background:bg,fontFamily:'Helvetica Neue, Arial, sans-serif'}}>
    {art}
  </svg>;
}
