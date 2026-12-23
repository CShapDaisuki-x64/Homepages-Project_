"use strict";export function open_main(){let t=document.querySelectorAll(".info_info,.info_vex,.info_exp,.info_ok");for(let o=0;o<t.length;o++)t[o].innerHTML="<div class='info_head'></div>"+t[o].innerHTML;document.querySelectorAll(".pr_box").forEach(function(o){o.remove()})}export function style(){const t=document.createElement("style"),o=window.matchMedia("(prefers-color-scheme: dark)").matches,e=`	:root{
		color-scheme: light dark;
		--bck_color:#444;
		--haf_bck_color:#16b;
		--haf_link_in_color:#bbb;
		--haf_img_rod:invert(100%);
		--acs_color:#ddd;
		--btn_bck_in_color:#777;
		--btn_bdr_in_color:#999;
		--btn_bck_color:#555;
		--btn_bdr_color:#777;
		--btn_txt_color:#ddd;
		--btn_in_img_rod:brightness(120%);
		--link_color:#29d;
		--link_color_ace:#c6e;
		--link_color_ace_in:#e9e;
		--kmk-vdo_bck_color:#27b;
		--vdo_acs_color:#ddd;
		--vdo_link_color:#cdd;
		--vdo_link_in_color:#bbb;
		--info_exp:#a80;
		--info_info:#06a;
		--info_vex:#a00;
		--info_ok:#0a0;
	} `,n=`:root{
	--bck_color:#eee;

	--haf_bck_color:#0ce;
	--haf_link_in_color:#456;
	--haf_img_rod:invert(0%);

	--acs_color:#112;

	--btn_bck_color:#d5d5d5;
	--btn_bdr_color:#b5b5b5;
	--btn_bck_in_color:#dddddd;
	--btn_bdr_in_color:#bbbbbb;
	--btn_txt_color:#112;
	--btn_in_img_rod:brightness(120%);

	--link_color:#07d;
	--link_color_ace:#90e;
	--link_color_in:#1cd;
	--link_color_ace_in:#c1d;

	--kmk-vdo_bck_color:#0ad;

	--vdo_acs_color:#eee;
	--vdo_link_color:#cde;
	--vdo_link_in_color:#dee;
	--vdo_ex_bck_color:#e05;
	--vdo_inf_bck_color:#05e;
}`;localStorage.getItem("site_dark")=="true"?t.innerHTML=e:localStorage.getItem("site_dark")=="false"?t.innerHTML=n:o?t.innerHTML=e:t.innerHTML=n,localStorage.getItem("site_color")&&(t.innerHTML=t.innerHTML+":root{--haf_bck_color:"+localStorage.getItem("site_color")+";}"),document.body.appendChild(t)}export function dialog(t){const o=document.createElement("dialog");o.className="alset";const e=document.createElement("div"),n=document.createElement("button");e.classList.add("inset"),e.innerHTML=t,n.classList.add("ouset","svg_nocolor"),n.type="button",n.innerHTML="<img src='/img/batsu.svg'alt='\u9589\u3058\u308B'>",n.onclick=function(){o.close(),o.remove()},o.addEventListener("cancel",()=>o.remove()),o.appendChild(n),o.appendChild(e),document.body.appendChild(o),o.show()}export async function sharePage(){navigator.share?await navigator.share({title:document.title,text:"\u898B\u3066\u306D",url:window.location.href}):dialog(`
			\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306F\u5171\u6709\u6A5F\u80FD\u306B\u5BFE\u5FDC\u3057\u3066\u307E\u305B\u3093<br>
			<button onclick="my_copy(document.location.href)">
				\u30EA\u30F3\u30AF\u3092\u30B3\u30D4\u30FC\u3059\u308B
			</button>`)}export async function my_copy(t){try{await navigator.clipboard.writeText(t),infodialog("ok","\u30B3\u30D4\u30FC\u304C\u3067\u304D\u307E\u3057\u305F")}catch(o){console.error("Clipboard Error:",o),infodialog("exp","\u30B3\u30D4\u30FC\u306B\u5931\u6557\u3057\u307E\u3057\u305F")}}export function infodialog(t,o){const e=document.createElement("dialog");switch(e.className="infolog",t){case"exp":e.classList.add("infolog_exp");break;case"info":e.classList.add("infolog_info");break;case"vex":e.classList.add("infolog_vex");break;case"ok":e.classList.add("infolog_ok");break}e.innerText=o,document.body.appendChild(e),e.show(),e.style.cssText="bottom:-100px;";let n=document.getElementsByClassName("infolog");setTimeout(()=>{for(let i=0;i<n.length;i++)console.log(i),n[i].style.cssText=`bottom:${0+i*10}px;`;setTimeout(()=>{e.style="bottom:-100px",setTimeout(()=>{e.remove(),console.log(n.length);for(let i=0;i<n.length;i++)console.log(i),n[i].style.cssText=`bottom:${0+i*10}px;`},200)},5e3)},200)}window.sharePage=sharePage,window.my_copy=my_copy,window.infodialog=infodialog,window.dialog=dialog;
