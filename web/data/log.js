window.XC_LOG = {
  "meta": {
    "site": "xinxicha",
    "title": "中国游戏厂商海外信息差监控",
    "subtitle": "20 款国产游戏 × 50 个英文 SEO 关键词 · 每日巡检 · 含 P1→P2→P3 回退逻辑",
    "schema_version": 1,
    "generated_at_cst": "2027-01-01 16:31:53",
    "data_mode": "live",
    "spec_sha": "9cd00c7db5c7eaadc02f7596ffc2cb436a7f30f71b359e7206365c9016898d5d",
    "network": false,
    "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
    "alert": null,
    "duration_sec": 1708.7,
    "counts": {
      "days": 30,
      "games_logged": 24
    },
    "trends_anchor": {
      "enabled": true,
      "low": "mobile game",
      "high": "video games",
      "min_span": 15,
      "note": "搜索水位（展示用，不参与评分；另出「水位名次」列以保证每款可区分）：Google Trends 每批都把本批最高值归一成 100（整数），批内分辨率下限＝最高词的 1%，故跨批次、跨游戏比较必须靠同批锚点校准。做法＝把「游戏词 + 冷锚点 low + 热锚点 high」放进同一批请求（pytrends 单批上限 5 词，故每批装 collection.trends_batch_size 个游戏词 + 两个锚点；2026-10-20 起由 prefetch_trends 批量预取，请求数由每款 1 次降到约 N/批），按 7 日序列均值做双锚折线定标：冷锚以下用「50 × 游戏均值 ÷ 冷锚均值」铺在 0-50，冷锚到热锚之间用「50 + 50 ×（游戏均值 − 冷锚均值）÷（热锚均值 − 冷锚均值）」映射到 50-100，越界不截断（高于热锚保留 >100 并注明）。用折线而非单段线性的原因：单段线性会把所有低于冷锚的款统一压成 0（run #22 实测 8 款挤 0.0、8 款挤 100.0）。冷锚均值必须 > 0 才能充当 50 分界：批内被压成 0 的锚点会让折线退化成「所有游戏都落在 50.0」的假分界（2026-10-20 run #23 实测 13 款并列 50.0），故冷锚均值 ≤ 0 时自动降级为「单锚点比例定标」（优先热锚）；热锚缺失、冷锚缺失、两锚均值跨度 < min_span 同样降级。取不到留空「—」并写明原因，不做 stale 兜底（逐款水位各异，借源级上次值会张冠李戴）。刻意不另发锚点批次：2026-10-20 实测请求数 21→42 会撞 Google 窗口配额，把占 30% 权重的变化率分项打到 13/21 款 stale。量级选型（run #23 实测教训）：热锚若比所有游戏都热，就会成为批内归一化基准、把弱游戏的相对值压到整数下限（当轮 13 款 game_mean=0、trends_rise stale 14/21），故把 low 由 gacha game 上调为 mobile game，让冷锚均值稳定 > 0、弱游戏不再落进 50.0 假分界；high= gaming 量级过大、自己反而成为批内归一化基准（run #24 实测热锚批内均值 40.1、冷锚仅 2.4），把弱游戏的相对值压到整数下限，连带其 7 日首点为 0 使变化率不可算 —— trends_rise（占 30% 权重）stale 随锚点量级上升（无锚点 4/21 → 单锚同批 6/21 → 双锚 gaming 14/21），即「为展示水位塞进同批的锚点词」正在损伤评分链路；故 high 由 gaming 下调为 video games（量级更接近游戏群，备选 Steam），代价是冷/热跨度收窄、部分强游戏可能越过热锚（已注明不截断，run #24 后待 CI 复核）。批内分辨率下限是硬约束：低于「本批最高词 1%」的款在数值上必然并列 0，差异由「水位名次」列的次键（Trends 7d → Reddit 24h → 游戏名）体现。"
    },
    "scoring_note": "2026-10-22 由规格表的 30/20/15/15/10/10 调整为 20/15/15/20/15/15：业务重心从「海外声量」转向「可下手的机会窗口」，人工基线三项合计由 35% 提到 50%，纯声量两项由 50% 降到 35%。上线窗口同期由「7 天内最高」的阶梯改为折线：提前 80 天是关键词占位峰值（100 分），越临近上线竞争越饱和、逐段递减，上线 60 天后归零（原实现 >90 天仍给 40 分，与「长期埋伏最低」文案不符）。离线用当日在库 29 款复核：总分区间 20–62.5 → 21.5–68.8，「做数据表占位」5→7 款，前四名不变；代价是人工字段仅 5 档、约四分之一款有确定档期，唯一取值数 24→22，区分度略降。规格表「MVP字段表」F13 的 5×20% 旧公式仍为废弃状态",
    "days_tracked": 30
  },
  "days": [
    {
      "date": "2026-11-30",
      "runs": [
        {
          "at": "2026-11-30 18:13:16",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1709.1,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 6,
              "failed": 18,
              "skipped": 0
            },
            "reddit": {
              "attempted": 4,
              "ok": 0,
              "failed": 4,
              "skipped": 20
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 61.7,
        "phantom-blade-zero": 60.2,
        "roco-kingdom-world": 60.8,
        "star-valley": 52.5,
        "project-origin": 62.0,
        "project-mugen-neverness": 58.4,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 56.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 36.8,
        "hunger": 61.5,
        "sword-x-staff": 48.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 44.2,
        "arknights-endfield": 49.0,
        "azur-promilia": 71.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 63.5,
        "neverness-to-everness": 48.2,
        "silver-palace": 82.5,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-02",
      "runs": [
        {
          "at": "2026-12-02 01:45:06",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1700.8,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 3,
              "failed": 21,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 61.5,
        "phantom-blade-zero": 60.0,
        "roco-kingdom-world": 60.8,
        "star-valley": 54.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 58.3,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 56.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 36.8,
        "hunger": 60.0,
        "sword-x-staff": 48.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 45.8,
        "arknights-endfield": 49.0,
        "azur-promilia": 71.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 46.5,
        "neverness-to-everness": 48.2,
        "silver-palace": 80.8,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-03",
      "runs": [
        {
          "at": "2026-12-03 07:07:04",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1700.2,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 12,
              "failed": 12,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 55.4,
        "phantom-blade-zero": 56.9,
        "roco-kingdom-world": 60.8,
        "star-valley": 74.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 59.7,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 53.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 36.8,
        "hunger": 49.5,
        "sword-x-staff": 57.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 45.8,
        "arknights-endfield": 46.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 42.0,
        "neverness-to-everness": 48.2,
        "silver-palace": 80.6,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-04",
      "runs": [
        {
          "at": "2026-12-04 10:25:10",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1700.0,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 0,
              "failed": 24,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 55.4,
        "phantom-blade-zero": 56.9,
        "roco-kingdom-world": 60.8,
        "star-valley": 74.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 59.6,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 51.8,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 36.8,
        "hunger": 49.5,
        "sword-x-staff": 57.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 46.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 42.0,
        "neverness-to-everness": 48.2,
        "silver-palace": 80.5,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-05",
      "runs": [
        {
          "at": "2026-12-05 17:25:15",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1701.7,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 11,
              "failed": 13,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 55.3,
        "phantom-blade-zero": 56.8,
        "roco-kingdom-world": 60.8,
        "star-valley": 71.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 59.5,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 56.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 36.8,
        "hunger": 49.5,
        "sword-x-staff": 49.8,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 46.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 40.5,
        "neverness-to-everness": 48.2,
        "silver-palace": 67.9,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-06",
      "runs": [
        {
          "at": "2026-12-06 17:12:23",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1700.0,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 11,
              "failed": 13,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 55.2,
        "phantom-blade-zero": 59.7,
        "roco-kingdom-world": 60.8,
        "star-valley": 72.5,
        "project-origin": 65.0,
        "project-mugen-neverness": 59.4,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 59.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 36.8,
        "hunger": 52.5,
        "sword-x-staff": 46.8,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 46.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 45.0,
        "neverness-to-everness": 48.2,
        "silver-palace": 81.8,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-07",
      "runs": [
        {
          "at": "2026-12-07 18:11:25",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1711.1,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 11,
              "failed": 13,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 58.1,
        "phantom-blade-zero": 59.6,
        "roco-kingdom-world": 60.8,
        "star-valley": 74.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 68.3,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 65.2,
        "last-asylum-plague": 44.2,
        "clash-of-critters": 36.8,
        "hunger": 61.5,
        "sword-x-staff": 48.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 49.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 52.5,
        "neverness-to-everness": 48.2,
        "silver-palace": 81.6,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-08",
      "runs": [
        {
          "at": "2026-12-08 20:16:23",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1703.9,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 11,
              "failed": 13,
              "skipped": 0
            },
            "reddit": {
              "attempted": 4,
              "ok": 0,
              "failed": 4,
              "skipped": 20
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 9 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 58.0,
        "phantom-blade-zero": 59.5,
        "roco-kingdom-world": 60.8,
        "star-valley": 74.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 74.7,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 65.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 36.8,
        "hunger": 60.0,
        "sword-x-staff": 46.8,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 49.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 36.8,
        "aniimo": 46.5,
        "neverness-to-everness": 48.2,
        "silver-palace": 81.5,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-09",
      "runs": [
        {
          "at": "2026-12-09 21:05:38",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1700.2,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 11,
              "failed": 13,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 9 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 54.9,
        "phantom-blade-zero": 59.4,
        "roco-kingdom-world": 60.8,
        "star-valley": 74.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 76.1,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 56.2,
        "last-asylum-plague": 44.2,
        "clash-of-critters": 36.8,
        "hunger": 52.5,
        "sword-x-staff": 46.8,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 49.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 36.8,
        "aniimo": 45.0,
        "neverness-to-everness": 48.2,
        "silver-palace": 81.4,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-10",
      "runs": [
        {
          "at": "2026-12-10 23:44:51",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1697.7,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 7,
              "failed": 17,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 54.8,
        "phantom-blade-zero": 56.3,
        "roco-kingdom-world": 60.8,
        "star-valley": 57.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 76.0,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 56.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 36.8,
        "hunger": 49.5,
        "sword-x-staff": 46.8,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 49.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 45.0,
        "neverness-to-everness": 46.8,
        "silver-palace": 81.2,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-12",
      "runs": [
        {
          "at": "2026-12-12 00:46:13",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1708.8,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 0,
              "failed": 24,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 54.6,
        "phantom-blade-zero": 56.1,
        "roco-kingdom-world": 60.8,
        "star-valley": 55.5,
        "project-origin": 65.0,
        "project-mugen-neverness": 75.9,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 56.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 36.8,
        "hunger": 49.5,
        "sword-x-staff": 46.8,
        "wenjian-changsheng": 59.2,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 49.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 46.5,
        "neverness-to-everness": 48.2,
        "silver-palace": 81.0,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-13",
      "runs": [
        {
          "at": "2026-12-13 00:00:20",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1705.6,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 10,
              "failed": 14,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        },
        {
          "at": "2026-12-13 22:49:25",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1703.7,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 10,
              "failed": 14,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 9 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 54.6,
        "phantom-blade-zero": 76.1,
        "roco-kingdom-world": 60.8,
        "star-valley": 57.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 55.8,
        "naruto-mobile-global": 64.5,
        "the-outcast": 55.5,
        "where-winds-meet": 73.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 36.8,
        "hunger": 52.5,
        "sword-x-staff": 48.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 64.5,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 36.8,
        "aniimo": 63.5,
        "neverness-to-everness": 57.2,
        "silver-palace": 80.9,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-14",
      "runs": [
        {
          "at": "2026-12-14 23:59:03",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1703.2,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 9,
              "failed": 15,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 限流/异常：The request failed: Google returned a response with code 429",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 54.5,
        "phantom-blade-zero": 76.0,
        "roco-kingdom-world": 60.8,
        "star-valley": 55.5,
        "project-origin": 65.0,
        "project-mugen-neverness": 55.7,
        "naruto-mobile-global": 63.0,
        "the-outcast": 57.0,
        "where-winds-meet": 73.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 36.8,
        "hunger": 52.5,
        "sword-x-staff": 48.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 64.5,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 63.5,
        "neverness-to-everness": 48.2,
        "silver-palace": 80.8,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-16",
      "runs": [
        {
          "at": "2026-12-16 04:40:51",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1701.6,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 10,
              "failed": 14,
              "skipped": 0
            },
            "reddit": {
              "attempted": 4,
              "ok": 0,
              "failed": 4,
              "skipped": 20
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        },
        {
          "at": "2026-12-16 20:42:58",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1699.4,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 10,
              "failed": 14,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 54.3,
        "phantom-blade-zero": 55.8,
        "roco-kingdom-world": 60.8,
        "star-valley": 52.5,
        "project-origin": 65.0,
        "project-mugen-neverness": 55.5,
        "naruto-mobile-global": 63.0,
        "the-outcast": 57.0,
        "where-winds-meet": 53.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 36.8,
        "hunger": 51.0,
        "sword-x-staff": 48.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 47.5,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 43.5,
        "neverness-to-everness": 45.2,
        "silver-palace": 80.6,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-17",
      "runs": [
        {
          "at": "2026-12-17 15:34:25",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1702.3,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 10,
              "failed": 14,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 54.2,
        "phantom-blade-zero": 55.7,
        "roco-kingdom-world": 60.8,
        "star-valley": 52.5,
        "project-origin": 65.0,
        "project-mugen-neverness": 55.4,
        "naruto-mobile-global": 63.0,
        "the-outcast": 57.0,
        "where-winds-meet": 53.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 36.8,
        "hunger": 51.0,
        "sword-x-staff": 48.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 44.5,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 43.5,
        "neverness-to-everness": 45.2,
        "silver-palace": 80.5,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-18",
      "runs": [
        {
          "at": "2026-12-18 14:55:47",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1708.6,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 10,
              "failed": 14,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 54.1,
        "phantom-blade-zero": 55.6,
        "roco-kingdom-world": 60.8,
        "star-valley": 52.5,
        "project-origin": 65.0,
        "project-mugen-neverness": 55.2,
        "naruto-mobile-global": 63.0,
        "the-outcast": 57.0,
        "where-winds-meet": 53.2,
        "last-asylum-plague": 44.2,
        "clash-of-critters": 36.8,
        "hunger": 49.5,
        "sword-x-staff": 48.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 47.5,
        "azur-promilia": 54.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 43.5,
        "neverness-to-everness": 45.2,
        "silver-palace": 80.4,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-19",
      "runs": [
        {
          "at": "2026-12-19 14:32:52",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1697.5,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 10,
              "failed": 14,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 54.0,
        "phantom-blade-zero": 55.5,
        "roco-kingdom-world": 59.2,
        "star-valley": 54.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 55.1,
        "naruto-mobile-global": 63.0,
        "the-outcast": 57.0,
        "where-winds-meet": 53.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 36.8,
        "hunger": 49.5,
        "sword-x-staff": 48.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 47.5,
        "azur-promilia": 54.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 43.5,
        "neverness-to-everness": 45.2,
        "silver-palace": 60.3,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-20",
      "runs": [
        {
          "at": "2026-12-20 14:34:28",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1700.0,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 10,
              "failed": 14,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 52.5,
        "phantom-blade-zero": 58.5,
        "roco-kingdom-world": 57.8,
        "star-valley": 54.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 55.0,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 56.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 36.8,
        "hunger": 52.5,
        "sword-x-staff": 48.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 47.5,
        "azur-promilia": 63.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 43.5,
        "neverness-to-everness": 45.2,
        "silver-palace": 60.2,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-21",
      "runs": [
        {
          "at": "2026-12-21 15:35:05",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1708.1,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 10,
              "failed": 14,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 52.4,
        "phantom-blade-zero": 65.9,
        "roco-kingdom-world": 57.8,
        "star-valley": 57.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 54.9,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 59.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 36.8,
        "hunger": 51.0,
        "sword-x-staff": 48.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 47.5,
        "azur-promilia": 54.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 49.5,
        "neverness-to-everness": 45.2,
        "silver-palace": 60.1,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-22",
      "runs": [
        {
          "at": "2026-12-22 15:57:18",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1699.2,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 10,
              "failed": 14,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 50.8,
        "phantom-blade-zero": 65.8,
        "roco-kingdom-world": 57.8,
        "star-valley": 57.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 57.8,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 65.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 36.8,
        "hunger": 51.0,
        "sword-x-staff": 51.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 47.5,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 49.5,
        "neverness-to-everness": 45.2,
        "silver-palace": 63.0,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-23",
      "runs": [
        {
          "at": "2026-12-23 15:33:02",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1698.9,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 12,
              "failed": 12,
              "skipped": 0
            },
            "reddit": {
              "attempted": 4,
              "ok": 0,
              "failed": 4,
              "skipped": 20
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 64.2,
        "phantom-blade-zero": 59.7,
        "roco-kingdom-world": 57.8,
        "star-valley": 57.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 57.6,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 59.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 35.2,
        "hunger": 52.5,
        "sword-x-staff": 57.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 52.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 46.5,
        "neverness-to-everness": 65.2,
        "silver-palace": 63.0,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-24",
      "runs": [
        {
          "at": "2026-12-24 15:47:03",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1698.3,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 11,
              "failed": 13,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 64.1,
        "phantom-blade-zero": 56.6,
        "roco-kingdom-world": 57.8,
        "star-valley": 57.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 57.5,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 56.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 35.2,
        "hunger": 52.5,
        "sword-x-staff": 65.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 58.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 42.0,
        "neverness-to-everness": 65.2,
        "silver-palace": 59.9,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-25",
      "runs": [
        {
          "at": "2026-12-25 16:03:54",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1707.1,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 11,
              "failed": 13,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 73.5,
        "phantom-blade-zero": 56.5,
        "roco-kingdom-world": 57.8,
        "star-valley": 54.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 57.4,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 56.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 35.2,
        "hunger": 49.5,
        "sword-x-staff": 65.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 58.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 42.0,
        "neverness-to-everness": 65.2,
        "silver-palace": 59.8,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-26",
      "runs": [
        {
          "at": "2026-12-26 15:38:13",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1711.7,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 11,
              "failed": 13,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 73.4,
        "phantom-blade-zero": 56.4,
        "roco-kingdom-world": 57.8,
        "star-valley": 54.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 57.3,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 65.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 35.2,
        "hunger": 52.5,
        "sword-x-staff": 65.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 58.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 42.0,
        "neverness-to-everness": 65.2,
        "silver-palace": 59.7,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-27",
      "runs": [
        {
          "at": "2026-12-27 15:29:58",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1705.8,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 11,
              "failed": 13,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 73.3,
        "phantom-blade-zero": 65.3,
        "roco-kingdom-world": 57.8,
        "star-valley": 57.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 64.6,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 73.2,
        "last-asylum-plague": 45.8,
        "clash-of-critters": 35.2,
        "hunger": 52.5,
        "sword-x-staff": 57.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 49.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 45.0,
        "neverness-to-everness": 49.8,
        "silver-palace": 59.6,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-28",
      "runs": [
        {
          "at": "2026-12-28 16:26:14",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1703.8,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 11,
              "failed": 13,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 73.2,
        "phantom-blade-zero": 73.2,
        "roco-kingdom-world": 57.8,
        "star-valley": 57.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 64.5,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 73.2,
        "last-asylum-plague": 42.8,
        "clash-of-critters": 35.2,
        "hunger": 61.5,
        "sword-x-staff": 48.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 49.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 48.0,
        "neverness-to-everness": 46.8,
        "silver-palace": 62.5,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-29",
      "runs": [
        {
          "at": "2026-12-29 16:36:20",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1710.2,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 12,
              "failed": 12,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 63.8,
        "phantom-blade-zero": 63.8,
        "roco-kingdom-world": 59.2,
        "star-valley": 57.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 65.9,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 73.2,
        "last-asylum-plague": 57.8,
        "clash-of-critters": 36.8,
        "hunger": 69.5,
        "sword-x-staff": 48.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 49.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 48.0,
        "neverness-to-everness": 46.8,
        "silver-palace": 60.9,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-30",
      "runs": [
        {
          "at": "2026-12-30 16:17:25",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1705.8,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 10,
              "failed": 14,
              "skipped": 0
            },
            "reddit": {
              "attempted": 4,
              "ok": 0,
              "failed": 4,
              "skipped": 20
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 54.8,
        "phantom-blade-zero": 59.2,
        "roco-kingdom-world": 60.8,
        "star-valley": 57.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 56.7,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 65.2,
        "last-asylum-plague": 57.8,
        "clash-of-critters": 36.8,
        "hunger": 69.5,
        "sword-x-staff": 48.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 66.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 45.0,
        "neverness-to-everness": 46.8,
        "silver-palace": 60.9,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2026-12-31",
      "runs": [
        {
          "at": "2026-12-31 16:21:09",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1700.8,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 10,
              "failed": 14,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 51.8,
        "phantom-blade-zero": 56.2,
        "roco-kingdom-world": 59.2,
        "star-valley": 57.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 56.6,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 56.2,
        "last-asylum-plague": 57.8,
        "clash-of-critters": 35.2,
        "hunger": 69.5,
        "sword-x-staff": 48.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 66.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 39.0,
        "aniimo": 45.0,
        "neverness-to-everness": 46.8,
        "silver-palace": 57.8,
        "honkai-nexus-anima": 40.5
      }
    },
    {
      "date": "2027-01-01",
      "runs": [
        {
          "at": "2027-01-01 16:31:53",
          "network": false,
          "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
          "data_mode": "live",
          "duration_sec": 1708.7,
          "alert": null,
          "calls": {
            "trends": {
              "attempted": 24,
              "ok": 10,
              "failed": 14,
              "skipped": 0
            },
            "reddit": {
              "attempted": 20,
              "ok": 0,
              "failed": 20,
              "skipped": 4
            },
            "x_twitter": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            },
            "rss": {
              "attempted": 24,
              "ok": 24,
              "failed": 0,
              "skipped": 0
            }
          },
          "games": [
            {
              "id": "monster-hunter-outlanders",
              "name_cn": "怪物猎人：旅人",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "phantom-blade-zero",
              "name_cn": "影之刃零",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "roco-kingdom-world",
              "name_cn": "洛克王国：世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 10 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "star-valley",
              "name_cn": "星布谷地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-origin",
              "name_cn": "源初之结",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "project-mugen-neverness",
              "name_cn": "无限大",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "naruto-mobile-global",
              "name_cn": "火影忍者手游",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "the-outcast",
              "name_cn": "异人之下",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "where-winds-meet",
              "name_cn": "燕云十六声",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "last-asylum-plague",
              "name_cn": "Last Asylum: Plague",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 2 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "clash-of-critters",
              "name_cn": "Clash of Critters",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "hunger",
              "name_cn": "HUNGER",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "sword-x-staff",
              "name_cn": "杖剑传说",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "wenjian-changsheng",
              "name_cn": "问剑长生",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "tides-of-annihilation",
              "name_cn": "湮灭之潮",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "arknights-endfield",
              "name_cn": "明日方舟：终末地",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "azur-promilia",
              "name_cn": "蓝色星原：旅谣",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 3 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honor-of-kings-world",
              "name_cn": "王者荣耀世界",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "lost-castle-2",
              "name_cn": "失落城堡 2",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 404",
                "x_twitter": "正常"
              }
            },
            {
              "id": "renjian-yixiang",
              "name_cn": "人间异想计划",
              "used": [
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Google Search",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 9 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 0 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "Reddit: HTTP 429",
                "x_twitter": "正常"
              }
            },
            {
              "id": "aniimo",
              "name_cn": "伊莫",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "neverness-to-everness",
              "name_cn": "异环",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 11 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 4 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "silver-palace",
              "name_cn": "白银之城",
              "used": [
                "P1·Trends",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 无相关新闻"
              ],
              "detail": {
                "trends": "正常",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            },
            {
              "id": "honkai-nexus-anima",
              "name_cn": "崩坏：因缘精灵",
              "used": [
                "Trends（stale）",
                "Reddit（stale）",
                "P2·X"
              ],
              "fallbacks": [
                "Fallback: Trends（沿用上次值）",
                "Fallback: Reddit（沿用上次值）",
                "Bing News RSS 命中 12 条"
              ],
              "detail": {
                "trends": "Trends 数据不足（7 日峰值 1 低于可信下限 5（批内归一化截断，变化率不可信））",
                "reddit": "预算接近用尽（预留给其余源），跳过调用",
                "x_twitter": "正常"
              }
            }
          ]
        }
      ],
      "totals": {
        "monster-hunter-outlanders": 51.8,
        "phantom-blade-zero": 56.2,
        "roco-kingdom-world": 57.8,
        "star-valley": 57.0,
        "project-origin": 65.0,
        "project-mugen-neverness": 56.5,
        "naruto-mobile-global": 64.5,
        "the-outcast": 57.0,
        "where-winds-meet": 53.2,
        "last-asylum-plague": 57.8,
        "clash-of-critters": 36.8,
        "hunger": 69.5,
        "sword-x-staff": 48.2,
        "wenjian-changsheng": 60.8,
        "tides-of-annihilation": 47.2,
        "arknights-endfield": 66.0,
        "azur-promilia": 51.0,
        "honor-of-kings-world": 64.5,
        "lost-castle-2": 53.2,
        "renjian-yixiang": 36.8,
        "aniimo": 42.0,
        "neverness-to-everness": 46.8,
        "silver-palace": 44.2,
        "honkai-nexus-anima": 40.5
      }
    }
  ]
};
