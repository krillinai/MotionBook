import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {studio,stock,surface,texture,line,dot,type Build,type Cue} from '../core/DepthStage';
import {text} from '../core/ChartMarks';
import {mix,q} from '../../motion';

type C=CanvasRenderingContext2D;
const paint=(color:string,roughness=.6)=>new T.MeshStandardMaterial({color,roughness});
const plain=(color:string)=>new T.MeshBasicMaterial({color});
const timeLabel=(min:number)=>min%60?`${min} min`:`${min/60} hr`;
function panel(c:C,x:number,y:number,w:number,h:number,r:number,fill:string){
  c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
}

// Start with a question, then assemble the target inside the browser.
function blueprint(c:C,built:number,accent:string){
  c.save();c.strokeStyle=accent;c.lineWidth=10;c.lineJoin='round';c.lineCap='round';
  c.beginPath();c.roundRect(-215,-152,430,250,17);c.stroke();
  line(c,0,100,0,151,12,accent);line(c,-90,152,90,152,12,accent);
  c.globalAlpha*=1-q(built,0,.38);text(c,'?',0,-20,164,190,accent);c.restore();
  c.save();c.globalAlpha*=q(built,.25,.6);c.translate(0,-27);
  for(let j=0;j<3;j++){
    const y=(j-1)*44*built;
    c.beginPath();c.moveTo(-124,y);c.lineTo(0,y-48);c.lineTo(124,y);c.lineTo(0,y+48);c.closePath();
    c.fillStyle=j===2?accent:'#245657';c.fill();c.strokeStyle=accent;c.lineWidth=5;c.stroke();
  }
  c.restore();
}

// One illustrated wallpaper, independent of the model or outcome.
function landscape(){
  const c=surface(960,540),sky=c.createLinearGradient(0,0,0,540);
  sky.addColorStop(0,'#4386a5');sky.addColorStop(.4,'#ffbe88');sky.addColorStop(.7,'#f57c65');sky.addColorStop(1,'#183e52');
  c.fillStyle=sky;c.fillRect(0,0,960,540);dot(c,591,229,105,'#fff3be');
  let seed=308;
  const noise=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  for(let i=0;i<44;i++){
    const x=960*noise(),y=45+noise()*145;
    line(c,x,y,x+noise()*140,y,noise()*6,'#ffffff32');
  }
  for(let i=0;i<4;i++){
    c.fillStyle=['#d38479','#9b6370','#533e5d','#1d394c'][i];c.beginPath();c.moveTo(-3,540);
    for(let x=-3;x<965;x+=4){
      const y=218+i*50+57*Math.sin(x/118+i)+24*Math.cos(x/61-i)+noise()*7;
      c.lineTo(x,y);
    }
    c.lineTo(964,540);c.fill();
  }
  for(let j=0;j<135;j++){
    const x=noise()*960,y=446+44*Math.sin(x/165),h=30+noise()*Math.abs(x-530)*.29;
    c.fillStyle='#102e39';c.beginPath();c.moveTo(x,y-h);c.lineTo(x-14,y);c.lineTo(x+14,y);c.fill();c.fillRect(x-4,y,9,540-y);
  }
  panel(c,281,436,398,79,23,'#0a1626cd');
  ['#efc450','#68c9b7','#111f2d','#f6805a','#e6e5d5'].forEach((col,i)=>{
    panel(c,300+i*76,448,55,55,12,col);
    text(c,['▰','◉','>_','✳','▤'][i],328+i*76,476,30,47,i===2?'#fcf8ed':'#162e38');
  });
  return c.canvas;
}

function shade(){
  const c=surface(256,256),g=c.createRadialGradient(128,128,4,128,128,127);
  g.addColorStop(0,'#000000f9');g.addColorStop(.52,'#000000a1');g.addColorStop(1,'#00000000');
  c.fillStyle=g;c.fillRect(0,0,256,256);
  return new T.MeshBasicMaterial({map:texture(c),transparent:true,depthWrite:false});
}

function walnut(c:C){
  c.fillStyle='#684a38';c.fillRect(0,0,1024,1024);
  for(let j=0;j<1024;j++){
    const y=j+Math.sin(71*j)*1.2;
    c.beginPath();c.moveTo(0,y);
    for(let x=0;x<=1024;x+=8){
      const a=x*Math.PI/512;
      c.lineTo(x,y+5*Math.sin(a+j/64)+3*Math.cos(2*a+j/13)+Math.sin(a*4+j/2));
    }
    c.strokeStyle=j%3?'#2b121018':'#ffd2a529';c.lineWidth=.65+Math.sin(j)*.45;c.stroke();
  }
}

// An aggregate proportion, never a sequence of pass/fail events.
function attempts(c:C,hits:number,tries:number,accent:string){
  c.save();c.translate(-222,0);c.lineWidth=38;
  for(const [part,color] of [[1,'#354d59'],[hits/tries,accent]] as const){
    c.beginPath();c.arc(0,0,136,-Math.PI/2,(part*2-.5)*Math.PI);c.strokeStyle=color;c.stroke();
  }
  text(c,`${hits}/${tries}`,0,3,89,215,'#ffffff');
  text(c,`${tries} tries`,412,-68,77,403,'#e8f0f2');
  text(c,`${hits} wins`,412,66,92,414,accent);c.restore();
}

export const workbench:Build=(d,hi)=>{
  const s=studio(null),{scene,cam}=s;
  const directed=d.spatial===2;
  s.light.castShadow=false;s.light.intensity=1.16;s.light.position.set(-740,1150,1250);
  s.pool.intensity=1.3e6;s.pool.position.set(150,930,1040);
  scene.background=new T.Color('#11272a');
  const back=surface(1024,576),bg=back.createLinearGradient(0,0,0,576);
  bg.addColorStop(0,directed?'#071017':'#071718');bg.addColorStop(.48,directed?'#365262':'#305053');bg.addColorStop(.75,'#193237');bg.addColorStop(1,'#0a171b');
  if(directed){
    bg.addColorStop(.38,'#264254');
    s.light.color.set('#ffdcad');s.light.intensity=1.54;scene.environmentIntensity=.43;
  }
  back.fillStyle=bg;back.fillRect(0,0,1024,576);scene.background=texture(back);
  const desktop=landscape(),shadow=shade();
  const dark=paint('#14232a'),black=plain('#071115'),aluminium=paint('#999a8d',.34);
  const keyMaterial=paint('#eddfc4'),actionKey=paint('#f48154');
  function part(parent:T.Object3D,geo:T.BufferGeometry,m:T.Material,x:number,y:number,z:number){
    const o=new T.Mesh(geo,m);o.position.set(x,y,z);parent.add(o);return o;
  }
  function block(parent:T.Object3D,w:number,h:number,depth:number,r:number,m:T.Material,x:number,y:number,z:number){
    return part(parent,new RoundedBoxGeometry(w,h,depth,2,r),m,x,y,z);
  }
  const grid=surface(1024,1024);grid.fillStyle='#243b3e';grid.fillRect(0,0,1024,1024);
  for(let j=0;j<1024;j+=64){line(grid,j,0,j,1024,1.5,'#506362');line(grid,0,j,1024,j,1.5,'#506362')}
  if(directed)walnut(grid);
  const mat=texture(grid);mat.wrapS=mat.wrapT=T.RepeatWrapping;mat.repeat.set(5,4);
  const table=part(scene,new T.PlaneGeometry(6100,4880),new T.MeshStandardMaterial({map:mat,roughness:.94}),0,-329,0);
  table.rotation.x=-Math.PI/2;
  const grain=directed?new T.CanvasTexture(stock(512,512,'#888888')):null;
  const warm=new T.Color('#ffdda8'),cool=new T.Color('#85cafa');
  const machines=[0,1].map(i=>{
    const group=new T.Group();scene.add(group);
    const shell=paint(i?'#c3d8bf':'#e7d6b9'),side=paint(i?'#718c82':'#b49e86');
    if(grain){
      shell.bumpMap=grain;shell.bumpScale=.6;shell.roughness=.43;
      shell.color.set(i?'#85c3bd':'#f7d29c');side.color.set(i?'#487877':'#ab805e');
    }
    const base=new T.Group();group.add(base);
    part(group,new T.PlaneGeometry(1130,770),shadow,0,-327,40).rotation.x=-Math.PI/2;
    block(base,562,33,277,13,dark,0,-306,-15);
    block(base,674,95,330,24,side,0,-251,0);
    block(base,674,82,331,22,shell,0,-238,7);
    block(group,658,458,264,53,side,0,20,-65);
    block(group,684,476,153,44,shell,0,29,65);
    block(group,630,412,47,23,dark,0,32,147);
    block(group,607,390,18,9,black,0,32,170);
    for(let j=0;j<12;j++)block(group,660,8,94,3,dark,0,171-j*19,-115);
    for(let j=0;j<9;j++)block(base,7,35,4,2,dark,-296+j*14,-238,173);
    block(base,125,10,4,2,black,190,-245,173);
    block(base,34,34,12,5,actionKey,290,-239,175);
    const indicator=plain(hi.accent);block(base,21,8,3,1,indicator,206,-222,174);
    const label=surface(560,112);label.fillStyle='#172321';label.fillRect(0,0,560,112);
    text(label,i?d.right:d.left,280,59,86,509,'#fff8e7');
    part(base,new T.PlaneGeometry(314,63),new T.MeshBasicMaterial({map:texture(label)}),-33,-239,174);
    const keyboard=new T.Group();group.add(keyboard);keyboard.position.set(0,-307,354);keyboard.rotation.x=.09;
    part(group,new T.PlaneGeometry(692,243),shadow,0,-326,365).rotation.x=-Math.PI/2;
    block(keyboard,550,26,172,12,side,0,0,0);block(keyboard,527,6,151,3,dark,0,13,0);
    const key=new RoundedBoxGeometry(33,15,31,1,3);
    for(let row=0;row<4;row++)for(let j=0;j<14;j++){
      if(row===3&&j>=4&&j<=9)continue;
      part(keyboard,key,j===13&&row===2||!j&&!row?actionKey:j<2||j>11?aluminium:keyMaterial,(j-6.5)*37,24,(row-1.5)*36);
    }
    block(keyboard,218,15,31,4,keyMaterial,0,24,54);
    if(directed){
      const keys=surface(1036,288);
      ['~1234567890-=⌫','  QWERTYUIOP[]','  ASDFGHJKL; ↵','  ZX      ,./ '].forEach((row,n)=>{
        [...row].forEach((v,j)=>text(keys,v,37+j*74,37+n*72,32,52,'#493d32','center',600));
      });
      part(keyboard,new T.PlaneGeometry(518,144),new T.MeshBasicMaterial({map:texture(keys),transparent:true,depthWrite:false}),0,31.7,0).rotation.x=-Math.PI/2;
    }
    const screen=surface(960,540),map=texture(screen);
    part(group,new T.PlaneGeometry(582,327),new T.MeshBasicMaterial({map}),0,32,180);
    return (k:Cue)=>{
      const reveal=k(0,1.12),race=k(8,.86),built=k(2,.88),goal=k(3,.57),on=k(7,.6);
      group.position.x=i?422:-422-1330*(1-reveal);
      group.rotation.y=(i?-1:1)*(.09+.18*(1-reveal))*(1-race);
      const result=k(4+i,.53)*(1-k(6,.5));
      indicator.color.set(result>.5&&!i?'#ff7952':hi.accent);
      screen.fillStyle='#0a2327';screen.fillRect(0,0,960,540);
      screen.fillStyle='#d6e3d9';screen.fillRect(0,0,960,58);
      for(let j=0;j<3;j++)dot(screen,30+32*j,28,10,['#dd7759','#ecb35b','#4c9e87'][j]);
      text(screen,'Browser',480,30,34,520,'#1a302d');
      screen.save();screen.translate(480,300);screen.globalAlpha=(1-goal)*(1-q(result,0,.4));
      blueprint(screen,built,hi.accent);
      screen.globalAlpha=goal*(1-q(result,0,.43));
      text(screen,'>_',0,-72,146,560,hi.accent);text(screen,d.desktop,0,98,76,850,'#f4fff7');
      screen.globalAlpha=q(result,.46,1);
      if(directed&&i)attempts(screen,+d.hits,+d.tries,hi.accent);
      else{
        text(screen,i?`${d.hits} / ${d.tries}`:'Timeout',0,-48,158,824,i?hi.accent:'#ff9e77');
        text(screen,i?'Wins / attempts':'Out of time',0,113,directed?74:56,820,'#ecf3e9');
      }
      screen.restore();
      if(on){screen.save();screen.beginPath();screen.rect(0,58+241*(1-on),960,482*on);screen.clip();screen.drawImage(desktop,0,58,960,482);screen.restore()}
      const glass=screen.createLinearGradient(0,0,960,540);glass.addColorStop(0,'#fffcda22');glass.addColorStop(.5,'#caefed00');glass.addColorStop(1,'#ffffff0c');
      screen.fillStyle=glass;screen.fillRect(0,0,960,540);
      if(directed){
        const shade=i?k(4,.68)-k(5,.65):k(5,.65)-k(5,.68,1.22);
        screen.fillStyle=`rgba(0,7,15,${.51*shade*(1-k(6,.45))})`;screen.fillRect(0,0,960,540);
      }
      map.needsUpdate=true;
    };
  });
  return {...s,pose(_t,k){
    machines.forEach(update=>update(k));
    const open=k(0,1.12),race=k(8,.86),survey=k(2,1.5)-k(3,1.3),focus=directed?0:k(4,.9)-k(5,.9);
    const x=422*(1-open)-75*focus;
    cam.position.set(x+690*(1-open)-184*survey,345+125*survey-285*race,2010+306*open+355*race-85*focus);
    cam.lookAt(x,-64-121*race,40);
    if(directed){
      const switchAt=k(5,.82),back=Math.max(k(5,.89,1.2),k(6,.55));
      const close=k(4,.8)*(1-back),track=2*switchAt-1,night=k(6,1.28);
      s.light.intensity=1.54-.96*night;
      s.pool.position.set(220+close*track*680,665,980);
      s.pool.color.copy(warm).lerp(cool,night);s.pool.intensity=1.56e6+close*4e5;
      cam.position.x+=745*track*close;cam.position.y-=171*close;cam.position.z-=216*close;
      cam.lookAt(x+154*track*close,-64-121*race-12*close,40);
      s.lens.point.set(422*track,25,178);s.lens.band=130;s.lens.strength=2.45*close*Math.abs(track);
    }
  },overlay(c,k){
    const limit=k(1,.52),race=k(8,.86),relax=k(6,.6);
    c.globalAlpha=1-q(race,0,.48);
    text(c,d.task,mix(960,513,limit),108,74,800,'#f6f6ee');
    if(directed){
      c.globalAlpha*=q(limit,.52,1);
      text(c,'Time limit',1180,108,62,306,'#fff3dd');
      c.save();c.translate(1540,108);c.scale(1,Math.abs(Math.cos(Math.PI*relax)));
      panel(c,-187,-56,374,112,12,hi.accent);
      text(c,timeLabel(relax<.5?+d.short:+d.long),0,3,78,344,'#0e2021');c.restore();
    }else{
      c.globalAlpha*=limit;
      text(c,'Time limit  '+timeLabel(relax<.5?+d.short:+d.long),1391,108,69,810,hi.accent);
    }
    c.globalAlpha=q(race,.48,1);
    text(c,'Boot time',960,94,72,800,'#f6f6ee');
    c.globalAlpha=q(race,.89,1);
    const max=Math.max(+d.secondsA,+d.secondsB);
    for(const i of [0,1]){
      const x=960+(i?1:-1)*355,amount=k(9,.62,i*+d.lag/1000),seconds=i?+d.secondsB:+d.secondsA;
      const col=i?hi.accent:'#fff8e9';
      panel(c,x-295,742,590,16,8,'#526869');
      if(amount){panel(c,x-295,742,590*amount*seconds/max,16,8,col);text(c,`${seconds} s`,x,829,88*amount,529,col)}
    }
    c.globalAlpha=1;
    if(directed)panel(c,1668,875,186,55,7,'#0b1821d9');
    text(c,'Demo',1830,903,34,184,'#cddad7','right',550);
  }};
};
