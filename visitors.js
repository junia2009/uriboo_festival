// Companions share a route, not an animation phase. Distances are metres.
const {PI,cos,sin}=Math
const adult=(name,coat,color,prop,line,scale=1)=>({name,coat,color,prop,line,scale})
const child=(name,color,prop,line,scale,ties=false)=>({...adult(name,'jinbei',color,prop,line,scale),child:true,ties})
const elder=(name,coat,color,prop,line,scale)=>({...adult(name,coat,color,prop,line,scale),elder:true})
export const parties=[
 [adult('お父さん','jinbei',0x284667,'fan','あのヨーヨー、ひとりで釣ったんだよ。',1.05),
  child('そうた',0x65b7bd,'yo','見て！ 水ふうせん、青いの取れた！',.65)],
 [adult('あかり','flowers',0xbc4241,'apple','りんご飴、ひと口目がいちばん難しい。',.94),
  adult('れん','plain',0x455152,'','この先の橋からも花火が見えるよ。',1.04)],
 [elder('源さん','plain',0x696458,'fan','昔はあの神輿、わしも担いでたんだ。',.97),
  elder('千代さん','bob',0x675489,'','あの子ったら、今も太鼓を聞くとそわそわするの。',.87)],
 [adult('町内会の太鼓係','happi',0x193e78,'','太鼓の音、橋の向こうまで届いてるかな？',1.07),
  adult('町内会の若衆','happi',0xba372b,'fan','よっ！ 神輿を見に行くなら朱の橋だよ。',1.01)],
 [adult('お母さん','bob',0x367b72,'','この子、さっきから雲と綿あめを見比べてるの。',.96),
  child('ひな',0xe66973,'floss','お月さまも綿あめにくっつきそう！',.61,true)],
 [adult('悠斗','plain',0x33405d,'apple','友だちと射的で勝負するんだ。',1.08),
  adult('陸','jinbei',0x949ca0,'','さっきの勝負？ あれは練習だって！',.99)],
 [adult('すず','flowers',0x49559b,'fan','夜になると竹林に蛍が集まるんだよ。',.98),
  adult('なつ','bob',0xe6b486,'floss','浴衣に綿あめ、ついてないよね？',.91)],
 [adult('お父さん','plain',0x526273,'','もう一回だけ、ってこれで三回目。',1.03),
  child('けい',0xefaa43,'apple','次は絶対、金魚すくえるもん！',.70)],
 [elder('おじいちゃん','jinbei',0x58595b,'fan','孫の分も、ひとつ余計に買っちゃったよ。',.95),
  child('ゆい',0xab76c2,'yo','ぽん、ぽん、ぽん！ 何回できるかな？',.63,true)],
 [adult('美緒','flowers',0x9e4166,'','ねえ、どの色にしよう？',.92),
  adult('翔','jinbei',0x263658,'fan','どれも似合うから、決められないなあ。',1.06)],
 [adult('兄ちゃん','happi',0x235377,'','迷子にならないように、ここでひと休み。',1),
  child('りく',0x3b92af,'floss','あっ、また花火の音がした！',.73)]
]
const straight=37,arc=PI*1.03,half=straight+arc
export function path(distance,inner){
 const segment=((distance%(2*half))+2*half)%(2*half)
 const u=segment%half,s=segment<half?1:-1,r=inner?.66:1.34
 if(u<straight)return {x:s*r,z:-1.5+s*(u-straight/2),angle:s>0?0:PI}
 const theta=(u-straight)/1.03
 return {x:s*r*cos(theta),z:-1.5+s*(straight/2+r*sin(theta)),angle:(s>0?0:PI)-theta}
}
export function advanceParty(group,dt){
 group.stop=Math.max(0,group.stop-dt)
 if(group.stop>0)return
 const p=path(group.distance,false)
 if(Math.abs(p.z-group.next)<.125){
  group.stop=2.6+(group.id%3)*.65
  group.next=group.next===12?-12:group.next+6
  return
 }
 group.distance+=dt*group.speed
}

// Keep different walking speeds without letting a faster pair pass through
// companions stopped at a counter, including across the circuit seam.
export function parade(groups,dt){
 const loop=2*half
 for(let i=0;i<groups.length;i++){
  const g=groups[i],next=groups[(i+1)%groups.length]
  g.gap=((next.distance-g.distance)%loop+loop)%loop
 }
 for(const g of groups)if(g.gap>2.45&&g.greeting<=0)advanceParty(g,dt)
}

export function companionPath(group,inner){
 // Vary the lead within each pair and let them draw level at the counter.
 const offset=inner?(.36*sin(group.id*2.1)+.23*sin(.66*group.distance+group.id)):0
 return path(group.distance+offset,inner)
}
export function makeParty(id){
 return {id,greeting:0,distance:2.2+id*11.49,speed:.72+.056*(id%4),next:[-12,0,12,6,0,-6,-12][id],stop:0}
}
