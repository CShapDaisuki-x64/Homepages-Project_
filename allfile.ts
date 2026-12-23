/**
* 必ず最後に実行する
 */
export function open_main():void
{
	let info_info=document.querySelectorAll<HTMLElement>('.info_info,.info_vex,.info_exp,.info_ok');
	for(let i:number=0;i<info_info.length;i++)
	{
		info_info[i].innerHTML="<div class='info_head'></div>"+info_info[i].innerHTML;
	}
	document.querySelectorAll<HTMLElement>(".pr_box").forEach(function(htm_pr){
		htm_pr.remove();
	});
}
export function style():void
{
const style_html:HTMLStyleElement = document.createElement('style');
const thema:boolean = window.matchMedia('(prefers-color-scheme: dark)').matches;
const dark:string =
`	:root{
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
	} `;
const notdark:string =
`:root{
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
}`;
if(localStorage.getItem("site_dark")=="true")
{
	style_html.innerHTML=dark;
}
else if(localStorage.getItem("site_dark")=="false")
{
	style_html.innerHTML= notdark;
}
else{
	if(thema)
	{
		style_html.innerHTML=dark;
	}
	else
	{
		style_html.innerHTML=notdark;
	}
}
if(localStorage.getItem("site_color"))
{
	style_html.innerHTML = style_html.innerHTML+":root{--haf_bck_color:"+localStorage.getItem('site_color')+";}"
}
document.body.appendChild(style_html);
}
export function dialog(content:string):void
{
	const tmpe=document.createElement("dialog");
	tmpe.className="alset"
	const tmpf=document.createElement("div");
	const tmpg=document.createElement("button");
	tmpf.classList.add("inset");
	tmpf.innerHTML=content;
	tmpg.classList.add("ouset","svg_nocolor");
	tmpg.type="button";
	tmpg.innerHTML="<img src='/img/batsu.svg'alt='閉じる'>";
	tmpg.onclick=function()
	{
		tmpe.close();
		tmpe.remove();
	};
	tmpe.addEventListener("cancel", () => tmpe.remove());
	tmpe.appendChild(tmpg);
	tmpe.appendChild(tmpf);
	document.body.appendChild(tmpe);
	tmpe.show();
}
export async function sharePage():Promise<void>
{
	if(navigator.share)
	{
		await navigator.share(
			{
				title:document.title,
				text:'見てね',
				url:window.location.href
			}
		)
	}
	else
	{
		dialog(`
			このブラウザは共有機能に対応してません<br>
			<button onclick="my_copy(document.location.href)">
				リンクをコピーする
			</button>`);
	}
}
export async function my_copy(my_copy: string): Promise<void>
{
	try {
		await navigator.clipboard.writeText(my_copy);
		infodialog("ok", "コピーができました");
	} catch (error) {
		console.error("Clipboard Error:", error);
		infodialog("exp", "コピーに失敗しました");
	}
}
export function infodialog(type:"exp" | "info" | "vex" | "ok",content:string):void
{
	const tmp1=document.createElement("dialog");
	tmp1.className="infolog";
	switch(type){
		case "exp":
			tmp1.classList.add("infolog_exp");
			break;
		case "info":
			tmp1.classList.add("infolog_info");
			break;
		case "vex":
			tmp1.classList.add("infolog_vex");
			break;
		case "ok":
			tmp1.classList.add("infolog_ok");
			break;
	}
	tmp1.innerText = content;
	document.body.appendChild(tmp1);
	tmp1.show();
	tmp1.style.cssText="bottom:-100px;";
	let tmp2:HTMLCollectionOf<Element>=document.getElementsByClassName("infolog");
	setTimeout(()=>{
		for(let i=0;i<tmp2.length;i++)
		{
			console.log(i);
			(tmp2[i] as HTMLElement).style.cssText=`bottom:${0+(i*10)}px;`;
		}
		setTimeout(()=>{
			tmp1.style="bottom:-100px";
			setTimeout(()=>{
				tmp1.remove();
				console.log(tmp2.length);
				for(let i=0;i<tmp2.length;i++)
				{
					console.log(i);
					(tmp2[i] as HTMLElement).style.cssText=`bottom:${0+(i*10)}px;`;
				}
			},200);
		},5000);
	},200);
}
declare global {
	interface Window {
		dialog: typeof dialog;
		sharePage: typeof sharePage;
		my_copy:typeof my_copy;
		infodialog:typeof infodialog;
	}
}
window.sharePage = sharePage;
window.my_copy = my_copy;
window.infodialog = infodialog;
window.dialog=dialog;