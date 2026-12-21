const menu=document.querySelector(".menu"),nav=document.querySelector("nav");
function closeMenu(){nav?.classList.remove("open");menu?.setAttribute("aria-expanded","false");}
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("eligibility").addEventListener("submit",e=>{
  e.preventDefault();
  const zip=document.getElementById("zip").value;
  const out=document.getElementById("result");
  out.textContent=/^\\d{5}$/.test(zip)
    ?"Thanks. Your inquiry is ready for review. This demo does not submit your details; connect an approved enrollment system before launch."
    :"Please enter a valid 5-digit ZIP code.";
});