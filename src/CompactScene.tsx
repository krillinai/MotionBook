import React,{type ReactNode} from 'react';
import {AbsoluteFill,useVideoConfig} from 'remotion';
import {S,themeVars} from './core/theme';
import {useT} from './core/ui';
import type {Spec,Params} from './registry/catalog';
import {q} from '../motion';
import {rankingData} from './editorial/case-scenes';
import {tokenData,volumeLabel,stockData,rankData} from './charts/TechNumbers';
import {cohorts} from './charts/DiagramShots';
import {relayMarks} from './charts/LedgerRelay';
import {boardData,stepData,capData,cadenceData,relativeData} from './charts/TechCompare';

type Scene={spec:Spec;params:Params;accent:string;media:boolean;children:ReactNode;backdrop?:ReactNode};
const native=new Set(['DockTitle','Handoff','PhoneApproval','SubjectRelay','BeforeAfter','RegionLift','KeywordCaption','MediaWall','CardMerge','GalleryRelay','WindowStack','MorphWindow','SubjectBridge']);
export function CompactScene(props:Scene){
  const {height:h}=useVideoConfig();
  const {spec:{id},accent,children}=props;
  return <AbsoluteFill style={{...themeVars({accent}),background:S.bg,color:S.ink,fontFamily:S.body,fontWeight:500,overflow:'hidden'}}>
    {props.backdrop}
    {native.has(id)||['PageTurn','ScreenshotSpot','ScreenExpand','Focus','MotionWall','ChapterWindow'].includes(id)?children:<Layout {...props} h={h}/>}
  </AbsoluteFill>;
}
function Layout({spec:{id},params:p,children,h,media}:Scene&{h:number}){
  const t=useT(),tall=h>1080;
  // Each illustration keeps its own local coordinates and animation clock.
  // The gutter between the illustration and its legend becomes vertical space.
  const panels:Record<string,[number,number,number]>={
    ChipExplode:[690,1.14,.77],ParallelClock:[1110,.88,1.15],
    ScaleGrid:[930,1,.95],LogoGroups:[958,.99,.99],
    AreaLayers:[1300,.76,1.02],DeltaMeasure:[1260,.78,1.05],
    MarketStack:[1390,.72,1.1],LedgerRelay:[1180,.83,1.05],
    EvidenceDates:[498,1.2,.69],EvidenceBoundary:[1120,.87,1.07],
  };
  const panel=panels[id];
  if(panel){
    const [gutter,left,right]=panel;
    const split=id==='LedgerRelay'?q(t,relayMarks[8],relayMarks[8]+1.06):
      id==='EvidenceBoundary'?q(t,.5,1.18):1;
    const seam=1920-(1920-gutter)*split;
    const plate=(x:number,width:number,cy:number,scale:number,top:number,bottom:number)=>
      <div style={{position:'absolute',inset:`${top}px 0 ${bottom}px`,overflow:'hidden'}}>
        <div style={{position:'absolute',left:540-width*scale/2,top:cy-540*scale-top,width,height:1080,
          transformOrigin:'top left',transform:`scale(${scale})`,overflow:'hidden'}}>
          <div style={{position:'absolute',left:-x,width:1920,height:1080}}>{children}</div>
        </div>
      </div>;
    const uneven=id==='ChipExplode'||id==='ScaleGrid';
    const center=uneven?.41:.5;
    const fit=id==='LogoGroups'?1:tall?.94:uneven?.73:.53;
    const upper=id==='LogoGroups'?.34:uneven?.235:.28;
    return <>{plate(0,seam,h*(.5+(upper-.5)*split),Math.min(1060/seam,left*fit*split+.55*(1-split)),0,h*(1-center)*split)}
      {split>0&&<div style={{opacity:split}}>{plate(gutter,1920-gutter,h*(id==='LogoGroups'?.66:uneven?.67:.725),right*fit,h*center,0)}</div>}</>;
  }
  const stack=(content:ReactNode,gap=tall?86:48)=>(
    <AbsoluteFill style={{boxSizing:'border-box',alignItems:'stretch',justifyContent:'center',padding:'0 76px',gap,
      fontWeight:750,lineHeight:1.18,textAlign:'center',textWrap:'balance',overflowWrap:'anywhere'}}>{content}</AbsoluteFill>
  );
  const enter=(at:number,span=.42)=>{
    const v=q(t,at,at+span);
    return {opacity:v,transform:`translateY(${(1-v)*48}px)`};
  };
  if(id==='KeywordReveal'){
    const show=q(t,.56,1.04);
    return stack(<div style={{background:S.dark,padding:'52px 36px',borderLeft:'12px solid '+S.accent,
      borderRadius:16,transform:`scale(${q(t,.04,.6)})`,clipPath:`inset(0 ${33*(1-show)}%)`}}>
      {[p.lead,p.keyword].map((line,i)=><div key={i} style={{fontSize:i?106:80,color:i?S.accent:S.ink,...enter(1+i*.22,.25)}}>{line}</div>)}
    </div>);
  }
  if(id==='RenaissanceTurn'||id==='InterviewHook'){
    const quote=id==='InterviewHook';
    return stack(<div style={{textAlign:quote?'left':'center'}}>
      <div style={{...enter(.03),color:S.muted,fontSize:quote?42:56,marginBottom:tall?110:64}}>{quote?p.speaker:p.question}</div>
      <div style={{...enter(quote?.32:1.05,.58),fontSize:tall?100:84,color:quote?S.ink:S.accent}}>{quote?p.title:p.answer}</div>
      {quote&&<div style={{background:S.accent,height:12,width:100*q(t,1,1.65)+'%',marginTop:36}}/>}
    </div>);
  }
  if(id==='StepChain'||id==='GitHubWorkflowHandoff'){
    const steps=[p.one,p.two,p.three,...(p.four?[p.four]:[])];
    return stack(<>
      {p.heading&&<div style={{fontSize:48,...enter(0)}}>{p.heading}</div>}
      <div style={{background:S.dark,borderRadius:28,padding:tall?58:34}}>
        <div style={{fontSize:38,color:S.muted,marginBottom:tall?70:28}}>{p.title}</div>
        {steps.map((name,i)=><div key={i} style={{fontSize:tall?76:58,...enter(.12+i*.69)}}>
          {i>0&&<div style={{fontSize:50,color:S.muted,lineHeight:tall?2:1.25}}>↓</div>}
          <span style={{color:i===steps.length-1?S.accent:S.ink}}>{name}</span>
        </div>)}
      </div>
      {p.result&&<div style={{fontSize:42,color:S.accent,...enter(3.2)}}>{p.result}</div>}
    </>);
  }
  if(id==='ChatExchange'){
    return stack(<>
      <div style={{display:'flex',justifyContent:'space-between',fontSize:46,borderBottom:'2px solid '+S.line,paddingBottom:30}}>
        {p.sender}<span style={{color:S.muted,fontSize:34}}>Example</span>
      </div>
      {[p.question,p.a,p.b,p.c].map((s,i)=><div key={i} style={{fontSize:tall?50:40,textAlign:'left',
        background:i?S.dark:S.accent,color:i?S.ink:S.onAccent,borderRadius:30,padding:'30px 38px',
        alignSelf:i?'flex-start':'flex-end',maxWidth:850,...enter(i?1.63+(i-1)*1.045:.08)}}>
        {i?s:String(s).slice(0,Math.ceil(String(s).length*q(t,.08,1.05)))}
      </div>)}
    </>,tall?68:30);
  }
  if(['GitHubTrendOpening','CompareBars','GitHubStarDifference','TokenSteps','TokenPrice','ModelBoard'].includes(id)){
    const rank=id==='GitHubTrendOpening',combined=id==='GitHubStarDifference',steps=id==='TokenSteps',board=id==='ModelBoard';
    const price=id==='TokenPrice'?tokenData(p):null;
    const history=steps?stepData(p):null;
    const scores=board?boardData(p):null;
    const rows=rank?rankingData(String(p.rows)).sort((a,b)=>p.ascending?a.value-b.value:b.value-a.value):
      combined?[{name:p.left,value:+p.first},{name:p.right,value:+p.second+ +p.third}]:
      history?history.labels.map((name,i)=>({name,value:history.prices[i]})):
      scores?scores.rows.map(r=>({name:r.label,value:r.score})):
      id==='TokenPrice'?[{name:'Old',value:+p.before},{name:'New',value:+p.after}]:
      [{name:p.first,value:+p.a},{name:p.second,value:+p.b}];
    const peak=Math.max(...rows.map(r=>r.value),1),difference=rows[0].value-rows[1].value;
    const dense=rows.length>=4&&!tall;
    const fmt=(v:number)=>v.toLocaleString('en-US',{maximumFractionDigits:4});
    const unit=board?'%':steps?p.unit+' / 1M input tokens':price?p.unit+' / 1M tokens':p.unit;
    return stack(<>
      <div style={{textAlign:'left',...enter(0)}}>
        <div style={{color:S.muted,fontSize:dense?30:38}}>{rank?p.metric:unit}</div>
        <div style={{fontSize:dense?52:68}}>{p.showTitle===0?'':p.title}</div>
        {!!p.showNotes&&board&&<div style={{fontSize:32,color:S.muted}}>{p.test}</div>}
      </div>
      {rows.map(({name,value},i)=>{
        const start=rank?.55+i*.23:combined?.8+i*.18:steps?[.13,1.18,2.22,3.26][i]:price?.1+i*1.15:.1+i*.1;
        const focus=rank||board?i===0:steps?i===rows.length-1:i===(combined?0:1);
        return <div key={i} style={{...enter(start,.32),textAlign:'left'}}>
          <div style={{display:'flex',alignItems:'baseline',gap:24,fontSize:dense?38:48,marginBottom:18}}>
            {(rank||board)&&<span style={{fontSize:36,color:S.accent}}>{rows.findIndex(r=>r.value===value)+1}</span>}
            <span style={{flex:1}}>{name}</span>
            <span style={{fontVariantNumeric:'tabular-nums',color:focus?S.accent:S.ink,whiteSpace:'nowrap'}}>{fmt(value)}{board?'%':''}</span>
          </div>
          <div style={{background:S.dark,borderRadius:40,overflow:'hidden'}}>
            <div style={{width:100*value/peak*q(t,start,start+.65)+'%',height:dense?24:42,background:focus?S.accent:S.ink,borderRadius:40}}/>
          </div>
        </div>;
      })}
      {(combined||id==='CompareBars')&&<div style={{...enter(combined?2.05:1.2),fontSize:54,color:S.accent}}>
        {combined?(difference===0?'Tied':difference>0?'Ahead by ':'Behind by '):'Gap '}{(!combined||difference!==0)&&fmt(Math.abs(difference))} {p.unit}
      </div>}
      {rank&&p.note&&<div style={{fontSize:40,...enter(3.1)}}>{p.note}</div>}
      {scores&&<div style={{fontSize:38,color:S.accent,...enter(4.68)}}>{scores.gap?'Gap: '+fmt(scores.gap)+' pp':'Tied for first'}</div>}
      {(price||history)&&!!p.showNotes&&<div style={{fontSize:38,...enter(price?2.45:3.77)}}>Price change {fmt((price?price.change:1/history!.ratio-1)*100)}%</div>}
      {!!p.showResult&&price&&<div style={{fontSize:42,color:S.accent,...enter(3.46)}}>
        {p.budget} {p.unit} buys {volumeLabel(price.oldVolume)} → {volumeLabel(price.newVolume)} · {fmt(price.multiple)}×
      </div>}
      {!!p.showResult&&history&&<div style={{fontSize:36,color:S.accent,...enter(4.66)}}>Tokens per budget: last vs. first {fmt(history.ratio)}×</div>}
      {!!p.showSource&&<div style={{fontSize:30,color:S.muted}}>{p.source}</div>}
    </>,dense?22:tall?74:48);
  }
  if(id==='FactorDeck'||id==='CardSpotlight'){
    const flip=id==='FactorDeck';
    const items=flip?[p.one,p.two,p.three]:[p.one,p.two,p.three,p.four,p.five];
    return stack(<>
      {!!p.showTitle&&<div style={{fontSize:54}}>{p.title}</div>}
      {items.map((item,i)=>{
        const turn=flip?q(t,.5+i*1.34,1.14+i*1.34):1;
        const active=flip?turn>=.5&&(i===2||t<2.16+i*1.34):i===Math.round(1+q(t,1.94,3.06)+q(t,3.99,5.07));
        return <div key={i} style={{background:active?S.accent:S.dark,color:active?S.onAccent:S.ink,
          fontSize:flip?78:60,paddingBlock:flip?tall?84:48:tall?60:30,borderRadius:24,
          transform:flip?`scaleX(${Math.abs(Math.cos(turn*Math.PI))})`:`scale(${active?1:.9})`}}>
          {!flip&&!!p.showNotes&&<span style={{fontSize:36,marginRight:26}}>0{i+1}</span>}{turn<.5?'?':item}
          {flip&&!!p.showNotes&&turn>=.5&&<div style={{fontSize:40}}>{[p.x,p.y,p.z][i]}</div>}
        </div>;
      })}
    </>,tall?56:26);
  }
  if(['RouteDetour','BillBridge','SplitRejoin','BranchElimination'].includes(id)){
    const fork=id==='SplitRejoin',branch=id==='BranchElimination',bill=id==='BillBridge';
    const node=(value:ReactNode,at:number,on=false)=><div style={{...enter(at),fontSize:54,flex:1,
      padding:tall?52:32,borderRadius:20,background:on?S.accent:S.dark,color:on?S.onAccent:S.ink}}>{value}</div>;
    const link=(v:string,at:number)=><div style={{...enter(at),fontSize:64,color:S.accent,whiteSpace:'pre'}}>{v}</div>;
    return stack(<>
      {branch?<div style={{fontSize:58}}>{p.conclusion}</div>:!!p.showTitle&&<div style={{fontSize:58}}>{p.title}</div>}
      <div style={{display:'flex',flexDirection:'column',gap:tall?50:24}}>
        {node(branch?p.a:bill?p.left:p.one,0)}
        {fork||branch?<>{link('↙           ↘',.2)}
          <div style={{display:'flex',gap:24}}>
            {node(branch?'× '+p.b:p.two,.3)}{node(branch?p.c:p.three,1.38,branch)}
          </div>
          {fork&&<>{link('↘           ↙',2.68)}{node(p.result,3.35,true)}</>}
        </>:<>
          <div style={{fontSize:44,...enter(.94)}}>× {!!p.showNotes&&(bill?p.before:p.block)}</div>
          {node(bill?p.via:p.two,1.88,t<3.03)}
          {link('↓',2.4)}
          {node(bill?p.right:p.three,0,t>3.03)}
          {bill&&!!p.showNotes&&<div style={{fontSize:38,...enter(3.86)}}>{p.after}</div>}
        </>}
      </div>
    </>);
  }
  const header=(text:ReactNode)=><div style={{fontSize:tall?62:48,textAlign:'left',...enter(0)}}>{text}</div>;
  const foot=(text:ReactNode)=><div style={{fontSize:34,color:S.muted,textAlign:'left'}}>{text}</div>;
  if(id==='CapRace'){
    const {companies,periods,values,ranks,max,pick}=capData(p);
    const phase=q(t,1.38,2.36)+q(t,3.07,4.05)+q(t,4.82,5.8);
    const slot=Math.min(2,Math.floor(phase)),frac=phase-slot;
    const tween=(array:number[][],i:number)=>array[slot][i]*(1-frac)+array[slot+1][i]*frac;
    const pitch=tall?220:146;
    const sorted=[...values[3]].sort((a,b)=>b-a);
    return stack(<>
      {!!p.showTitle&&header(p.title)}
      {header(periods[Math.round(phase)]+' · '+p.unit)}
      {!!p.showNotes&&foot('Tracking '+companies[pick])}
      <div style={{height:4*pitch,position:'relative'}}>{companies.map((name,i)=>
        <div key={name} style={{position:'absolute',top:tween(ranks,i)*pitch,width:'100%',opacity:q(t,.08,.48),background:S.bg}}>
          <div style={{display:'flex',justifyContent:'space-between',fontSize:46}}><span>{name}</span><span>{tween(values,i).toLocaleString('en-US')}</span></div>
          <div style={{background:i===pick?S.accent:S.muted,width:100*tween(values,i)/max+'%',height:32,borderRadius:22,marginTop:20}}/>
        </div>)}</div>
      {!!p.showResult&&<div style={{fontSize:42,color:S.accent,...enter(6.1)}}>Lead: {(sorted[0]-sorted[1]).toLocaleString('en-US')} {p.unit}</div>}
      {!!p.showSource&&foot(p.source)}
    </>,tall?58:22);
  }
  if(id==='CadenceGrid'){
    const {years,counts,diff}=cadenceData(p);
    return stack(<>
      {!!p.showTitle&&header(p.title)}
      {!!p.showNotes&&foot(p.note)}
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:tall?76:40}}>
        {years.map((year,i)=>{
          const n=Math.floor(counts[i]*q(t,.06+i*1.09,1.26+i*1.09));
          return <div key={year} style={{fontSize:40,textAlign:'left',color:i===3?S.accent:S.ink}}>
            {year} · {n} launches
            <div style={{display:'grid',gridTemplateColumns:'repeat(15,1fr)',gap:5,marginTop:22}}>
              {Array.from({length:Math.ceil(Math.max(...counts)/15)*15},(_,j)=><i key={j} style={{width:tall?21:15,height:tall?21:15,borderRadius:'50%',background:j<n?'currentColor':S.dark}}/>)}
            </div>
          </div>;
        })}
      </div>
      {!!p.showResult&&<div style={{fontSize:38,...enter(4.88)}}>{years[3]} vs. {years[0]}: {diff>0?'+':''}{diff} launches</div>}
      {!!p.showSource&&foot(p.source)}
    </>,tall?90:24);
  }
  if(id==='RankReveal'||id==='EvidenceChecklist'&&!media){
    const rank=id==='RankReveal';
    return stack((rank?[p.a,p.b,p.c]:[p.one,p.two,p.three]).map((name,i)=>
      <div key={i} style={{...enter(.12+(rank?2-i:i)*.54),display:'flex',alignItems:'center',gap:32,
        padding:'38px 32px',background:rank?S.dark:'transparent',fontSize:64,borderRadius:18}}>
        <span style={{color:S.accent}}>{rank?i+1:'✓'}</span>
        <div style={{flex:1,textAlign:'left'}}>{name}</div>
        {rank&&<span style={{fontSize:50,color:i===0?S.accent:S.ink}}>{Number([p.x,p.y,p.z][i]).toLocaleString('en-US')}</span>}
      </div>),tall?70:40);
  }
  if(id==='TrendBand'||id==='LimitLine'){
    const limit=id==='LimitLine',values=String(p.series).normalize('NFKC').split(',').map(Number);
    const cap=limit?+p.limit:0,max=Math.max(...values,cap,.01),first=limit?values.findIndex(v=>v>cap):+p.start-1,last=limit?first:+p.end-1;
    const depth=tall?790:425, focus=q(t,2.2,2.95),y=(v:number)=>depth*(1-v/max)+88;
    const diff=+(values[last]-values[first]).toFixed(2);
    return stack(<>
      {!!p.showTitle&&header(p.title)}
      {foot(limit?'Limit: '+cap+' '+p.unit:'Unit: '+p.unit)}
      <svg width={928} height={depth+180} style={{overflow:'visible'}}>
        {values.map((v,i)=>{
          const x=74+i*156,a=.16+i*.19,hot=i===first||i===last;
          return <g key={i}>
            {limit?<><rect x={x-38} y={y(v*q(t,a,a+.8))} width={76} height={depth*v/max*q(t,a,a+.8)} fill={S.muted}/>
              {v>cap&&<rect x={x-38} y={y(v)} width={76} height={(y(cap)-y(v))*focus} fill={i===first?S.accent:S.ink}/>}</>:
              <>{i>0&&<line x1={x-156} x2={x} y1={y(values[i-1])} y2={y(v)} strokeWidth={9} stroke={i>first&&i<=last&&focus>.5?S.accent:S.muted}
                pathLength={1} strokeDasharray={q(t,.16+(i-1)*.33,.62+(i-1)*.33)+' 1'}/>}
                <circle cx={x} cy={y(v)} r={hot?16:10} fill={hot?S.accent:S.ink} opacity={q(t,i*.33,i*.33+.3)}/></>}
            <text x={x} y={depth+150} fill={S.muted} fontSize={36} textAnchor="middle">{i+1}{p.period}</text>
            {(hot||!!p.showNotes)&&<text x={x} y={y(v)-32} fill={hot?S.accent:S.ink} opacity={hot?focus:q(t,3.35,3.86)} fontSize={34} textAnchor="middle">{v}</text>}
          </g>;
        })}
        {limit&&<line x1={0} x2={928} y1={y(cap)} y2={y(cap)} stroke={S.ink} strokeDasharray="12 12" strokeWidth={4}/>}
      </svg>
      {!!p.showResult&&<div style={{fontSize:48,color:S.accent,...enter(3.35)}}>{limit?first<0?'Within limit':'First over: '+p.period+' '+(first+1):'Net change: '+diff+' '+p.unit}</div>}
    </>,tall?72:24);
  }
  if(id==='AllocationShift'){
    const v=[+p.a,+p.b,100-+p.a- +p.b],colors=[S.accent,S.ink,S.muted];
    const reveal=(i:number)=>q(t,[.55,1.92,3.15][i],[1.39,2.76,3.99][i]);
    return stack(<>
      {!!p.showTitle&&header(p.title)}{header(p.whole)}
      <div style={{display:'flex'}}>{v.map((value,i)=><div key={i} style={{width:value+'%',height:tall?158:110,background:colors[i],transformOrigin:'left',transform:`scaleX(${reveal(i)})`}}/>)}</div>
      {[p.one,p.two,p.three].map((s,i)=><div key={i} style={{opacity:reveal(i),display:'flex',justifyContent:'space-between',borderLeft:'16px solid '+colors[i],paddingLeft:30,fontSize:60}}>
        {p.showNotes?'0'+(i+1)+' ':''}{s}<span>{v[i]}%</span>
      </div>)}
    </>);
  }
  if(id==='RateCalendar'||id==='TimeFold'){
    const rate=id==='RateCalendar',count=rate?+p.total:+p.block*+p.copies,span=rate?count/+p.daily:+p.target;
    const years=rate&&span>=365.25;
    const finish=q(t,1.85,2.65);
    return stack(<>
      {header(rate?p.daily+' '+(+p.daily===1&&p.unit==='items'?'item':p.unit)+' per day':p.title)}
      <div style={{fontSize:88}}>{Math.round(count*q(t,0,1.15)).toLocaleString('en-US')} {p.unit}</div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(10,1fr)',gap:tall?16:10,width:tall?680:440,alignSelf:'center'}}>
        {Array.from({length:rate?Math.min(100,count):+p.copies},(_,i)=><div key={i} style={{aspectRatio:1,
          background:i<q(t,0,1.15)*(rate?Math.min(100,count):+p.copies)?S.accent:S.dark,
          transform:`scale(${rate?1:1-finish*.68})`}}/>)}
      </div>
      {rate&&foot(count>100?(count%100?'Illustration':'Per cell: '+count/100+' '+p.unit):p.unit)}
      <div style={{fontSize:88,color:S.accent,opacity:finish}}>{rate?'≈ ':''}{+(years?span/365.25:span).toFixed(1)} {rate?years?'years':'days':p.unit}</div>
    </>,tall?88:32);
  }
  if(id==='TerminalRun'){
    return stack(<div style={{background:S.dark,borderRadius:25,textAlign:'left',padding:54,fontFamily:S.mono,fontSize:44}}>
      <div style={{fontSize:34,color:S.muted,marginBottom:78}}>Terminal</div>
      {[p.cmd,p.log,'1080 × '+h+'   30 fps',p.result].map((v,i)=><div key={i} style={{...enter([0,1.35,1.87,2.36][i]),marginBottom:tall?86:42,color:i===3?S.accent:S.ink}}>
        {i?v:'$ '+String(v).slice(0,Math.ceil(q(t,.06,1.05)*String(v).length))}
      </div>)}
    </div>);
  }
  if(id==='TierPyramid'||id==='ArticleSweep'||id==='HorizonSteps'){
    const levels=id==='TierPyramid',article=id==='ArticleSweep';
    const entries=levels?Array.from({length:5},(_,i)=>p['tier'+i]):article?Array.from({length:6},(_,i)=>p['line'+i]):
      [p.first+' → '+p.second,p.second+' → '+p.third,p.now+' → '+p.target];
    return stack(<>
      {(!!p.showTitle||id==='HorizonSteps')&&header(p.title)}
      {entries.map((s,i)=>{
        const hot=levels?Math.floor(q(t,.12,3.1)*4)===4-i:article?i===(t<2.75?1:2):i===2;
        return <div key={i} style={{...enter(.05+i*.23),fontSize:levels?56:article?46:72,color:hot?S.accent:S.ink,
          textAlign:'left',paddingLeft:levels?i*46:0}}>
          {levels?'0'+(i+1)+'   ':''}{s}
          {levels&&!!p.showNotes&&foot(p['note'+i])}
          {id==='HorizonSteps'&&foot(i===2?'?':(+[p.second,p.third][i]- +[p.first,p.second][i])+' yr')}
        </div>;
      })}
    </>,tall?76:36);
  }
  if(id==='LedgerReveal'||id==='ReportZoom'||id==='ColumnArc'){
    const report=id==='ReportZoom',arc=id==='ColumnArc';
    const fields=report?[p.row,p.base]:[p.one,p.two,p.three],pick=report?0:arc?1:+p.row-1;
    const cols=arc||report?[p.q0,p.q1,p.q2]:[p.c1,p.c2,p.c3];
    const times=report?[1.12,2.02,3.14]:arc?[.6,1.4,2.6]:[1.28,2.12,3.06];
    return stack(<>
      {!!p.showTitle&&header(p.title)}{foot(p.unit)}
      {fields.map((label,i)=>{
        if(i!==pick&&!p.showNotes)return null;
        const values=report?[0,1,2].map(j=>p[(i?'b':'a')+j]):String((arc?[p.a,p.b,p.c]:[p.x,p.y,p.z])[i]).normalize('NFKC').split(',');
        return <div key={i} style={{padding:tall?38:26,background:i===pick?S.dark:'transparent',borderRadius:22}}>
          <div style={{fontSize:48,textAlign:'left',marginBottom:24}}>{label}</div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:18}}>
            {values.map((v,j)=><div key={j}>
              <div style={{fontSize:36,color:S.muted}}>{cols[j]}</div>
              <div style={{fontSize:56,color:i===pick&&j===2?S.accent:S.ink,...enter(i===pick?times[j]:0)}}>{v}</div>
            </div>)}
          </div>
          {arc&&i===pick&&<svg width="100%" height="50" viewBox="0 0 800 50"><path d="M132 0 Q400 80 668 0" pathLength="1" strokeDasharray={q(t,1.3,2.6)+' 1'} fill="none" stroke={S.accent} strokeWidth="6"/></svg>}
        </div>;
      })}
    </>,tall?64:16);
  }
  if(id==='WordRelay'){
    const words=[p.a,p.b,p.c],finish=q(t,2.04,2.52);
    return stack(<>
      {!!p.index&&foot(words.join('   /   '))}
      <div style={{position:'relative',height:480}}>
        {words.map((word,i)=><AbsoluteFill key={i} style={{alignItems:'center',justifyContent:'center',
          opacity:(i?q(t,i*.7-.18,i*.7+.15):1)*(1-(i===2?finish:q(t,i*.7+.52,i*.7+.85))),fontSize:132}}>
          <span style={{borderBottom:'12px solid '+S.accent}}>{word}</span>
        </AbsoluteFill>)}
        <AbsoluteFill style={{fontSize:98,color:S.accent,justifyContent:'center',opacity:finish}}>{p.conclusion}</AbsoluteFill>
      </div>
    </>);
  }
  if(id==='CrowdLedger'){
    const {count,amount,percent}=cohorts(p);
    return stack(<>
      {!!p.showTitle&&header(p.title)}
      {foot('Total: '+amount.reduce((a,b)=>a+b,0)+' '+p.unit)}
      {[p.one,p.two,p.three].map((name,i)=><div key={i} style={{...enter(.1+.1*i),textAlign:'left'}}>
        <div style={{display:'flex',justifyContent:'space-between',fontSize:52}}>{name}<span>{amount[i]} {p.unit}</span></div>
        <div style={{height:24,background:S.dark,marginBlock:24}}><div style={{height:'100%',background:S.accent,width:percent[i]*q(t,1.12+.12*i,1.89+.12*i)+'%'}}/></div>
        <div style={{display:'flex',justifyContent:'space-between',fontSize:36}}>
          {count[i]} {count[i]===1?'person':'people'} <span style={enter(2.1+.14*i)}>{percent[i]}%</span>
          {!!p.showNotes&&<span style={enter(3.97)}>Per person: {+(amount[i]/count[i]).toFixed(2)} {p.unit}</span>}
        </div>
      </div>)}
    </>,tall?100:44);
  }
  if(id==='OffsetColumns'||id==='OneChange'){
    const change=id==='OneChange';
    return stack(<>
      {change&&!!p.context&&header(p.question)}
      {change&&!!p.context&&foot(p.fixed)}
      {(change?[p.before,p.after]:[p.one,p.two]).map((name,i)=><div key={i} style={{...enter(.1+i*.36),textAlign:'left',fontSize:58}}>
        {name}
        <div style={{display:'flex',marginTop:28,justifyContent:'space-between',gap:32,fontSize:48}}>
          {change?<div style={{color:i?S.accent:S.ink,...enter(.75+i*1.2)}}>→ {i?p.result:p.original}</div>:
          [p.minus,p.plus].map((label,j)=><div key={j} style={{...enter((j?2.08:.28)+i*.19),color:j?S.accent:S.ink}}>
            {foot(label)}{j?'+':'−'} {p[['a','b','c','e'][j*2+i]]} {p.unit}
          </div>)}
        </div>
      </div>)}
      {!!(change?p.explain:p.showResult)&&<div style={{fontSize:42,...enter(change?2.5:4.77)}}>{change?p.why:p.title}</div>}
    </>);
  }
  if(id==='StockEvent'||id==='StockWindow'||id==='CurveTrace'||id==='RankShift'){
    const rank=id==='RankShift',curve=id==='CurveTrace',dual=id==='StockWindow';
    const data=rank?rankData(p):null, prices=rank||curve?null:stockData(p), relative=dual?relativeData(p):null;
    const values=curve?String(p.values).split(',').map(Number):prices?.prices??[];
    const at=curve?+p.point-1:prices?.i??0;
    const series=relative?[relative.a,relative.b]:[values];
    const lo=Math.min(...series.flat()),hi=Math.max(...series.flat());
    const plot=tall?820:450;
    const x=(i:number)=>48+i*830/(values.length-1), y=(v:number)=>60+(hi-v)*plot/(hi-lo||1);
    const pct=(v:number)=>+(100*v).toFixed(2)+'%';
    return stack(<>
      {(curve||!!p.showTitle)&&header(p.title)}
      {!rank&&foot(curve?p.unit:dual?p.event:p.event+' · '+p.unit)}
      {data?<div style={{position:'relative',height:plot+130}}>
        <div style={{display:'flex',justifyContent:'space-between',fontSize:42}}>{p.start}<span>{p.end}</span></div>
        <svg width="928" height={plot+40} style={{position:'absolute',top:90,left:0}}>{data.names.map((name,i)=>{
          const a=plot/4*data.from[i]+30,b=plot/4*data.to[i]+30;
          return <g key={i} fill={data.to[i]===0?S.accent:S.ink}>
            <path d={`M300 ${a} C464 ${a} 464 ${b} 628 ${b}`} stroke="currentColor" color={data.to[i]===0?S.accent:S.muted} fill="none" strokeWidth="6" pathLength="1" strokeDasharray={q(t,1.65,3.1)+' 1'}/>
            {[a,b].map((row,j)=><g key={j} opacity={j?q(t,1.65,2.14):1}>
              <text x={j?652:8} y={row} fontSize={38}>{name}</text>
              {!!p.showNotes&&<text x={j?652:8} y={row+42} fontSize={32}>{(j?data.b:data.a)[i]} {p.unit}</text>}
              {!!p.showResult&&!!j&&<text x={920} y={row+42} fontSize={30} textAnchor="end" opacity={q(t,4.55,5.1)}>{data.from[i]-data.to[i]}</text>}
            </g>)}
          </g>;
        })}</svg>
      </div>:<svg width="928" height={plot+136}>
        {[0,.25,.5,.75,1].map(v=><path key={v} d={'M48 '+(60+plot*v)+'h830'} stroke={S.line} strokeWidth={2}/>)}
        {series.map((row,j)=><polyline key={j} points={row.map((v,i)=>x(i)+','+y(v)).join(' ')} stroke={j?S.muted:S.accent} fill="none" strokeWidth={8} pathLength="1" strokeDasharray={q(t,0,curve?2.15:4.42)+' 1'}/>)}
        <g opacity={q(t,1.44,2)}>
          <line x1={x(at)} x2={x(at)} y1={36} y2={plot+96} stroke={S.muted} strokeDasharray="10 12" strokeWidth={4}/>
          <circle cx={x(at)} cy={y(series[0][at])} r={15} fill={S.ink}/>
        </g>
      </svg>}
      {!rank&&<div style={{fontSize:56,color:S.accent,...enter(curve?2.12:dual?4.44:2.82)}}>
        {relative?<>{p.stock} {pct(relative.a.at(-1)!)} · {p.index} {pct(relative.b.at(-1)!)}{ !!p.showResult&&<div>{+relative.gap.toFixed(2)} pp</div>}</>:
         curve?values[at]+' '+p.unit:<>{values[at]} → {values[at+1]} {!!p.showResult&&pct(prices!.change)}</>}
      </div>}
      {!!p.showNotes&&!rank&&foot(dual?'Returns since the pre-event close':values.length+' trading days')}
      {!!p.showSource&&foot(p.source)}
    </>,tall?64:26);
  }
  if(id==='ListExpand'||id==='RecordFocus'||id==='DocumentPair'){
    const pair=id==='DocumentPair',record=id==='RecordFocus',index=+p.row-1;
    const rows=pair?[p.left,p.right]:String(p.rows).split(',');
    return stack(<>
      {record&&header(p.title)}
      {rows.map((name,i)=>{
        const active=pair||i===index||(!record&&i===index+1);
        const focus=q(t,1.26,2.32);
        return <div key={i} style={{...enter(.1+i*.17),opacity:q(t,.1+i*.17,.46+i*.17)*(active?1:1-focus),
          textAlign:'left',fontSize:tall?66:50}}>
          {pair&&foot(i?p.second:p.first)}
          <div style={{marginTop:18,padding:'32px 34px',background:pair?'white':S.dark,color:pair?S.onPaper:S.ink,borderLeft:'10px solid '+(active?S.accent:S.dark)}}>
            <span style={{background:pair&&t>.7+i*.8?S.accent:'transparent'}}>{name}</span>
            {record&&active&&<span style={{...enter(1.5),color:S.accent,float:'right'}}>{p.result}</span>}
          </div>
        </div>;
      })}
      {!!p.showNotes&&foot(record?[p.stamp,p.subject,p.question,p.note].join(' · '):p.note)}
    </>,tall?66:22);
  }
  if(id==='BottleneckFlow'||id==='FeedbackLoop'||id==='RequestFork'){
    const queue=id==='BottleneckFlow',loop=id==='FeedbackLoop';
    const block=(v:ReactNode,on=false)=><div style={{fontSize:tall?62:48,paddingBlock:tall?44:24,background:on?S.accent:S.dark,color:on?S.onAccent:S.ink,borderRadius:16}}>{v}</div>;
    return stack(<>
      {header(queue?p.conclusion:p.title)}
      {queue?<>{block(p.a)}
        <div style={{display:'flex',gap:16,justifyContent:'center'}}>{Array.from({length:7},(_,i)=>
          <span key={i} style={{background:S.muted,width:54,height:54,borderRadius:8,...enter(.08+i*.27)}}/>)}</div>
        {block(p.b,true)}
        <div style={{display:'flex',gap:16,justifyContent:'center'}}>{[0,1].map(i=>
          <span key={i} style={{background:S.accent,width:54,height:54,borderRadius:8,...enter(.85+i*1.12)}}/>)}</div>
        {block(p.c)}</>:loop?<>
        {block(p.input,t<1.5)}
        <div style={{fontSize:48,...enter(.32)}}>↓ {p.output}</div>
        {block(p.revision,t>=1.5)}
        <div style={{fontSize:52,color:S.accent,...enter(1.2)}}>↺ {p.result}</div>
        {!!p.closing&&<div style={{fontSize:44,...enter(2.58)}}>{p.takeaway}</div>}
      </>:<>
        {foot('Example')}
        {[p.common,p.special].map((v,i)=><div key={i} style={enter(.2+i*1.6)}>
          <div style={{fontSize:48,marginBottom:22}}>{v} ↓</div>{block(i?p.alt:p.normal,i===1&&t>2)}
        </div>)}
        <div style={{fontSize:44,...enter(3.1)}}>{p.notice}</div>{foot(p.caution)}
      </>}
    </>,tall?72:30);
  }
  if(id==='CashSplit'){
    const fee=+p.fee,amount=+p.amount,share=fee/amount;
    return stack(<>
      {!!p.showTitle&&header(p.title)}
      <div style={{fontSize:64}}>{p.payer} · {amount} {p.unit}</div>
      <svg width={928} height={tall?620:300} viewBox="0 0 928 500" preserveAspectRatio="none">
        {[1-share,share].map((v,i)=><path key={i} d={`M${i?464+(1-share)*100:464-share*100} 0 V150 Q464 240 ${i?700:230} 360 V500`}
          stroke={i?S.muted:S.accent} strokeWidth={v*200} pathLength={1} strokeDasharray={q(t,.4+i*.7,2+i*.7)+' 1'} fill="none"/>)}
      </svg>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',fontSize:48}}>
        {[p.main,p.other].map((label,i)=><div key={i} style={enter(1.85+i*.65)}>{label}<br/>{i?fee:amount-fee} {p.unit}</div>)}
      </div>
      {!!p.showResult&&<div style={{fontSize:42,color:S.accent,...enter(4.66)}}>{amount} {p.unit} = {amount-fee} {p.unit} + {fee} {p.unit}</div>}
    </>);
  }
  if(id==='PredictionGap'||id==='HorizonRuler'){
    const ruler=id==='HorizonRuler',start=ruler?p.first:p.left,end=ruler?p.third:p.right;
    return stack(<>
      {header(ruler?p.title:p.question)}
      <div style={{fontSize:78,...enter(.12)}}>{start}</div>
      <svg width="928" height={tall?610:320}>
        <path d={'M464 0 v'+(tall?600:305)} stroke={S.muted} strokeWidth={6} pathLength={1} strokeDasharray={q(t,.15,1.15)+' 1'}/>
        {Array.from({length:ruler?24:7},(_,i)=><path key={i} d={ruler?'M434 '+(i+1)*(tall?24:12)+'h60':
          'M464 120 Q464 240 '+(120+i*114)+' '+(tall?596:302)} fill="none" stroke={S.accent} strokeWidth={5} opacity={q(t,.85,1.85)}/>)}
      </svg>
      <div style={{fontSize:76,color:S.accent,...enter(1.15)}}>{ruler?p.second+' → ':''}{end}</div>
      {ruler&&foot((+p.third- +p.second)+' yr')}
    </>,tall?74:34);
  }
  if(id==='AgentGrid'){
    const progress=q(t,0,1.65),join=q(t,1.8,2.6);
    return stack(<>
      <div style={{fontSize:74}}>{Math.round(+p.side*+p.side*progress).toLocaleString('en-US')} {p.unit}</div>
      <svg width={tall?710:460} height={tall?870:560} viewBox="0 0 700 860" style={{alignSelf:'center'}}>
        <defs><pattern id="cells" width={700/+p.side} height={700/+p.side} patternUnits="userSpaceOnUse"><circle cx={350/+p.side} cy={350/+p.side} r={220/+p.side} fill={S.muted}/></pattern></defs>
        <rect width="700" height={700*progress} fill="url(#cells)"/>
        {Array.from({length:24},(_,i)=><path key={i} d={`M${12+i*29} 698 Q350 760 350 850`} stroke={S.accent} strokeWidth={2} fill="none" pathLength={1} strokeDasharray={join+' 1'}/>)}
      </svg>
      <div style={{fontSize:60,color:S.accent,...enter(1.8)}}>{p.goal}</div>
      <div style={{fontSize:42,...enter(3.5)}}>{p.question}</div>
    </>,tall?70:20);
  }
  if(id==='SelectionWall'&&!media){
    const pick=q(t,1.6,2.3),lift=q(t,2.5,3.1);
    return stack(<>
      {header(t<1?p.many:p.few)}
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:18}}>
        {Array.from({length:9},(_,i)=><div key={i} style={{height:tall?230:150,borderRadius:14,padding:24,
          background:i===4&&pick>.5?S.accent:S.dark,color:S.onAccent,fontSize:36,alignContent:'center',
          opacity:q(t,i*.07,.4+i*.07)*(i===4?1:1-.5*lift)}}>
          {i===4&&pick>.5?p.detail:<div style={{height:12,background:S.line,boxShadow:'0 28px '+S.line}}/>}
        </div>)}
      </div>
      <div style={{fontSize:48,...enter(2.5)}}>{p.summary}</div>
    </>);
  }
  return <div style={{position:'absolute',width:1920,height:1080,transformOrigin:'top left',transform:`translateY(${(h-607.5)/2}px) scale(.5625)`}}>{children}</div>;
}
