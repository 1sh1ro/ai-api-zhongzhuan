import fs from "node:fs";
import path from "node:path";
function readJSON(root, relative) {
  return JSON.parse(fs.readFileSync(path.join(root, relative), "utf8"));
}

export function buildPopularPage(ctx) {
  const { root, BASE, LASTMOD, sites, siteById, stationScores, siteLink, hasAffLink, shell, esc, formatDate, registrationMonth, registrationsByMonth } = ctx;
  const month = registrationMonth;
  const monthMap = registrationsByMonth || new Map();

  const rows = sites.map((site) => {
    const item = monthMap.get(site.id);
    const hasCount = Boolean(item) && Number.isFinite(item.registrations);
    return {
      stationId: site.id,
      name: site.name || site.id,
      hasCount,
      count: hasCount ? item.registrations : null,
      updated: hasCount ? item.updated || "" : "",
      qualified: hasCount,
    };
  });
  rows.sort((a, b) => {
    if (a.qualified !== b.qualified) return a.qualified ? -1 : 1;
    if (a.count !== b.count) return b.count - a.count;
    return a.name.localeCompare(b.name, "zh");
  });
  let rank = 0;
  for (const row of rows) {
    if (row.qualified) {
      rank += 1;
      row.rank = rank;
    }
  }
  const ranked = rows.filter((row) => row.qualified);

  const table = `<div class="table-wrap"><table class="rank-table is-simple"><thead><tr><th class="col-rank">#</th><th>站点</th><th class="col-num">本月注册量</th></tr></thead><tbody>
${rows
  .map((row) => {
    const site = siteById.get(row.stationId);
    const aff = hasAffLink(site) && site.id !== "teamorouter" ? '<span class="aff-badge">推广</span>' : "";
    const value = row.hasCount ? String(row.count) : "待更新";
    const rankCell = row.qualified ? String(row.rank).padStart(2, "0") : "—";
    return `<tr>
      <td class="col-rank">${rankCell}</td>
      <td><a class="station-name" href="../stations/${esc(row.stationId)}.html">${esc(row.name)}</a>${aff}</td>
      <td class="col-num">${value}</td>
    </tr>`;
  })
  .join("\n")}
      </tbody></table></div>`;

  const emptyNote = ranked.length
    ? ""
    : `<p class="table-note">本月还没有登记注册量，有数据后会自动上榜。</p>`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "AI API 中转站人气榜",
      url: `${BASE}/popular/`,
      dateModified: LASTMOD,
      description: "按通过本站注册的人数排序的中转站人气榜，排名不可付费提升。",
      isPartOf: { "@type": "WebSite", name: "AI API 比价雷达", url: `${BASE}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "人气榜怎么算？",
          acceptedAnswer: { "@type": "Answer", text: "按通过本站注册的人数排序；排名不可以付费提升。" },
        },
        {
          "@type": "Question",
          name: "人气榜可以付费提升吗？",
          acceptedAnswer: { "@type": "Answer", text: "不可以。带推广参数的链接会标明「推广」，但不加分、不减分。" },
        },
        {
          "@type": "Question",
          name: "为什么现在没有站点名次？",
          acceptedAnswer: { "@type": "Answer", text: "本月还没有登记注册量，有数据后会自动上榜。排名不可以付费提升。" },
        },
      ],
    },
  ];
  if (ranked.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${month} 中转站人气榜`,
      url: `${BASE}/popular/`,
      numberOfItems: ranked.length,
      itemListElement: ranked.map((row, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: row.name,
        url: `${BASE}/stations/${row.stationId}.html`,
      })),
    });
  }

  const body = `        <section class="hero">
          <p class="eyebrow">POPULARITY</p>
          <h1>AI API 中转站人气榜</h1>
          <p class="lede">按通过本站注册的人数排序；排名不可付费提升。<a href="../docs/popularity.md">人气榜说明</a></p>
        </section>
        <section class="panel" id="month-rank">
          <div class="panel-head"><div><p class="kicker">THIS MONTH</p><h2>本月人气</h2></div></div>
          ${emptyNote}
          ${table}
        </section>`;

  fs.mkdirSync(path.join(root, "popular"), { recursive: true });
  fs.writeFileSync(
    path.join(root, "popular/index.html"),
    shell({
      title: "AI API 中转站人气榜",
      description: "按通过本站注册的人数排列中转站人气。排名不可付费提升；注册量不等于服务稳定性。",
      canonical: `${BASE}/popular/`,
      body,
      jsonLd,
      prefix: "../",
      breadcrumbs: [
        { name: "首页", href: "../index.html", url: `${BASE}/` },
        { name: "人气榜", href: "./index.html", url: `${BASE}/popular/` },
      ],
    }),
  );

  return { ranked };
}

export function buildTopicPages(ctx) {
  const { root, BASE, LASTMOD, sites, siteById, rows, comparableRows, models, modelById, modelSlug, formatMultiplier, formatCny, formatDate, shell, esc, offerTable, groupRisk, config } = ctx;
  const topics = readJSON(root, "data/topics.json").topics;
  const comparable = comparableRows(rows);

  function familyRows(family) {
    return rows.filter((row) => (modelById.get(row.modelId)?.family || "") === family);
  }

  function bestByStation(list) {
    const map = new Map();
    for (const row of list) {
      if (!row.comparable) continue;
      const current = map.get(row.stationId);
      if (!current || row.effectiveBlended < current.effectiveBlended) map.set(row.stationId, row);
    }
    return [...map.values()].sort((a, b) => a.effectiveBlended - b.effectiveBlended);
  }

  function modelLeaders(family) {
    const familyModels = models.filter((model) => model.family === family);
    return familyModels
      .map((model) => {
        const list = comparable.filter((row) => row.modelId === model.id);
        const byStation = new Map();
        for (const row of list) {
          const current = byStation.get(row.stationId);
          if (!current || row.effectiveBlended < current.effectiveBlended) byStation.set(row.stationId, row);
        }
        const ranked = [...byStation.values()].sort((a, b) => a.effectiveBlended - b.effectiveBlended);
        return ranked[0] ? { model, best: ranked[0], count: ranked.length } : { model, best: null, count: 0 };
      })
      .filter((item) => item.model.official);
  }

  fs.mkdirSync(path.join(root, "topics"), { recursive: true });
  const generated = [];

  for (const topic of topics) {
    const family = topic.family;
    const topicRows = family ? familyRows(family) : [];
    const leaders = family ? modelLeaders(family) : [];
    const freeRows = topicRows.filter((row) => row.pricingMode === "free" || row.basis === "free");
    const riskRows = topicRows.filter((row) => groupRisk(row.groupName, row.note));
    const benefitSites = sites.filter((site) => (site.tags || []).some((tag) => tag === "public-benefit" || tag === "free-api"));

    let tables = "";
    if (topic.focus === "public-benefit") {
      tables += `<div class="table-wrap"><table class="rank-table"><thead><tr><th>站点</th><th>状态</th><th>标签</th><th>核验</th></tr></thead><tbody>
${benefitSites
  .map((site) => {
    const status = { "registration-page-reachable": "注册页可达", "manual-verification-required": "需要人工核验", degraded: "服务降级", "automated-access-blocked": "自动访问受阻" }[site.status] || site.status;
    const tags = (site.tags || []).filter((tag) => tag === "public-benefit" || tag === "free-api" || tag === "free-image").join("、") || "—";
    return `<tr><td><a class="station-name" href="../stations/${esc(site.id)}.html">${esc(site.name)}</a></td><td>${esc(status)}</td><td>${esc(tags)}</td><td class="date-cell">${formatDate(site.verifiedAt)}</td></tr>`;
  })
  .join("\n")}
        </tbody></table></div>`;
    } else {
      if (topic.focus === "free") {
        tables += `<h2>免费额度</h2>`;
        tables += freeRows.length
          ? offerTable(freeRows, { showStation: true, showModel: true })
          : `<p class="table-note">目录里目前没有口径写明的「${esc(family)} 免费额度」报价。下面只列出可比较的按量价格，避免把付费条目说成免费。</p>`;
        if (family === "gemini" || topic.slug === "gemini-api-mianfei") {
          tables += `<h2>带公益或免费标签的站点</h2>
          <div class="table-wrap"><table class="rank-table"><thead><tr><th>站点</th><th>状态</th><th>核验</th></tr></thead><tbody>
${benefitSites
  .map((site) => {
    const status = { "registration-page-reachable": "注册页可达", "manual-verification-required": "需要人工核验", degraded: "服务降级", "automated-access-blocked": "自动访问受阻" }[site.status] || site.status;
    return `<tr><td><a class="station-name" href="../stations/${esc(site.id)}.html">${esc(site.name)}</a></td><td>${esc(status)}</td><td class="date-cell">${formatDate(site.verifiedAt)}</td></tr>`;
  })
  .join("\n")}
          </tbody></table></div>`;
        }
      }
      if (leaders.length) {
        tables += `<h2>${esc(family === "claude" ? "Claude" : family === "gpt" ? "GPT" : family === "gemini" ? "Gemini" : family === "deepseek" ? "DeepSeek" : family)} 各型号当前最低可比价</h2>
        <div class="table-wrap"><table class="rank-table"><thead><tr><th>模型</th><th class="col-num">官方输入 ¥/M</th><th class="col-num">官方输出 ¥/M</th><th>最低站点</th><th class="col-num">综合倍率</th><th class="col-num">可比站点</th></tr></thead><tbody>
${leaders
  .map(({ model, best, count }) => {
    const rate = model.official ? (model.official.currency === "CNY" ? 1 : config.fxCnyPerUsd) : 1;
    const risk = best ? groupRisk(best.groupName, best.note) : null;
    const riskMark = risk ? `<span class="risk-badge risk-${esc(risk.level)}">${esc(risk.label)}</span>` : "";
    return `<tr><td><a class="station-name" href="../models/${esc(modelSlug(model.id))}.html">${esc(model.displayName)}</a></td><td class="col-num">${model.official ? formatCny(model.official.inputPer1M * rate) : "—"}</td><td class="col-num">${model.official ? formatCny(model.official.outputPer1M * rate) : "—"}</td><td>${best ? `<a class="station-name" href="../stations/${esc(best.stationId)}.html">${esc(siteById.get(best.stationId)?.name || best.stationId)}</a>${riskMark}` : "—"}</td><td class="col-num">${best ? formatMultiplier(best.effectiveBlended) : "—"}</td><td class="col-num">${count || "—"}</td></tr>`;
  })
  .join("\n")}
        </tbody></table></div>`;
      }
      const comparableTopic = topicRows.filter((row) => row.comparable).sort((a, b) => a.effectiveBlended - b.effectiveBlended);
      const preview = (topic.focus === "cheap" ? comparableTopic.slice(0, 20) : comparableTopic.slice(0, 24));
      if (preview.length) {
        tables += `<h2>可比较的报价明细${comparableTopic.length > preview.length ? `（先列出 ${preview.length} 条最低价）` : ""}</h2>`;
        tables += offerTable(preview, { showStation: true, showModel: true });
        if (family) tables += `<p class="table-note">完整系列表见 <a href="../families/${esc(family)}.html">${esc(family)} 系列页</a>。</p>`;
      }
      if (riskRows.length && topic.family === "claude") {
        tables += `<h2>分组名含 Kiro、逆向、号池或 CC Max 的条目</h2>`;
        tables += offerTable(riskRows, { showStation: true, showModel: true });
        tables += `<p class="table-note">这些标注只根据分组名称，未做实际调用验真。</p>`;
      }
    }

    const faqs = topic.faqs
      .map(
        (item, index) => `        <div class="topic-faq">
          <h2 id="q${index + 1}">${esc(item.q)}</h2>
          <p>${esc(item.a)}</p>
        </div>`,
      )
      .join("\n");

    const intro = topic.intro.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("\n");

    const body = `        <section class="hero">
          <p class="eyebrow">TOPIC · ${esc(topic.query)}</p>
          <h1>${esc(topic.h1)}</h1>
          <p class="lede">${esc(topic.description)}</p>
          <p class="hero-note">价格会变动，请看各条报价上的核验日期。</p>
        </section>
        <article class="panel guide">
          ${intro}
          ${tables}
          <h2>常见问题</h2>
${faqs}
          <p class="table-note"><a href="../guides/what-is-api-relay.html">中转站是什么</a> · <a href="../guides/verify-relay-price.html">怎么核验价格</a> · <a href="../guides/free-relay-risks.html">免费和公益站风险</a> · <a href="../method.html">收录与排序方法</a> · <a href="./index.html">全部专题</a></p>
        </article>`;

    const jsonLd = [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: topic.h1,
        description: topic.description,
        dateModified: LASTMOD,
        datePublished: "2026-11-11",
        author: { "@type": "Organization", name: "AI API 比价雷达" },
        mainEntityOfPage: `${BASE}/topics/${topic.slug}.html`,
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: topic.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ];

    fs.writeFileSync(
      path.join(root, "topics", `${topic.slug}.html`),
      shell({
        title: `${topic.title} · AI API 比价雷达`,
        description: topic.description,
        canonical: `${BASE}/topics/${topic.slug}.html`,
        body,
        jsonLd,
        prefix: "../",
        breadcrumbs: [
          { name: "首页", href: "../index.html", url: `${BASE}/` },
          { name: "专题", href: "./index.html", url: `${BASE}/topics/` },
          { name: topic.query, href: `./${topic.slug}.html`, url: `${BASE}/topics/${topic.slug}.html` },
        ],
      }),
    );
    generated.push(topic);
  }

  const indexBody = `        <section class="hero">
          <p class="eyebrow">TOPICS</p>
          <h1>按常见问题看中转站比价</h1>
          <p class="lede">针对「Claude API 中转」「便宜 Claude API」「DeepSeek API 免费」等常见问题，用同一套已经核对过的报价来回答。</p>
        </section>
        <section class="panel">
          <div class="table-wrap"><table class="rank-table"><thead><tr><th>专题</th><th>对应问题</th><th>更新</th></tr></thead><tbody>
${generated
  .map((topic) => `<tr><td><a class="station-name" href="./${esc(topic.slug)}.html">${esc(topic.h1)}</a></td><td>${esc(topic.query)}</td><td class="date-cell">${esc(LASTMOD)}</td></tr>`)
  .join("\n")}
          </tbody></table></div>
        </section>`;

  fs.writeFileSync(
    path.join(root, "topics/index.html"),
    shell({
      title: "中转站比价专题：Claude / GPT / Gemini / DeepSeek / 公益站 · AI API 比价雷达",
      description: "按常见搜索问题整理的中转站比价专题，包括 Claude API 中转、便宜 Claude API、DeepSeek 与 Gemini 免费额度，以及公益站名单。",
      canonical: `${BASE}/topics/`,
      body: indexBody,
      jsonLd: { "@context": "https://schema.org", "@type": "CollectionPage", name: "中转站比价专题", url: `${BASE}/topics/`, dateModified: LASTMOD },
      prefix: "../",
      breadcrumbs: [
        { name: "首页", href: "../index.html", url: `${BASE}/` },
        { name: "专题", href: "./index.html", url: `${BASE}/topics/` },
      ],
    }),
  );

  return generated;
}

export function buildSkillPage(ctx) {
  const { root, BASE, LASTMOD, shell, esc } = ctx;
  const install = "npx skills add 1sh1ro/ai-api-zhongzhuan --skill relay-finder";
  const prompts = [
    "我主要用 Claude Code 写代码，预算每月 50 元，帮我找 3 个便宜的中转站。",
    "有没有支持支付宝、能生图、综合倍率低于 0.2 的中转站？",
    "给 Codex 找个便宜稳定的站，不要 Kiro、逆向或号池分组。",
  ];

  const body = `        <section class="hero">
          <p class="eyebrow">SKILL</p>
          <h1>让 AI 按你的需求选<em>中转站</em></h1>
          <p class="lede">装一个技能，之后直接说“我要用 Claude Code 写代码，预算 50 元”，AI 会读取本站的报价数据，按模型、倍率和风险偏好给出候选，并标出核验日期。</p>
          <p><a class="button button-primary" href="https://github.com/1sh1ro/ai-api-zhongzhuan/tree/main/skills/relay-finder" target="_blank" rel="noopener">查看技能源码 ↗</a></p>
        </section>
        <section class="panel">
          <div class="panel-head"><div><p class="kicker">INSTALL</p><h2>一句话安装</h2></div>
          <p class="panel-desc">需要 Node.js 18 以上；支持 Claude Code、Codex、Cursor 等能读取 skills 的客户端。</p></div>
          <pre style="overflow-x:auto;padding:12px 14px;background:#0f172a;color:#e2e8f0;border-radius:10px;font-size:14px"><code id="install-command">${esc(install)}</code></pre>
          <p><button class="button" type="button" id="copy-install" data-copy="${esc(install)}">复制安装命令</button></p>
          <p class="table-note">也可以把这句话直接发给 AI：“安装技能 ${esc(install)}”。</p>
        </section>
        <section class="panel">
          <div class="panel-head"><div><p class="kicker">USAGE</p><h2>安装后怎么问</h2></div>
          <p class="panel-desc">把需求说清楚就行，模型、预算、支付方式、是否接受逆向分组可以分开说。</p></div>
          <ul>
${prompts.map((prompt) => `            <li>${esc(prompt)}</li>`).join("\n")}
          </ul>
          <p>技能会先用 <code>--family</code> 或 <code>--model</code> 过滤，再按综合倍率排序，默认只展示口径统一的报价，并把 Kiro、逆向、号池、CC Max 这些风险标记单独标出来。</p>
        </section>
        <section class="panel">
          <div class="panel-head"><div><p class="kicker">DATA</p><h2>它读的是什么数据</h2></div>
          <p class="panel-desc">技能不调用任何模型接口，只读取本站构建时生成的公开数据文件。</p></div>
          <p>数据文件：<a href="../data/finder.json">data/finder.json</a>，包含站点、模型和已经折算好的综合倍率，构建日期 ${esc(LASTMOD)}。报价来源、核验日期和计算口径见 <a href="../method.html">方法与评分规则</a>。</p>
          <p>数据里暂时没有支付方式和协议字段，技能会提示到站点页确认，不会替站点编造。推荐结果不按推广收益排序，带推广参数的入口在站点页单独标注。</p>
        </section>
        <section class="panel">
          <div class="panel-head"><div><p class="kicker">LIMITS</p><h2>边界</h2></div></div>
          <p>本站不做真实 API 调用验真，报价会过期，正式业务请以站点实时价格和条款为准。技能只负责筛选和解释，不保证任何第三方服务的稳定性。</p>
        </section>
        <script>
          (function () {
            var button = document.getElementById("copy-install");
            if (!button) return;
            button.addEventListener("click", function () {
              var command = button.getAttribute("data-copy") || "";
              var done = function () {
                button.textContent = "已复制";
                setTimeout(function () { button.textContent = "复制安装命令"; }, 2000);
              };
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(command).then(done, done);
              } else {
                var area = document.createElement("textarea");
                area.value = command;
                document.body.appendChild(area);
                area.select();
                try { document.execCommand("copy"); } catch (error) { /* 忽略复制失败 */ }
                document.body.removeChild(area);
                done();
              }
            });
          })();
        </script>`;

  fs.mkdirSync(path.join(root, "skill"), { recursive: true });
  fs.writeFileSync(
    path.join(root, "skill/index.html"),
    shell({
      title: "中转站选择技能：让 AI 按需求找中转站 · AI API 比价雷达",
      description: "安装 relay-finder 技能后，用一句话描述模型、预算和风险偏好，AI 读取本站公开报价数据给出中转站候选与核验日期。",
      canonical: `${BASE}/skill/`,
      body,
      jsonLd: { "@context": "https://schema.org", "@type": "WebPage", name: "中转站选择技能", url: `${BASE}/skill/`, dateModified: LASTMOD, description: "用一句话描述需求，让 AI 从本站报价数据里筛选中转站。" },
      prefix: "../",
      breadcrumbs: [
        { name: "首页", href: "../index.html", url: `${BASE}/` },
        { name: "选站技能", href: "./index.html", url: `${BASE}/skill/` },
      ],
    }),
  );
}

