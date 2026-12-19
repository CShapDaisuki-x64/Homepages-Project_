"use strict";export function open_main(){let n=document.querySelectorAll(".info_info,.info_vex,.info_exp,.info_ok");for(let o=0;o<n.length;o++)n[o].innerHTML="<div class='info_head'></div>"+n[o].innerHTML;document.querySelectorAll(".pr_box").forEach(function(o){o.remove()})}export function style(){const n=document.createElement("style"),o=window.matchMedia("(prefers-color-scheme: dark)").matches,e=`	:root{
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
	} `,t=`:root{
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
}`;localStorage.getItem("site_dark")=="true"?n.innerHTML=e:localStorage.getItem("site_dark")=="false"?n.innerHTML=t:o?n.innerHTML=e:n.innerHTML=t,localStorage.getItem("site_color")&&(n.innerHTML=n.innerHTML+":root{--haf_bck_color:"+localStorage.getItem("site_color")+";}"),document.body.appendChild(n)}export function dialog(n){const o=document.createElement("dialog");o.className="alset";const e=document.createElement("div"),t=document.createElement("button");e.classList.add("inset"),e.innerHTML=n,t.classList.add("ouset","svg_nocolor"),t.type="button",t.innerHTML="<img src='/img/batsu.svg'alt='\u9589\u3058\u308B'>",t.onclick=function(){o.close(),o.remove()},o.addEventListener("cancel",()=>o.remove()),o.appendChild(t),o.appendChild(e),document.body.appendChild(o),o.show()}export async function sharePage(){navigator.share?navigator.share({title:document.title,text:"\u898B\u3066\u306D",url:window.location.href}):dialog(`
			\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306F\u5171\u6709\u6A5F\u80FD\u306B\u5BFE\u5FDC\u3057\u3066\u307E\u305B\u3093<br>
			<button onclick="my_copy(document.location.href)">
				\u30EA\u30F3\u30AF\u3092\u30B3\u30D4\u30FC\u3059\u308B
			</button>`)}export function my_copy(n){navigator.clipboard.writeText(n).then(()=>{infodialog("ok","\u30B3\u30D4\u30FC\u304C\u3067\u304D\u307E\u3057\u305F")},()=>{infodialog("exp","\u30B3\u30D4\u30FC\u306B\u5931\u6557\u3057\u307E\u3057\u305F")})}export function infodialog(n,o){const e=document.createElement("dialog");switch(e.className="infolog",n){case"exp":e.classList.add("infolog_exp");break;case"info":e.classList.add("infolog_info");break;case"vex":e.classList.add("infolog_vex");break;case"ok":e.classList.add("infolog_ok");break}e.innerText=o,document.body.appendChild(e),e.show(),e.style.cssText="bottom:-100px;";let t=document.getElementsByClassName("infolog");setTimeout(()=>{for(let l=0;l<t.length;l++)console.log(l),t[l].style.cssText=`bottom:${0+l*10}px;`;setTimeout(()=>{e.style="bottom:-100px",setTimeout(()=>{e.remove(),console.log(t.length);for(let l=0;l<t.length;l++)console.log(l),t[l].style.cssText=`bottom:${0+l*10}px;`},200)},5e3)},200)}window.sharePage=sharePage,window.my_copy=my_copy,window.infodialog=infodialog,window.dialog=dialog;
