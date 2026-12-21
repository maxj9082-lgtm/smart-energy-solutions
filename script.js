const menu=document.querySelector(".menu"),nav=document.querySelector("nav");
function closeMenu(){nav?.classList.remove("open");menu?.setAttribute("aria-expanded","false");}
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("eligibility").addEventListener("submit",e=>{
  e.preventDefault();
  const out=document.getElementById("result");
  out.textContent="Thanks for your interest. This preview form does not transmit or store enquiries yet. Please contact us through an approved channel once one is published.";
});