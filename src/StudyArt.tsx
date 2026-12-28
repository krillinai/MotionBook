import React, {useId} from 'react';
import type {Preset} from './registry/catalog';
import {clamp, ease, formats, studyFor} from './studies';
import {blend} from './core/theme';

import {paletteFor} from './core/stylebook';
const range=(n:number)=>Array.from({length:n},(_,i)=>i);
const out=(t:number)=>1-(1-clamp(t))**3;
const fit=(s:string,max:number,w:number)=>Math.min(max,w/Math.max(1,[...s].reduce((sum,c)=>sum+(/[MW@%]/.test(c)?.94:/[il1. ]/.test(c)?.32:/[^\x00-\x7f]/.test(c)?1:.64),0)));

// Prefer word boundaries; permit character breaks in CJK and very long unbroken labels.
function balancedLines(value:string,max:number,width:number){
  if(fit(value,max,width)>=max*.65)return [value];
  const chars=Array.from(value);
  const breaks=chars.map((c,i)=>/\s|[\u3000-\u9fff]/.test(c)?i+1:0).filter(i=>i>0&&i<chars.length);
  const center=chars.length/2;
  const split=breaks.sort((a,b)=>Math.abs(a-center)-Math.abs(b-center))[0]??Math.ceil(center);
  return [chars.slice(0,split).join('').trim(),chars.slice(split).join('').trim()];
}

// Keep a single Latin word intact, even when its two-line treatment would be larger.
const phraseRows=(line:string,max:number,width:number)=>
  /[\s\u3000-\u9fff]/.test(line)?balancedLines(line,max,width):[line];

// The same normalized artwork renders on the gallery clock and the Remotion timeline.
export function StudyArt({preset,progress}:{preset:Preset;progress:number}) {
  const id=useId().replace(/:/g,'');
  const {component,params:p,curve,format='16:9'}=preset;
  const style=paletteFor(preset.stylebook);
  const ink=style?.bg??'#141519', white=style?.ink??'#fffdf5', a=style?.accent??preset.accent;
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
    const roll=curve==='Natural'?ease(elapsed,'Glide'):timed(elapsed);
    const number=(roll*v).toFixed(decimals),unit=String(p.unit),label=String(p.label);
    // Size against the final reading, not the changing number of digits.
    const unitScale=unit==='%' ? .61 : .38;
    const units=v.toFixed(decimals).length*.59+unitScale*[...unit].length;
    const size=Math.min(wide?260:251,(wide?850:615)/units);
    const r=v===0?0:unit==='%'&&v<=100?roll*v/100:roll;
    const reveal=timed(t/.2);
    const center=wide?cy:cy+(portrait?40:12);
    art=<g fill={ink}>
      <g transform={`translate(500 ${wide?100:center-184})`}>
        <text textAnchor="middle" fontWeight="550" fontSize={fit(label,wide?46:52,wide?800:410)}>{label}</text>
      </g>
      <text x="500" y={center+size*.32+14*(1-reveal)} fontSize={size} fontWeight="650"
        textAnchor="middle" style={{fontVariantNumeric:'tabular-nums'}}>{number}<tspan
          dx={unit==='%'?4:10} fontSize={size*unitScale}>{unit}</tspan></text>
      <g transform={wide?'translate(78 493)':`translate(500 ${center})`}>
        {range(61).map(i=>{
          const pulse=Math.max(0,1-Math.abs(r*60-i)/4)*Math.sin(r*Math.PI);
          const length=(i%5===0?59:30)*(.5+reveal*.5)+pulse*14;
          return <rect key={i} transform={wide?`translate(${844*i/60} 0)`:`rotate(${i*5-150}) translate(0 -436)`}
            x="-3.5" y={wide?-length:0} width="7" height={length} opacity={i/60<=r?1:.21}/>;
        })}
        <path transform={wide?`translate(${844*r} -76)`:`rotate(${300*r-150}) translate(0 -358) rotate(180)`}
          d="M0 0L-15 -20H15Z"/>
      </g>
    </g>;
  } else if(component==='Folio'){
    bg=style?.bg??blend(a,'#111053',.70);
    const fan=timed(t/.7),text=timed((t-.18)/.39);
    const x=wide?748:500,y=wide?cy:portrait?530:274,radius=wide?223:portrait?421:234;
    const measure=wide?428:830;
    const maxSize=wide?59:portrait?82:60;
    const lines=balancedLines(title,maxSize,measure);
    const size=Math.min(...lines.map(line=>fit(line,maxSize,measure)));
    art=<g fill={white}>
      <g transform={`translate(${x} ${y}) rotate(${-116+fan*85})`}>
        {range(28).map(i=>{
          const u=i/27, open=timed((t-u*.16)/.54);
          const length=radius*(.86+.13*Math.cos(i*Math.PI/7+fan*2));
          return <g key={i} transform={`rotate(${u*(16+323*open)})`}>
            <path fill={blend(a,bg,(i%7)*.105)} d={`M0 0 L${length} -50 V50Z`}/>
            <path fill={white} opacity=".29" d={`M0 0 L${length} -50 v6Z`}/>
          </g>;
        })}
      </g>
      <g transform={`translate(${wide?62:500} ${wide?cy:portrait?1315:755})`} textAnchor={wide?'start':'middle'}>
        <text y={portrait?-244:-188} fontSize={portrait?46:34}>Chapter {p.rank} of {p.total}</text>
        <text y={6+(1-fan)*18} fontSize={portrait?245:193} fontFamily="Georgia,serif" fontStyle="italic">{String(p.rank).padStart(2,'0')}</text>
        {lines.map((line,i)=><text key={i} fontWeight="500" fontSize={size} opacity={text}
          y={(portrait?217:155)+size*1.25*(i-(lines.length-1)*.5)+26*(1-text)}>{line}</text>)}
      </g>
    </g>;
  } else if(component==='Orbit'){
    const data=[+p.a,+p.b,100-+p.a-+p.b], labels=[p.one,p.two,p.three];
    const pick=+p.pick,enter=timed(t/.47),focus=timed((t-.39)/.28);
    const x=wide?267:500,y=wide?cy:portrait?560:301,scale=wide ? .95:portrait?1.69:1.12;
    const colors=data.map((_,i)=>style?.series[(i-pick+3)%3]??(i===pick?a:blend(a,ink,i===(pick+1)%3 ? .37:.59)));
    const row=wide?118:portrait?158:105;
    const labelMax=wide?38:portrait?55:46, measure=wide?260:540;
    art=<g>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <circle r="170" fill="none" stroke={blend(a,ink,.89)} strokeWidth="80" opacity={1-enter}/>
        {data.map((v,i)=>{
          const start=data.slice(0,i).reduce((s,d)=>s+d,0)*3.6-90;
          const angle=(start+v*1.8)*Math.PI/180, pull=pick===i?23*focus:0;
          // Trim both ends equally so a 1% slice keeps its true midpoint.
          const gap=Math.min(2.8,v*.55);
          const length=(v*3.6-gap)*enter;
          return <circle key={i} r="170" fill="none" stroke={colors[i]}
            strokeWidth={i===pick?80+focus*13:80} pathLength="360" strokeDasharray={`${length} 361`}
            transform={`translate(${pull*Math.cos(angle)} ${pull*Math.sin(angle)}) rotate(${start+gap/2})`}/>;
        })}
        <text fill={a} textAnchor="middle" y={31+17*(1-focus)} opacity={focus} fontSize="91" fontWeight="600">{data[pick]}%</text>
      </g>
      <g transform={`translate(${wide?540:110} ${wide?cy:portrait?1290:767})`}>
        {labels.map((label,i)=>{
          const show=timed((t-.055*i)/.27);
          const lines=balancedLines(String(label),labelMax,measure);
          const labelSize=Math.min(...lines.map(line=>fit(line,labelMax,measure)));
          return <g key={i} transform={`translate(0 ${(i-1)*row+16*(1-show)})`} opacity={show}
            fill={pick===i?a:white} fontWeight={pick===i?600:400}>
            <circle cx="10" r={pick===i?10+3*focus:10} fill={colors[i]}/>
            {lines.map((line,j)=><text key={j} x={wide?40:57} fontSize={labelSize}
              y={labelSize*(.34+1.16*(j-(lines.length-1)/2))}>{line}</text>)}
            <text x={wide?405:780} y={wide?15:20} textAnchor="end" fontSize={wide?43:59}>{data[i]}%</text>
          </g>;
        })}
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
    const n=+p.blades,radius=wide?222:408;
    const wipe=(i:number)=>ease((t-.18-i/(n-1)*.31)/.31,curve==='Natural'?'Glide':curve);
    const masks=range(n).map(i=>portrait
      ? <rect key={i} x={w*(1-wipe(i))} y={h*i/n} width={w} height={h/n+.5}/>
      : <rect key={i} x={w*i/n} width={w/n+.5} y={h*(1-wipe(i))} height={h}/>);
    const words=[String(p.from),String(p.to)];
    const rows=words.map(word=>phraseRows(word,wide?132:214,radius*1.5));
    const size=Math.min(...rows.flat().map(line=>fit(line,wide?132:214,radius*1.48)));
    const face=(i:number)=><g>
      <circle cx="500" cy={cy} r={radius} fill={i?a:ink}/>
      {rows[i].map((line,j)=><text key={j} x="500" y={cy+size*(.34+(j-(rows[i].length-1)/2)*1.16)}
        fill={i?ink:a}>{line}</text>)}
    </g>;
    art=<g textAnchor="middle" fontWeight="700" fontSize={size}>
      <defs><clipPath id={id}>{masks}</clipPath></defs>
      {face(0)}
      <g clipPath={`url(#${id})`}>
        <rect width={w} height={h} fill={ink}/>
        {face(1)}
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
    const limit=wide?175:portrait?295:236;
    const groups=lines.map(line=>wide?[line]:phraseRows(line,limit,804));
    const count=groups.flat().length;
    const size=Math.min((h*.88)/(count*1.22+.26),...groups.flat().map(line=>fit(line,limit,wide?828:804)));
    const leading=1.22*size;
    const gap=Math.min(size*.26,wide?23:58);
    const top=cy-(count*leading+gap)/2;
    art=<g fontSize={size} fontWeight="700">
      {groups.map((rows,i)=>{
        const offset=i?groups[0].length*leading+gap:0;
        const slide=timed((t*2800-i*+p.delay)/1050);
        const y=top+offset;
        return <g key={i}>
          <clipPath id={id+i}><rect y={y} width={w} height={rows.length*leading}/></clipPath>
          <g clipPath={`url(#${id+i})`}>
            {rows.map((line,j)=><text key={j} x={i?932:68} y={y+leading*(j+.78+rows.length*(1-slide))}
              textAnchor={i?'end':'start'} fill={i?a:white}>{line}</text>)}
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
