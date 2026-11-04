import * as allfile from './allfile.js';
const load_data=allfile.load();
let shop_list=await allfile.load_shop("./tn_item.json","$Tensei_Shop_Items");
const ShopBox=document.getElementsByClassName("ShopBox")[0];
let Main=Number(load_data.tense);
let Ck_Plus = Number(load_data.Ck_Plus);
let S_Plus = Number(load_data.S_Plus);
let $Ck = Number(load_data.$Ck);
let $S = Number(load_data.$S);
function shop_create()
{
	ShopBox.innerHTML="";
	Object.keys(shop_list).forEach(key=>{
		const item=shop_list[key];
		let btn=document.createElement("button");
		btn.id=key;
		btn.title=item.Title;
		let img=document.createElement("img");
		img.src=item.Img;
		btn.appendChild(img);
		let title=document.createElement("p");
		title.id=`${key}_pTag_1234`;
		let tmp_a="";
		switch (item.type)
		{
			case(0):
				tmp_a=`クリックで増えるダイヤの初期値を${item.Num}増やす`
				break;
			case(1):
				tmp_a=`1秒でふえるダイヤの初期を${item.Num}増やす`;
				break;
			case(2):
				tmp_a=`購入で増えるクリックの強化値を${item.Num}増やす`;
				break;
			case(3):
				tmp_a=`購入で増える1秒の強化値を${item.Num}増やす`;
				break;
			case(4):
				tmp_a=`カプセルトイで運任せ強化`;
				break;
		}
		title.textContent=`${item.Text}:${(item.Default*item.Money).toFixed(0)}転生ポイント
			${tmp_a}
			`;
		btn.appendChild(title);
		if (Main >= (item.Default * item.Money))
		{
			btn.style.backgroundColor = "#ccc";
		}
		else {
			btn.style.backgroundColor = '#334';//なんでや！阪神関係ないやろ
		}
		btn.addEventListener("click",()=>{
			shop_event(key);
			Load_Text();
		});
		ShopBox.appendChild(btn);
	});
}
function shop_event(key)
{
	const item=shop_list[key];
	if(Main>=(item.Default*item.Money))
	{
		Main-=item.Default*item.Money;
		document.getElementById('Shop_Ok_audio').currentTime = 0; //連続クリックに対応
		document.getElementById('Shop_Ok_audio').play();
		switch(item.type)
		{
			case(0):
			{
				$Ck+=item.Num;
				break;
			}
			case(1):
			{
				$S+=item.Num;
				break;
			}
			case(2):
			{
				Ck_Plus+=item.Num;
				break;
			}
			case(3):
			{
				S_Plus+=item.Num;
				break;
			}
			case(4):
			{
				let random = Math.floor(Math.random()*201);
				if(25>=random)
				{
					$Ck = $Ck + ((random)*100);
					allfile.dialog("あたり(ﾟ∀ﾟ)\n購入クリック強化が"+(random)*100+"追加されました");
				}
				else if(50>=random)
				{
					$S = $S + ((random-25)*100);
					allfile.dialog("あたり(ﾟ∀ﾟ)\n購入秒強化が"+(random-25)*100+"追加されました");
				}
				else if(75>=random)
				{
					Ck_Plus = Ck_Plus + ((random-50)*100);
					allfile.dialog("あたり(ﾟ∀ﾟ)\n初期クリック強化が"+(random-50)*100+"追加されました");
				}
				else if(100>=random)
				{
					S_Plus = S_Plus + ((random-75)*100);
					allfile.dialog("あたり(ﾟ∀ﾟ)\n初期秒強化が"+(random-75)*100+"追加されました");
				}
				else
				{
					allfile.dialog("ハズレ(´・ω・｀)ｼｮﾎﾞｰﾝ");
				}
				break;
			}
		}
	}
	else
	{
		document.getElementById('Shop_No_audio').currentTime = 0;
		document.getElementById('Shop_No_audio').play();
	}
	Save();
}
function Load_Text()
{
	document.getElementById("MainP").textContent=
`${Main}転生ポイント
${Ck_Plus}購入クリック強化
${S_Plus}購入秒強化
${$Ck}初期クリック強化
${$S}初期秒強化`;

	Object.keys(shop_list).forEach(key=>{
		const item=shop_list[key];
		const tmp_i=document.getElementById(`${key}_pTag_1234`);
		let tmp_a="";
		let btn=document.getElementById(key);
		switch (item.type)
		{
			case(0):
				tmp_a=`クリックで増えるダイヤの初期値を${item.Num}増やす`
				break;
			case(1):
				tmp_a=`1秒でふえるダイヤの初期を${item.Num}増やす`;
				break;
			case(2):
				tmp_a=`購入で増えるクリックの強化値を${item.Num}増やす`;
				break;
			case(3):
				tmp_a=`購入で増える1秒の強化値を${item.Num}増やす`;
				break;
			case(4):
				tmp_a=`カプセルトイで運任せ強化`;
				break;
		}
		if (Main >= (item.Default * item.Money))
		{
			btn.style.backgroundColor = "#ccc";
		}
		else {
			btn.style.backgroundColor = '#334';//なんでや！阪神関係ないやろ
		}
		tmp_i.textContent=`${item.Text}:${(item.Default*item.Money).toFixed(0)}転生ポイント
			${tmp_a}
			`;
	});
}
shop_create();
Load_Text();
function Save()
{
	localStorage.setItem('tense',Main);
	localStorage.setItem('Ck_Plus', Ck_Plus);
	localStorage.setItem('S_Plus', S_Plus);
	localStorage.setItem('$Tensei_Shop_Items', JSON.stringify(shop_list));
	localStorage.setItem('$Ck', $Ck);
	localStorage.setItem('$S', $S);
}
document.getElementById("oncif").addEventListener("click",()=>{
	Save();
	window.location.href="index.html";
});