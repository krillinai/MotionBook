import {study} from '../core/StudyPalette';
import {block,text,clear} from '../core/ChartMarks';
import type {Params} from '../registry/catalog';
import {flat,line} from '../core/DepthStage';

export function settlement(d:Params){
  const amount=+d.amount,fee=+d.fee;
  if(![amount,fee].every(Number.isInteger)||!(fee>0&&fee<amount))throw Error('Use positive whole amounts. The fee must be less than the total payment.');
  if(String(d.main).trim()===String(d.other).trim())throw Error('Use different names for the two recipients.');
  return [amount-fee,fee];
}

export const CashSplit=flat([.15,1.04,2.05,3.12,4.66],(c,d,t,k,hi)=>{
  const [net,fee]=settlement(d),ink=study.text,secondary=study.muted,primary=hi.accent,paper=study.black;
  c.fillStyle=paper;c.fillRect(0,0,1920,1080);
  if(d.showTitle){text(c,d.title,960,125,94,1510,ink);line(c,167,217,1753,217,3,ink)}
  const h=150,top=547-h/2,enter=k(1,.97),breakX=828;
  const band=(y:number,width:number,target:number,color:string,progress:number)=>{

    const curve=(a:number,b:number)=>`M524 ${a}H${breakX}C1080 ${a} 1090 ${b} 1390 ${b}`;
    const bottom=target+width/2;
    const shape=new Path2D(`${curve(y,target-width/2)}V${bottom}C1090 ${bottom} 1080 ${y+width} ${breakX} ${y+width}H524Z`);
    c.save();c.beginPath();c.rect(524,230,(breakX-524)*enter+(1390-breakX)*progress,650);c.clip();
    c.fillStyle=color;c.fill(shape);
    c.restore();
  };
  const split=h*net/+d.amount;
  band(top,split,394,hi.accent,k(2,1.03));band(top+split,h-split,716,secondary,k(3,1.03));
  for(const [i,amount] of [+d.amount,net,fee].entries()){
    const x=i?1390:524,y=i===0?547:i===1?394:716,col=[ink,primary,secondary][i];
    const appear=i?k(i+1,.52,.47):d.showTitle?k(0):1;c.save();c.globalAlpha=appear;
    const pos=x+(i?49:-49),align=i?'left':'right';
    text(c,[d.payer,d.main,d.other][i],pos,y-67,52,329,study.muted,align,700);
    text(c,`${amount} ${d.unit}`,pos,y+43,98,336,col,align,900);
    c.restore();
  }
  const show=k(4,.54);c.save();c.globalAlpha=show;c.translate(960,928+12*(1-show));
  if(d.showResult)text(c,`${d.amount} ${d.unit} = ${net} ${d.unit} + ${fee} ${d.unit}`,0,1,67,1040,ink);c.restore();
});
