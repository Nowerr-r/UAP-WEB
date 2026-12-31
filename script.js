const API_BASE="http://127.0.0.1:8000";
let media=[];
const fallbackMedia=[
  {title:"Neon Ronin",type:"Anime",genre:"Action",episodes:"",aura:"High Energy",img:"https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=700&q=85",id:"fallback-1"},
  {title:"The Quiet Astronaut",type:"Drama",genre:"Drama",episodes:"",aura:"Melancholy",img:"https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=700&q=85",id:"fallback-2"},
  {title:"Moonlight Recipe",type:"Manga",genre:"Slice of life",episodes:"",aura:"Melancholy",img:"https://images.unsplash.com/photo-1515002246390-7bf7e8f87b3b?auto=format&fit=crop&w=700&q=85",id:"fallback-3"},
  {title:"Infinite Protocol",type:"Anime",genre:"Sci-fi",episodes:"",aura:"Binge Mode",img:"https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=700&q=85",id:"fallback-4"}
];
let aura="All";
async function loadMedia(){
  const grid=document.getElementById("mediaGrid");
  grid.innerHTML='<div class="empty">Loading the vibe grid…</div>';
  try{
    const response=await fetch(`${API_BASE}/api/media`);
    if(!response.ok) throw new Error(`API error ${response.status}`);
    const result=await response.json();
    media=(result.data||[]).map(x=>({title:x.title,type:x.type,genre:x.genre||"—",episodes:"",aura:x.aura||"All",img:x.cover_url||"https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=700&q=85",id:x.id}));
    render();
  }catch(error){
    media=fallbackMedia;
    render();
    grid.insertAdjacentHTML("afterbegin","<div class=\"empty api-warning\">API sedang tidak tersedia. Menampilkan data demo lokal.</div>");
  }
}
function render(){
  const q=document.getElementById("search").value.toLowerCase();
  const items=media.filter(x=>(aura==="All"||x.aura===aura)&&`${x.title} ${x.type} ${x.genre}`.toLowerCase().includes(q));
  document.getElementById("count").textContent=`${items.length} ${items.length===1?"story":"stories"}`;
  const isCreator=localStorage.getItem("flipplay_role")==="creator";
  document.getElementById("mediaGrid").innerHTML=items.length?items.map(x=>`<article class="media-card"><div class="cover"><img src="${x.img}" alt="${x.title}"><span class="badge">${x.aura}</span></div><div class="card-body"><h3>${x.title}</h3><div class="meta"><span>${x.type} · ${x.genre}</span><span>${x.episodes}</span></div>${isCreator&&String(x.id).indexOf("fallback-")!==0?`<div class="card-actions"><button class="delete-media" type="button" data-delete-id="${x.id}">Delete</button></div>`:""}</div></article>`).join(""):`<div class="empty">No worlds found. Try another aura or title.</div>`;
}
async function deleteMedia(id){
  if(!confirm("Delete this media?"))return;
  const token=localStorage.getItem("flipplay_token");
  if(localStorage.getItem("flipplay_role")!=="creator"){toast("Delete is available only for creators");return;}
  try{
    const response=await fetch(`${API_BASE}/api/media/${id}`,{method:"DELETE",headers:{Authorization:`Bearer ${token}`,Accept:"application/json"}});
    const result=await response.json().catch(()=>({message:"Media deleted"}));
    if(!response.ok)throw new Error(result.message||"Delete failed");
    toast("Media deleted");
    await loadMedia();
  }catch(error){toast(error.message)}
}
document.getElementById("mediaGrid").addEventListener("click",e=>{
  const button=e.target.closest("[data-delete-id]");
  if(button)deleteMedia(button.dataset.deleteId);
});
loadMedia();
document.getElementById("search").addEventListener("input",render);
document.getElementById("searchClear").addEventListener("click",()=>{document.getElementById("search").value="";render()});
document.getElementById("auras").addEventListener("click",e=>{if(!e.target.matches(".aura"))return;document.querySelectorAll(".aura").forEach(b=>b.classList.remove("active"));e.target.classList.add("active");aura=e.target.dataset.aura;render()});
const modal=document.getElementById("authModal");let chosenRole="user";
function openAuth(){modal.classList.add("open")}function closeAuth(){modal.classList.remove("open")}
document.getElementById("authBtn").onclick=()=>{
  if(localStorage.getItem("flipplay_token")){
    const menu=document.getElementById("accountMenu");
    menu.hidden=!menu.hidden;
  }else openAuth();
};
document.getElementById("closeAuth").onclick=closeAuth;modal.onclick=e=>{if(e.target===modal)closeAuth()};
document.querySelectorAll(".role-switch button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".role-switch button").forEach(x=>x.classList.remove("active"));b.classList.add("active");chosenRole=b.dataset.role;document.getElementById("email").value=chosenRole==="creator"?"creator@flipplay.local":"user@flipplay.local"});
function syncRoleUI(){
  const role=localStorage.getItem("flipplay_role");
  const creatorSection=document.getElementById("creator");
  const creatorNav=document.getElementById("creatorNavLink");
  const creatorLink=document.getElementById("creatorLink");
  if(role==="creator"){
    creatorSection.hidden=false;
    creatorNav.hidden=false;
    creatorLink.textContent="Creator Studio";
    creatorLink.onclick=()=>document.getElementById("creator").scrollIntoView();
    document.getElementById("studioHint").textContent="Creator access unlocked. Preview publishing below.";
    document.getElementById("authBtn").textContent="Account";
  }else{
    creatorSection.hidden=true;
    creatorNav.hidden=true;
    creatorLink.textContent=role?"My Library":"Sign in";
    creatorLink.onclick=()=>role?document.getElementById("library").scrollIntoView():openAuth();
    document.getElementById("authBtn").textContent=role?"Account":"Sign in";
  }
  const name=localStorage.getItem("flipplay_name");
  const email=localStorage.getItem("flipplay_email");
  document.getElementById("accountName").textContent=name||"Account";
  document.getElementById("accountDetail").textContent=[email,role].filter(Boolean).join(" · ");
  if(!role)document.getElementById("accountMenu").hidden=true;
  if(typeof render==="function")render();
}
document.getElementById("signIn").onclick=async()=>{
  try{
    const response=await fetch(`${API_BASE}/api/auth/login`,{method:"POST",headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({email:document.getElementById("email").value,password:document.getElementById("password").value})});
    const result=await response.json();
    if(!response.ok) throw new Error(result.message||"Login failed");
    localStorage.setItem("flipplay_token",result.token);
    localStorage.setItem("flipplay_role",result.user.role);
    localStorage.setItem("flipplay_name",result.user.name||"");
    localStorage.setItem("flipplay_email",result.user.email||"");
    closeAuth();syncRoleUI();toast(`${result.user.role==="creator"?"Creator":"User"} signed in`);
  }catch(error){toast(error.message)}
};
document.getElementById("coverInput").onchange=e=>{const f=e.target.files[0];if(!f)return;document.getElementById("uploadText").textContent=f.name;const p=document.getElementById("preview");p.src=URL.createObjectURL(f);p.hidden=false};
document.getElementById("creatorForm").onsubmit=async e=>{
  e.preventDefault();
  if(localStorage.getItem("flipplay_role")!=="creator"){openAuth();toast("Creator role required");return}
  const form=new FormData(e.target);
  form.append("type",form.get("format"));
  form.delete("format");
  const token=localStorage.getItem("flipplay_token");
  const cover=document.getElementById("coverInput").files[0];
  if(cover)form.append("cover",cover);
  try{
    const response=await fetch(`${API_BASE}/api/media`,{method:"POST",headers:{Authorization:`Bearer ${token}`,Accept:"application/json"},body:form});
    const result=await response.json();
    if(!response.ok) throw new Error(result.message||Object.values(result.errors||{})[0]?.[0]||"Publish failed");
    e.target.reset();document.getElementById("preview").hidden=true;loadMedia();toast("Content published");
  }catch(error){toast(error.message)}
};
async function logout(){
  const token=localStorage.getItem("flipplay_token");
  try{if(token)await fetch(`${API_BASE}/api/auth/logout`,{method:"POST",headers:{Authorization:`Bearer ${token}`,Accept:"application/json"}})}catch(e){}
  localStorage.removeItem("flipplay_token");localStorage.removeItem("flipplay_role");localStorage.removeItem("flipplay_name");localStorage.removeItem("flipplay_email");syncRoleUI();toast("Logged out");
}
document.getElementById("logoutBtn").onclick=logout;
function toast(t){const el=document.getElementById("toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function applyTheme(){
  const dark=document.body.classList.contains("dark");
  document.getElementById("themeBtn").textContent=dark?"Dark":"Light";
}
document.getElementById("themeBtn").onclick=()=>{document.body.classList.toggle("dark");localStorage.setItem("flipplay_theme",document.body.classList.contains("dark")?"dark":"light");applyTheme()};
if(localStorage.getItem("flipplay_theme")==="dark")document.body.classList.add("dark");
applyTheme();
syncRoleUI();
