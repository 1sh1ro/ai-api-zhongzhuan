---
name: relay-finder
description: 根据用户需求（用途、模型、预算、支付方式、风险偏好）从 AI API 比价雷达的公开报价数据里筛选中转站，输出综合倍率、核验日期、风险标记与站点链接。用户问“哪家中转站便宜”“Claude Code 用哪家”“支持支付宝的中转”“不要逆向分组”时使用。
---

# 中转站选站

## 数据来源

- 默认读取 `https://ai.xulas.fun/data/finder.json`，每次站点构建时生成，包含站点、模型、已折算的综合倍率、核验日期和风险标记。
- 离线或需要固定版本时，用 `--data <本地路径>` 指向下载好的 `finder.json`。
- 字段说明见 `references/data.md`。

## 流程

1. 从用户的话里抽取条件：用途、模型或家族、预算或可接受倍率、支付方式、是否接受 Kiro / 逆向 / 号池分组、是否必须有免费额度。
2. 缺少关键条件时只问一个问题，优先问“主要用哪个模型或哪类客户端”。用户说“随便”就按家族主力模型给候选。
3. 运行脚本：

```bash
node scripts/find.mjs --family claude --max-ratio 0.2 --limit 3
node scripts/find.mjs --model sonnet --risk exclude --json
node scripts/find.mjs --list-models
node scripts/find.mjs --station znbcode
```

4. 输出前三到五个候选，每个候选写清楚：站点名、模型、分组、综合倍率、输入与输出的人民币单价（有就写）、核验日期、风险标记、站点页链接。
5. 最后一行说明数据构建日期，以及“报价会过期、支付方式和协议需到站点确认”。

## 规则

- 只使用脚本返回的数据，不补充外部价格，不编造站点或倍率。
- 没有匹配结果就直说没有，并给出放宽条件的建议（提高 `--max-ratio`、允许风险分组、换一个模型）。
- 不要把“暂无报价”的站点说成便宜；没有可比报价就不参与推荐。
- 注册链接可能带推广参数，展示时说明“含推广参数”。
- 数据里没有支付方式、协议、最低充值字段，用户问到时直说没有收录，并给出站点页链接让用户自行确认。
- 输出用中文；价格统一用人民币每百万 token，倍率保留三位小数。
- 默认排除 Kiro / 逆向 / 号池分组；用户明确接受时才加 `--risk allow`，并在结果里标注。

## 常见需求映射

| 用户说法 | 参数 |
| --- | --- |
| Claude Code、Claude、写代码 | `--family claude` |
| Codex、GPT、OpenAI | `--family gpt` |
| 生图、画图 | `--family image`（按次计费，按每次价格排序） |
| 国产模型、GLM、DeepSeek、Kimi | `--family glm` / `deepseek` / `kimi` |
| 倍率低于 0.1 | `--max-ratio 0.1` |
| 不要逆向、不要号池 | `--risk exclude` |
| 评分高的站 | `--min-score 70` |

## 局限

- 数据来自站点公开价格页、接口与用户提交，没有做真实 API 调用验真。
- 生图报价按次计费，`--family image` 时按每次价格排序，`--max-ratio` 不适用。
- 免费额度、支付方式、协议支持尚未结构化，技能不能据此筛选。
