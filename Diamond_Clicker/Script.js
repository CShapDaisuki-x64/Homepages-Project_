import * as allfile from './allfile.js';
const load_data=allfile.load();
let Main = Number(load_data.Main);
let Ck = Number(load_data.Ck);
let S = Number(load_data.S);
let Ck_Plus = Number(load_data.Ck_Plus);
let S_Plus = Number(load_data.S_Plus);
let tense=Number(load_data.tense);
const ShopBox = document.querySelector('.ShopBox');
let $Ck = Number(load_data.$Ck);
let $S = Number(load_data.$S);
let Shop_Items=await allfile.load_shop("./sh_item.json","Shop_Items");
const html_id_MainP=document.getElementById("MainP");
const html_id_MainButton=document.getElementById("MainButton");
console.log(load_data);
console.log(Main);
console.log(Shop_Items);
setInterval(()=>{
	Main+=(S+$S)/10;
	Load_Text();
},100);
setInterval(()=>{
	save();
},10000);
function save()
{
	localStorage.setItem("Main",Main);
	localStorage.setItem("Ck",Ck);
	localStorage.setItem("S",S);
	localStorage.setItem("Ck_Plus",Ck_Plus);
	localStorage.setItem("S_Plus",S_Plus);
	localStorage.setItem("tense",tense);
	localStorage.setItem("$Ck",$Ck);
	localStorage.setItem("$S",$S);
	localStorage.setItem("Shop_Items",JSON.stringify(Shop_Items));
}
function Shop(id)
{
		if(Main>=Shop_Items[id].Default*Shop_Items[id].Money)
		{
			Ck+=Shop_Items[id].Ck * Ck_Plus;
			S+=Shop_Items[id].S * S_Plus;
			Main-=Shop_Items[id].Default*Shop_Items[id].Money;
			document.getElementById('Shop_Ok_audio').currentTime = 0; //連続クリックに対応
			document.getElementById('Shop_Ok_audio').play();
			Shop_Items[id].Money*=1.5;
		}
		else
		{
			document.getElementById('Shop_No_audio').currentTime = 0;
			document.getElementById('Shop_No_audio').play();
		}
}
function Shop_Button()
{
	ShopBox.innerHTML="";
	Object.keys(Shop_Items).forEach(key=>{
		const item=Shop_Items[key];
		let btn=document.createElement("button");
		btn.id=key;
		let img=document.createElement("img");
		img.src=item.Img;
		btn.appendChild(img);
		let title=document.createElement("p");
		title.id=`${key}_pTag_1234`
		title.textContent=`${item.Text}:${(item.Default*item.Money).toFixed(0)}ダイヤ
		1ダイヤ毎に手に入るダイヤを${(item.Ck*Ck_Plus).toFixed(1)}追加する
		1秒毎に手に入るダイヤを${(item.S*S_Plus).toFixed(1)}追加する`;
		btn.appendChild(title);
		if (Main >= (item.Default * item.Money))
		{
			btn.style.backgroundColor = "#ccc";
		}
		else {
			btn.style.backgroundColor = '#334';//なんでや！阪神関係ないやろ
		}
		btn.addEventListener("click",()=>{
			Shop(key)
			Load_Text();
		});
		ShopBox.appendChild(btn);
	});
}
function Shop_Text()
{
	Object.keys(Shop_Items).forEach(key=>{
		const btn=document.getElementById(key);
		const item=Shop_Items[key];
		document.getElementById(`${key}_pTag_1234`).textContent=`${item.Text}:${(item.Default*item.Money).toFixed(0)}ダイヤ
		1ダイヤ毎に手に入るダイヤを${(item.Ck*Ck_Plus).toFixed(1)}追加する
		1秒毎に手に入るダイヤを${(item.S*S_Plus).toFixed(1)}追加する`;
		if (Main >= (item.Default * item.Money))
		{
			btn.style.backgroundColor = "#ccc";
		}
		else {
			btn.style.backgroundColor = '#334';//なんでや！阪神関係ないやろ
		}
	});
}
function Load_Text()
{
	html_id_MainP.textContent=`${Main.toFixed(1)}ダイヤ
	${Ck.toFixed(1)}ダイヤ/クリック
	${S.toFixed(1)}ダイヤ/秒`;
	Shop_Text();
}
html_id_MainButton.addEventListener("click",()=>{
	Main+=Ck+$Ck;
	Load_Text();
	document.getElementById('MainA_audio').currentTime = 0; //連続クリックに対応
	document.getElementById('MainA_audio').play();
});
Shop_Button();
Load_Text();
document.getElementById("Setting_Del").addEventListener("click",()=>{
	document.getElementById('Setting_Del_01_Audio').currentTime = 0; //連続クリックに対応
	document.getElementById('Setting_Del_01_Audio').play();
	allfile.dialog_event("削除しますか?",()=>{
		allfile.del();
	}
)});
document.getElementById("setting_save").addEventListener("click",()=>{
	save();
	document.getElementById('Shop_Ok_audio').currentTime = 0; //連続クリックに対応
	document.getElementById('Shop_Ok_audio').play();
});
document.getElementById("setting_jsonup").addEventListener("click",()=>{
	save();
	allfile.jsonup();
});
document.getElementById("file_load").addEventListener("change",(event)=>{
	allfile.dialog_event("本当に読み込みしますか<br>する場合は現在のデータが全てなくなります<br>また、外部から取得したJSONの場合は注意事項を理解した上で読み込むか判断して下さい",
	()=>{
		allfile.jsondown(event)
	});
});
document.getElementById("tensei").addEventListener("click",()=>{
	if(Main<100000)
	{
		allfile.dialog("貴方は転生できません。\n転生するためにはダイヤが必要です")
	}
	else
	{
		allfile.dialog_event(`本当に転生しますか？\n転生する場合${Math.floor(Main/100000)}転生ポイントが手に入ります`,()=>{
			localStorage.setItem("tense",tense+Math.floor(Main/100000));
			allfile.del_tensei();
			window.location.href="tensei.html";
		});
	}
});