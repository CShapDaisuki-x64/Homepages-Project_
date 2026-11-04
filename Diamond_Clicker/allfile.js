const keys=
[
	"Ck",
	"Main",
	"S",
	"Shop_Items",
	"tense",
	"Ck_Plus",
	"S_Plus",
	"$Tensei_Shop_Items",
	"$Ck",
	"$S"
];
const daflt=
[
	1,
	0,
	0,
	{},
	0,
	1,
	1,
	{},
	0,
	0
];
export let a=0;
export async function jsonload(filename) {
const res = await fetch(filename);
if (!res.ok) {
throw new Error(`HTTP ${res.status}: ${filename}`);
}
const saved_Items = await res.json();
return saved_Items;
}
export function jsonup()
{
	const localStorageData = {};
	for (const key of keys)
	{
		const value=localStorage.getItem(key);
		if(value!==null)
		{
			localStorageData[key] = value;
		}
	}
	const jsonString = JSON.stringify(localStorageData, null, 2);
	const blob = new Blob([jsonString], { type: "application/json" });

	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = "Diamond_Clicker_data.json";
	link.click();
}
export function jsondown(e)
{
	const file = e.target.files[0];
	if(!file)
	{
		return;
	}
	const reader=new FileReader();
	reader.onload=()=>{
		try{
			let x=JSON.parse(reader.result);
			for (let [key,value]of Object.entries(x))
			{
				localStorage.setItem(
        	key,
        	typeof value === "string" ? value : JSON.stringify(value)
    		);
			}
			window.location.reload();
		}
		catch(erorr)
		{
			dialog("エラーが発生しました。"+erorr);
		}
	};
	reader.onerror = () =>
	{
		dialog("ファイルを読み込めませんでした。");
	};
	reader.readAsText(file);
}
export function load()
{
	let returndata={};
	for(let i=0;i<keys.length;i++)
	{
		const key=keys[i];
		const value=localStorage.getItem(key);
		if(value!==null)
		{
			returndata[key]=value;
		}
		else
		{
			returndata[key]=daflt[i];
		}
	}
	return returndata;
}
export async function load_shop(filename,stragename)
{
	const stragedata_strong=localStorage.getItem(stragename);
	let returndata=await jsonload(filename);
	if (stragedata_strong!==null)
	{
		const stragedata=JSON.parse(stragedata_strong);
		Object.keys(stragedata).forEach(key => {
			if(returndata[key]&&stragedata[key]?.Money!==undefined)
			{
				returndata[key].Money=stragedata[key].Money;
			}
		});
	}
	return returndata;
}
export function dialog(tmpi)
{
	const tmpe=document.createElement("dialog");
	tmpe.className="alset";
	const tmpf=document.createElement("div");
	const tmpg=document.createElement("button");
	tmpf.classList.add("inset");
	tmpf.innerHTML=tmpi;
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
export function dialog_event(tmpi,tmpa)
{
	const tmpe=document.createElement("dialog");
	tmpe.className="alset";
	let tmpf=document.createElement("div");
	let tmpg=document.createElement("button");
	tmpf.classList.add("inset");
	tmpf.innerHTML=tmpi;
	let tmph=document.createElement("button");
	tmph.textContent="はい";
	tmph.onclick=function(){
if (typeof tmpa === "function") {
tmpa();
}
		tmpe.close();
tmpe.remove();
	};
	let tmpq=document.createElement("div");
	tmpq.className="onset"
	tmpq.appendChild(tmph);
	let tmpk=document.createElement("button");
	tmpk.textContent="いいえ";
	tmpk.onclick=function()
	{
		tmpe.close();
		tmpe.remove();
	};
	tmpq.appendChild(tmpk);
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
	tmpe.appendChild(tmpq);
	document.body.appendChild(tmpe);
	tmpe.show();
}
export function del_tensei()
{
	localStorage.setItem("Ck","1");
	localStorage.setItem("S","0");
	localStorage.setItem("Main","0");
	localStorage.setItem("Shop_Items","{}");
}
export function del()
{

	for(let i=0;i<keys.length;i++)
	{
		const key=keys[i];
		localStorage.removeItem(key)
	}
	window.location.reload();
}