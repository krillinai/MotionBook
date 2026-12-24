import {catalog, initial, validate, type Example, type Params} from './catalog';
import {archived,chapterStyles,componentInfo} from './discovery';

const actions: [RegExp,string][] = [
  [/^(?!.*(?:不要|不用|禁止|不做|无需)).*(?:动态素材墙|倾斜作品墙|退回(?:素材|作品)墙|从(?:素材|作品)墙(?:中|里)?抽出)/,'MotionWall'],
  [/^(?!.*(?:不只|不止|并非|禁止|不要|不能|不是|并不|不应|无法|没法)).*只改(?:变)?一个条件/,'OneChange'],
  [/双时钟测试|(?:虚拟电脑|这两台电脑).{0,10}(?:开机速度|开机耗时|启动用时)/,'BootRace'],
  [/^(?!.*(?:复制|副本|保留原|不要挪|不移动)).*(?:跨栏归集|跨栏移动|(?:一行|批注|文字|条目).{0,8}(?:挪|移|拖)到(?:右|左|另一|另一个)栏)/,'MoveToGrid'],
  [/^(?!.*(?:不转交|无需转交|不改由|不再转交)).*(?:请求分流|(?:请求|问题|工单).{0,10}(?:转交给?|改由).{1,18}(?:处理|回答|接手|回复|客服))/,'RequestFork'],
  [/抽样翻页|翻到.{0,6}(?:末页|最后一页)|连续翻页/,'PageTurn'],
  [/文件打开|打开(?:文件|文档|原稿|报告|论文)/,'DocumentOpen'],
  [/纸叠落定|3D纸叠|一叠(?:纸|文件|报告)/i,'PaperStack'],
  [/名单展开|(?:名单|榜单).{0,8}(?:两行|两项)/,'ListExpand'],
  [/曲线描绘|(?:描绘|描出|画出).{0,4}曲线.{0,5}(?:读数|标点)/,'CurveTrace'],
  [/档案聚焦|(?:档案照|合影).{0,6}(?:聚焦|换焦|推近)/,'Focus'],
  [/原件对读|两份(?:原文|文档|公告|资料).{0,6}(?:对读|对照)/,'DocumentPair'],
  [/逐行核对|(?:复核记录|测试记录).{0,6}(?:聚焦|定位|揭晓)/,'RecordFocus'],
  [/股价.{0,10}(?:大盘|标普|基准|指数)|(?:大盘|标普|基准指数).{0,10}股价/,'StockWindow'],
  [/市值.{0,8}(?:反超|超越|换位|排名|榜单|排行|竞速)|(?:动态|年度|年末|四家).{0,8}市值/,'CapRace'],
  [/(?:模型|API|Token|GPT|OpenAI).{0,10}(?:历代|多代|四版|历次|演变|变迁).{0,8}(?:价格|单价|降价)|(?:模型|API|Token|GPT|OpenAI).{0,10}(?:价格|单价).{0,5}(?:演变|变迁|历史)/i,'TokenSteps'],
  [/(?:AI|模型|Claude|GPT|HumanEval).{0,10}(?:跑分|评测榜|成绩对比|分差)|HumanEval.{0,6}(?:榜|排名)/i,'ModelBoard'],
  [/(?:年度|历年|每年|SpaceX|猎鹰|火箭).{0,8}发射(?:次数|频率|数量)|发射次数点阵/i,'CadenceGrid'],
  [/(?:芯片|内存|层板).{0,6}(?:分层拆解|爆炸图|逐层拆开)/,'ChipExplode'],
  [/(?:芯片|内存)阵列.{0,7}(?:推进|飞越|穿行)|(?:飞越|穿过).{0,5}芯片阵列/,'ChipFlyover'],
  [/(?:股价|科技股).{0,10}(?:事件|财报|发布|走势|涨跌)|(?:财报|发布会|新品发布).{0,10}股价/,'StockEvent'],
  [/(?:模型|token|推理|API).{0,9}(?:单价|降价|调价|价格对比|同预算)|同预算.{0,9}(?:token|模型用量)/i,'TokenPrice'],
  [/(?:榜单|排行|排名|名次).{0,8}(?:变化|换位|反超|升降|竞速)|(?:两期|动态).{0,6}(?:榜单|排名)/,'RankShift'],
  [/堆叠面积|(?:逐层|叠加).{0,5}面积图|面积图.{0,8}(?:堆叠|逐层|叠加)/,'AreaLayers'],
  [/(?:箭头|折线|曲线).{0,9}(?:涨跌幅|涨幅|跌幅)|(?:涨跌幅|涨幅|跌幅).{0,8}箭头/,'DeltaMeasure'],
  [/(?:人群|人数|分组).{0,8}(?:明细表|金额占比|分组占比|分组列表)/,'CrowdLedger'],
  [/(?:跨列|两列|表格|报表).{0,8}(?:弧线|弧形箭头)|弧线.{0,7}(?:两列|跨列)/,'ColumnArc'],
  [/(?:文字键块|插画牌|牌组|卡牌|卡片).{0,8}(?:换焦|依次点亮|轮流前移|依次到前景)/,'CardSpotlight'],
  [/融资股权分区|(?:融资|投后).{0,9}(?:股权分区|股权分块|估值联动)/,'FundingPartition'],
  [/透视利润表|(?:利润表|透视表格).{0,9}(?:问号|揭晓|推近|末列)/,'ReportZoom'],
  [/(?:资金流|资金|箭头|钞票|纸币).{0,9}(?:改道|中转|经过平台)/,'BillBridge'],
  [/收支双列|(?:收支|正负数|对冲收益).{0,9}(?:双列|两列|分列)/,'OffsetColumns'],
  [/(?:正文|原文|段落).{0,8}(?:逐句|逐行|划亮|荧光笔)|荧光笔.{0,7}(?:正文|原文|段落)/,'ArticleSweep'],
  [/(?:历期|份额|占比|百分比).{0,8}堆叠柱|堆叠柱.{0,8}(?:占比|份额)/,'MarketStack'],
  [/五个层级|五级标签|层级.{0,8}(?:分层|展开)/,'TierPyramid'],
  [/(?:算力|云服务|租金|订单|款项|付款|货款|资金流).{0,6}分账|平台抽成/,'CashSplit'],
  [/(?:股权|股份|持股比例).{0,6}稀释|增发.{0,8}(?:持股|股权|股份|稀释)/,'EquityIssue'],
  [/翻牌入表|报表接力|(?:表格|报表|预算表).{0,12}(?:(?:变成|转成|接到|移入|带出)(?:占比环|环形图)|(?:占比环|环形图)同屏)/,'LedgerRelay'],
  [/阈值线|(?:突破|超过|越过).{0,4}(?:上限|警戒线|阈值)|首次超限/,'LimitLine'],
  [/(?:折线|曲线).*(?:走势|区间|这段|一段|色带)|(?:高亮|圈出).*(?:折线|曲线)/,'TrendBand'],
  [/占比环|饼图|环形图/,'ShareRing'],
  [/(?:份额|股权|总量不变).*(?:重分配|重新分配|拆分)/,'AllocationShift'],
  [/(?:表格|报表).*(?:行聚焦|问号|逐列|揭晓)/,'LedgerReveal'],
  [/中介改道|不能直(?:接|连).*(?:经过|通过)|直连.*中间人/,'RouteDetour'],
  [/分叉汇合|路径汇合|渠道传导/,'SplitRejoin'],
  [/原因翻牌|(?:原因|因素).*(?:逐个|逐项)揭晓|问号.*翻开/,'FactorDeck'],
  [/证据与结论|证据边界|观察到.*待验证|相关性.*因果|数据里看得见.*验证/,'EvidenceBoundary'],
  [/时间错位|年份对照|时间对照|(?:报道|原文).*(?:相隔|几年后)/,'EvidenceDates'],
  [/分支与排除|排除.*(?:路径|方向)|(?:猜错|证伪).*弯路/,'BranchElimination'],
  [/流程瓶颈|验证跟得上|(?:排队|积压).*(?:处理|验证|审核)|批量.*(?:瓶颈|最缺|跟不上)/,'BottleneckFlow'],
  [/数量换算时间|时间尺|每天验证|每日验证/,'RateCalendar'],
  [/候选墙|筛选归类|筛选.*(?:展开|详情)|挑出.*目录/,'SelectionWall'],
  [/作品墙|多图轮播|动态[一二三四五六七八九十\d]{1,3}格|预告.{1,3}项精选|(?:作品|视频).*(?:轮流|连续切换)/,'GalleryRelay'],
  [/(?:截图|图表|报表).*(?:提起|浮起|放大)|(?:浮起|放大).*截图/,'RegionLift'],
  [/聊天输入|逐条回复|消息.*逐条|对话气泡/,'ChatExchange'],
  [/对象让位|主体接力|画面.*(?:接管|让位)/,'SubjectRelay'],
  [/前后(?:效果|画面)?对比|滑杆|处理前.*处理后|(?:改图|原图|同一帧).{0,45}(?:换成|替换|对照)/,'BeforeAfter'],
  [/多层窗口|逐次加窗口|叠放终端|窗口.*(?:叠起|层叠|递进|连弹)/,'WindowStack'],
  [/关键词变形|文字接力|三个关键词/,'WordRelay'],
  [/数字规模|规模具象|每格|每个方格|到底有多少/,'ScaleGrid'],
  [/组实验|并行.*(?:时间|天|等待)|每一?组.*(?:过了|等待)/,'ParallelClock'],
  [/压缩周期|周期压缩|压缩时间|缩短工期|(?:年|天|月).*(?:压到|缩到|干完|完成|压进)/,'TimeFold'],
  [/(?:智能体|机器人).*(?:分头|分工|改道|分流|支援|并行)/,'AgentReroute'],
  [/(?:核验|核对|复核).{0,18}行结果/,'RecordFocus'],
];
const broad: [RegExp,string][] = [
  [/智能体|协作点阵/,'AgentGrid'],[/下一轮|循环|迭代/,'FeedbackLoop'],
  [/预测|预判/,'PredictionGap'],[/授权|审批/,'PhoneApproval'],[/点击/,'Pointer'],
  [/排名|排行|榜单/,'RankReveal'],[/涨星|增长/,'StarGain'],[/数据|数字|数量|百分比|对比/,'CompareBars'],
  [/官网|网页|页面|界面|打开|操作/,'ScreenExpand'],[/步骤|先.+再|然后|最后/,'StepChain'],
  [/重点|局部|放大/,'Focus'],[/章节|第.{1,3}章/,'ChapterMarker'],[/金句|关键词|关键是/,'KeywordReveal'],
];

// Parse only explicit quantities. Never infer an experiment duration from a previous episode.
function quantities(line:string) {
  return line.replace(/(\d),(?=\d{3}(?!\d))/g,'$1').replace(/[零一二两三四五六七八九十百千万\d]+/g,token=>{
    if (/^\d+$/.test(token)) return token;
    if (/^\d+万$/.test(token)) return String(parseInt(token)*10000);
    if (/\d/.test(token)) return token;
    let value=0, part=0, digit=0;
    for (const char of token.replaceAll('两','二')) {
      const n='零一二三四五六七八九'.indexOf(char);
      if(n>=0) digit=digit*10+n;
      else if(char==='万'){value=(part+digit||1)*10000;part=digit=0;}
      else {part+=(digit||1)*10**('十百千'.indexOf(char)+1);digit=0;}
    }
    return String(value+part+digit);
  });
}

function explicitNumber(line:string) {
  const stars=line.match(/^(本周|本月|今日)?新增\s*(\d+|\d{1,3}(?:,\d{3})+)\s*(?:颗星|星标|stars?)[。！!]?$/i);
  if(stars) return {label:`${stars[1]??''}新增`,value:Number(stars[2].replaceAll(',','')),prefix:'+',unit:'',star:1};
  const rate=line.match(/^(准确率|成功率|通过率|召回率)\s*(?:达到|为|是)?\s*(\d+(?:\.\d{1,4})?)\s*[%％][。！!]?$/);
  if(rate && Number(rate[2])<=100) return {label:rate[1],value:Number(rate[2]),prefix:'',unit:'%',star:0};
}

export function suggestMotion(line:string, examples:ReadonlyMap<string,Example>=new Map(), specificOnly=false) {
  // An explicit library name takes precedence over a broader narrative cue.
  const name=line.trim();
  const patterns=specificOnly?actions:[...actions,...broad];
  const chapter=chapterStyles.find(style=>style.name===name || style.alias===name || style.params.title.toLowerCase()===name.toLowerCase());
  const number=explicitNumber(name);
  const exact=catalog.find(s=>s.name===name || s.id===name);
  const id=exact?.id ?? (chapter?'ChapterMarker':number?'StarGain':patterns.find(([pattern])=>pattern.test(line))?.[1]);
  const spec=catalog.find(s=>s.id===id);
  if(!spec || (!specificOnly && !exact && archived.has(spec.id))) return {reason:'未匹配动作'};
  const example=examples.get(spec.id);
  const info=componentInfo(spec,example);
  const suggestion={component:spec.id,name:chapter?.name??spec.name,seconds:spec.seconds};
  const review=(reason:string)=>({...suggestion,reason});
  if(chapter) return {...review('需填写本期章节标题、序号和总数'),variant:chapter.params.variant};
  if(number) {
    const preset=initial(spec,example);
    preset.params={...initial(spec).params,...number};
    try { validate(preset,example); } catch { return review('请核对数值范围'); }
    return {...suggestion,preset,reason:'已匹配'};
  }
  if(!example && exact && ['GitHubTrendOpening','StarGain','DockTitle','KeywordReveal','ChapterMarker'].includes(spec.id))
    return review('需填写本期参数');
  if(!example) return review('缺少登记示例');
  if(spec.id==='MotionWall')return review('准备本期主片和相关背景图，确认回到全屏后才发生关键动作；不按格数推断数量');
  if(spec.id==='OneChange')return review('核对只改了一项；留出预测时间，按实际依据揭晓，结果可以不变');
  if(spec.id==='BootRace')return review('核对短时左侧超时、右侧成功次数，延长后两者完成及各自开机秒数；只作横屏示意');
  if(spec.id==='MoveToGrid')return review('只用于移动后有两组同总数修改统计的场景；确认栏目、移动项及两组错误数');
  if(spec.id==='RequestFork')return review('核对通知、例外去向和常规路径；不要暗示所有请求转交');
  const input=quantities(line);
  let params:Params;
  if(spec.id==='RateCalendar') {
    const total=input.match(/(?:共|总数为?|合计|光是)\s*(\d+)\s*(条|项|份|组|个)/);
    const daily=input.match(/每[天日]验证\s*(\d+)\s*(条|项|份|组|个)/);
    if(!total || !daily || total[2]!==daily[2] || /[.．]/.test(input)) return review('需明确假设总量、每日验证量和单位');
    params={total:+total[1],daily:+daily[1],unit:total[2]};
  } else if(spec.id==='ScaleGrid') {
    const total=input.match(/(?:共|总数为?|合计)(\d+)(个智能体|人|个|台|组|项|次|份)/);
    const cell=input.match(/每(?:个方)?格(?:代表|表示)?(\d+)(个智能体|人|个|台|组|项|次|份)/);
    if(!total || !cell || total[2]!==cell[2] || /[.．]/.test(input)) return review('需确认总数、单位和每格数量');
    params={title:'规模示意',total:+total[1],perCell:+cell[1],unit:total[2]};
  } else if(spec.id==='TimeFold') {
    const spans=[...input.matchAll(/(\d+)\s*(年|天|月)/g)];
    if(spans.length!==2 || spans[0][2]!==spans[1][2] || /[.．]/.test(input)) return review('需确认原周期和目标周期');
    const before=+spans[0][1], target=+spans[1][1];
    const copies=[10,9,8,7,6,5,4,3,2].find(n=>before%n===0);
    if(!copies) return review('需调整日历分组');
    params={block:before/copies,copies,target,unit:spans[0][2],title:'工作量对照'};
  } else if(spec.id==='AgentReroute') {
    const match=input.match(/(\d+)\s*个?(智能体|机器人)/);
    if(!match || /[.．]/.test(input)) return review('需确认分组数量');
    params={perGroup:+match[1]/100,task:'共同任务',unit:`个${match[2]}`};
  } else if(spec.id==='ParallelClock') {
    const groups=input.match(/(\d+)组实验/), elapsed=input.match(/过了(\d+)天/), duration=input.match(/(?:周期|需要|观察)(?:是|为)?(\d+)天/);
    if(!groups || !elapsed || !duration || /[.．]/.test(input)) return review('需确认组数、总周期和已过天数');
    params={groups:+groups[1],elapsed:+elapsed[1],duration:+duration[1],action:'观察',unit:'天',subject:'实验',title:'并行实验'};
  } else return review(info.reuse==='需换素材'?'需换素材':'需填写本期参数');
  const preset={...initial(spec,example),params};
  try { validate(preset,example); } catch {return review('数量或分组超出组件范围');}
  return {...suggestion,preset,reason:info.reuse==='需适配场景'?'请核对分流示意':'已匹配'};
}
