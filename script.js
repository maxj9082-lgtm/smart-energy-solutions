const menu=document.querySelector(".menu"),nav=document.querySelector("#primary-navigation");
function closeMenu(){nav?.classList.remove("open");menu?.setAttribute("aria-expanded","false");menu?.setAttribute("aria-label","Open navigation");}
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
document.querySelectorAll("#primary-navigation a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
const areaState=document.getElementById("area-state"),formState=document.getElementById("state"),availabilityLink=document.getElementById("availability-link");
areaState?.addEventListener("change",()=>{if(formState)formState.value=areaState.value;availabilityLink?.classList.toggle("is-ready",Boolean(areaState.value));areaState.setCustomValidity("");});
availabilityLink?.addEventListener("click",e=>{if(!areaState?.value){e.preventDefault();areaState?.setCustomValidity("Please select a state first.");areaState?.reportValidity();}});
document.getElementById("eligibility")?.addEventListener("submit",e=>{
 e.preventDefault();const zip=document.getElementById("zip"),out=document.getElementById("result");
 if(zip&&!/^\d{5}$/.test(zip.value.trim())){zip.setCustomValidity("Please enter a valid 5-digit ZIP code.");zip.reportValidity();return;}
 zip?.setCustomValidity("");
 out.textContent="Thanks for your interest. This preview form is not connected to an inbox or CRM, so your details have not been sent or stored. Please don't enter sensitive information.";
});
document.getElementById("zip")?.addEventListener("input",e=>e.currentTarget.setCustomValidity(""));
