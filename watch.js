const chokidar = require("chokidar");
const { exec } = require("child_process");

const watcher = chokidar.watch(".", {
ignored: (filePath) => {
    const normalized = filePath.replace(/\\/g, "/");

    return (
        normalized.includes("/.git/") ||
        normalized.includes("/node_modules/") ||
        normalized.endsWith(".x.html") ||
        (
            normalized.endsWith(".html") &&
            !/\.(s|t|g)\.html$/.test(normalized)
        )
    );
},
    ignoreInitial: true,
    persistent: true,
    awaitWriteFinish: {
        stabilityThreshold: 300,
        pollInterval: 100
    }
});

let running = false;
let pending = false;
let timer = null;

function runNode() {
    if (running) {
        pending = true;
        return;
    }

    running = true;
    console.log("\nNode.jsを実行します");

    exec(".\\tscp.ps1", (error, stdout, stderr) => {
        if (stdout) console.log(stdout);
        if (stderr) console.error(stderr);

        if (error) {
            console.error("実行エラー:", error.message);
        }

        running = false;

        if (pending) {
            pending = false;
            runNode();
        }
    });
	  exec("node pagecreate.js", (error, stdout, stderr) => {
        if (stdout) console.log(stdout);
        if (stderr) console.error(stderr);

        if (error) {
            console.error("実行エラー:", error.message);
        }

        running = false;

        if (pending) {
            pending = false;
            runNode();
        }
    });
}

watcher.on("all", (event, filePath) => {
    console.log(`[${event}] ${filePath}`);

    clearTimeout(timer);
    timer = setTimeout(runNode, 300);
});

console.log("全ファイルの監視を開始しました");