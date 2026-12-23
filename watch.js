const chokidar = require("chokidar");
const { exec } = require("child_process");
const path = require("path");

const watcher = chokidar.watch(".", {
    ignored: (filePath) => {
        const normalized = filePath.replace(/\\/g, "/");

        return (
            normalized.endsWith(".js") ||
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

/**
 * コマンドを実行する
 * @param {string} command
 * @returns {Promise<void>}
 */
function execute(command) {
    return new Promise((resolve, reject) => {
        exec(command, {
            cwd: process.cwd(),
            windowsHide: true
        }, (error, stdout, stderr) => {
            if (stdout) process.stdout.write(stdout);
            if (stderr) process.stderr.write(stderr);

            if (error) {
                reject(error);
                return;
            }

            resolve();
        });
    });
}

/**
 * Node.js処理を実行する
 */
async function runNode() {
    if (running) {
        pending = true;
        return;
    }

    running = true;

    do {
        pending = false;

        console.log("\nNode.jsを実行します");

        try {
            // PowerShellスクリプト
            await execute("powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\\tscp.ps1");

            // HTML生成処理
            await execute("node pagecreate.js");

            console.log("処理が完了しました");
        } catch (error) {
            console.error("実行エラー:", error.message);
        }

    } while (pending);

    running = false;
}

/**
 * ファイル変更監視
 */
watcher.on("all", (event, filePath) => {
    console.log(`[${event}] ${filePath}`);

    clearTimeout(timer);
    timer = setTimeout(runNode, 300);
});

/**
 * エラー処理
 */
watcher.on("error", (error) => {
    console.error("監視エラー:", error);
});

process.on("SIGINT", async () => {
    console.log("\n監視を終了します");

    clearTimeout(timer);
    await watcher.close();

    process.exit(0);
});

console.log("全ファイルの監視を開始しました");