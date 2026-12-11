const CACHE_NAME = "Diamond_Clicker-2.6.2";
const BASE = "/Diamond_Clicker/";

const CORE_URLS = [
	BASE + "index.html",
	BASE + "Script.js",
	BASE + "style.css",
	BASE + "tensei.html",
	BASE + "Tensei_Script.js",
	BASE + "img/daiya.webp",
	BASE + "tn_item.json",
	BASE + "sh_item.json",
	BASE + "allfile.js"
];

const AUDIO_URLS = [
	BASE + "no_view/Mp_Mu_0001",
	BASE + "no_view/Mp_Mu_0002",
	BASE + "no_view/Mp_Mu_0003",
	BASE + "no_view/Mp_Mu_Setting_001",
	BASE + "no_view/Mp_Mu_Setting_002"
];

const OPTIONAL_URLS = [
	"/img/exp.svg",
	BASE,
	...AUDIO_URLS,
	BASE + "img/Ai.webp",
	BASE + "img/back.webp",
	BASE + "img/Byou_Makimono.webp",
	BASE + "img/CkPlas.webp",
	BASE + "img/doriru.webp",
	BASE + "img/erabutsu.webp",
	BASE + "img/gatya.webp",
	BASE + "img/inbouron.webp",
	BASE + "img/js.webp",
	BASE + "img/kodai.webp",
	BASE + "img/kojou.webp",
	BASE + "img/Mahou.webp",
	BASE + "img/masin.webp",
	BASE + "img/robot_daiya.webp",
	BASE + "img/robot.webp",
	BASE + "img/samune_phone.avif",
	BASE + "img/samune.webp",
	BASE + "img/suisou.webp",
	BASE + "img/syukyo.webp",
	BASE + "img/thuruhashi.webp",
	BASE + "img/torakku.webp"
];

function isAudioURL(url) {
	return url.origin === self.location.origin &&
		AUDIO_URLS.some(path =>
			url.pathname === path
		);
}

// Range リクエストに対応するレスポンスを作成
async function makeRangeResponse(response, rangeHeader) {
	const blob = await response.blob();
	const size = blob.size;
	const headers = new Headers(response.headers);

	headers.set("Accept-Ranges", "bytes");

	if (!rangeHeader) {
		headers.set("Content-Length", String(size));

		return new Response(blob, {
			status: 200,
			headers
		});
	}

	// 単一の bytes 範囲に対応
	const match = /^bytes=(\d*)-(\d*)$/.exec(
		rangeHeader.trim()
	);

	if (!match || (!match[1] && !match[2]) || size === 0) {
		return new Response(null, {
			status: 416,
			headers: {
				"Content-Range": `bytes */${size}`,
				"Accept-Ranges": "bytes"
			}
		});
	}

	let start;
	let end;

	if (match[1] === "") {
		// 末尾から指定バイト数
		const suffixLength = Number(match[2]);

		if (suffixLength <= 0) {
			return new Response(null, {
				status: 416,
				headers: {
					"Content-Range": `bytes */${size}`
				}
			});
		}

		start = Math.max(0, size - suffixLength);
		end = size - 1;
	} else {
		start = Number(match[1]);
		end = match[2] === ""
			? size - 1
			: Number(match[2]);

		end = Math.min(end, size - 1);
	}

	if (
		!Number.isSafeInteger(start) ||
		!Number.isSafeInteger(end) ||
		start < 0 ||
		start >= size ||
		end < start
	) {
		return new Response(null, {
			status: 416,
			headers: {
				"Content-Range": `bytes */${size}`,
				"Accept-Ranges": "bytes"
			}
		});
	}

	const partialBlob = blob.slice(start, end + 1);

	headers.set(
		"Content-Range",
		`bytes ${start}-${end}/${size}`
	);
	headers.set(
		"Content-Length",
		String(partialBlob.size)
	);

	return new Response(partialBlob, {
		status: 206,
		headers
	});
}

// 音声ファイル全体を取得して保存
async function getFullAudio(url, cache) {
	const response = await fetch(
		new Request(url.href, {
			method: "GET",
			cache: "reload"
		})
	);

	// 部分レスポンスやエラーは全体キャッシュに保存しない
	if (response.status !== 200) {
		throw new Error(
			`音声全体の取得に失敗: HTTP ${response.status}`
		);
	}

	await cache.put(url.href, response.clone());

	return response;
}

// インストール
self.addEventListener("install", event => {
	event.waitUntil((async () => {
		const cache = await caches.open(CACHE_NAME);

		try {
			await cache.addAll(CORE_URLS);
		} catch (error) {
			await caches.delete(CACHE_NAME);
			throw error;
		}

		await Promise.all(
			OPTIONAL_URLS.map(async path => {
				try {
					const url = new URL(
						path,
						self.location.origin
					);

					if (isAudioURL(url)) {
						await getFullAudio(url, cache);
						return;
					}

					const response = await fetch(url.href);

					if (!response.ok) {
						console.warn(
							"任意ファイルの取得に失敗:",
							path,
							response.status
						);
						return;
					}

					await cache.put(url.href, response);
				} catch (error) {
					console.warn(
						"任意ファイルをキャッシュできません:",
						path,
						error
					);
				}
			})
		);

		await self.skipWaiting();
	})());
});

// 有効化：古いキャッシュを削除
self.addEventListener("activate", event => {
	event.waitUntil((async () => {
		const keys = await caches.keys();

		await Promise.all(
			keys
				.filter(key =>
					key.startsWith("Diamond_Clicker-") &&
					key !== CACHE_NAME
				)
				.map(key => caches.delete(key))
		);

		await self.clients.claim();
	})());
});

// 通信処理
self.addEventListener("fetch", event => {
	const request = event.request;
	const url = new URL(request.url);

	if (
		request.method !== "GET" ||
		url.origin !== self.location.origin ||
		(
			!url.pathname.startsWith(BASE) &&
			url.pathname !== "/img/exp.svg"
		)
	) {
		return;
	}

	if (url.pathname.endsWith("/test.html")) {
		event.respondWith(new Response(
			"Service Workerからのレスポンス",
			{
				headers: {
					"Content-Type": "text/plain; charset=utf-8"
				}
			}
		));
		return;
	}

	// 音声は全体をキャッシュし、Range 要求には部分データを返す
	if (isAudioURL(url)) {
		event.respondWith((async () => {
			const cache = await caches.open(CACHE_NAME);
			let fullResponse = await cache.match(url.href);

			if (!fullResponse) {
				try {
					fullResponse = await getFullAudio(url, cache);
				} catch (error) {
					console.warn(
						"音声ファイルを取得できません:",
						url.href,
						error
					);

					// キャッシュできない場合も、通常の通信を試す
					try {
						return await fetch(request);
					} catch {
						return new Response(
							"音声ファイルを取得できません。オンラインで再試行してください。",
							{
								status: 503,
								headers: {
									"Content-Type":
										"text/plain; charset=utf-8"
								}
							}
						);
					}
				}
			}

			return makeRangeResponse(
				fullResponse,
				request.headers.get("Range")
			);
		})());

		return;
	}

	// その他のファイルはネットワーク優先
	event.respondWith((async () => {
		const cache = await caches.open(CACHE_NAME);

		try {
			const response = await fetch(request);

			if (!response.ok) {
				return await cache.match(request) || response;
			}

			try {
				await cache.put(request, response.clone());
			} catch (error) {
				console.warn(
					"キャッシュ保存に失敗:",
					request.url,
					error
				);
			}

			return response;
		} catch {
			const cached = await cache.match(request);

			if (cached) {
				return cached;
			}

			if (request.mode === "navigate") {
				const page =
					await cache.match(BASE) ||
					await cache.match(BASE + "index.html");

				if (page) {
					return page;
				}
			}

			return new Response(
				"オフラインです。このファイルはキャッシュされていません。",
				{
					status: 503,
					headers: {
						"Content-Type":
							"text/plain; charset=utf-8"
					}
				}
			);
		}
	})());
});