const fs = require("fs");
const path = require("path");
const nav=fs.readFileSync("./nav.txt","utf-8");
const ver=fs.readFileSync("./version.txt","utf-8");
const header_site=fs.readFileSync("./header.txt","utf-8");
const header_tool=fs.readFileSync("./tool/header.txt","utf-8");
const header_games=fs.readFileSync("./games/header.txt","utf-8");
const footer_site=fs.readFileSync("./footer.txt","utf-8");
const footer_all=fs.readFileSync("./footerforall.txt","utf-8");
const exclude = [".git", "node_modules"];
const root = path.resolve("./");

function getAllFiles(dir) {
  let results = [];
  const entries = fs.readdirSync(dir, {
    withFileTypes: true
  });
  for (const entry of entries) {
    if (exclude.includes(entry.name) && entry.isDirectory()) {
      continue;
    }
    const fullPath = path.resolve(dir, entry.name);
    if (entry.isFile()) {
      results.push(
	      path.relative(root, fullPath).replace(/\\/g, "/")
  	    );
    } else if (entry.isDirectory()) {
      results.push(...getAllFiles(fullPath));
    }
  }
  return results;
}
const files = getAllFiles(root);
console.log(files);
for(const $filename of files)
{
	const $s=($filename.endsWith(".s.html"));
	const $t=($filename.endsWith(".t.html"));
	const $g=($filename.endsWith(".g.html"));
	if($filename.endsWith(".x.html"))
	{
		fs.unlinkSync($filename);
	}
	if($s||$t||$g)
	{
		const rename=$filename.replace(/(\.s\.html|\.t\.html|\.g\.html)$/,".html")
		let file_in=fs.readFileSync($filename, "utf-8");
		const title = tagin(file_in, "my-title") ?? "";
		let meta=`<meta charset="UTF-8">
		<meta name="viewport" content="width=device-width, initial-scale=1.0">
		<meta http-equiv="X-UA-Compatible" content="IE=edge" />
		<link rel="stylesheet" href="/style.css">
		<meta name="description" content="趣味プログラマー人間のホームページへ来てね">
		<title>趣味プログラマー人間-${title}</title>
		<link rel="alternate" type="application/rss+xml" title="趣味プログラマー人間のホームページ" href="https://syumi-programmer-ningen.pages.dev/now_rss.xml">
		<script defer type="module"	src="/script.js" ></script>
		<meta name="google-site-verification" content="2fzWMwnm6Ni3SjJIUfw2ibt1j-UMgQ5rXe8K-PoUBSU" />`;
		let header=`
			${header_site.replaceAll("PAGEPATH",rename).replaceAll("PAGENAME",title)}
			<div class="pankuzu">
				<a href="/index.html">
					趣味プログラマー人間
				</a>
				<span>
					/
				</span>
				<a href="/${rename}">
					${title}
				</a>
			</div>`;
		let footer=footer_site.replaceAll("VERSION",ver);
		if($t)
		{
			meta=`<meta charset="UTF-8">
		<meta name="viewport" content="width=device-width, initial-scale=1.0">
		<meta http-equiv="X-UA-Compatible" content="IE=edge" />
		<link rel="stylesheet" href="/style.css">

		<meta name="description" content="便利なToolがいっぱいだよ！！">
		<title>趣味プログラマー人間-tool-${title}</title>
		<link rel="alternate" type="application/rss+xml" title="趣味プログラマー人間のホームページ" href="https://syumi-programmer-ningen.pages.dev/now_rss.xml">
		<script defer type="module"	src="/tool/script.js" ></script>`;
		header=`
			${header_tool.replaceAll("PAGEPATH",rename.split("/")[1]).replaceAll("PAGENAME",title)}
			<div class="pankuzu">
				<a href="/index.html">
					趣味プログラマー人間
				</a>
				<span>
					 /
				</span>
				<a href="/tool/index.html">
					Tool
				</a>
				<span>
					 /
				</span>
				<a href="/${rename}">
					${title}
				</a>
			</div>`;
			footer=footer_all;
		}
		else if($g)
		{
			meta=`<meta charset="UTF-8">
		<meta name="viewport" content="width=device-width, initial-scale=1.0">
		<meta http-equiv="X-UA-Compatible" content="IE=edge" />
		<link rel="stylesheet" href="/style.css">

		<meta name="description" content="面白いとゲームだと思うよ">
		<title>趣味プログラマー人間-Games-${title}</title>
		<link rel="alternate" type="application/rss+xml" title="趣味プログラマー人間のホームページ" href="https://syumi-programmer-ningen.pages.dev/now_rss.xml">
		<script defer type="module"	src="/games/script.js" ></script>`;
		header=`
			${header_games.replaceAll("PAGEPATH",rename.split("/")[1]).replaceAll("PAGENAME",title)}
			<div class="pankuzu">
				<a href="/index.html">
					趣味プログラマー人間
				</a>
				<span>
					 /
				</span>
				<a href="/games/index.html">
					Games
				</a>
				<span>
					 /
				</span>
				<a href="/${rename}">
					${title}
				</a>
			</div>`;
			footer=footer_all;
		}
		fs.writeFileSync(rename,
		//console.log(
`<!DOCTYPE html>
<html lang="ja">
	<head id="head_div">
${meta}
	</head>
	<body id="body">
		${nav}
		<div onclick="sites()" class="sites">
		<header>
		${header}
		</header>
		<main>`+
		file_in.replace(/<my-title>(.*?)<\/my-title>/s,"\n")
		+`</main><footer>
${footer}
</footer>
</div>
</body>
</html>`
,"utf-8");
fs.unlinkSync($filename);
	}
}
function tagin(i,x)
{
	const regex = new RegExp(`<${x}>(.*?)</${x}>`, "s");
	return i.match(regex)?.[1]??null;
}