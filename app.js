"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?x.source.section+" · "+x.source.page:pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
const daInfo=window.PRODUCT_DATA,daCases=daInfo.cases;
const daLanguage=()=>t("zh-CN","en");
const daGet=val=>val[daLanguage()];
const daKeyFor=item=>item.id||"speech-"+item.segment_index_1based;
const daSpeech=daCases.long.evidence.find(item=>item.kind==="native_speech_timing");
const daFrame=daCases.long.evidence.find(item=>item.id==="f00065");
const daMoments={
 start:Math.round(daSpeech.global_start_seconds*1000),
 frame:Math.round(daFrame.global_time_seconds*1000),
 end:Math.round(daSpeech.global_end_seconds*1000)
};
function daSvg(name,attrs){
 const item=document.createElementNS("http://www.w3.org/2000/svg",name);
 for(const [key,value] of Object.entries(attrs))item.setAttribute(key,value);
 $("daRuler").appendChild(item);return item;
}
const daX=ms=>(ms-300000)/10;
for(let i=0;i<=50;i++){
 const x=20*i;
 daSvg("path",{d:"M"+x+" 0V"+(i%5===0?174:13),stroke:i%5===0?"#4b647c":"#8fabc6","stroke-width":i%5===0?2:1.5});
}
for(const y of [33,103])daSvg("rect",{x:0,y,width:1000,height:54,fill:"#223a54"});
daSvg("rect",{x:daX(daMoments.start),y:44,width:daX(daMoments.end)-daX(daMoments.start),height:32,fill:"#89dfce"});
for(const pos of [daMoments.start,daMoments.end]){
 const x=daX(pos);
 daSvg("path",{d:"M"+x+" 35v50",stroke:"#cffff6","stroke-width":4});
}
const daFrameX=daX(daMoments.frame);
daSvg("path",{d:"M"+daFrameX+" 97l26 33-26 33-26-33z",fill:"#ffac75"});
const daCursor=daSvg("line",{x1:daFrameX,x2:daFrameX,y1:0,y2:174,stroke:"#fff","stroke-width":2,"vector-effect":"non-scaling-stroke"});
const daSecs=ms=>(ms/1000).toFixed(3);
function daCompare(){
 const time=Number($("daTime").value),pos=daX(time);
 daCursor.setAttribute("x1",pos);daCursor.setAttribute("x2",pos);
 msg("daReadout",daSecs(time)+" s");$("daTime").setAttribute("aria-valuetext",daSecs(time)+" s");
 for(const btn of document.querySelectorAll("[data-moment]"))toggle(btn,time===daMoments[btn.dataset.moment]);
 const native=time>=daMoments.start&&time<=daMoments.end;
 let note;
 if(time===daMoments.frame)note=t("能确认这一帧显示了公式。抽帧落在语音区间内，距这句讲解结束还有 0.636 秒。","The formula is visible in this frame. It falls within the speech interval, 0.636 s before that passage ends.");
 else if(time===daMoments.start)note=t("第 56 段语音开始。此处没有公开抽帧，画面内容待核对。","Speech segment 56 begins here. The published record has no reviewed frame for this instant.");
 else if(time===daMoments.end)note=t("第 56 段语音结束。抽帧无法确定公式消失的时间。","Speech segment 56 ends. The sampled frame cannot establish when the formula disappears.");
 else if(native)note=t("落在第 56 段语音内。这一瞬间没有对应的画面记录。","Inside speech segment 56. There is no reviewed visual record at this instant.");
 else note=t("在第 56 段语音范围之外。其他时段是否有人说话，需另查记录。","Outside segment 56. You would need other records to determine whether someone is speaking here.");
 msg("daRelation",note);
}
$("daTime").oninput=daCompare;
for(const btn of document.querySelectorAll("[data-moment]"))btn.onclick=()=>{
 $("daTime").value=daMoments[btn.dataset.moment];daCompare();
};
function daClocks(){
 msg("daUtterance",daSecs(daMoments.start)+"–"+daSecs(daMoments.end)+" s");
 msg("daMoment",daSecs(daMoments.frame)+" s");
 msg("daFormula",["start","end"].map(key=>daSpeech.chunk_offset_seconds+" + "+daSpeech["native_"+key+"_ms"]+" ÷ 1000 = "+daSecs(daMoments[key])+" s").join("\n"));
 link($("daSourceClock"),c.repo+"/blob/main/docs/cases/long."+t("zh","en")+".md",t("林粒粒呀 · 查看原复核记录 ↗","林粒粒呀 · Open the review ↗"));
 daCompare();
}
function daLocate(item){
 if("image_index" in item)return t("图片 ","Image ")+item.image_index;
 if("global_time_seconds" in item)return t("画面时刻 ","Frame at ")+item.global_time_seconds.toFixed(3)+" s";
 return t("语音区间 ","Speech ")+item.global_start_seconds.toFixed(3)+"–"+item.global_end_seconds.toFixed(3)+" s";
}
const daDefault={long:"f00065",short:"f00032",note:"f00001"};
let daCase=loc.searchParams.get("case"),daRecord=loc.searchParams.get("ref");
if(!Object.hasOwn(daCases,daCase))daCase="long";
if(!daCases[daCase].evidence.some(r=>daKeyFor(r)===daRecord))daRecord=daDefault[daCase];
let daMarkdown="";
function daHref(){
 const url=new URL("https://yuxuan6426.github.io/douyin-agent/");
 url.searchParams.set("case",daCase);url.searchParams.set("ref",daRecord);
 if(en)url.searchParams.set("lang","en");
 url.hash="evidence";return url.href;
}
function daGo(name,record){
 const changed=name!==daCase;daCase=name;daRecord=record;
 loc.searchParams.set("case",name);loc.searchParams.set("ref",record);
 sync();if(changed)daExplorer();else daObservation();
}
function daObservation(){
 const doc=daCases[daCase],src=doc.source;
 const i=doc.evidence.findIndex(r=>daKeyFor(r)===daRecord);
 const row=doc.evidence[i],where=daLocate(row),observation=daGet(row.observation);
 const origin="docs/cases/"+daCase+".json#/evidence/"+i;
 const extra=row.sha256?"SHA-256　`"+row.sha256+"`":row.chunk_offset_seconds+" s + "+row.native_start_ms+"–"+row.native_end_ms+" ms";
 const scope=daGet(doc.review.scope);
 const heading=daCase+" / "+daRecord;
 msg("daKey",heading);msg("daSpot",where);msg("daText",observation);
 link($("daOriginal"),src.url,src.author+" · "+src.title+" ↗");
 msg("daScope",scope);msg("daPointer",origin);msg("daHash",extra.replaceAll("`",""));
 $("daChanges").replaceChildren();
 for(const issue of doc.corrections)add($("daChanges"),"li",daGet(issue));
 msg("daCommand","python scripts/read_case.py "+daCase+" "+daRecord+t(""," --lang en")+" --markdown");
 daMarkdown=[
  "# "+heading+" · "+where,observation,
  t("作品","Source")+"　["+src.title+"]("+src.url+") · "+src.author,
  t("记录","Record")+"　`"+origin+"`",extra,"## "+t("复核范围","Review scope"),scope
 ].join("\n\n")+"\n";
 for(const btn of $("daEntries").children)toggle(btn,btn.dataset.record===daRecord);
}

function daExplorer(){
 const doc=daCases[daCase],actual=doc.actual_submissions;
 for(const btn of document.querySelectorAll("[data-work]"))toggle(btn,btn.dataset.work===daCase);
 msg("daId",t("作品 ","Work ")+doc.source.id);
 link($("daAll"),"records/"+daCase+".json",t("原记录","Record")+" JSON ↗");
 msg("daSummary",daGet(doc.summary));
 const video=doc.source.kind==="video";
 const stats=video?t("音频覆盖 "+doc.duration_seconds+" 秒，"+doc.audio_coverage.native_speech_segments+" 个原生语音段。","Audio spans "+doc.duration_seconds+" s with "+doc.audio_coverage.native_speech_segments+" timed segments. "):t("共 "+doc.image_count+" 张图，按顺序定位。",doc.image_count+" images, located by order. ");
 msg("daStats",stats+t("这次共提交 "+actual.images+" 张图片、"+actual.requests+" 次请求，结算金额未核实。",actual.images+" images and "+actual.requests+" requests submitted. Billing unverified."));
 $("daEntries").replaceChildren();
 for(const row of doc.evidence){
   const key=daKeyFor(row),button=add($("daEntries"),"button","");
   button.dataset.record=key;
   add(button,"code",key);add(button,"span",daLocate(row));
   button.onclick=()=>daGo(daCase,key);
 }
 daObservation();
}
for(const btn of document.querySelectorAll("[data-work]"))btn.onclick=()=>daGo(btn.dataset.work,daDefault[btn.dataset.work]);
$("daCopy").onclick=()=>take(daMarkdown);
$("daLink").onclick=()=>take(daHref());
$("daCopyCmd").onclick=()=>take($("daCommand").textContent);
$("daSave").onclick=()=>{
 const file=new Blob([daMarkdown],{type:"text/markdown;charset=utf-8"});
 const a=document.createElement("a"),url=URL.createObjectURL(file);
 a.download=daCase+"-"+daRecord+t("-zh","-en")+".md";
 a.href=url;document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),10000);
};
const daTips={
 approved:[
  ["复核通过","Review passed"],
  ["已移除登记副本，原件和笔记都保留。","The registered copy was removed. The original and note remain."],
  ["这时可以直接复用文字。若要再次检查原图，需要重新获得可用素材。","Reuse the text now. A new visual review requires authorized media again."]],
 changed:[
  ["副本被改过","Copy changed"],
  ["副本与原登记记录不符，已保留。","The copy changed after registration and was kept."],
  ["先辨认改动来自谁，把需要的版本另存并完成复核。","Identify the changes and preserve the version you need before reviewing again."]],
 extra:[
  ["多了未知文件","Extra file"],
  ["登记副本已经移除，未知文件仍在。","The registered copy is gone. The unlisted file remains."],
  ["查看清理回执，核对未知文件用途和归属。任务仍需人工处理。","Inspect the receipt and determine the purpose and owner of the extra file. This job still needs attention."]],
 blank:[
  ["报告只有空格","Blank report"],
  ["正文为空，副本保留供重新核对。","The report is empty. The copy is available for another review."],
  ["先补全有证据支持的观察，复核修订版，再交付。","Add supported observations and review the revised report before handoff."]],
 stale_review:[
  ["复核后改稿","Report edited"],
  ["报告变了，原复核记录已失效。","The review no longer matches the report."],
  ["核对新内容，再为当前文件生成复核记录。","Check the new content and record a fresh review of this version."]],
 recovered:[
  ["失败后已恢复","Job recovered"],
  ["任务回到待复核，旧失败期限已清除。","Review can resume. The old failure deadline has been cleared."],
  ["保留参考图片供核对。仅打开仍在失败状态的任务不会延长其清理期限。","The reference image is available for review. Opening a failed job alone does not extend its deadline."]]
};
let daStep="extra";
function daRehearsal(){
 const row=daInfo.replay.find(m=>m.mode===daStep),tips=daTips[daStep];
 for(const b of $("daScenarios").children)toggle(b,b.dataset.mode===daStep);
 msg("daState",row.state);msg("daResponse",pair(tips[1]));msg("daFollow",pair(tips[2]));
 const items=$("daFiles");items.replaceChildren();
 const retained=t("保留","Kept");
 for(const [name,value] of [
    [t("导入原件","Import"),row.original_unchanged?t("原样保留","Unchanged"):t("需核对","Check")],
    [t("任务副本","Working copy"),row.copy_present?retained:t("已移除","Removed")],
    [t("额外文件","Unlisted file"),row.unlisted_present?retained:"—"],
    [t("报告","Report"),row.valid_text?retained:t("仍在，内容空白","Present, blank")],
    [t("清理回执","Cleanup receipt"),row.receipt_complete===null?t("尚未生成","Not issued"):row.receipt_complete?t("完成","Complete"):t("待处理","Pending")]
 ]){add(items,"dt",name);add(items,"dd",value)}
}
function product(){
 const root=c.repo+"/blob/main/";
 link($("daLearn"),root+"docs/evidence"+t("",".en")+".md",t("离线查阅 ↗","Read offline ↗"));
 const guides=root+"wiki/"+daLanguage()+"/";
 link($("daSetup"),guides+"bootstrap/first-run.md",t("首次配置 ↗","Set up ↗"));
 link($("daWorkflow"),guides+"operations/workflow.md",t("核对素材与用量 ↗","Review usage ↗"));
 link($("daRecovery"),guides+"operations/recovery.md",t("复核与恢复 ↗","Check and recover ↗"));
 $("daScenarios").replaceChildren();
 daInfo.replay.forEach(({mode},i)=>{
  const btn=add($("daScenarios"),"button","");
  btn.dataset.mode=mode;
  add(btn,"span","0"+(i+1));btn.append(document.createTextNode(pair(daTips[mode][0])));
  btn.onclick=()=>{daStep=mode;daRehearsal()};
 });
 daClocks();daExplorer();daRehearsal();
}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
