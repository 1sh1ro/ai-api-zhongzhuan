# AI API 公益站与 Token 中转站导航

AI API 公益站与 Token 中转站导航 / 比价雷达，整理免费 API、低价中转与按官方价折算的倍率：[ai.xulas.fun](https://ai.xulas.fun/)

想省事可以让 AI 直接找：把 `npx skills add 1sh1ro/ai-api-zhongzhuan --skill relay-finder` 发给支持 skills 的 AI 客户端，之后说一句需求和预算即可，见 [AI 选站技能](#用-ai-客户端找中转站)。

包月订阅和账号类商品（ChatGPT Plus、Claude Pro、成品号、代充、车位）不在中转站数据里，换个方式比价，见 [订阅与账号类比价](#订阅与账号类比价)。

<p align="center"><strong>按模型生态与能力关键词整理，快速找到适合自己的 API 中转入口</strong></p>

<p align="center">
  <a href="https://1sh1ro.github.io/ai-api-zhongzhuan/"><img alt="浏览网站版" src="https://img.shields.io/badge/website-online-2563eb?style=for-the-badge"></a>
  <a href="https://github.com/1sh1ro/ai-api-zhongzhuan/issues/new"><img alt="提交收录" src="https://img.shields.io/badge/submit-a%20site-16a085?style=for-the-badge"></a>
  <a href="https://github.com/1sh1ro/ai-api-zhongzhuan/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/1sh1ro/ai-api-zhongzhuan?style=for-the-badge"></a>
  <a href="https://ai.xulas.fun/skill/"><img alt="AI 选站技能 relay-finder" src="https://img.shields.io/badge/skill-relay--finder-6f42c1?style=for-the-badge"></a>
</p>


## 快速导航

**优惠速览**　[特别优惠](#特别优惠)

**按模型找**　[OpenAI / GPT / Codex](#openai-gpt-codex-倍率) · [Claude](#claude-倍率) · [Grok](#grok-低价模型与倍率) · [Gemini](#gemini-倍率) · [DeepSeek / 国产模型](#deepseek-与国产模型倍率)

**按能力找**　[多模态模型](#多模态模型) · [综合多模型入口](#综合多模型入口)

**维护与使用**　[倍率待补充](#倍率待补充) · [待恢复/人工核验](#待恢复或待人工核验) · [使用说明](#怎么使用-api-中转站) · [AI 选站技能](#用-ai-客户端找中转站) · [订阅与账号类比价](#订阅与账号类比价) · [收录原则](#收录原则) · [风险说明](#风险说明) · [ModelRush](#modelrush)

## 特别优惠
实时更新注册人数较多的站点

| 站点 | URL | 特别优惠 | 页面状态 | 信息来源 |
| --- | --- | --- | --- | --- |
| API Nebula | [API Nebula](https://api.yhlxj.ai/A89Bk1) | GPT 约 0.0583x；Claude / Grok 最低约 0.0747x；Gemini 约 0.1196x；GPT Image 2/2.5 ¥0.05/次 | 自动访问受阻（403）；未实测调用 | 用户提供价格快照（2026-10-17）；[折算明细](docs/apinebula-pricing-2026-10-17.md) |
| MiniMax 直供推理中转 | [relay.xawd.my.id](https://relay.xawd.my.id/) | 自有账号池直供：MiniMax-M3.1-Flash 输入 $0.05 / 输出 $0.18 每 1M（官方 $0.15 / $0.60，按输入:输出 3:1 加权约 0.33x）；MiniMax-M3 输入 $0.15 / 输出 $0.54（官方 $0.30 / $1.20，约 0.49x） | MiniMax M2.7 / M2.5 / M2.7-highspeed / M2.5-highspeed / M3 / M3.1-Flash；OpenAI 与 Anthropic 双协议；预付制（QRIS / 银行转账），确认到账后签发 key，无免费额度、无公共 key | 运营方自荐（2026-12-17）；[公开价格 JSON](https://relay.xawd.my.id/pricing.json)；[Issue #110](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/110) |
| znbcode | [znbcode](https://znbcode.com/register?aff=5QT5Y74LCPFN) | 按量计费，充值 ¥1 = $1，支持支付宝、微信、USDT；`znb-gpt-特惠` 0.06x（按美元官方价、汇率 6.70 折算约 0.009x）、`znb-gpt-plus-不降智` 0.2x、`znb-gpt-pro-不降智` 0.3x、`znb-gpt-官key` 0.4x；`znb-kiro-稳定` 0.4x、`znb-grok-heavy` 0.2x、`znb-gemini-ultra` 0.7x；生图按张计费：`gpt-image-特惠` ¥0.06、`gpt-image-原生` ¥0.12 | 注册页、公开价格接口可访问（2026-12-15） | 运营方提交（2026-12-15）；[公开分组价格 JSON](https://znbcode.com/api/v1/model-plaza)；[Issue #24](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/24) |
| TeamoRouter | [TeamoRouter](https://teamorouter.com/?i=5ffc6af2c3) | 置顶推荐。官网限时补贴，低至官方价 1 折；GLM-5.3-Flash / DeepSeek V4.1 Flash 免费版近乎 0 元；Claude 全系约 3 折、GPT-6 Astra 约 2 折；一个 Key 直接接 Codex / Claude Code；额度不过期，$5 起充，支持支付宝 | 首页与价格页可访问（2026-11-11） | [价格页](https://teamorouter.com/models)；[Issue #48](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/48) |
| APIKEY.FUN | [APIKEY.FUN](https://apikey.fun/register?aff=GLVRZSHR5MKQ) | 用户补充模型覆盖全面、线路相对稳定、Grok 价格友好；公开价格接口当前返回 13 个活跃分组，覆盖 OpenAI、Claude、Gemini、Grok、Kimi、DeepSeek、智谱等；Grok 企业版页面显示 1x，按官方价折算约 0.14x（1.4 折、节省 86%），支持 Grok 4.6/4.5、图片和视频 | 可访问（公开注册/价格页；2026-09-03） | [价格页](https://apikey.fun/pricing)；[公开分组数据](https://apikey.fun/api/v1/pricing/groups)；本地访问核验 |
| AIZZZ | [AIZZZ](https://api.aizzz.xyz/sign-up?aff=zAnM) | 登录后模型广场显示 57 个模型、26 个分组；最低 GPT 扶贫 0.01x、GPT 狂欢 0.05x、Codex 福利 0.06x；另有 Claude、Grok、国产模型和生图/视频分组 | 登录后可访问（2026-08-29） | [模型广场](https://api.aizzz.xyz/pricing)；本地浏览器登录会话核验 |
| Horizon API | [Horizon API](https://api.honglin.asia/register?aff=FFEYRLUHUVMH) | 站内充值比 1:5；按页面倍率折算：GPT 特价 0.08x（页面 0.4x）、GPT 稳定 0.17x（页面 0.85x）、GPT Pro 0.2x（页面 1x）、国模羊毛 0.0002x（页面 0.001x）、image 0.2x（页面 1x）；订阅区截图显示 6 种商品，价格 ¥5.6、¥28.1、¥31.5、¥62.5、¥157.5、¥350 | 用户提供截图（2026-08-29） | 用户提供截图；[注册页](https://api.honglin.asia/register?aff=FFEYRLUHUVMH) |


## OpenAI GPT Codex 倍率

按当前可见的最低相关分组倍率从低到高排列；无法与官方价统一换算的动态价格接口放在最后，同一站点可能同时出现在其他模型模块。

| 站点 | 入口 | 分组/倍率 | 状态与来源 |
| --- | --- | --- | --- |
| AIZZZ | [AIZZZ](https://api.aizzz.xyz/sign-up?aff=zAnM) | GPT 扶贫 0.01x；GPT 狂欢 0.05x；Codex 福利 0.06x；GPT Terra/GPT 特价 0.09x；GPT 生图专用 0.135x；GPT luna/PLUS 0.2x；GPT PRO 0.25x；企业稳定 0.35x；OpenAI 官Key 3.5x | 登录后可见；[模型广场](https://api.aizzz.xyz/pricing) |
| znbcode | [znbcode](https://znbcode.com/register?aff=5QT5Y74LCPFN) | `znb-gpt-特惠` 0.06x、`znb-gpt-plus-不降智` 0.2x、`znb-gpt-pro-不降智` 0.3x、`znb-gpt-官key` 0.4x；参考价为美元官方价、充值 ¥1 = $1，按汇率 6.70 折算约 0.009x / 0.030x / 0.045x / 0.060x（`gpt-5.6-luna` 参考价标人民币，不折算） | 运营方提交（2026-12-15）；[公开分组价格 JSON](https://znbcode.com/api/v1/model-plaza)；[Issue #24](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/24) |
| RelayCore | [RelayCore](https://relaycore.cn/register?aff=4YHY9CYXQSGH) | `GPT \| 福利` 分组页面标注 x0.05；`gpt-6-sol` / `gpt-6.1-sol` / `gpt-6-astra` / `gpt-5.6-terra` / `gpt-6.1-terra` 最终价按官方价复算约 0.05x；`gpt-5.6-sol` 基础价 $5 / $30 高于官方 $4 / $20，复算约 0.066x | 官网与模型广场可访问（2026-11-03）；[模型广场](https://relaycore.cn/model-market)；[Issue #19](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/19) |
| Impact Relay | [Impact Relay](https://impact-relay.com/sign-up) | GPT-6 Astra / 6.1 Sol / 5.6 Sol 约 0.05x：$0.50 / $2.50、$0.10 / $0.50、$0.20 / $1.00 / 1M；另支持 Responses 与 Anthropic 接口 | 运营方自荐（2026-12-07）；[公开价格 JSON](https://impact-relay.com/api/pricing)；[Issue #84](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/84) |
| ToToAPI | [ToToAPI](https://totoapi.cc/register) | 特惠 0.055x、稳定 0.092x、企业 0.12x；代表型号 gpt-6-astra、gpt-6.2-sol、gpt-6.1-sol、gpt-6-sol；注册送 $0.5，缓存写入免费 | 站长自荐（2026-12-11）；[模型广场](https://totoapi.cc/model-plaza)；[Issue #90](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/90) |
| Key智API | [Key智API](https://aitokey.top/register?aff=572GKPJ8SWDX) | 运营方给出的 GPT 参考倍率 0.055x（指定分组的站内参考值，未按官方价折算）；模型广场需登录，实际以站内展示为准 | 注册页可访问（2026-11-04）；[Issue #31](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/31)；[Issue #41](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/41) |
| 杨的中转小站 | [杨的中转小站](https://ai.yangwang.name/dashboard) | GPT luna 0.02x；ChatGPT Plus 福利 0.03x；PRO 0.15x | Issue 自述与用户截图；[Issue #4](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/4) |
| Token-X | [Token-X](https://token-x.com/sign-up?aff=H4g2) | CodeX-Pro 订阅基础倍率 0.045x；月卡叠加 5—6.6 折后最低 0.0225x；试运营主要提供 GPT 系列模型，统一使用自建 Pro 20× 号池 | 用户提供套餐及活动信息；[Token-X](https://token-x.com/) |
| API Nebula | [API Nebula](https://api.yhlxj.ai/A89Bk1) | `gpt-6-sol` / `gpt-6.1-sol` 输入 ¥0.78、输出 ¥3.90 / 1M；`gpt-6-astra` ¥3.90 / ¥19.50；`gpt-5.6-sol` ¥1.95 / ¥11.70；输入/输出均约 0.0583x。站内 CODEX 分组 0.39x 单独记录 | 用户提供价格快照（2026-10-17）[折算明细](docs/apinebula-pricing-2026-10-17.md) |
| FastAI 模型 | [FastAI](https://www.fastaitoken.com/register?aff=AAYGR6B5HJA8) | OpenAI 福利 0.06x；普通 0.2x、备用 0.25x、Pro 0.3x | 限时标注；[可用渠道](https://www.fastaitoken.com/available-channels) |
| APIKEY.FUN | [APIKEY.FUN](https://apikey.fun/register?aff=GLVRZSHR5MKQ) | `Codex Pro（仅限Codex）` 约 0.07x（页面 0.5x，约 0.7 折）；`Codex Pro（外接版）` 约 0.09x（页面 0.6x，约 0.9 折）；ChatGPT 生图页面 1x，图片按张计费 | [价格页](https://apikey.fun/pricing)；[公开分组数据](https://apikey.fun/api/v1/pricing/groups) |
| Zerouter | [Zerouter](https://www.zerouter.ai/login?ref=Q32i5Dt7&redirect=/dashboard/caller) | `gpt-5.5` 输入 $0.37、输出 $2.24 / 1M（官方 $5 / $30，约 0.075x）；`gpt-5.6-terra` 约 0.075x；`gpt-6.1-sol` 约 0.19x / 0.22x；按量计费 | 运营方自荐（2026-10-18）；[价格页](https://www.zerouter.ai/pricing) |
| AIJWS | [AIJWS](https://api.aijws.com/register?aff=RMW5KZQC2PWJ) | Codex 福利 0.08x | 登录后可见；[密钥分组选项](https://api.aijws.com/keys) |
| Horizon API | [Horizon API](https://api.honglin.asia/register?aff=FFEYRLUHUVMH) | GPT 特价 0.08x（页面 0.4x，按 1:5 折算）；GPT 稳定 0.17x；GPT Pro 0.2x | 用户提供截图；[注册页](https://api.honglin.asia/register?aff=FFEYRLUHUVMH) |
| 合租巴士 | [合租巴士](https://hezu.ink/register) | Codex 补贴 0.08x；Codex Pro 0.25x | 用户补充；[当前入口](https://hezubus.cc/p/) |
| KaiGPT | [KaiGPT](https://gptzzz.ai/register) | OpenAI 主流模型 0.1x（官网按官方价 10% 计费） | 官网说明；具体模型与账户分组以[模型广场](https://gptzzz.ai/model-plaza)为准 |
| 水果 AI 中转站 | [水果 AI 中转站](https://www.cscxigua.com/a/u72c3d96205300659) | GPT 约 0.114x：`gpt-6.2-sol` 输入 $0.228、输出 $1.14 / 1M（官方 $2 / $10）、`gpt-6.3-astra` $0.912 / $4.56（官方 $8 / $40）；OpenAI 兼容 `https://api.cscxigua.com/v1` | 运营方自荐（2026-12-14）；[公开目录接口](https://www.cscxigua.com/hub-api/catalog)；[Issue #91](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/91) |
| AntiCode | [AntiCode](https://anticode.cn/register) | ChatGPT 0.12x（限时不稳定）/0.19x（稳定优选） | [模型广场](https://anticode.cn/pricing) |
| LinkAGI | [LinkAGI](https://api.linktoagi.com/sign-up) | Codex Sale 0.08x、Plus 0.15x、Pro 0.25x、Pro+ 0.35x；gpt-6.1-sol 标准短上下文（≤272K）Sale 输入 ¥0.16、输出 ¥0.80 / 百万 Token，Plus 输入 ¥0.30、输出 ¥1.50 / 百万 Token | 运营方更新（2026-12-15）；[实时价格](https://api.linktoagi.com/pricing)；[公开价格 JSON](https://api.linktoagi.com/api/pricing)；[5 元体验活动](https://www.v2ex.com/t/1257630) |
| DayWay | [DayWay](https://dayway.site/) | 代表性倍率 0.23x；代表模型 `gpt-5.6-sol`：输入 ¥1.15/1M、输出 ¥6.90/1M；API 接入 URL：`https://dayway.site/v1`；支持支付宝、发票和绘图工作台 | 用户提供价格快照（数据截至 2026-08-23）；[Issue #3](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/3)；[模型广场](https://dayway.site/pricing) |
| 4Router | [4Router](https://4router.net/register) | `GptPro` 0.45x；`GptPro-Fast` 0.8x；`gift` 0.01x 当前不可选 | [模型价格](https://4router.net/pricing) |
| YonshoreAPI | [YonshoreAPI](https://api.yonshore.com/register) | 公开价格接口当前返回 12 个 GPT/Claude 模型 ID 和按模型、上下文计价公式；未将 tiered expression 折算成单一倍率 | [公开价格 JSON](https://api.yonshore.com/api/pricing)；[Issue #10](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/10) |
| HelpCoder | [HelpCoder](https://helpcoder.cc/register) | 公开价格接口当前列出 14 个 GPT/Codex 模型；Issue #6 报告的注册额度为 2026-08-31 用户实测，本次未复验金额 | [公开价格 JSON](https://helpcoder.cc/api/pricing)；[站点状态](https://helpcoder.cc/api/status)；[Issue #6](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/6) |
| TeamoRouter | [前往 TeamoRouter →](https://teamorouter.com/?i=5ffc6af2c3) | GPT-6 Astra 78% off（输入 $2.17、输出 $10.85 / 百万 Token，官网标价 $10 / $50）。Codex 走 OpenAI 兼容 `/v1`，按量计费，Codex 本身不免费 | 首页与价格页可访问（2026-11-11）；[价格页](https://teamorouter.com/models)；[Issue #48](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/48) |

## Claude 倍率

按当前可见的最低 Claude 相关分组倍率从低到高排列；限时、不稳定和不同套餐分别保留。

| 站点 | 入口 | 分组/倍率 | 状态与来源 |
| --- | --- | --- | --- |
| znbcode | [znbcode](https://znbcode.com/register?aff=5QT5Y74LCPFN) | `znb-claude-特惠` 0.15x、`znb-kiro-稳定` 0.4x、`znb-cursor-稳定` 0.7x、`znb-cc-max-满血` 1.5x、`znb-cc-max-x20-官key` 1.8x；参考价为美元官方价、充值 ¥1 = $1，按汇率 6.70 折算约 0.022x / 0.060x / 0.10x / 0.22x / 0.27x | 运营方提交（2026-12-15）；[公开分组价格 JSON](https://znbcode.com/api/v1/model-plaza)；[Issue #24](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/24) |
| API Nebula | [API Nebula](https://api.yhlxj.ai/A89Bk1) | `claude-opus-4-8` / `claude-opus-5`、`claude-opus-5-5`、`claude-sonnet-5` / `5-5` / `4-6` 输入/输出约 0.0747x；`claude-fable-5` / `5-1` 约 0.2541x；缓存另见明细。CC 分组 0.5x / 1.7x / 2.4x 是站内口径 | 用户提供价格快照（2026-10-17）；自动访问 403；[折算明细](docs/apinebula-pricing-2026-10-17.md) |
| 合流 API | [合流 API](https://interflow.lumemodo.com/register) | Claude 全线官方牌价 1 折（约 0.1x）：Fable 5.2 / Fable 5、Opus 5.5、Opus 4.8、Sonnet 4.6、Haiku 4.5 / 5.5；Opus 5.5 输入 $0.40、输出 $2.00 / 1M | 推荐人提交（2026-12-09）；[官网价格](https://interflow.lumemodo.com/)；[Issue #88](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/88) |
| Impact Relay | [Impact Relay](https://impact-relay.com/sign-up) | Claude Opus 5.5、Sonnet 5.5 约 0.10x；Fable 5.2 输入 $1.60、输出 $6.40 / 1M（约 0.17x）；Anthropic `/v1/messages` | 运营方自荐（2026-12-07）；[公开价格 JSON](https://impact-relay.com/api/pricing)；[Issue #84](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/84) |
| KaiGPT | [KaiGPT](https://gptzzz.ai/register) | Claude 主流模型 0.1x（官网按官方价 10% 计费） | 官网说明；具体模型与账户分组以[模型广场](https://gptzzz.ai/model-plaza)为准 |
| APIKEY.FUN | [APIKEY.FUN](https://apikey.fun/register?aff=GLVRZSHR5MKQ) | `Claude Plus（精品）` 约 0.11x（页面 0.8x，约 1.1 折）；`Claude Max（仅限CC）` 约 0.29x（页面 2x，约 2.9 折）；`Claude Max（外接版）` 约 0.31x（页面 2.2x，约 3.1 折）；Claude 官渠约 0.71x（页面 5x，约 7.1 折） | [价格页](https://apikey.fun/pricing)；[公开分组数据](https://apikey.fun/api/v1/pricing/groups) |
| 水果 AI 中转站 | [水果 AI 中转站](https://www.cscxigua.com/a/u72c3d96205300659) | `claude-sonnet-5-5` 输入 $0.36、输出 $1.80 / 1M（官方 $2 / $10，约 0.18x）；`claude-opus-5-5` 输入 $0.47952、输出 $2.39784 / 1M（官方 $4 / $20，约 0.12x）；Anthropic 原生 `https://api.cscxigua.com` | 运营方自荐（2026-12-14）；[公开目录接口](https://www.cscxigua.com/hub-api/catalog)；[Issue #91](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/91) |
| T7 API | [T7 API](https://t7api.com/sign-up) | Claude 默认分组按官方美元价 × 1.4、站内 ¥1 = $1：Sonnet 5.5 实付输入 ¥2.80、输出 ¥14 / 1M（约 0.21x），缓存读取 ¥0.14 | 站长提交（2026-11-20）；[公开价目 JSON](https://t7api.com/api/pricing)；[Issue #59](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/59) |
| Zerouter | [Zerouter](https://www.zerouter.ai/login?ref=Q32i5Dt7&redirect=/dashboard/caller) | `claude-sonnet-5-5` / `claude-opus-5` 约 0.23x；`claude-opus-5-5` 输入 $1.16、输出 $5.81 / 1M（官方 $4 / $20，约 0.29x）；Anthropic `/v1/messages`，可直接用于 Claude Code | 运营方自荐（2026-10-18）；[价格页](https://www.zerouter.ai/pricing) |
| AIZZZ | [AIZZZ](https://api.aizzz.xyz/sign-up?aff=zAnM) | Claude 满缓存渠道 0.25x；CC 长期稳定 0.55x；日区 CC 0.75x；CCMAX 特价 0.8x；CCMAX 官转 1.3x | 登录后可见；[模型广场](https://api.aizzz.xyz/pricing) |
| TeamoRouter | [前往 TeamoRouter →](https://teamorouter.com/?i=5ffc6af2c3) | Claude 全系约 71% off：Fable 5.2 $2.384 / $11.92、Opus 5.5 $1.148 / $5.74、Sonnet 5.5 $0.574 / $2.87。Anthropic 原生 `https://api.teamorouter.com`，可接 Claude Code | 首页与价格页可访问（2026-11-11）；[价格页](https://teamorouter.com/models)；[Issue #48](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/48) |
| 合租巴士 | [合租巴士](https://hezu.ink/register) | `claudecode-krio逆向` 0.35x；`claude-russia` 1x；`ccmax` 1.4x；`ccmax-外接` 1.6x | 用户补充；[当前入口](https://hezubus.cc/p/) |
| 4Router | [4Router](https://4router.net/register) | `cheapClaude` 0.45x；`ccMax-sale` 0.8x | [模型价格](https://4router.net/pricing) |
| Kunavo | [Kunavo](https://kunavo.com/zh/app/signup) | Claude 全系 0.7x：Sonnet 5.5 / Sonnet 5 输入 $1.40、输出 $7.00 / 1M；Opus 5.5 $2.80 / $14.00；Opus 5 / Opus 4.8 $3.50 / $17.50；Fable 5.2 $5.60 / $28.00；缓存单列 | 运营者提交（2026-12-15）；[公开价格 JSON](https://kunavo.com/pricing.json)；[Issue #101](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/101) |
| FastAI 模型 | [FastAI](https://www.fastaitoken.com/register?aff=AAYGR6B5HJA8) | Claude 0.7x | [可用渠道](https://www.fastaitoken.com/available-channels) |
| AntiCode | [AntiCode](https://anticode.cn/register) | Claude 0.88x（限时不稳定）/1.5x（稳定优选） | [模型广场](https://anticode.cn/pricing) |
| YonshoreAPI | [YonshoreAPI](https://api.yonshore.com/register) | 公开价格接口当前列出 Claude 模型 ID 和分组/上下文计价公式；未折算成单一倍率 | [公开价格 JSON](https://api.yonshore.com/api/pricing)；[Issue #10](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/10) |

## Grok 低价模型与倍率

按当前可见的有效 Grok 相关倍率从低到高排列；倍率未单列的接入放在最后。

| 站点 | 入口 | 分组/倍率 | 状态与来源 |
| --- | --- | --- | --- |
| BeeAPI | [BeeAPI](https://beeapi.ai/signup?aff=75OPR7DQRJCG) | Grok 0.014x（用户提供；官网公开页暂未列出 Grok 型号或该价格，待核验） | 用户提供（2026-09-26）；[官网](https://beeapi.ai/)；[注册链接](https://beeapi.ai/signup?aff=75OPR7DQRJCG) |
| Impact Relay | [Impact Relay](https://impact-relay.com/sign-up) | `grok-4.7` 输入 $0.10、输出 $0.30 / 1M（官方 $2 / $6，约 0.05x） | 运营方自荐（2026-12-07）；[公开价格 JSON](https://impact-relay.com/api/pricing)；[Issue #84](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/84) |
| znbcode | [znbcode](https://znbcode.com/register?aff=5QT5Y74LCPFN) | `znb-grok-heavy`（grok-4.5 / 4.6 / 4.7）0.2x；参考价为美元官方价、充值 ¥1 = $1，按汇率 6.70 折算约 0.030x | 运营方提交（2026-12-15）；[公开分组价格 JSON](https://znbcode.com/api/v1/model-plaza)；[Issue #24](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/24) |
| API Nebula | [API Nebula](https://api.yhlxj.ai/A89Bk1) | `grok-4.7` / `grok-4.6`：输入 ¥1、输出 ¥3、缓存读取 ¥0.25 / 1M；三项均约 0.0747x；站内 Grok 分组 0.5x 单独记录 | 用户提供价格快照（2026-10-17）；自动访问 403；[折算明细](docs/apinebula-pricing-2026-10-17.md) |
| TeamoRouter | [前往 TeamoRouter →](https://teamorouter.com/?i=5ffc6af2c3) | Grok 4.6 1 折：输入 $0.2、输出 $0.6 / 百万 Token（官网标价 $2 / $6，90% off） | 官网价格页（2026-11-11）；[价格页](https://teamorouter.com/models)；[Issue #48](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/48) |
| APIKEY.FUN | [APIKEY.FUN](https://apikey.fun/register?aff=GLVRZSHR5MKQ) | `Grok 企业版` 约 0.14x（页面 1x，约 1.4 折）；支持 Grok 4.6/4.5、图片和视频 | [价格页](https://apikey.fun/pricing)；[公开分组数据](https://apikey.fun/api/v1/pricing/groups) |
| AIJWS | [AIJWS](https://api.aijws.com/register?aff=RMW5KZQC2PWJ) | Grok 混池 0.15x | 登录后可见；[密钥分组选项](https://api.aijws.com/keys) |
| Zerouter | [Zerouter](https://www.zerouter.ai/login?ref=Q32i5Dt7&redirect=/dashboard/caller) | `grok-4.6` / `grok-4.5` 输入 $0.30、输出 $0.90 / 1M（官方 $2 / $6，约 0.15x） | 运营方自荐（2026-10-18）；[价格页](https://www.zerouter.ai/pricing) |
| AIZZZ | [AIZZZ](https://api.aizzz.xyz/sign-up?aff=zAnM) | GROK 0.2x | 登录后可见；[模型广场](https://api.aizzz.xyz/pricing) |
| LinkAGI | [LinkAGI](https://api.linktoagi.com/sign-up) | Grok 0.2x | 运营方更新（2026-12-15）；[公开价格 JSON](https://api.linktoagi.com/api/pricing) |
| 合租巴士 | [合租巴士](https://hezu.ink/register) | `grok-特惠` 0.3x | 用户补充；[当前入口](https://hezubus.cc/p/) |
| 杨的中转小站 | [杨的中转小站](https://ai.yangwang.name/dashboard) | 接入 Grok 4.6；倍率未单列 | Issue 自述；[Issue #4](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/4) |

## Gemini 倍率

按当前可见的 Gemini 相关分组倍率从低到高排列；未单列价格的入口放在表格后部，使用前请到站内确认模型和计费方式。

| 站点 | 入口 | 分组/覆盖 | 状态与来源 |
| --- | --- | --- | --- |
| znbcode | [znbcode](https://znbcode.com/register?aff=5QT5Y74LCPFN) | `znb-gemini-ultra`（gemini-3.8-flash / 4-carbon / 4-hydrogen / 4-neon）0.7x；参考价为美元官方价、充值 ¥1 = $1，按汇率 6.70 折算约 0.10x | 运营方提交（2026-12-15）；[公开分组价格 JSON](https://znbcode.com/api/v1/model-plaza)；[Issue #24](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/24) |
| API Nebula | [API Nebula](https://api.yhlxj.ai/A89Bk1) | `gemini-4-argon` / `gemini-4-barium`：输入 ¥1.60、输出 ¥8 / 1M；`gemini-3.1-pro-preview` ¥1.60 / ¥9.60；`gemini-3.8-flash` ¥0.60 / ¥3；输入/输出均约 0.1196x；站内分组 0.8x / 1.5x 单独记录 | 用户提供价格快照（2026-10-17）；自动访问 403；[折算明细](docs/apinebula-pricing-2026-10-17.md) |
| TeamoRouter | [前往 TeamoRouter →](https://teamorouter.com/?i=5ffc6af2c3) | Gemini 4 Carbon 71% off：输入 $0.58、输出 $2.9 / 百万 Token（官网标价 $2 / $10） | 官网价格页（2026-11-11）；[价格页](https://teamorouter.com/models)；[Issue #48](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/48) |
| Zerouter | [Zerouter](https://www.zerouter.ai/login?ref=Q32i5Dt7&redirect=/dashboard/caller) | `gemini-3.8-flash` / `gemini-3.7-flash` 输入 $0.11、输出 $0.56 / 1M（官方 $0.75 / $3.75，约 0.15x） | 运营方自荐（2026-10-18）；[价格页](https://www.zerouter.ai/pricing) |
| Impact Relay | [Impact Relay](https://impact-relay.com/sign-up) | `gemini-3.8-flash` 输入 $0.08、输出 $0.40 / 1M（官方 $0.75 / $3.75，约 0.107x） | 运营方自荐（2026-12-07）；[公开价格 JSON](https://impact-relay.com/api/pricing)；[Issue #84](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/84) |
| AIZZZ | [AIZZZ](https://api.aizzz.xyz/sign-up?aff=zAnM) | Gemini 0.3x | 登录后可见；[模型广场](https://api.aizzz.xyz/pricing) |
| 合租巴士 | [合租巴士](https://hezu.ink/register) | `gemini特惠` 0.3x | 用户补充；[当前入口](https://hezubus.cc/p/) |
| AntiCode | [AntiCode](https://anticode.cn/register) | Gemini 0.6x | [模型广场](https://anticode.cn/pricing) |
| BeeAPI | [中转站的中转站：BeeAPI](https://beeapi.ai/signup?aff=75OPR7DQRJCG) | 官网介绍支持 Gemini；未公布可直接比较的单模型倍率，注册和调用尚未实际验证 | [官网](https://beeapi.ai/)；[注册链接](https://beeapi.ai/signup?aff=75OPR7DQRJCG) |
| APIKEY.FUN | [APIKEY.FUN](https://apikey.fun/register?aff=GLVRZSHR5MKQ) | 公开模型/价格信息包含 Gemini；当前记录未列出单独倍率 | [价格页](https://apikey.fun/pricing)；[公开分组数据](https://apikey.fun/api/v1/pricing/groups) |
| LinkAGI | [LinkAGI](https://api.linktoagi.com/sign-up) | Gemini 0.8x、Gemini 逆向 0.4x | 运营方更新（2026-12-15）；[公开价格 JSON](https://api.linktoagi.com/api/pricing) |
| TokenWorks | [TokenWorks](https://api.token8341.com/sign-up) | 官方价格页列有 Gemini 2.5 Pro、Gemini 2.5 Flash；按具体输入/输出单价计费 | [模型价格](https://www.token8341.com/zh/pricing)；[API 文档](https://www.token8341.com/zh/docs) |
| otter Link | [otter Link](https://otterl.com/) | 当前公开模型分组含 Gemini；价格接口内的站内模型倍率不直接等同于相对官方价倍率 | [公开价格 JSON](https://otterl.com/api/pricing) |

## 多模态模型

这里按公开信息中出现的图像、视频、语音或绘图能力归类。部分入口只提供特定媒体模型或工作台，不代表支持所有多模态任务。

| 站点 | 入口 | 能力/价格信息 | 状态与来源 |
| --- | --- | --- | --- |
| API Nebula | [API Nebula](https://api.yhlxj.ai/A89Bk1) | `gpt-image-2` / `gpt-image-2.5`：¥0.05/次，同页标注官方价 ¥0.3346/次，约 0.1494x；分辨率及具体生图分组未与单价绑定确认 | 用户提供价格快照（2026-10-17）；自动访问 403；[折算明细](docs/apinebula-pricing-2026-10-17.md) |
| znbcode | [znbcode](https://znbcode.com/register?aff=5QT5Y74LCPFN) | 按张计费：`gpt-image-特惠` 分组 `gpt-image-2` / `gpt-image-2.5` / `gpt-image-2.5-flare` / `gpt-image-2.5-sunburst` ¥0.06/张；更高分辨率用 `gpt-image-原生` 分组（`gpt-image-2` / `gpt-image-2.5-flare` / `gpt-image-2.5-sunburst`）¥0.12/张；`gemini-nano-banana-2.1` ¥0.08/张；另有 grok-imagine 生图与视频分组 | 运营方提交（2026-12-15）；[公开分组价格 JSON](https://znbcode.com/api/v1/model-plaza)；[Issue #24](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/24)；[生图文档](https://znbcode.com/docs/image/generate) |
| ModelRush | [ModelRush](https://modelrush.ai/) | 文本、图片、视频和语音统一 API；提供图片生成/编辑、视频生成、语音合成/转录等接口，按模型列价 | [模型目录](https://modelrush.ai/models)；[实时价格](https://modelrush.ai/pricing)；[API 文档](https://modelrush.ai/docs) |
| TokenWorks | [TokenWorks](https://api.token8341.com/sign-up) | 官方目录包含图片生成、视频生成、TTS/ASR、嵌入与重排模型；模型价格按用量列出 | [模型价格](https://www.token8341.com/zh/pricing)；[API 文档](https://www.token8341.com/zh/docs) |
| otter Link | [otter Link](https://otterl.com/) | 公开模型列表含“画图”分组及 Gemini 图像模型；各分组模型与倍率以实时价格接口为准 | [公开价格 JSON](https://otterl.com/api/pricing) |
| AIZZZ | [AIZZZ](https://api.aizzz.xyz/sign-up?aff=zAnM) | GPT 生图专用 0.135x；Adobe 生图 0.33x；MiniMax/可灵视频 1x；AzGPT 生图 2x | 登录后可见；[模型广场](https://api.aizzz.xyz/pricing) |
| APIKEY.FUN | [APIKEY.FUN](https://apikey.fun/register?aff=GLVRZSHR5MKQ) | Grok 4.6/4.5 支持图片和视频；ChatGPT 生图页面按张计费 | [价格页](https://apikey.fun/pricing)；[公开分组数据](https://apikey.fun/api/v1/pricing/groups) |
| AIJWS | [AIJWS](https://api.aijws.com/register?aff=RMW5KZQC2PWJ) | 图片 0.01x | 登录后可见，分组稳定性和额度有限制；[密钥分组选项](https://api.aijws.com/keys) |
| Horizon API | [Horizon API](https://api.honglin.asia/register?aff=FFEYRLUHUVMH) | image 页面倍率 1x，按 1:5 充值比折算约 0.2x | 用户提供截图；[注册页](https://api.honglin.asia/register?aff=FFEYRLUHUVMH) |
| FastAI 模型 | [FastAI](https://www.fastaitoken.com/register?aff=AAYGR6B5HJA8) | 视频分组 1x | 登录后可见；具体可用模型以[可用渠道](https://www.fastaitoken.com/available-channels)为准 |
| OrcaRouter | [OrcaRouter](https://www.orcarouter.ai/ref/ref_feec389da7083bc9a430) | 免费模型中含 `fish-audio/s2.1-pro-free` | [免费模型页](https://www.orcarouter.ai/zh-CN/offers)；[文档](https://docs.orcarouter.ai/) |
| 杨的中转小站 | [杨的中转小站](https://ai.yangwang.name/dashboard) | Issue 自述提供免费生图，倍率未列 | [Issue #4](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/4) |
| DayWay | [DayWay](https://dayway.site/) | 提供绘图工作台；该信息描述的是工作台，不等同于已核实的图像 API 分组 | 用户价格快照；[模型广场](https://dayway.site/pricing) |

## DeepSeek 与国产模型倍率

按当前可见的最低国产模型相关分组倍率从低到高排列；免费模型单独标为“免费”，不按 0x 参与数值比较。

| 站点 | 入口 | 分组/倍率 | 支持模型或说明 | 状态与来源 |
| --- | --- | --- | --- | --- |
| OrcaRouter | [OrcaRouter](https://www.orcarouter.ai/ref/ref_feec389da7083bc9a430) | 免费 | DeepSeek、Qwen 等免费模型，完整模型 ID 见上方特别优惠 | [免费模型页](https://www.orcarouter.ai/zh-CN/offers) |
| TeamoRouter | [前往 TeamoRouter →](https://teamorouter.com/?i=5ffc6af2c3) | 99.9% off | GLM-5.3-Flash-Free、DeepSeek V4.1 Flash Free：输入 $0.0001 / 输出 $0.0004–0.0006。GLM-5.3、Kimi K3.1 Pro、Qwen3.8 Max 为 5 折 | 官网价格页（2026-11-11）；[价格页](https://teamorouter.com/models)；[Issue #48](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/48) |
| Horizon API | [Horizon API](https://api.honglin.asia/register?aff=FFEYRLUHUVMH) | 国模羊毛 0.0002x（页面 0.001x，按 1:5 折算） | 截图标注限 GPT 订阅用户使用 | 用户提供截图；[注册页](https://api.honglin.asia/register?aff=FFEYRLUHUVMH) |
| AIJWS | [AIJWS](https://api.aijws.com/register?aff=RMW5KZQC2PWJ) | `[限时]国模` 0.001x | 国产模型；部分分组受额度和稳定性影响 | [密钥分组选项](https://api.aijws.com/keys) |
| 杨的中转小站 | [杨的中转小站](https://ai.yangwang.name/dashboard) | GLM-5.3/DeepSeek 低至 0.01x | 注册送余额；容量有限 | Issue 自述；[Issue #4](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/4) |
| 水果 AI 中转站 | [水果 AI 中转站](https://www.cscxigua.com/a/u72c3d96205300659) | DeepSeek 超省版 0.12x（`deepseek-v4.1-flash-eco` 输入 $0.036、输出 $0.144 / 1M，官方 $0.30 / $1.20，1.2 折，2026-12-15 起按量计费）；极速版 0.84x（`deepseek-v4.1-flash-ultrafast` 输入 $0.252、输出 $1.008） | 运营方自荐（2026-12-14）；[公开目录接口](https://www.cscxigua.com/hub-api/catalog)；[Issue #91](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/91) |
| AIZZZ | [AIZZZ](https://api.aizzz.xyz/sign-up?aff=zAnM) | 国产模型 0.3x；DeepSeek 0.7x | 登录后可见 | [模型广场](https://api.aizzz.xyz/pricing) |
| znbcode | [znbcode](https://znbcode.com/register?aff=5QT5Y74LCPFN) | DeepSeek 0.1x、GLM / Kimi 0.3x | `znb-deepseek` 下的 `deepseek-v4.1-flash`，`znb-glm` 下的 `glm-5.3` / `glm-5.3-flash`，`znb-kimi` 下的 `kimi-k3` / `kimi-k3.1-pro`；参考价为人民币官方价，不再折算 | 运营方提交（2026-12-15）；[公开分组价格 JSON](https://znbcode.com/api/v1/model-plaza)；[Issue #24](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/24) |
| LinkAGI | [LinkAGI](https://api.linktoagi.com/sign-up) | DeepSeek 0.4x | 站内分组倍率；其他分组倍率各异 | 运营方更新（2026-12-15）；[公开价格 JSON](https://api.linktoagi.com/api/pricing) |
| APIKEY.FUN | [APIKEY.FUN](https://apikey.fun/register?aff=GLVRZSHR5MKQ) | 智谱 0.5x；DeepSeek 0.75x（自部署精选）/0.9x（官方满血） | [价格页](https://apikey.fun/pricing)；[公开分组数据](https://apikey.fun/api/v1/pricing/groups) |
| 合租巴士 | [合租巴士](https://hezu.ink/register) | `glm` 0.7x | 国产模型分组 | 用户补充；[当前入口](https://hezubus.cc/p/) |
| FastAI 模型 | [FastAI](https://www.fastaitoken.com/register?aff=AAYGR6B5HJA8) | 国产模型 0.7x | 具体模型以可用渠道为准 | [可用渠道](https://www.fastaitoken.com/available-channels) |
| 艾可 API | [艾可 API](https://ai.wisech.com/register) | `豆包分组` 1x | 部分模型动态计费 | [模型广场](https://ai.wisech.com/pricing) |
| API Nebula | [API Nebula](https://api.yhlxj.ai/A89Bk1) | 相对官方价倍率待确认（不参加数值排序）；站内分组：KIMI-自部署 0.85x、智谱-自部署 0.85x、智谱-官 0.95x | 用户提供的供应商/分组列表包含 Moonshot AI、智谱，未提供相应模型单价，不据此声明支持 DeepSeek | 用户提供价格快照（2026-10-17）；自动访问 403；[折算明细](docs/apinebula-pricing-2026-10-17.md) |


## 综合多模型入口

这些入口面向多个模型生态或聚合多家服务；未公布单一模型的明确倍率时，先查看站内实时目录和计费说明。同一入口也可能出现在上方的模型/能力分类中。

| 站点 | 入口 | 当前可见信息 | 状态与来源 |
| --- | --- | --- | --- |
| API Nebula | [API Nebula](https://api.yhlxj.ai/A89Bk1) | 用户所贴模型页覆盖 OpenAI、Anthropic、Google、xAI，并列有 Moonshot AI、智谱供应商；GPT/Claude/Grok/Gemini 和图片价格按模型分别折算，完整 20 个模型及 15 个分组见明细 | 用户提供价格快照（2026-10-17）；自动访问 403；[折算明细](docs/apinebula-pricing-2026-10-17.md) |
| TeamoRouter | [前往 TeamoRouter →](https://teamorouter.com/?i=5ffc6af2c3) | 一个 Key 接 Codex / Claude Code（Anthropic 原生 `https://api.teamorouter.com`，OpenAI 兼容 `/v1`）；按量计费，额度不过期，$5 起充，支持支付宝 | 官网价格页（2026-11-11）；[价格页](https://teamorouter.com/models)；[Issue #48](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/48) |
| Impact Relay | [Impact Relay](https://impact-relay.com/sign-up) | 同一个 Key 支持 OpenAI、Anthropic 与 Gemini 三种协议，公开模型列表 49 个；美元预充值按量计费，只有 default 一个分组，含 7 个免费模型；银行卡 / SBP / 加密货币充值，不支持支付宝和微信 | 运营方自荐（2026-12-07）；[公开价格 JSON](https://impact-relay.com/api/pricing)；[Issue #84](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/84) |
| Brocoding | [Brocoding](https://brocod.ing/) | OpenAI 兼容 `https://brocod.ing/v1` 与 Anthropic 原生 `https://brocod.ing`，可接 Claude Code、Codex、Cursor；首页按美元列本站价与官方价：Claude Opus 5.5 $0.58 / $2.76、Sonnet 5.5 $0.19 / $1.36 / 1M；支付宝、微信、USDT 充值 | 运营方提交（2026-12-03）；[公开价格 JSON](https://brocod.ing/api/pricing)；[Issue #77](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/77) |
| Kunavo | [Kunavo](https://kunavo.com/zh/app/signup) | OpenAI 兼容网关，支持 Chat Completions、Responses 与 Anthropic Messages；$10 起充，公开价格源 /pricing.json 按型号给美元单价，Claude 全系 0.7x、GPT 全系 0.4x，无全站统一倍率 | 运营者提交（2026-12-15）；[公开价格 JSON](https://kunavo.com/pricing.json)；[Issue #101](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/101) |
| APITokens Market | [APITokens Market](https://v1.apitokens.market/) | New-API 多通道，OpenAI 兼容；公开价格接口列出 80 多个模型；默认 0.35x、VIP 0.25x、B2B 号池 0.20x；Crypto / USDT 充值，额度不过期 | 运营方提交（2026-12-12）；[公开价格 JSON](https://v1.apitokens.market/api/pricing)；[Issue #93](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/93) |
| 梦幻AI | [梦幻AI](https://menghuan.si/) | OpenAI 兼容聚合平台，公开 model-plaza 列分组与逐模型价格；覆盖 GPT、Claude、Gemini、Grok、DeepSeek、GLM、Kimi、豆包 Seed 等，另有 GPT Image / Gemini 图像 / Grok Imagine；充值 1:1，可开企业发票 | 运营团队提交（2026-12-08）；[模型广场接口](https://menghuan.si/api/v1/model-plaza)；[Issue #87](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/87) |
| 3DP TokenHub | [3DP TokenHub](https://token.3dpclub.com/) | OpenAI 与 Anthropic 兼容，一个 Key 通用；公开定价页与 /v1/models 列 52 个模型；国产旗舰约官方价 0.2–0.4 倍，GPT 约 0.09 倍、Claude 约 0.2 倍；$1 起充，微信 / 支付宝 / USDT | 运营方提交（2026-12-07）；[定价页](https://token.3dpclub.com/pricing)；[Issue #82](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/82) |
| BeeAPI | [中转站的中转站：BeeAPI](https://beeapi.ai/signup?aff=75OPR7DQRJCG) | 官网介绍聚合多家 AI API 商家，提供价格对比与渠道选择；覆盖 OpenAI、Anthropic、Gemini 等。注册、实际价格和调用能力尚未实际验证 | [官网](https://beeapi.ai/)；[注册链接](https://beeapi.ai/signup?aff=75OPR7DQRJCG) |
| QCode.cc | [QCode.cc](https://qcode.cc/auth/sign-up) | 按官方价 1.0 倍计费，优惠来自额度购买价（日额 35 约 ¥0.36 兑 $1 额度）；个人套餐 30 天按每日美元额度，体验版 ¥63/月（每天 $5）起，按量包 ¥26（$30 额度 / 7 天）；Anthropic `/api` 与 OpenAI `/openai/v1` 双入口，覆盖 Claude、GPT、Gemini、GLM、Kimi、DeepSeek、Qwen；无 4 小时窗口，每 Key 并发 5 | 运营方自荐（2026-11-25）；[价格页](https://qcode.cc/pricing)；[模型价目](https://qcode.cc/models)；[接入文档](https://docs.qcode.cc/) |
| TokenWorks | [TokenWorks](https://api.token8341.com/sign-up) | 官方定价目录汇总 20 家模型厂商，展示官方价与本站按量价；包含文本、图片、视频、语音等模型 | [模型价格](https://www.token8341.com/zh/pricing)；[关于页面](https://www.token8341.com/zh/about)；[API 文档](https://www.token8341.com/zh/docs) |
| KaiGPT | [KaiGPT](https://gptzzz.ai/register) | OpenAI 与 Claude 主流模型官网标注 0.1x；账户模型和具体价格需从模型广场核对 | [官网](https://gptzzz.ai/)；[模型广场](https://gptzzz.ai/model-plaza)；[文档](https://gptzzz.ai/docs/) |
| YonshoreAPI | [YonshoreAPI](https://api.yonshore.com/register) | 多个 GPT 与 Claude 模型、Responses/Messages 接口；公开价格 API 按模型和上下文提供计价配置 | [公开价格 JSON](https://api.yonshore.com/api/pricing)；[Issue #10](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/10) |
| otter Link | [otter Link](https://otterl.com/) | 公开价格接口列出 49 个模型、11 个分组，覆盖 GPT、Claude、Gemini、绘图及国产模型 | [公开价格 JSON](https://otterl.com/api/pricing)；[站点状态/公告](https://otterl.com/api/status)；[Issue #7](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/7) |
| AIZZZ | [AIZZZ](https://api.aizzz.xyz/sign-up?aff=zAnM) | 其他分组：Gemini 0.3x、Adobe 渠道生图 0.33x、default/即梦/香蕉2/MiniMax/可灵视频 1x、AzGPT 生图 2x | 登录后可见；[模型广场](https://api.aizzz.xyz/pricing) |
| MoLiFang | [MoLiFang](https://molifangapi.com/register?aff=6FBBCBLMAV7C) | Plus 0.08x；稳定Pro 0.17x；系统按渠道动态选择 | 用户提供；本地访问核验 |
| Krill AI | [Krill AI](https://www.krill-ai.com/register?invite=0FZVR9NRFB) | 公告显示 10 人拼团并使用 88 折码后，周卡 0.15x、月卡 0.14x；另有 77 折活动但未展示折后倍率 | [当前会话域名](https://www.krill-ai.net/) |
| APIKEY.FUN | [APIKEY.FUN](https://apikey.fun/register?aff=GLVRZSHR5MKQ) | 覆盖 OpenAI、Claude、Gemini、Grok、Kimi、DeepSeek、智谱等 13 个活跃分组；页面的部分“x 倍率”是站内分组倍率，需按官方价折算；Grok 企业版页面 1x，实际约 0.14x（1.4 折） | [价格页](https://apikey.fun/pricing)；[公开分组数据](https://apikey.fun/api/v1/pricing/groups) |
| Zerouter | [Zerouter](https://www.zerouter.ai/login?ref=Q32i5Dt7&redirect=/dashboard/caller) | 一个 Key 调 Claude、GPT、Gemini、Grok、Kimi，按量计费无月费；价格页逐模型对照官方价；OpenAI / Anthropic 两种接口 | 运营方自荐（2026-10-18）；[价格页](https://www.zerouter.ai/pricing)；[接入文档](https://www.zerouter.ai/docs) |
| znbcode | [znbcode](https://znbcode.com/register?aff=5QT5Y74LCPFN) | 公开价格接口列出 GPT、Claude、Gemini、Grok、DeepSeek、GLM、Kimi、MiniMax 与生图分组；支持 Anthropic /v1/messages、OpenAI /v1/chat/completions 与 /v1/responses、Gemini /v1beta；[接入文档](https://znbcode.com/docs/) | 运营方提交（2026-12-15）；[公开分组价格 JSON](https://znbcode.com/api/v1/model-plaza)；[Issue #24](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/24) |
| RelayCore | [RelayCore](https://relaycore.cn/register?aff=4YHY9CYXQSGH) | OpenAI SDK 兼容网关；模型广场分组覆盖 OpenAI 8、Anthropic 25、Grok 3、Gemini 56、国模 16、DeepSeek 7、智谱 GLM 4、Kimi 8、生图 19 个模型 | 官网、模型广场与文档可访问（2026-11-03）；[模型广场](https://relaycore.cn/model-market)；[Issue #19](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/19) |
| Key智API | [Key智API](https://aitokey.top/register?aff=572GKPJ8SWDX) | 第三方多模型中转，覆盖 GPT、Claude、DeepSeek、Grok、GLM、Kimi；模型广场与价格页需登录；运营方参考倍率 GPT 0.055x、DeepSeek 0.001x、Claude 0.15x、GLM/Grok 0.13x、Kimi 0.12x（站内参考值，未折算） | 官网可访问（2026-11-04）；[Issue #31](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/31)；[Issue #41](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/41) |
| eirouter.ai | [eirouter.ai](https://eirouter.ai/) | Claude、GPT 全系；新用户赠 $3 测试额度、无需绑卡，约官方价 1–3 折，公开注册无需邀请码 | 首页可访问（2026-11-04）；[Issue #15](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/15) |
| 夸父社 API | [夸父社 API](https://kuafushe.cc/) | OpenAI 与 Anthropic 双协议；覆盖 Claude、GPT、Gemini、DeepSeek、通义千问、智谱 GLM、Kimi、MiniMax；1:1 计费，国模 0.03x 起，注册送 $0.2 | 首页可访问（2026-11-04）；[Issue #22](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/22) |
| 蓝博API（Lanbuff） | [蓝博API](https://lanbuff.app/) | OpenAI 兼容，公开价格目录含 GPT、Claude、Gemini 等，价格接口返回 334 个条目（目录数，非逐一验证） | 首页可访问（2026-11-04）；[Issue #25](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/25) |
| 大白AI | [大白AI](https://ai1.dbcc.cc.cd/) | New API 架构，支持 Claude、GPT、Gemini、Grok、DeepSeek、GLM，OpenAI / Claude / Gemini 三种协议，汇率 0.2 | 首页可访问（2026-11-04）；[Issue #26](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/26) |
| Twinkle Model | [Twinkle Model](https://big-model.smart-agi.com/) | 基于 sub2api，覆盖 GPT、Claude、Grok、GLM / DeepSeek / Kimi 及图片视频；运营方自述 GPT 0.1x–0.25x、Claude Kiro 0.15x、Grok 0.15x | 首页可访问（2026-11-04）；[Issue #32](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/32) |
| l7shop | [l7shop](https://l7shop.xyz/) | DeepSeek V4.1-Flash、GLM-5.3、Kimi K3，投稿称 0.1x，OpenAI / Anthropic 协议 | 首页可访问（2026-11-04）；[Issue #33](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/33) |
| VS云（VSLLM） | [VS云](https://vsllm.cc/) | new-api 架构，支持 Claude、GPT、Gemini、DeepSeek、Qwen、GLM、Kimi，自带模型广场与倍率；GitHub OAuth 注册、每日签到 | 首页可访问（2026-11-04）；[Issue #35](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/35) |
| Teapot Router | [Teapot Router](https://teapotrouter.com/) | 双协议网关，一个 Key 支持 Claude Code 与 OpenAI SDK / Codex；免登录价格 JSON 在 /api/pricing，共 13 个型号，Codex 组 0.065x、Claude Code 组 0.34x；最低充值 $3，余额永不过期，首充抽奖最高加赠 60% 额度 | 运营方提交（2026-12-15）；[价格接口](https://teapotrouter.com/api/pricing)；[Issue #106](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/106) |
| 星桥 API | [星桥 API](https://newapi.xingqiaoapi.cn/) | 基于 New API，价格页可见 gpt-6.1-sol、gpt-6-sol、gpt-6-astra 等；文档含 OpenAI、Responses、Anthropic、Images 接口 | 首页可访问（2026-11-04）；[Issue #38](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/38) |
| api.foo | [api.foo](https://api.foo/) | OpenAI / Anthropic / Gemini 三协议，覆盖 Claude、GPT、Gemini、Grok、DeepSeek、GLM、Kimi、MiniMax 共 81 个模型，人民币计价 | 首页可访问（2026-11-04）；[Issue #39](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/39) |
| BoomBit | [BoomBit](https://boombit.online/) | 专注 Claude，Anthropic 原生与 OpenAI 兼容，可接 Claude Code / Desktop；投稿称约 0.2x / 0.22x，注册赠 $1 | 首页可访问（2026-11-04）；[Issue #40](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/40) |
| 蜂桥 AI（BeeBridge） | [蜂桥 AI](https://beeaicloud.com/) | Anthropic 与 OpenAI 双协议，覆盖 GPT、Claude、Gemini 及国产主流；注册送 $2，部分模型 2 折起 | 首页可访问（2026-11-04）；[Issue #42](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/42) |
| Code By AI | [Code By AI](https://www.codebyai.net/) | OpenAI / Anthropic / Gemini 协议，官网列出 21 个模型（11 Claude、6 Codex/GPT、4 Gemini），按 token 计费，最低充值 US$3；自述逆向渠道 | 首页可访问（2026-11-04）；[Issue #43](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/43) |
| DX API | [DX API](https://api.dxlingxiapi.top/register) | OpenAI 兼容，公开价格接口列出 56 个模型，覆盖 GPT、Claude、Gemini、DeepSeek；分组 GPT福利 0.05x、GPT plus 0.11x、Claude kiro 0.09x、Claude kiro高缓 0.11x；站内 ¥1 = $1 | 运营方自荐（2026-12-03）；[公开价格 JSON](https://api.dxlingxiapi.top/api/pricing)；[Issue #74](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/74) |
| Yomi API | [Yomi API](https://yomiapi.com/register) | 公开价格接口列出 GPT、Claude、Gemini、Grok 与国模分组；站内充值 ¥6.95 = $1，GPT 特惠线路优化 0.06x、GPT Plus线路 0.08x、Claude-aws 0.12x、Grok 线路 0.16x | 运营方自荐（2026-12-03）；[公开价格 JSON](https://yomiapi.com/api/pricing)；[Issue #71](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/71) |
| OtterAPI | [OtterAPI](https://otterapi.top/register) | 纯按量计费，站内 ¥1 = $1；三种协议入口；公开价格源列出 51 个型号、20 个分组，plus 福利-不降智 0.08x、cc-kiro 0.13x、cc-kiro-正价 0.48x、Gemini 反重力-Cursor 0.5x、Grok Ultra 0.22x；兑换码 OTTER01 可领 $0.1 试用额度 | 运营方自荐（2026-12-15）；[公开价格 JSON](https://otterapi.top/pricing.json)；[Issue #100](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/100) |
| huanvel | [huanvel](https://huanvel.com/register) | 站内 ¥1 = $1，按官方美元价乘分组倍率；标准价 1.0x，累计充值 ¥50 后 Claude 0.7x / GPT 0.2x，邀请价 0.6x / 0.15x，Grok 固定 0.1x；另有 ¥180 / 30 天起的拼车套餐 | 运营方自荐（2026-12-03）；[公开价格 JSON](https://huanvel.com/api/pricing)；[Issue #61](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/61) |
| 北洛API | [北洛API](https://beiluoxi.xyz/register) | 公开定价 JSON 标注币种人民币、单位为每百万 Token；分组含全模型不降智-价格战（GPT-6.1 Sol ¥0.058 / ¥0.29）与 claude-kiro（Sonnet 5.5 ¥0.17 / ¥0.85）；注册页对自动请求返回 403 | 运营方自荐（2026-12-03）；[公开定价 JSON](https://beiluoxi.xyz/api/provider/pricing)；[Issue #65](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/65) |
| R8API | [R8API](https://r8api.com/register) | 美元按量计费，站内充值 ¥7 = $1；公开价格接口覆盖 GPT、Claude、DeepSeek、GLM、Grok，ChatGPT（限时特价）0.1x、Claude（限时特价）0.2x；最低充值 $1 | 运营方自荐（2026-12-03）；[公开价格 JSON](https://r8api.com/api/pricing)；[Issue #67](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/67) |
| 11book | [11book](https://11book.ai/login) | OpenAI 兼容 Chat Completions 与 Responses，另有 claudecode / default / vip 分组；站内 ¥7.3 = $1，codex 0.065x、claudecode 与 default 0.34x、vip 1.0x；公开价格接口当前 33 个型号；注册仅允许白名单域名邮箱 | 运营方自荐（2026-12-15）；[公开价格 JSON](https://11book.ai/api/pricing)；[Issue #103](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/103) |
| 超稳 API | [超稳 API](https://apiniuma.com/register) | 公开价格接口列出 96 个分组、284 个模型，站内 ¥1 = $1；GPT-6.1 Sol 可用 Codex-Gpt-1（0.07354x）等分组，Claude Sonnet 5.5 可用 Kiro-Claude-1（0.17648x）等分组 | 运营方自荐（2026-12-03）；[公开价格 JSON](https://apiniuma.com/api/pricing)；[Issue #51](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/51) |
| 千流 API | [千流 API](https://www.plusapi.cn/register) | 公开价格接口列出 96 个分组，站内 ¥1 = $1；GPT-6.1 Sol 的 Codex-Gpt-1 分组 0.0478x，Claude Sonnet 5.5 的 Kiro-Claude-1 分组 0.1147x、Claude-Code-1 分组 0.1471x | 运营方自荐（2026-12-03）；[公开价格 JSON](https://www.plusapi.cn/api/pricing)；[Issue #69](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/69) |
| ZeroShell | [ZeroShell](https://zeroshell.top/register) | 站内 ¥1 = $1；公开价格接口列出 82 个模型，低价与稳定两个分组均为 1.5x 官方美元价 | 运营方自荐（2026-12-03）；[公开价格 JSON](https://zeroshell.top/api/pricing)；[Issue #45](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/45) |
| Loop.Ai | [Loop.Ai](https://vibeloop.cc/register) | 公开模型广场 JSON 无需登录；价格按官方美元价乘分组倍率、以站内美元额度计，按 ¥7 = $1 折算：ChatGPT-Pro 主力分组 0.2x（GPT-6.1 Sol 输入 ¥2.80、输出 ¥14.00 / 1M）、GPT Ultra 0.45x、Grok Ultra 0.54x、Gemini Ultra 0.95x；Claude 满血 kiro 分组按 Credit 计费（0.27 / Credit），与 token 报价分开 | 运营方自荐（2026-12-03）；[公开价格 JSON](https://vibeloop.cc/api/v1/model-plaza)；[Issue #64](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/64) |
| CodeI Lab | [CodeI Lab](https://www.codeilab.com/) | OpenAI / Anthropic 双协议，可一条命令接 Claude Code、Codex CLI；模型只有 GPT 系列（GPT-6 Astra / Sol、6.1 Sol / Terra、5.6 Sol / Terra）；按量付费、无免费额度，另有 Trial $3/周起套餐，未公布逐模型倍率 | 运营方自荐（2026-11-04）；[价格页](https://www.codeilab.com/pricing)；[Issue #46](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/46) |
| YisamaAPI | [YisamaAPI](https://api.yisama.asia/sign-up) | OpenAI 与 Anthropic 接口，覆盖 GPT / Claude / Gemini / DeepSeek / Qwen / Kimi / GLM / MiniMax 及生图视频；公开 `/api/pricing` 给模型与分组倍率；每日全站共享 1000 万 Token 免费额度，不支持开票 | 运营方自荐（2026-12-15）；[公开价格 JSON](https://api.yisama.asia/api/pricing)；[Issue #53](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/53) |
| AgentGate | [AgentGate](https://agentgate.cc/sign-up) | OpenAI / Anthropic / Gemini 三协议，公开接口在架 39 个模型；站内 1 元 = 1 刀，接口 group_ratio 为 Claude 与国产 1.1、OpenAI 0.4 / 0.5、Gemini 0.5；已取消注册赠送与邀请奖励 | 运营方自荐（2026-12-10）；[公开价格 JSON](https://agentgate.cc/api/pricing)；[Issue #55](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/55) |
| 九歌 API | [九歌 API](https://api.tdcqcx.cn/register) | OpenAI 兼容，Base URL `https://api.tdcqcx.cn/v1`；模型广场列出 27 个型号，含 Claude Opus 5.5 / Sonnet 5.5 / Fable 5.2 与 GPT-6 系列；支付宝、微信 | 运营方提交（2026-12-15）；[模型广场](https://api.tdcqcx.cn/model-plaza)；[Issue #60](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/60) |
| NexoToken | [NexoToken](https://www.nexotoken.net/register) | 按量计费加会员方案；OpenAI 兼容与 Anthropic 并存，示例型号 `claude-opus-5-5` / `gpt-6.2-sol` / `gemini-4-neon`；邮箱注册需验证码与 Turnstile，邀请码选填 | 运营方自荐（2026-12-04）；[公开价格 JSON](https://www.nexotoken.net/api/pricing)；[Issue #78](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/78) |
| NiceAI | [NiceAI](https://niceai.dev/register) | 基于 sub2api，一个账户调 Claude / GPT / Gemini；API 地址 `https://api.niceai.dev`，OpenAI 端加 `/v1`、Claude 不加、Gemini 走 `/v1beta`；按官方价乘分组倍率，控制台显示实时倍率 | 运营方自荐（2026-12-05）；[文档站](https://wiki.niceai.dev/)；[Issue #79](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/79) |
| WAMO · 万模汇 | [WAMO · 万模汇](https://aiwmh.com/sign-up) | OpenAI 兼容，Base URL `https://aiwmh.com/v1`；公开 `/api/pricing` 逐模型给官方对照价与站内售价，当前 104 条模型与分组记录 | 运营方提交（2026-12-05）；[公开价格 JSON](https://aiwmh.com/api/pricing)；[Issue #80](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/80) |
| 小辰 AI 中转站 | [小辰 AI 中转站](https://api.208314.xyz/login) | OpenAI 兼容；公开型号 `kimi-k3`、`glm-5.3` / `5.2` / `5.3-flash`、`deepseek-v4.1-flash` / `v4-flash`；当前分组倍率 0.05x，实付按美元每百万 Token 计；邮箱注册，无注册赠送 | 运营方自投（2026-12-07）；[模型广场](https://api.208314.xyz/model-plaza)；[Issue #83](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/83) |
| PingCode AI | [PingCode AI](https://pingcode.ai/login) | 官网列 Claude / OpenAI / Gemini / DeepSeek / Grok / Kimi / Z.ai，Base URL `https://api.pingcode.ai/v1`，可接 Claude Code 与 Codex；按量计费；首页「免费领千万 Token」缺领取条件，按待核实活动记录 | 用户建议（2026-12-07）；[价格页](https://pingcode.ai/pricing)；[Issue #85](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/85) |
| x-盾中转站 | [x-盾中转站](https://key.x-dun.com/register) | OpenAI 兼容，一把 Key 接 Claude / GPT / Gemini 共 31 个模型；按模型标价直接扣费，人民币 1:1 充值，最低 ¥40，注册送 ¥1 体验额度 | 运营方自荐（2026-12-15）；[价格页](https://key.x-dun.com/prices)；[Issue #86](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/86) |
| LiteHub API | [LiteHub API](https://www.litehub.cc/register) | OpenAI 兼容，主打 GPT 系列，GPT-Pro 分组 0.14x；起充 ¥10，微信支付，支持退款、不开发票；有签到、新用户试用额度与首充立返 5% | 运营方自荐（2026-12-15）；[价格页](https://www.litehub.cc/pricing)；[Issue #89](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/89) |
| OriginCoder | [OriginCoder](https://origincoder.com/register) | OpenAI 兼容，另支持 Claude 与 Gemini 原生协议，可接 Codex；全球站按美元计 Token，DeepSeek Flash 当前输入输出均为 $0，其余型号另计费 | 运营方自荐（2026-12-13）；[模型广场](https://origincoder.com/model-plaza)；[Issue #94](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/94) |
| SuperAI | [SuperAI](https://superai.sbs/register) | OpenAI 兼容，Base URL `https://api.superai.sbs/v1`，站方称 115 个模型；站内 ¥1 = 1 额度，最低充值 ¥5；站方标注最低倍率 GPT 0.06x / Claude 0.1x / DeepSeek 0.12x / Gemini 0.55x，注册送 ¥0.08 | 运营方自荐（2026-12-15）；[价格页](https://superai.sbs/pricing)；[Issue #95](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/95) |
| TokenWorks（tokenworks.dev） | [TokenWorks](https://tokenworks.dev/register) | OpenAI 兼容的 New API 站点，公开型号 `gpt-6.2-astra` / `gpt-6.3-astra`，标价输入 $0.15、输出 $0.75；USDT / USDC 充值，1 USDT = $1；新账户 $0.50；站方自述第三方转发、上游附加系统提示词且 `max_tokens` 不生效；与已收录的 token8341.com 无关；本次自动访问超时 | 运营方自荐（2026-12-13）；[Issue #96](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/96) |
| 追光API（ChaseLux） | [追光API](https://chaselux.com/register) | OpenAI SDK 兼容，支持 Claude / GPT / Gemini / Grok / DeepSeek / Kimi / GLM，站方称 29 个计费分组，公开分模型倍率；此前的 ¥10 福利需专属推广码且首充后解锁 | 运营方自荐（2026-12-15）；[模型广场](https://chaselux.com/model-plaza)；[Issue #99](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/99) |
| iAgent | [iAgent](https://ai.iagent.dev/register) | 支持 GPT / Claude，提供 Codex 与 Claude Code 接入示例，可用 CC Switch 导入；按模型、分组与实际用量计费，文档区分基础价与含倍率价；倍率待核验 | 运营方自荐（2026-12-14）；[计费说明](https://ai.iagent.dev/docs/billing)；[Issue #102](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/102) |
| CoderPlan | [CoderPlan](https://coderplan.ai/register) | OpenAI（chat/completions、responses）与 Anthropic Messages 双协议，51 个型号，可接 Claude Code / Cursor / Codex CLI / Gemini CLI；¥1 = $1 额度，按量付费，额度不过期、未用可退 | 运营方自荐（2026-12-15）；[价格页](https://coderplan.ai/pricing)；[Issue #104](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/104) |
| RamoFio | [RamoFio](https://ramofio.com/register) | OpenAI 兼容与 Anthropic 兼容，分组示例 CCMax / Kiro / Gemini(Vertex) / GPT(Pro)；按量计费，公开 `/api/pricing`；加入官方群私信运营者可兑 3 个试用额度 | 运营方自荐（2026-12-15）；[价格页](https://ramofio.com/pricing)；[Issue #105](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/105) |
| 易拓 AI | [易拓 AI](https://www.yituohub.si/sign-up) | OpenAI 兼容；`gpt-codex` 分组可查 `gpt-6.2-sol` / `gpt-6.3-astra`，`claude` 分组可查 `claude-opus-5-5`；按用量计费，¥29 档到账 100 个站内额度；`gpt-6.2-sol` 在 gpt-codex 组为每百万 Token 输入 4、输出 20 个额度（含分组倍率）；模型广场需登录 | 运营方补充（2026-12-15）；[Issue #107](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/107) |

## 倍率待补充

这些站点目前仍值得关注，但公开信息不足以排出可靠倍率；后续核验到明确价格后再移入上面的排序表。

| 站点 | URL | 当前信息 | 页面状态 | 信息来源 |
| --- | --- | --- | --- | --- |
| Tokens Kingdom | [Tokens Kingdom](https://tokenskingdom.com/register?aff=5FEWPVUHQVJ5) | 本次访问触发 Cloudflare 拦截；倍率未确认 | 本次访问受限（2026-08-27） | 用户提供；本地访问核验 |
| 君の公益 | [君の公益](https://muyuan.do/) | 本次未通过 Cloudflare 安全验证；倍率未确认 | 本次访问受限（2026-08-27） | [站长近况帖](https://linux.do/t/topic/1811633)；本地访问核验 |
| IKunCode | [IKunCode](https://api.ikuncode.cc/register) | 页面提示当前地区不可用；倍率未确认 | 当前地区不可用（2026-08-27） | 本地访问核验 |
| Redapi | [Redapi](https://redapi.vip/register) | Anthropic 与 OpenAI 双协议，宣称注册送 $5 站内余额；官网未提供可公开读取的价格接口 | 注册页可访问（2026-12-03） | [Issue #63](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/63)；[官网](https://redapi.vip/) |
| MartLLM（原 UberLLM） | [MartLLM](https://martllm.com/signup) | 模型市场，宣称 570 多个文本、图像、视频、音乐与语音模型，提供 OpenAI 兼容与 Anthropic 原生入口；$5 起充，银行卡与 PayPal 另收 5.5% + $0.50；官网未提供可公开读取的价格接口 | 注册页可访问（2026-12-03）；uberllm.dev 已跳转 martllm.com | [Issue #57](https://github.com/1sh1ro/ai-api-zhongzhuan/issues/57)；[官网](https://martllm.com/) |

表中的页面状态只表示本次核验时观察到的页面结果，**不保证注册一定成功，也不代表模型、额度或服务长期可用**。

## 待恢复或待人工核验

| 站点 | URL | 当前情况 | 来源 |
| --- | --- | --- | --- |
| Huainova 公益站 | [Huainova](https://ai.huaibao.top/register) | 当前公告称渠道几乎全部失效，等待新渠道开放；倍率未确认 | [开放注册帖](https://linux.do/t/topic/2208888)；[站点](https://ai.huaibao.top/register)；本地访问核验（2026-08-27） |
| 黑与白公益站 | [黑与白](https://cdk.hybgzs.com/) | 当前登录页要求 LINUX DO、Catalley、GitHub 或 WebAuthn 等方式，倍率未确认 | [使用教程](https://linux.do/t/topic/2051930)；本地访问核验（2026-08-27） |

## 怎么使用 API 中转站

大多数 New API / One API 兼容站会提供两个关键参数：

```text
Base URL: https://example.com/v1
API Key:  在站点控制台自行创建
```

常见客户端包括 Codex、Claude Code、CC Switch、Cherry Studio、OpenCode 和 OpenClaw。不同站点对 `/v1`、Responses API、Claude 原生协议、客户端 User-Agent 和模型名称的要求不同，请优先阅读该站公告，不要用高频测活请求消耗公益资源。可参考 [LINUX DO 公益站入门讨论](https://linux.do/t/topic/2265743)。

## 用 AI 客户端找中转站

仓库带一个 `relay-finder` 技能。装好之后直接说“我主要用 Claude Code，预算每月 50 元”，AI 会读取本站公开报价数据，按模型、综合倍率和风险分组筛选，给出候选、核验日期和注册入口。

一句话安装，需要 Node.js 18 以上：

```bash
npx skills add 1sh1ro/ai-api-zhongzhuan --skill relay-finder
```

安装后可以这样问：

- 我主要用 Claude Code 写代码，预算每月 50 元，找 3 个便宜的中转站。
- 有没有支持支付宝、能生图、综合倍率低于 0.2 的中转站？
- 给 Codex 找个便宜稳定的站，不要 Kiro、逆向或号池分组。

技能读取 `https://ai.xulas.fun/data/finder.json`，不调用任何模型接口，不按推广收益排序；注册链接带推广参数的会单独标注。完整说明见 [skills/relay-finder/SKILL.md](skills/relay-finder/SKILL.md)，网页介绍见 [ai.xulas.fun/skill/](https://ai.xulas.fun/skill/)。

## 订阅与账号类比价

`relay-finder` 比的是按量付费的 API。包月订阅（ChatGPT Plus、Claude Pro、Gemini AI Pro）和账号类商品（成品号、代充、卡密、车位）不在它的数据里，计价方式也不同：官方按地区定价，第三方按交付方式和质保天数定价。

这部分可以用同一作者的 [`cheapest-ai`](https://github.com/1sh1ro/cheapest-ai) 技能。流程是先取官方各地区的名义价与含税费的实际支出做基准，再按档位和质保口径核对第三方报价，输出带观察时间、链接和核验状态的结果。

安装与其他技能一致，把仓库里的 `SKILL.md` 和 `references/` 放到 `.claude/skills/cheapest-ai/`，或让支持 skills 的客户端直接读取该仓库。

可以这样问：

- ChatGPT Plus 哪个区最便宜，实际要付多少钱？
- Claude Pro 的官方价和第三方渠道差多少？
- 成品号、代充、拼车三种买法，按单位成本算哪个划算？

示例（2026-12-13 实测，价格随时变化）：ChatGPT Plus 官方菲律宾区 App Store ₱999 约 ¥104/月，代充约 ¥73，双质保 30 天的成品号约 ¥44。成品号的注册邮箱和恢复方式在卖家手上，存在被找回和封禁的风险，不要在上面绑定付款方式或 API Key，也不要和本站中转站的密钥混用。

技能本身不承诺最低价，也不代下单；第三方账号类商品只作为行情记录出现在结果里。

## 收录原则

- 只收录公开注册页、官网或可追溯的公开来源。
- 不收录或传播公共 API Key、Cookie、账号、兑换码、后台链接和疑似泄露凭据。
- 部分 URL 的参数或路径包含推广标识，可能给链接提供者或注册者带来额度等权益；推荐位会明确标记，模型倍率表仍按条目注明的价格口径排序。
- “免费”“倍率”和“支持模型”必须带核验日期或标注为用户提供/历史信息。
- 站点失效、停止注册或争议较大时，移动到待核验区，不静默删除历史。

欢迎通过 [Issue](../../issues/new) 提交可公开访问的 AI API 中转站，并附上官网/注册链接和可追溯的公开来源。

完整结构化数据见 [`data/sites.json`](data/sites.json)，提交新站或更新状态请阅读 [`CONTRIBUTING.md`](CONTRIBUTING.md)。

## 风险说明

第三方 API 中转可能存在日志留存、模型掺水、能力裁剪、限流、突然关站、余额失效和上游合规风险。本站仅做信息导航，不运营、不担保任何第三方服务，也不鼓励绕过模型厂商或站点自身的使用规则。

## 致谢

仓库的信息密度和检索关键词参考了 [bubblevv/ai-api-gongyi-nav](https://github.com/bubblevv/ai-api-gongyi-nav)，本站内容与数据结构为独立整理。

<a id="modelrush"></a>


