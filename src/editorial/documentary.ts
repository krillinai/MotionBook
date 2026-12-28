import type {Spec} from '../registry/catalog';

const framing = {
  position: {label:'Speaker position',value:0,min:0,max:2,options:['Right','Left','Center']},
  focus: {label:'Source face X (%)', value:50,min:0,max:100},
  shade: {label:'Shade (%)',value:94,min:0,max:100},
};

export const documentaries: Omit<Spec,'draw'>[] = [
  {id:'SpeakerProfile',name:'Speaker Profile',group:'Openers and Emphasis',seconds:7.3,poster:5.8,
    fields:{
      name:{label:'Full name (up to two lines)',value:'Elena Marlow',max:54,multiline:true},
      role:{label:'Role',value:'Field recordist',max:36,optional:true},
      note:{label:'Description',value:'Listening to the ice',max:48,optional:true},
      motif:{label:'Emblem',value:0,min:0,max:2,options:['Orbit line','Sound wave','Compass']},
      ...framing,
    }},
  {id:'DistanceScale',name:'Distance Scale',group:'Data and Time',seconds:268/30,poster:8.1,
    fields:{
      title:{label:'Subject',value:'Transect',max:28},
      note:{label:'Description',value:'Coastal survey',max:36,optional:true},
      low:{label:'Lower distance',value:2,min:0,max:99999,decimals:3},
      high:{label:'Upper distance',value:4,min:0,max:99999,decimals:3},
      limit:{label:'Farthest distance',value:12,min:0,max:99999,decimals:3},
      unit:{label:'Unit',value:'km',max:12},
      caption:{label:'Limit label',value:'Up to',max:14},
      marker:{label:'Moving mark',value:0,min:0,max:1,options:['Pointer','Aircraft']},
      ...framing,
    }},
  {id:'JourneyPath',name:'Journey Path',group:'Processes and Relationships',seconds:7.5,poster:6.9,
    fields:{
      title:{label:'Subject',value:'Passage',max:32},
      from:{label:'Departure',value:'Lisbon',max:30},
      to:{label:'Arrival',value:'Recife',max:30},
      symbols:{label:'Endpoints',value:0,min:0,max:2,options:['Waypoints','Rock and globe','Mountain and sea']},
      arc:{label:'Arc height',value:68,min:0,max:95},
      ...framing,
    }},
];
export const isDocumentary=(id:string)=>documentaries.some(s=>s.id===id);

export function footageBox(width:number,height:number,sourceWidth:number,sourceHeight:number,position:number,focus:number){
  const wide=width>height;
  const scale=Math.max(width*(wide&&position!==2?.77:1)/sourceWidth,
    height*(wide?1:height>width?.68:.86)/sourceHeight);
  const w=sourceWidth*scale, h=sourceHeight*scale;
  const target=wide?[.72,.28,.5][position]:.5;
  const offset=wide&&position!==2?width*.23:0;
  const x=Math.max(width-w-(position===1?offset:0),Math.min(position===0?offset:0,width*target-w*focus/100));
  return {left:x,top:0,width:w,height:h};
}
