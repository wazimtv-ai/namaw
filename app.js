const $=s=>document.querySelector(s);
const form=$("#downloadForm"), input=$("#mediaUrl"), statusBox=$("#status"), result=$("#result");
let lang="bn";
const historyKey="namaw_history_v1";
function setStatus(msg){statusBox.textContent=msg}
function isDirectMedia(url){return /\.(mp4|webm|mov|m4v|mp3|m4a|ogg|wav)(\?.*)?$/i.test(url)}
function safeName(url){try{return decodeURIComponent(new URL(url).pathname.split("/").pop()||"media-file")}catch{return "media-file"}}
function renderHistory(){
 const list=JSON.parse(localStorage.getItem(historyKey)||"[]"), box=$("#historyList");
 if(!list.length){box.className="empty-history";box.textContent=lang==="bn"?"এখনো কোনো লিংক যোগ হয়নি।":"No recent links yet.";return}
 box.className="";
 box.innerHTML=list.map((u,i)=>`<div class="history-item"><span>${i+1}. ${escapeHtml(u)}</span><a href="${u}" target="_blank" rel="noopener">Open ↗</a></div>`).join("");
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("#pasteBtn").addEventListener("click",async()=>{try{input.value=await navigator.clipboard.readText();input.focus()}catch{setStatus(lang==="bn"?"ক্লিপবোর্ড ব্যবহারের অনুমতি দিন, অথবা নিজে লিংক পেস্ট করুন।":"Allow clipboard access or paste the link manually.")}});
form.addEventListener("submit",e=>{
 e.preventDefault();result.classList.add("hidden");
 let url=input.value.trim();
 try{const parsed=new URL(url);if(!["http:","https:"].includes(parsed.protocol))throw 0;url=parsed.href}catch{setStatus(lang==="bn"?"সঠিক HTTP/HTTPS লিংক দিন।":"Please enter a valid HTTP/HTTPS URL.");return}
 if(!isDirectMedia(url)){setStatus(lang==="bn"?"এই সংস্করণে সরাসরি MP4, WebM, MP3 ইত্যাদি মিডিয়া ফাইলের লিংক সমর্থিত। YouTube/Facebook পেজ লিংক সরাসরি ডাউনলোড করা যাবে না।":"This version supports direct media-file URLs (MP4, WebM, MP3, etc.). YouTube/Facebook page URLs are not directly downloadable here.");return}
 const a=$("#saveLink");a.href=url;a.download=safeName(url);$("#fileName").textContent=safeName(url);$("#fileHost").textContent=new URL(url).hostname;result.classList.remove("hidden");
 setStatus(lang==="bn"?"লিংক প্রস্তুত। ডাউনলোড বাটনে চাপ দিন।":"Link ready. Tap the download button.");
 let arr=JSON.parse(localStorage.getItem(historyKey)||"[]");arr=[url,...arr.filter(x=>x!==url)].slice(0,8);localStorage.setItem(historyKey,JSON.stringify(arr));renderHistory();
});
$("#clearHistory").addEventListener("click",()=>{localStorage.removeItem(historyKey);renderHistory()});
$("#langBtn").addEventListener("click",()=>{lang=lang==="bn"?"en":"bn";document.documentElement.lang=lang;$("#langBtn").textContent=lang==="bn"?"EN":"বাংলা";document.querySelectorAll("[data-bn]").forEach(el=>el.textContent=el.dataset[lang]);renderHistory();setStatus(lang==="bn"?"শুধু সরাসরি মিডিয়া ফাইলের লিংক ব্যবহার করুন (যেমন MP4, WebM, MP3)।":"Use direct media-file URLs only (such as MP4, WebM, MP3).")});
$("#menuBtn").addEventListener("click",()=>document.querySelector(".features").scrollIntoView({behavior:"smooth"}));
$("#year").textContent=new Date().getFullYear();renderHistory();