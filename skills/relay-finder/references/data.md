# finder.json 字段说明

构建脚本 `scripts/build-pages.mjs` 在每次生成站点时写出 `data/finder.json`，线上地址是 `https://ai.xulas.fun/data/finder.json`。

## 顶层

| 字段 | 说明 |
| --- | --- |
| `schemaVersion` | 数据结构版本，当前为 1 |
| `builtAt` | 构建日期，格式 YYYY-MM-DD |
| `source` | 站点根地址，拼接 `stations/<id>.html` 得到站点页 |
| `counts` | 站点、模型、报价的数量 |
| `stations` | 站点数组 |
| `models` | 官方基准模型数组 |
| `offers` | 已折算的报价数组，按综合倍率升序 |

## stations

| 字段 | 说明 |
| --- | --- |
| `id` | 站点标识，用于拼接站点页 |
| `name` | 站点名 |
| `homepage` | 官网 |
| `registrationUrl` | 注册入口，部分包含 aff、ref、invite 参数 |
| `status` | `registration-page-reachable`、`manual-verification-required`、`degraded`、`automated-access-blocked` |
| `tags` | 覆盖的模型与能力标签 |
| `verifiedAt` | 站点最近核验日期 |
| `score` | 综合评分，满分 100 |
| `grade` | 评分等级 A、B、C、D |

## models

| 字段 | 说明 |
| --- | --- |
| `id` | 模型标识，例如 `claude-sonnet-5-5` |
| `name` | 显示名 |
| `family` | `gpt`、`claude`、`grok`、`gemini`、`deepseek`、`glm`、`kimi`、`doubao`、`domestic`、`image` |
| `officialInputCny` | 官方输入价，人民币每百万 token |
| `officialOutputCny` | 官方输出价，人民币每百万 token |

## offers

| 字段 | 说明 |
| --- | --- |
| `stationId` | 对应 stations 的 id |
| `modelId` / `modelName` | 对应 models 的 id 与显示名 |
| `family` | 模型家族 |
| `group` | 站内分组名 |
| `ratio` | 综合倍率，等于站点单价除以官方价；0.1x 表示官方价一折；按次计费的报价没有该字段 |
| `perRequestCny` | 按次计费的人民币单价，只有生图这类按次报价才有 |
| `inputCny` / `outputCny` | 折算后的人民币每百万 token 单价，分组只写到系列时为 null |
| `basis` | `computed_absolute`、`declared`、`converted_ratio` 等折算方式 |
| `modelBasis` | `stated` 表示报价明确对应这个型号，`assumed` 表示分组覆盖系列 |
| `comparable` | 是否口径统一、可参与数值比较 |
| `verifiedAt` | 该条报价的核验日期 |
| `risk` | 分组名含 Kiro、逆向、号池、CC Max 时的风险标记，可能为 null |
| `note` | 原始口径说明，最多 200 字 |

## 使用建议

- 推荐时只用 `comparable` 为 true 的报价；需要更多候选时才加 `--all`。
- `ratio` 越低越便宜，但分组风险、核验日期和站点评分要一起看。
- 数据里没有支付方式、协议、最低充值和免费额度，涉及这些条件时让用户到站点页确认。
