const loginView = document.getElementById("loginView");
const dashboardView = document.getElementById("dashboardView");
const guestAccess = document.getElementById("guestAccess");
const accountAccess = document.getElementById("accountAccess");
const logoutBtn = document.getElementById("logoutBtn");
const modal = document.getElementById("thanksModal");
const modalClose = document.getElementById("modalClose");
const modalDone = document.getElementById("modalDone");
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".top-nav");
const toast = document.getElementById("toast");

function enterDemo() {
  loginView.classList.add("hidden");
  dashboardView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "instant" });
  document.getElementById("heroVideo").play().catch(()=>{});
}
function exitDemo() {
  document.getElementById("heroVideo").pause();
  closeModal();
  dashboardView.classList.add("hidden");
  loginView.classList.remove("hidden");
  nav.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "instant" });
}
function openModal() {
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  modalClose.focus();
}
function closeModal() {
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}
guestAccess.addEventListener("click", enterDemo);
logoutBtn.addEventListener("click", exitDemo);
document.querySelectorAll(".feature-card").forEach(card => card.addEventListener("click", openModal));
modalClose.addEventListener("click", closeModal);
modalDone.addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.classList.contains("hidden")) closeModal(); });
accountAccess.addEventListener("click", () => {
  showToast("Đăng nhập tài khoản sẽ được tích hợp khi có hệ thống xác thực chính thức.");
});
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("backToTop").addEventListener("click", e => { e.preventDefault(); window.scrollTo({top:0,behavior:"smooth"}); });
function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.add("hidden"), 3500);
}


const video=document.getElementById("heroVideo"), viewer=document.getElementById("docViewer"), scroller=document.getElementById("docScroll"), pagesBox=document.getElementById("docPages");
let zoom=1;
function setZoom(z){zoom=Math.min(2.5,Math.max(.5,z));pagesBox.style.setProperty("--zoom",zoom);}
function openDoc(e){e.stopPropagation();viewer.classList.remove("hidden");document.body.style.overflow="hidden";video.pause();setZoom(1);scroller.scrollTop=0;scroller.focus();}
function closeDoc(){viewer.classList.add("hidden");document.body.style.overflow="";}
document.getElementById("openDoc").addEventListener("click",openDoc);
document.getElementById("docClose").addEventListener("click",closeDoc);
document.getElementById("zoomIn").addEventListener("click",()=>setZoom(zoom+.25));
document.getElementById("zoomOut").addEventListener("click",()=>setZoom(zoom-.25));
scroller.addEventListener("scroll",()=>{const mid=scroller.getBoundingClientRect().top+scroller.clientHeight/2;const i=[...pagesBox.children].findIndex(p=>p.getBoundingClientRect().bottom>=mid);document.getElementById("docPage").textContent=(i<0?55:i+1)+" / 55";});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!viewer.classList.contains("hidden"))closeDoc();});
document.querySelector(".feature-featured").addEventListener("keydown",e=>{if(e.target===e.currentTarget&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openModal();}});
