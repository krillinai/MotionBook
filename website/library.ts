import original from './gallery.json';
import {studies} from '../src/studies';

// Both live studies and catalog presets participate in the same picker.
// Each variant keeps its own settings and route.
const families:Record<string,string>={
  'ChapterMarker-1':'Folio',Aftertype:'Typeset',
  Signal:'Relief',Aperture:'Traverse',
  Focus:'RegionLift',EvidenceDates:'EvidenceBoundary',InterviewHook:'RenaissanceTurn',
  ChapterWindow:'Typeset',ScreenshotSpot:'RegionLift',
};
const live=studies.map((s,order)=>({key:s.id,id:s.id,family:s.id,order,
  seconds:s.seconds,asset:'',group:s.group,name:s.name,search:s.id.toLowerCase()+' '+s.tags}));
export const entries=[...live,...original].map(item=>({...item,family:families[item.key]??item.family}));
export const featuredKeys = [
  'Rise', 'Folio', 'Orbit',
  'Typeset', 'BeforeAfter',
  'BottleneckFlow', 'RankShift', 'ScaleGrid',
];
export const featured=featuredKeys.map(key=>entries.find(item=>item.key===key)!);
