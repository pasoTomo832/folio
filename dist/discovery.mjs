import {jstDate} from "./edition.mjs";
const patterns=[
 ["tech",/\b(large language model|language models|retrieval.augmented|transformer inference|agentic|llm inference|gpu architecture|tensor compiler|software engineering agent)\b/i],
 ["economy",/\b(inflation|monetary policy|semiconductor industry|industrial economics|venture capital|entrepreneurship|startup financing|business model)\b/i],
 ["world",/\b(export controls?|trade policy|trade agreement|regulatory reform|digital regulation|global trade|global supply chain|climate finance|food security)\b/i],
];
const query={tech:"large language model",economy:"monetary policy",world:"trade policy"};
export const classify=title=>patterns.find(([,r])=>r.test(title))?.[0];
async function read(url){
 const res=await fetch(url,{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(8000)});
 if(!res.ok)throw Error(String(res.status));
 return res.json();
}
async function scholarly(topic,today,since){
 const api=new URL("https://api.crossref.org/works");
 api.search=new URLSearchParams({rows:"35","query.bibliographic":query[topic],filter:`from-pub-date:${since},until-pub-date:${today}`,sort:"relevance"});
 const data=await read(api);
 return data.message.items.filter(x=>x.title?.[0] && x.published?.["date-parts"]?.[0]?.length===3).map(x=>({
  title:x.title[0],url:x.URL,source:x.publisher || "Crossref",date:x.published["date-parts"][0].map(v=>String(v).padStart(2,"0")).join("-")
 }));
}
async function research(today){
 const rows=await read("https://huggingface.co/api/daily_papers?date="+today);
 return rows.filter(x=>/^\d{4}\.\d{4,5}$/.test(x.paper?.id)).map(x=>({title:x.paper.title,url:"https://arxiv.org/abs/"+x.paper.id,timestamp:x.paper.publishedAt,date:(x.paper.publishedAt || "").slice(0,10),source:"arXiv · 著者原稿"}));
}
async function release(pkg){
 const data=await read("https://pypi.org/pypi/"+pkg+"/json");
 if(!/^\d+\.\d+\.0$/.test(data.info.version))return [];
 const date=data.urls.map(f=>f.upload_time_iso_8601).filter(Boolean).sort()[0]?.slice(0,10);
 return [{title:pkg+" "+data.info.version+" 正式リリース",url:data.info.package_url,date,source:"PyPI · 配布元",topic:"tech"}];
}
async function reports(topic){
 const r=await read("https://search.worldbank.org/api/v2/wds?format=json&rows=12&srt=docdt&order=desc&qterm="+encodeURIComponent(query[topic]));
 return Object.values(r.documents || {}).filter(x=>x.display_title).map(x=>({title:x.display_title,url:x.url || x.pdfurl,date:(x.docdt || "").slice(0,10),source:"世界銀行"}));
}
export function selectCandidates(rows,topic,now){
 const end=new Date(now).getTime(), start=end-72*3600000;
 const oldestDay=jstDate(new Date(start)), today=jstDate(new Date(end));
 const recent=x=>x.timestamp ? Date.parse(x.timestamp)>=start && Date.parse(x.timestamp)<=end :
   /^\d{4}-\d{2}-\d{2}$/.test(x.date) && x.date>=oldestDay && x.date<=today;
 const safeUrl=value=>{try{const u=new URL(String(value||"").trim());return ["https:","http:"].includes(u.protocol)&&!u.username&&!u.password;}catch{return false;}};
 const seen=new Set(),sources=new Map();
 return rows.filter(x=>typeof x.title==="string" && safeUrl(x.url) && recent(x) && (x.topic||classify(x.title))===topic)
 .sort((a,b)=>(b.timestamp||b.date).localeCompare(a.timestamp||a.date)).filter(x=>{
  const key=x.title.toLowerCase().replace(/[^\p{L}\p{N}]/gu,"");
  if(seen.has(key)||seen.has(x.url)||(sources.get(x.source)||0)>=5)return false;
  seen.add(key);seen.add(x.url);sources.set(x.source,(sources.get(x.source)||0)+1);return true;
 }).slice(0,15);
}
export async function discover(topic,date=new Date()){
 const today=jstDate(date),since=jstDate(new Date(date-72*3600000));
 const jobs=[["Crossref",scholarly(topic,today,since)]];
 if(topic==="tech"){
  jobs.push(...Array.from({length:4},(_,i)=>["Hugging Face",research(jstDate(new Date(+date-i*86400000)))]),["vLLM",release("vllm")],["Transformers",release("transformers")]);
 }else{jobs.push(["世界銀行",reports(topic)]);}
 const results=await Promise.allSettled(jobs.map(j=>j[1]));
 const succeeded=new Set(jobs.filter((_,i)=>results[i].status==="fulfilled").map(j=>j[0]));
 const failed=[...new Set(jobs.filter((_,i)=>results[i].status==="rejected").map(j=>j[0]))].filter(name=>!succeeded.has(name));
 return {items:selectCandidates(results.flatMap(r=>r.status==="fulfilled"?r.value:[]),topic,date),failed};
}
