// 中转站选站脚本：读取 AI API 比价雷达的 finder.json，按需求筛选并排序。
// 用法：node find.mjs --family claude --max-ratio 0.2 --limit 3
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const DEFAULT_DATA_URL = process.env.RELAY_FINDER_DATA || "https://ai.xulas.fun/data/finder.json";
const FALLBACK_DATA_URL = "https://raw.githubusercontent.com/1sh1ro/ai-api-zhongzhuan/main/data/finder.json";
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const CACHE_VERSION = 2;

function parseArgs(argv) {
  const options = {
    risk: "exclude",
    limit: 5,
    json: false,
    all: false,
    refresh: false,
    help: false,
  };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    const next = () => {
      index += 1;
      if (index >= argv.length) {
        throw new Error(`参数 ${arg} 缺少取值`);
      }
      return argv[index];
    };
    switch (arg) {
      case "--data":
        options.data = next();
        break;
      case "--family":
        options.family = next().toLowerCase();
        break;
      case "--model":
        options.model = next();
        break;
      case "--max-ratio":
        options.maxRatio = Number(next());
        if (!Number.isFinite(options.maxRatio) || options.maxRatio <= 0) throw new Error("--max-ratio 需要大于 0 的数字");
        break;
      case "--min-score":
        options.minScore = Number(next());
        if (!Number.isFinite(options.minScore)) throw new Error("--min-score 需要数字");
        break;
      case "--risk":
        options.risk = next();
        if (!["allow", "warn", "exclude"].includes(options.risk)) throw new Error("--risk 只接受 allow、warn、exclude");
        break;
      case "--limit":
        options.limit = Math.max(1, Number(next()));
        if (!Number.isFinite(options.limit)) throw new Error("--limit 需要数字");
        break;
      case "--station":
        options.station = next();
        break;
      case "--list-models":
        options.listModels = true;
        break;
      case "--list-stations":
        options.listStations = true;
        break;
      case "--json":
        options.json = true;
        break;
      case "--all":
        options.all = true;
        break;
      case "--refresh":
        options.refresh = true;
        break;
      case "--help":
      case "-h":
        options.help = true;
        break;
      default:
        throw new Error(`未知参数 ${arg}`);
    }
  }
  return options;
}

function printHelp() {
  console.log(`中转站选站脚本

用法：
  node find.mjs --family claude --max-ratio 0.2 --limit 3
  node find.mjs --model sonnet --risk exclude
  node find.mjs --station znbcode
  node find.mjs --list-models
  node find.mjs --json --family gpt

参数：
  --data <路径或 URL>   指定 finder.json，默认读取 ${DEFAULT_DATA_URL}
  --family <家族>       gpt、claude、grok、gemini、deepseek、glm、kimi、image
  --model <关键词>      按模型 id 或显示名做包含匹配
  --max-ratio <倍率>    只保留综合倍率不高于该值的报价
  --min-score <分数>    只保留站点综合评分不低于该值的站点
  --risk <模式>         exclude 排除风险分组（默认）、warn 保留并标注、allow 全部保留
  --limit <条数>        返回条数，默认 5
  --station <站点 id>   查看单个站点的报价
  --list-models         列出数据里的模型
  --list-stations       列出数据里的站点
  --all                 包含口径未统一的报价
  --refresh             忽略缓存，重新下载数据
  --json                输出 JSON
`);
}

async function fetchJson(url) {
  if (typeof fetch !== "function") {
    throw new Error("当前 Node.js 不支持 fetch，请升级到 18 以上，或用 --data 指定本地文件");
  }
  const response = await fetch(url, { headers: { accept: "application/json" } });
  if (!response.ok) throw new Error(`下载数据失败：${url} 返回 ${response.status}`);
  return response.json();
}

async function loadData(options) {
  if (options.data) {
    if (/^https?:\/\//i.test(options.data)) return fetchJson(options.data);
    return JSON.parse(fs.readFileSync(path.resolve(options.data), "utf8"));
  }
  const cacheFile = path.join(os.tmpdir(), `relay-finder-cache-v${CACHE_VERSION}.json`);
  if (!options.refresh && fs.existsSync(cacheFile)) {
    try {
      const cached = JSON.parse(fs.readFileSync(cacheFile, "utf8"));
      if (Date.now() - cached.fetchedAt < CACHE_TTL_MS && cached.payload) return cached.payload;
    } catch (error) {
      // 缓存损坏时直接重新下载
    }
  }
  let payload;
  try {
    payload = await fetchJson(DEFAULT_DATA_URL);
  } catch (error) {
    payload = await fetchJson(FALLBACK_DATA_URL);
  }
  fs.writeFileSync(cacheFile, JSON.stringify({ fetchedAt: Date.now(), payload }));
  return payload;
}

function stationMap(payload) {
  return new Map(payload.stations.map((station) => [station.id, station]));
}

function hasReferral(url = "") {
  try {
    const parsed = new URL(url);
    return [...parsed.searchParams.keys()].some((key) => ["aff", "ref", "invite", "i"].includes(key.toLowerCase()));
  } catch (error) {
    return false;
  }
}

function isAffiliate(station) {
  if (!station) return false;
  if (station.affiliate === true) return true;
  return hasReferral(station.registrationUrl);
}

function formatRatio(value) {
  return typeof value === "number" ? `${value.toFixed(3)}x` : "—";
}

function formatMoney(value) {
  return typeof value === "number" ? `¥${value.toFixed(3)}` : "—";
}

function selectOffers(payload, options) {
  const scores = new Map(payload.stations.map((station) => [station.id, station.score]));
  let list = payload.offers.filter((offer) => typeof offer.ratio === "number");
  if (!options.all) list = list.filter((offer) => offer.comparable);
  if (options.family) list = list.filter((offer) => offer.family === options.family);
  if (options.model) {
    const query = options.model.toLowerCase();
    list = list.filter(
      (offer) => offer.modelId.toLowerCase().includes(query) || String(offer.modelName || "").toLowerCase().includes(query),
    );
  }
  if (options.maxRatio != null) list = list.filter((offer) => offer.ratio <= options.maxRatio);
  if (options.minScore != null) list = list.filter((offer) => (scores.get(offer.stationId) ?? 0) >= options.minScore);
  if (options.risk === "exclude") list = list.filter((offer) => !offer.risk);

  const best = new Map();
  const perStation = !options.model;
  for (const offer of list) {
    const key = perStation ? offer.stationId : `${offer.stationId}::${offer.modelId}`;
    const current = best.get(key);
    if (!current || offer.ratio < current.ratio) best.set(key, offer);
  }
  return [...best.values()].sort((a, b) => {
    if (a.ratio !== b.ratio) return a.ratio - b.ratio;
    const scoreA = scores.get(a.stationId) ?? 0;
    const scoreB = scores.get(b.stationId) ?? 0;
    if (scoreA !== scoreB) return scoreB - scoreA;
    return String(b.verifiedAt).localeCompare(String(a.verifiedAt));
  });
}

function describeQuery(options) {
  const parts = [];
  if (options.family) parts.push(`家族 ${options.family}`);
  if (options.model) parts.push(`模型包含「${options.model}」`);
  if (options.maxRatio != null) parts.push(`综合倍率 ≤ ${options.maxRatio}`);
  if (options.minScore != null) parts.push(`站点评分 ≥ ${options.minScore}`);
  if (options.risk === "exclude") parts.push("已排除风险分组");
  else if (options.risk === "warn") parts.push("风险分组保留并标注");
  if (options.all) parts.push("包含口径未统一的报价");
  if (options.family === "image") parts.push("按次计费");
  return parts.length ? parts.join("；") : "全部报价";
}

function isImageQuery(payload, options) {
  if (options.family === "image") return true;
  if (!options.model) return false;
  const query = options.model.toLowerCase();
  return payload.models.some(
    (model) => model.family === "image" && (model.id.toLowerCase().includes(query) || String(model.name || "").toLowerCase().includes(query)),
  );
}

function selectPerRequest(payload, options) {
  const scores = new Map(payload.stations.map((station) => [station.id, station.score]));
  let list = payload.offers.filter((offer) => typeof offer.perRequestCny === "number");
  if (options.model) {
    const query = options.model.toLowerCase();
    list = list.filter(
      (offer) => offer.modelId.toLowerCase().includes(query) || String(offer.modelName || "").toLowerCase().includes(query),
    );
  }
  if (options.minScore != null) list = list.filter((offer) => (scores.get(offer.stationId) ?? 0) >= options.minScore);
  if (options.risk === "exclude") list = list.filter((offer) => !offer.risk);

  const best = new Map();
  for (const offer of list) {
    const key = `${offer.stationId}::${offer.modelId}`;
    const current = best.get(key);
    if (!current || offer.perRequestCny < current.perRequestCny) best.set(key, offer);
  }
  return [...best.values()].sort((a, b) => {
    if (a.perRequestCny !== b.perRequestCny) return a.perRequestCny - b.perRequestCny;
    return (scores.get(b.stationId) ?? 0) - (scores.get(a.stationId) ?? 0);
  });
}

function warnIfStale(payload) {
  const builtAt = payload.builtAt ? new Date(`${payload.builtAt}T00:00:00+08:00`) : null;
  if (builtAt && Date.now() - builtAt.getTime() > 45 * 24 * 60 * 60 * 1000) {
    console.error(`提醒：数据构建于 ${payload.builtAt}，已经超过 45 天，价格可能变化。`);
  }
}

function renderMarkdown(payload, options, results) {
  const stations = stationMap(payload);
  const lines = [];
  lines.push(`数据构建 ${payload.builtAt || "未知"}，来源 ${payload.source || DEFAULT_DATA_URL}`);
  lines.push(`筛选条件：${describeQuery(options)}`);
  lines.push("");

  if (options.listModels) {
    lines.push("| 模型 | 家族 | 官方输入 ¥/M | 官方输出 ¥/M |");
    lines.push("| --- | --- | --- | --- |");
    for (const model of payload.models) {
      lines.push(`| ${model.name}（${model.id}） | ${model.family || "—"} | ${formatMoney(model.officialInputCny)} | ${formatMoney(model.officialOutputCny)} |`);
    }
    return lines.join("\n");
  }

  if (options.listStations) {
    lines.push("| 站点 | 评分 | 状态 | 核验 | 站点页 |");
    lines.push("| --- | --- | --- | --- | --- |");
    for (const station of [...payload.stations].sort((a, b) => (b.score ?? 0) - (a.score ?? 0))) {
      lines.push(`| ${station.name} | ${station.score ?? "—"} | ${station.status || "—"} | ${station.verifiedAt || "—"} | ${payload.source}stations/${station.id}.html |`);
    }
    return lines.join("\n");
  }

  if (results.length === 0) {
    lines.push("没有符合条件的报价。可以放宽 --max-ratio、换一个模型，或允许风险分组（--risk allow）。");
    return lines.join("\n");
  }

  lines.push("| # | 站点 | 模型 | 分组 | 综合倍率 | 输入 ¥/M | 输出 ¥/M | 核验 | 风险 |");
  lines.push("| --- | --- | --- | --- | --- | --- | --- | --- | --- |");
  results.forEach((offer, index) => {
    const station = stations.get(offer.stationId);
    const name = station ? station.name : offer.stationId;
    const risk = offer.risk ? offer.risk.label : "—";
    lines.push(
      `| ${index + 1} | [${name}](${payload.source}stations/${offer.stationId}.html) | ${offer.modelName} | ${offer.group} | ${formatRatio(offer.ratio)} | ${formatMoney(offer.inputCny)} | ${formatMoney(offer.outputCny)} | ${offer.verifiedAt || "—"} | ${risk} |`,
    );
  });
  lines.push("");
  lines.push("注册入口（带推广参数的已标注）：");
  for (const offer of results) {
    const station = stations.get(offer.stationId);
    if (!station) continue;
    const mark = isAffiliate(station) ? "（含推广参数）" : "";
    lines.push(`- ${station.name}${mark}：${station.registrationUrl}`);
  }
  lines.push("");
  lines.push("报价来自站点公开页面或接口，会过期；支付方式、协议、免费额度需到站点页确认。本站不做真实调用验真。");
  return lines.join("\n");
}

function renderPerRequest(payload, options, results) {
  const stations = stationMap(payload);
  const lines = [];
  lines.push(`数据构建 ${payload.builtAt || "未知"}，来源 ${payload.source || DEFAULT_DATA_URL}`);
  lines.push(`筛选条件：${describeQuery(options)}`);
  lines.push("");
  if (results.length === 0) {
    lines.push("没有符合条件按次计费的报价。可以去掉 --max-ratio，或换一个模型。");
    return lines.join("\n");
  }
  lines.push("| # | 站点 | 模型 | 分组 | 每次价格 | 核验 | 风险 |");
  lines.push("| --- | --- | --- | --- | --- | --- | --- |");
  results.forEach((offer, index) => {
    const station = stations.get(offer.stationId);
    const name = station ? station.name : offer.stationId;
    lines.push(
      `| ${index + 1} | [${name}](${payload.source}stations/${offer.stationId}.html) | ${offer.modelName} | ${offer.group} | ${formatMoney(offer.perRequestCny)}/次 | ${offer.verifiedAt || "—"} | ${offer.risk ? offer.risk.label : "—"} |`,
    );
  });
  lines.push("");
  lines.push("注册入口（带推广参数的已标注）：");
  for (const offer of results) {
    const station = stations.get(offer.stationId);
    if (!station) continue;
    const mark = isAffiliate(station) ? "（含推广参数）" : "";
    lines.push(`- ${station.name}${mark}：${station.registrationUrl}`);
  }
  lines.push("");
  lines.push("按次价格来自站点公开页面或接口，分辨率和分组限制需到站点页确认；本站不做真实调用验真。");
  return lines.join("\n");
}

function toJson(payload, options, results) {
  const stations = stationMap(payload);
  return {
    dataBuiltAt: payload.builtAt,
    dataSource: payload.source,
    query: describeQuery(options),
    results: results.map((offer) => {
      const station = stations.get(offer.stationId) || {};
      return {
        station: station.name || offer.stationId,
        stationPage: `${payload.source}stations/${offer.stationId}.html`,
        registrationUrl: station.registrationUrl || null,
        referral: isAffiliate(station),
        status: station.status || null,
        score: station.score ?? null,
        model: offer.modelName,
        modelId: offer.modelId,
        group: offer.group,
        ratio: offer.ratio,
        perRequestCny: offer.perRequestCny ?? null,
        inputCnyPer1M: offer.inputCny,
        outputCnyPer1M: offer.outputCny,
        verifiedAt: offer.verifiedAt,
        risk: offer.risk,
        note: offer.note,
      };
    }),
  };
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    printHelp();
    return;
  }
  const payload = await loadData(options);
  if (!payload || !Array.isArray(payload.offers)) {
    throw new Error("数据格式不正确，缺少 offers 数组");
  }

  if (options.station) {
    const station = payload.stations.find((item) => item.id === options.station || item.name === options.station);
    if (!station) throw new Error(`没有找到站点 ${options.station}`);
    const offers = payload.offers
      .filter((offer) => offer.stationId === station.id)
      .sort((a, b) => {
        const ratioA = a.ratio == null ? Number.POSITIVE_INFINITY : a.ratio;
        const ratioB = b.ratio == null ? Number.POSITIVE_INFINITY : b.ratio;
        if (ratioA !== ratioB) return ratioA - ratioB;
        return (a.perRequestCny ?? Number.POSITIVE_INFINITY) - (b.perRequestCny ?? Number.POSITIVE_INFINITY);
      });
    if (options.json) {
      console.log(JSON.stringify({ station, offers }, null, 2));
      return;
    }
    console.log(`${station.name}（${station.id}）`);
    console.log(`评分 ${station.score ?? "—"} · 状态 ${station.status || "—"} · 核验 ${station.verifiedAt || "—"}`);
    console.log(`站点页 ${payload.source}stations/${station.id}.html`);
    console.log(`注册入口 ${station.registrationUrl}${isAffiliate(station) ? "（含推广参数）" : ""}`);
    if (offers.length === 0) {
      console.log("该站暂无可比报价。");
      return;
    }
    console.log("");
    console.log("| 模型 | 分组 | 综合倍率 | 输入 ¥/M | 输出 ¥/M | 按次 ¥ | 核验 | 风险 |");
    console.log("| --- | --- | --- | --- | --- | --- | --- | --- |");
    for (const offer of offers) {
      console.log(
        `| ${offer.modelName} | ${offer.group} | ${formatRatio(offer.ratio)} | ${formatMoney(offer.inputCny)} | ${formatMoney(offer.outputCny)} | ${formatMoney(offer.perRequestCny)} | ${offer.verifiedAt || "—"} | ${offer.risk ? offer.risk.label : "—"} |`,
      );
    }
    return;
  }

  if (options.listModels || options.listStations) {
    console.log(renderMarkdown(payload, options, []));
    return;
  }

  if (isImageQuery(payload, options)) {
    const imageResults = selectPerRequest(payload, options).slice(0, options.limit);
    if (options.json) {
      console.log(JSON.stringify(toJson(payload, options, imageResults), null, 2));
      return;
    }
    console.log(renderPerRequest(payload, options, imageResults));
    warnIfStale(payload);
    return;
  }

  const results = selectOffers(payload, options).slice(0, options.limit);
  if (options.json) {
    console.log(JSON.stringify(toJson(payload, options, results), null, 2));
    return;
  }
  console.log(renderMarkdown(payload, options, results));
  warnIfStale(payload);
}

main().catch((error) => {
  console.error(`错误：${error.message}`);
  process.exitCode = 1;
});
