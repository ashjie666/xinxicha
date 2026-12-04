window.XC_GAMES = {
  "meta": {
    "site": "xinxicha",
    "title": "中国游戏厂商海外信息差监控",
    "subtitle": "20 款国产游戏 × 50 个英文 SEO 关键词 · 每日巡检 · 含 P1→P2→P3 回退逻辑",
    "schema_version": 1,
    "generated_at_cst": "2026-12-04 10:25:10",
    "data_mode": "live",
    "spec_sha": "9cd00c7db5c7eaadc02f7596ffc2cb436a7f30f71b359e7206365c9016898d5d",
    "network": false,
    "probe_detail": "P1 不可达（3s 探测超时被拒），P2 可达（Bing News RSS）",
    "alert": null,
    "duration_sec": 1700.0,
    "counts": {
      "games": 24,
      "p0": 2,
      "p1_priority": 15
    },
    "trends_anchor": {
      "enabled": true,
      "low": "mobile game",
      "high": "video games",
      "min_span": 15,
      "note": "搜索水位（展示用，不参与评分；另出「水位名次」列以保证每款可区分）：Google Trends 每批都把本批最高值归一成 100（整数），批内分辨率下限＝最高词的 1%，故跨批次、跨游戏比较必须靠同批锚点校准。做法＝把「游戏词 + 冷锚点 low + 热锚点 high」放进同一批请求（pytrends 单批上限 5 词，故每批装 collection.trends_batch_size 个游戏词 + 两个锚点；2026-10-20 起由 prefetch_trends 批量预取，请求数由每款 1 次降到约 N/批），按 7 日序列均值做双锚折线定标：冷锚以下用「50 × 游戏均值 ÷ 冷锚均值」铺在 0-50，冷锚到热锚之间用「50 + 50 ×（游戏均值 − 冷锚均值）÷（热锚均值 − 冷锚均值）」映射到 50-100，越界不截断（高于热锚保留 >100 并注明）。用折线而非单段线性的原因：单段线性会把所有低于冷锚的款统一压成 0（run #22 实测 8 款挤 0.0、8 款挤 100.0）。冷锚均值必须 > 0 才能充当 50 分界：批内被压成 0 的锚点会让折线退化成「所有游戏都落在 50.0」的假分界（2026-10-20 run #23 实测 13 款并列 50.0），故冷锚均值 ≤ 0 时自动降级为「单锚点比例定标」（优先热锚）；热锚缺失、冷锚缺失、两锚均值跨度 < min_span 同样降级。取不到留空「—」并写明原因，不做 stale 兜底（逐款水位各异，借源级上次值会张冠李戴）。刻意不另发锚点批次：2026-10-20 实测请求数 21→42 会撞 Google 窗口配额，把占 30% 权重的变化率分项打到 13/21 款 stale。量级选型（run #23 实测教训）：热锚若比所有游戏都热，就会成为批内归一化基准、把弱游戏的相对值压到整数下限（当轮 13 款 game_mean=0、trends_rise stale 14/21），故把 low 由 gacha game 上调为 mobile game，让冷锚均值稳定 > 0、弱游戏不再落进 50.0 假分界；high= gaming 量级过大、自己反而成为批内归一化基准（run #24 实测热锚批内均值 40.1、冷锚仅 2.4），把弱游戏的相对值压到整数下限，连带其 7 日首点为 0 使变化率不可算 —— trends_rise（占 30% 权重）stale 随锚点量级上升（无锚点 4/21 → 单锚同批 6/21 → 双锚 gaming 14/21），即「为展示水位塞进同批的锚点词」正在损伤评分链路；故 high 由 gaming 下调为 video games（量级更接近游戏群，备选 Steam），代价是冷/热跨度收窄、部分强游戏可能越过热锚（已注明不截断，run #24 后待 CI 复核）。批内分辨率下限是硬约束：低于「本批最高词 1%」的款在数值上必然并列 0，差异由「水位名次」列的次键（Trends 7d → Reddit 24h → 游戏名）体现。"
    },
    "scoring_note": "2026-10-22 由规格表的 30/20/15/15/10/10 调整为 20/15/15/20/15/15：业务重心从「海外声量」转向「可下手的机会窗口」，人工基线三项合计由 35% 提到 50%，纯声量两项由 50% 降到 35%。上线窗口同期由「7 天内最高」的阶梯改为折线：提前 80 天是关键词占位峰值（100 分），越临近上线竞争越饱和、逐段递减，上线 60 天后归零（原实现 >90 天仍给 40 分，与「长期埋伏最低」文案不符）。离线用当日在库 29 款复核：总分区间 20–62.5 → 21.5–68.8，「做数据表占位」5→7 款，前四名不变；代价是人工字段仅 5 档、约四分之一款有确定档期，唯一取值数 24→22，区分度略降。规格表「MVP字段表」F13 的 5×20% 旧公式仍为废弃状态"
  },
  "field_dict": [
    {
      "code": "F01",
      "name": "游戏名称(中文)",
      "desc": "游戏的中文名称",
      "type": "文本",
      "freq": "每日",
      "source": "爬虫/手动录入",
      "rule": ""
    },
    {
      "code": "F02",
      "name": "游戏名称(英文)",
      "desc": "游戏的海外发行英文名",
      "type": "文本",
      "freq": "每日",
      "source": "爬虫/手动录入",
      "rule": "用于英文SEO关键词匹配"
    },
    {
      "code": "F03",
      "name": "厂商/发行商",
      "desc": "研发商或海外发行商",
      "type": "文本",
      "freq": "每周",
      "source": "手动录入",
      "rule": "判断是否中国厂商"
    },
    {
      "code": "F04",
      "name": "游戏类型",
      "desc": "手游/PC/主机/跨端",
      "type": "文本",
      "freq": "首次录入",
      "source": "手动录入",
      "rule": ""
    },
    {
      "code": "F05",
      "name": "海外上线状态",
      "desc": "未上线/测试中/已上线/下架",
      "type": "文本",
      "freq": "每日",
      "source": "官网/TapTap/Steam",
      "rule": "状态变化触发通知"
    },
    {
      "code": "F06",
      "name": "海外上线日期",
      "desc": "确定的上线日期或窗口",
      "type": "日期",
      "freq": "每周",
      "source": "官网/游戏日历",
      "rule": "距上线天数=上线日期-今天"
    },
    {
      "code": "F07",
      "name": "国内攻略成熟度",
      "desc": "1-5分，1=无攻略，5=非常完备",
      "type": "数字",
      "freq": "每周",
      "source": "手动评估+B站/NGA搜索",
      "rule": "5分=已有角色表/掉落表/配装/活动攻略等结构化内容"
    },
    {
      "code": "F08",
      "name": "海外攻略供给量",
      "desc": "英文攻略站覆盖数量",
      "type": "数字",
      "freq": "每周",
      "source": "Google搜英文关键词",
      "rule": "1分=几乎无英文攻略，5分=已被Game8/IGN等全覆盖"
    },
    {
      "code": "F09",
      "name": "海外供给缺口分",
      "desc": "10 - 海外攻略供给量(加权)",
      "type": "数字",
      "freq": "每周",
      "source": "计算字段=F08衍生",
      "rule": "供给越少分数越高，>6分值得跟进"
    },
    {
      "code": "F10",
      "name": "Google Trends 7日变化",
      "desc": "英文关键词搜索趋势7日变化率",
      "type": "数字(%)",
      "freq": "每日",
      "source": "pytrends/Google Trends API",
      "rule": "正增长>20%标记为上升"
    },
    {
      "code": "F11",
      "name": "Reddit讨论量",
      "desc": "相关子版块提及次数",
      "type": "数字",
      "freq": "每日",
      "source": "F5Bot/Reddit JSON API",
      "rule": "单日新增>5条标记为活跃"
    },
    {
      "code": "F12",
      "name": "X/Twitter讨论量",
      "desc": "相关推文提及次数",
      "type": "数字",
      "freq": "每日",
      "source": "Apify/Nitter",
      "rule": "官方账号发推或玩家求助帖"
    },
    {
      "code": "F13",
      "name": "信息差总分",
      "desc": "综合评分(加权汇总)",
      "type": "数字",
      "freq": "每日",
      "source": "计算字段",
      "rule": ""
    },
    {
      "code": "F14",
      "name": "建议动作",
      "desc": "根据分数给出的操作建议",
      "type": "文本",
      "freq": "每日",
      "source": "规则引擎",
      "rule": ">=80=抢首发攻略 / 60-79=做数据表占位 / 40-59=监控不投入 / <40=暂不投入"
    },
    {
      "code": "F15",
      "name": "目标关键词数",
      "desc": "该游戏关联的英文SEO关键词数量",
      "type": "数字",
      "freq": "每周",
      "source": "关键词表关联",
      "rule": ""
    },
    {
      "code": "F16",
      "name": "最近更新日期",
      "desc": "最后监控更新日期",
      "type": "日期",
      "freq": "每日",
      "source": "自动",
      "rule": ""
    },
    {
      "code": "F17",
      "name": "国服状态",
      "desc": "国内外上线先后关系：国服先行/同步上线/国际服先行/未知",
      "type": "文本",
      "freq": "首次录入",
      "source": "手动录入",
      "rule": "不参与评分，仅作信息差时间窗口参考"
    }
  ],
  "signal_notes": [
    "信号来源说明:",
    "P1(主源): Google Trends + Reddit + X/Twitter — 最实时准确的海外信号",
    "P2(回退): Google Search结果数 + Discord/官方社区 + 厂商官网/Steam — P1失败时启用",
    "P3(兜底): Sensor Tower/游戏社日历 + TapTap/B站/微博 + RSS/新闻聚合 — 补充信号，不单独触发高分"
  ],
  "cn_media": {
    "window_days": 7,
    "sources": [
      {
        "key": "cn_media_youxichaguan",
        "label": "游戏茶馆",
        "ok": true,
        "items": 10,
        "matched": 1,
        "error": null
      },
      {
        "key": "cn_media_chuapp",
        "label": "触乐",
        "ok": true,
        "items": 19,
        "matched": 3,
        "error": null
      }
    ]
  },
  "games": [
    {
      "id": "monster-hunter-outlanders",
      "seq": 1,
      "name_cn": "怪物猎人：旅人",
      "name_en": "Monster Hunter Outlanders",
      "publisher": "腾讯/天美/Grezzo",
      "type": "手游",
      "status": "即将上线",
      "cn_status": "国际服先行",
      "launch_date_raw": "2026-10-29",
      "launch_date": "2026-10-29",
      "cn_guide_score": 2,
      "gap_level": "高",
      "trends_7d": -25.1,
      "reddit_daily": 25,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "抢首发攻略",
      "priority": "P0",
      "note": "国际服先上线，国服2027+，时间窗口最干净",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": -25.1,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 0,
          "weight": 20,
          "weighted": 0.0,
          "value": -25.1,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 90,
          "weight": 20,
          "weighted": 18.0,
          "value": 9,
          "origin": "人工基线（缺口评估 高）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 25.0,
          "weight": 15,
          "weighted": 3.75,
          "value": 2,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 24.0,
          "weight": 15,
          "weighted": 3.6,
          "value": -36,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "已上线"
        }
      ],
      "total": 55.4,
      "prev_total": 55.4,
      "delta": 0.0,
      "action_engine": "监控不投入",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 55.4,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 40.4,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 40.4,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 25.4,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 9,
      "launch_days": -36,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 13,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": -25.1,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "phantom-blade-zero",
      "seq": 2,
      "name_cn": "影之刃零",
      "name_en": "Phantom Blade Zero",
      "publisher": "灵游坊",
      "type": "PC/PS5",
      "status": "即将上线",
      "cn_status": "同步上线",
      "launch_date_raw": "2026-10-29",
      "launch_date": "2026-10-29",
      "cn_guide_score": 4,
      "gap_level": "中",
      "trends_7d": -21.6,
      "reddit_daily": 25,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "做发售期专题",
      "priority": "P0",
      "note": "PC/PS5买断，发售期爆发，长尾有限",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": -21.6,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 0,
          "weight": 20,
          "weighted": 0.0,
          "value": -21.6,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 60,
          "weight": 20,
          "weighted": 12.0,
          "value": 6,
          "origin": "人工基线（缺口评估 中）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 75.0,
          "weight": 15,
          "weighted": 11.25,
          "value": 4,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 24.0,
          "weight": 15,
          "weighted": 3.6,
          "value": -36,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "已上线"
        }
      ],
      "total": 56.9,
      "prev_total": 56.9,
      "delta": 0.0,
      "action_engine": "监控不投入",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 56.9,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 41.9,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 41.9,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 26.9,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 6,
      "launch_days": -36,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 7,
      "cn_media_count": 1,
      "cn_media_titles": [
        {
          "source": "cn_media_youxichaguan",
          "label": "游戏茶馆",
          "title": "通透赛博海景房 满级全能扩展《影之刃零》高帧畅玩",
          "url": "https://youxichaguan.com/archives/225552",
          "published": "2026-12-03",
          "hit": "影之刃零"
        }
      ],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": -21.6,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "roco-kingdom-world",
      "seq": 3,
      "name_cn": "洛克王国：世界",
      "name_en": "Roco Kingdom: World",
      "publisher": "腾讯魔方",
      "type": "跨端",
      "status": "测试中",
      "cn_status": "国际服先行",
      "launch_date_raw": "2026-10-27(首测)",
      "launch_date": null,
      "cn_guide_score": 4,
      "gap_level": "高",
      "trends_7d": null,
      "reddit_daily": 25,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "做预约/测试攻略",
      "priority": "P1",
      "note": "国际服首测中，正式服节奏未定",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": null,
          "origin": "Google Trends",
          "kind": "Fallback: Google Search",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 0,
          "weight": 20,
          "weighted": 0.0,
          "value": null,
          "origin": "Google Trends",
          "kind": "Fallback: Google Search",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 90,
          "weight": 20,
          "weighted": 18.0,
          "value": 9,
          "origin": "人工基线（缺口评估 高）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 75.0,
          "weight": 15,
          "weighted": 11.25,
          "value": 4,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 10.0,
          "weight": 15,
          "weighted": 1.5,
          "value": null,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "无确定档期"
        }
      ],
      "total": 60.8,
      "prev_total": 60.8,
      "delta": 0.0,
      "action_engine": "做数据表占位",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 60.8,
          "action_engine": "做数据表占位",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 45.8,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 45.8,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 30.8,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Google Search",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 9,
      "launch_days": null,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 3,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": null,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "star-valley",
      "seq": 4,
      "name_cn": "星布谷地",
      "name_en": "Petit Planet",
      "publisher": "米哈游",
      "type": "PC/手游",
      "status": "未上线",
      "cn_status": "同步上线",
      "launch_date_raw": "2026冬季(预估)",
      "launch_date": null,
      "cn_guide_score": 3,
      "gap_level": "高",
      "trends_7d": 594.4,
      "reddit_daily": 13,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "提前占词占位",
      "priority": "P1",
      "note": "生活模拟类，海外未上线，提前建内容库",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": 594.4,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 13,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 100,
          "weight": 20,
          "weighted": 20.0,
          "value": 594.4,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 80,
          "weight": 15,
          "weighted": 12.0,
          "value": 13,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 90,
          "weight": 20,
          "weighted": 18.0,
          "value": 9,
          "origin": "人工基线（缺口评估 高）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 50.0,
          "weight": 15,
          "weighted": 7.5,
          "value": 3,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 10.0,
          "weight": 15,
          "weighted": 1.5,
          "value": null,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "无确定档期"
        }
      ],
      "total": 74.0,
      "prev_total": 74.0,
      "delta": 0.0,
      "action_engine": "做数据表占位",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 54.0,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 62.0,
          "action_engine": "做数据表占位",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 59.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 27.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 9,
      "launch_days": null,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 3,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": 594.4,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "project-origin",
      "seq": 5,
      "name_cn": "源初之结",
      "name_en": "NODUSFALL",
      "publisher": "米哈游",
      "type": "PC/主机",
      "status": "未上线",
      "cn_status": "同步上线",
      "launch_date_raw": "未公布",
      "launch_date": null,
      "cn_guide_score": 2,
      "gap_level": "高",
      "trends_7d": 187.5,
      "reddit_daily": 3,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "做预约占位页",
      "priority": "P1",
      "note": "写实奇幻共斗新作，全球预约已开",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": 187.5,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 3,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 100,
          "weight": 20,
          "weighted": 20.0,
          "value": 187.5,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 45,
          "weight": 15,
          "weighted": 6.75,
          "value": 3,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 90,
          "weight": 20,
          "weighted": 18.0,
          "value": 9,
          "origin": "人工基线（缺口评估 高）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 25.0,
          "weight": 15,
          "weighted": 3.75,
          "value": 2,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 10.0,
          "weight": 15,
          "weighted": 1.5,
          "value": null,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "无确定档期"
        }
      ],
      "total": 65.0,
      "prev_total": 65.0,
      "delta": 0.0,
      "action_engine": "做数据表占位",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 45.0,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 58.2,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 50.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 23.2,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 9,
      "launch_days": null,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 1,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": 187.5,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "project-mugen-neverness",
      "seq": 6,
      "name_cn": "无限大",
      "name_en": "ANANTA",
      "reddit_query": "Ananta",
      "publisher": "网易",
      "type": "PC/主机/手游",
      "status": "未上线",
      "cn_status": "同步上线",
      "launch_date_raw": "2027-01-15",
      "launch_date": "2027-01-15",
      "cn_guide_score": 1,
      "gap_level": "高",
      "trends_7d": -9.2,
      "reddit_daily": 11,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "提前占词占位",
      "priority": "P1",
      "note": "都市开放世界RPG，定档明确",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": -9.2,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 11,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 15,
          "weight": 20,
          "weighted": 3.0,
          "value": -9.2,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 80,
          "weight": 15,
          "weighted": 12.0,
          "value": 11,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 90,
          "weight": 20,
          "weighted": 18.0,
          "value": 9,
          "origin": "人工基线（缺口评估 高）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 0,
          "weight": 15,
          "weighted": 0.0,
          "value": 1,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 77.2,
          "weight": 15,
          "weighted": 11.58,
          "value": 42,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "距上线 42 天"
        }
      ],
      "total": 59.6,
      "prev_total": 59.7,
      "delta": -0.1,
      "action_engine": "监控不投入",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 56.6,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 47.6,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 44.6,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 29.6,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 9,
      "launch_days": 42,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 1,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": -9.2,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "naruto-mobile-global",
      "seq": 7,
      "name_cn": "火影忍者手游",
      "name_en": "Naruto Mobile",
      "publisher": "腾讯",
      "type": "手游",
      "status": "宣布发行",
      "cn_status": "国服先行",
      "launch_date_raw": "未公布",
      "launch_date": null,
      "cn_guide_score": 5,
      "gap_level": "高",
      "trends_7d": 0.0,
      "reddit_daily": 8,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "占关键词建预约站",
      "priority": "P1",
      "note": "国内运营10年攻略极成熟，海外刚宣布",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": 0.0,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 8,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 30,
          "weight": 20,
          "weighted": 6.0,
          "value": 0.0,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 60,
          "weight": 15,
          "weighted": 9.0,
          "value": 8,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 90,
          "weight": 20,
          "weighted": 18.0,
          "value": 9,
          "origin": "人工基线（缺口评估 高）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 5,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 10.0,
          "weight": 15,
          "weighted": 1.5,
          "value": null,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "无确定档期"
        }
      ],
      "total": 64.5,
      "prev_total": 64.5,
      "delta": 0.0,
      "action_engine": "做数据表占位",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 58.5,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 55.5,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 49.5,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 34.5,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 9,
      "launch_days": null,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 3,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": 0.0,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "the-outcast",
      "seq": 8,
      "name_cn": "异人之下",
      "name_en": "The Hidden Ones",
      "publisher": "腾讯魔方",
      "type": "格斗手游",
      "status": "测试中",
      "cn_status": "国服先行",
      "launch_date_raw": "2026-12(预估)",
      "launch_date": null,
      "cn_guide_score": 3,
      "gap_level": "高",
      "trends_7d": -34.8,
      "reddit_daily": 25,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "做机制/连招攻略",
      "priority": "P1",
      "note": "11月4日终局测试，国内预约3000万+",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": -34.8,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 0,
          "weight": 20,
          "weighted": 0.0,
          "value": -34.8,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 90,
          "weight": 20,
          "weighted": 18.0,
          "value": 9,
          "origin": "人工基线（缺口评估 高）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 50.0,
          "weight": 15,
          "weighted": 7.5,
          "value": 3,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 10.0,
          "weight": 15,
          "weighted": 1.5,
          "value": null,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "无确定档期"
        }
      ],
      "total": 57.0,
      "prev_total": 57.0,
      "delta": 0.0,
      "action_engine": "监控不投入",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 57.0,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 42.0,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 42.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 27.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 9,
      "launch_days": null,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 2,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": -34.8,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "where-winds-meet",
      "seq": 9,
      "name_cn": "燕云十六声",
      "name_en": "Where Winds Meet",
      "publisher": "网易",
      "type": "PC/手游",
      "status": "已上线(部分)",
      "cn_status": "国服先行",
      "launch_date_raw": "2025-11-14",
      "launch_date": "2025-11-14",
      "cn_guide_score": 4,
      "gap_level": "中",
      "trends_7d": -22.1,
      "reddit_daily": 25,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "补英文攻略",
      "priority": "P2",
      "note": "海外已上线但英文攻略深度不够",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": -22.1,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 11,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 11 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 0,
          "weight": 20,
          "weighted": 0.0,
          "value": -22.1,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 90,
          "weight": 15,
          "weighted": 13.5,
          "value": 11,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 11 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 60,
          "weight": 20,
          "weighted": 12.0,
          "value": 6,
          "origin": "人工基线（缺口评估 中）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 75.0,
          "weight": 15,
          "weighted": 11.25,
          "value": 4,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 0.0,
          "weight": 15,
          "weighted": 0.0,
          "value": -385,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "已上线"
        }
      ],
      "total": 51.8,
      "prev_total": 53.2,
      "delta": -1.4,
      "action_engine": "监控不投入",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 51.8,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 36.8,
          "action_engine": "暂不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 38.2,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 23.2,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 11 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 11,
      "gap_score": 6,
      "launch_days": -385,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 2,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": -22.1,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "last-asylum-plague",
      "seq": 10,
      "name_cn": "Last Asylum: Plague",
      "name_en": "Last Asylum: Plague",
      "publisher": "三七互娱",
      "type": "手游SLG",
      "status": "已上线",
      "cn_status": "国际服先行",
      "launch_date_raw": "2026-02-11",
      "launch_date": "2026-02-11",
      "cn_guide_score": 2,
      "gap_level": "中",
      "trends_7d": -25.8,
      "reddit_daily": 25,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "做赛季攻略",
      "priority": "P2",
      "note": "8月收入环比增37%，赛季制更新频繁",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": -25.8,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 0,
          "weight": 20,
          "weighted": 0.0,
          "value": -25.8,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 60,
          "weight": 20,
          "weighted": 12.0,
          "value": 6,
          "origin": "人工基线（缺口评估 中）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 25.0,
          "weight": 15,
          "weighted": 3.75,
          "value": 2,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 0.0,
          "weight": 15,
          "weighted": 0.0,
          "value": -296,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "已上线"
        }
      ],
      "total": 45.8,
      "prev_total": 45.8,
      "delta": 0.0,
      "action_engine": "监控不投入",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 45.8,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 30.8,
          "action_engine": "暂不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 30.8,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 20.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 6,
      "launch_days": -296,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 0,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": -25.8,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "clash-of-critters",
      "seq": 11,
      "name_cn": "Clash of Critters",
      "name_en": "Clash of Critters",
      "publisher": "莉莉丝",
      "type": "手游",
      "status": "已上线",
      "cn_status": "国际服先行",
      "launch_date_raw": "2026-05-20",
      "launch_date": "2026-05-20",
      "cn_guide_score": 1,
      "gap_level": "中",
      "trends_7d": -8.4,
      "reddit_daily": 3,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "做新手攻略",
      "priority": "P2",
      "note": "MAU增长明显，英文供给仍在建立",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": -8.4,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 3,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 15,
          "weight": 20,
          "weighted": 3.0,
          "value": -8.4,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 45,
          "weight": 15,
          "weighted": 6.75,
          "value": 3,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 60,
          "weight": 20,
          "weighted": 12.0,
          "value": 6,
          "origin": "人工基线（缺口评估 中）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 0,
          "weight": 15,
          "weighted": 0.0,
          "value": 1,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 0.0,
          "weight": 15,
          "weighted": 0.0,
          "value": -198,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "已上线"
        }
      ],
      "total": 36.8,
      "prev_total": 36.8,
      "delta": 0.0,
      "action_engine": "暂不投入",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 33.8,
          "action_engine": "暂不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 30.0,
          "action_engine": "暂不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 21.8,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 20.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 6,
      "launch_days": -198,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 2,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": -8.4,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "hunger",
      "seq": 21,
      "name_cn": "HUNGER",
      "name_en": "HUNGER",
      "publisher": "Good Fun Corporation",
      "type": "PC",
      "status": "测试中",
      "cn_status": "待确认",
      "launch_date_raw": "待确认",
      "launch_date": null,
      "cn_guide_score": 1,
      "gap_level": "高",
      "trends_7d": -26.9,
      "reddit_daily": 25,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "待人工评估（信号未积累）",
      "priority": "P2",
      "note": "2026-10-19 Steam 开启测试（末日搜打撤生存）；厂商 / 国服状态 / 上线档期均待确认 —— 本条来自新游候选发现层的人工确认",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": -26.9,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 0,
          "weight": 20,
          "weighted": 0.0,
          "value": -26.9,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 90,
          "weight": 20,
          "weighted": 18.0,
          "value": 9,
          "origin": "人工基线（缺口评估 高）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 0,
          "weight": 15,
          "weighted": 0.0,
          "value": 1,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 10.0,
          "weight": 15,
          "weighted": 1.5,
          "value": null,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "无确定档期"
        }
      ],
      "total": 49.5,
      "prev_total": 49.5,
      "delta": 0.0,
      "action_engine": "监控不投入",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 49.5,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 34.5,
          "action_engine": "暂不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 34.5,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 20.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 9,
      "launch_days": null,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 0,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": -26.9,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "sword-x-staff",
      "seq": 22,
      "name_cn": "杖剑传说",
      "name_en": "Sword x Staff",
      "publisher": "吉比特/雷霆游戏",
      "type": "手游",
      "status": "已上线(部分)",
      "cn_status": "国服先行",
      "launch_date_raw": "2026-05-19（欧美）｜2026Q4（韩国/东南亚）",
      "launch_date": "2026-05-19",
      "cn_guide_score": 4,
      "gap_level": "低",
      "trends_7d": 12.7,
      "reddit_daily": 25,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "待人工评估（信号未积累）",
      "priority": "P1",
      "note": "吉比特自研、雷霆游戏发行；欧美版（Sword x Staff）2026-05-19 已上线，上线首月同时位于 10+ 区域 App Store 游戏畅销榜 Top50（美国均值 44、最高 26）；韩国/东南亚版计划 2026Q4 上线。cn_guide_score=4：17173 有全职业七转配装/技能替换攻略、九游攻略大全、游戏狗阵容推荐；gap_level=低：英文侧已有独立 wiki（sword-x-staff.wiki）与 BlueStacks 技能/Fantomon 攻略，供给较充分",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": 12.7,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 60,
          "weight": 20,
          "weighted": 12.0,
          "value": 12.7,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 20,
          "weight": 20,
          "weighted": 4.0,
          "value": 2,
          "origin": "人工基线（缺口评估 低）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 75.0,
          "weight": 15,
          "weighted": 11.25,
          "value": 4,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 0.0,
          "weight": 15,
          "weighted": 0.0,
          "value": -199,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "已上线"
        }
      ],
      "total": 57.2,
      "prev_total": 57.2,
      "delta": 0.0,
      "action_engine": "监控不投入",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 45.2,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 42.2,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 42.2,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 20.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 2,
      "launch_days": -199,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 0,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": 12.7,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "wenjian-changsheng",
      "seq": 23,
      "name_cn": "问剑长生",
      "name_en": "Sword of Immortality",
      "publisher": "吉比特/雷霆游戏",
      "type": "手游",
      "status": "即将上线",
      "cn_status": "国服先行",
      "launch_date_raw": "2026Q4（欧美，预估）",
      "launch_date": null,
      "cn_guide_score": 4,
      "gap_level": "高",
      "trends_7d": null,
      "reddit_daily": 25,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "待人工评估（信号未积累）",
      "priority": "P1",
      "note": "吉比特自研、雷霆游戏/LTGAMES GLOBAL 发行；亚洲服（台港澳）2025-11-27 已上线，欧美版计划 2026Q4 上线。英文名 Sword of Immortality 取自 LTGAMES GLOBAL 海外发行文案（SEAGM 商品页引用），欧美版上线后需复核；国内攻略成熟（TapTap 新手/职业/神通/法宝/资源全流程、九游副本阵容与掉落、官方玩法说明）",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": null,
          "origin": "Google Trends",
          "kind": "Fallback: Google Search",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 0,
          "weight": 20,
          "weighted": 0.0,
          "value": null,
          "origin": "Google Trends",
          "kind": "Fallback: Google Search",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 90,
          "weight": 20,
          "weighted": 18.0,
          "value": 9,
          "origin": "人工基线（缺口评估 高）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 75.0,
          "weight": 15,
          "weighted": 11.25,
          "value": 4,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 10.0,
          "weight": 15,
          "weighted": 1.5,
          "value": null,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "无确定档期"
        }
      ],
      "total": 60.8,
      "prev_total": 60.8,
      "delta": 0.0,
      "action_engine": "做数据表占位",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 60.8,
          "action_engine": "做数据表占位",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 45.8,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 45.8,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 30.8,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Google Search",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 9,
      "launch_days": null,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 0,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": null,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "tides-of-annihilation",
      "seq": 24,
      "name_cn": "湮灭之潮",
      "name_en": "Tides of Annihilation",
      "publisher": "Eclipse Glow Games（腾讯投资）",
      "type": "PC/主机",
      "status": "未上线",
      "cn_status": "同步上线",
      "launch_date_raw": "未公布（Steam/PSN 均为 TBD）",
      "launch_date": null,
      "cn_guide_score": 2,
      "gap_level": "高",
      "trends_7d": null,
      "reddit_daily": 8,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "提前占词占位",
      "priority": "P1",
      "note": "成都蛇夫座·日蚀边缘工作室（Eclipse Glow Games）研发自发，腾讯为主要投资方；PC/PS5/Xbox 买断单机，全球同步、无分区服；目前仅公布与线下试玩，暂无发售日（媒体预估 2026 秋—2027，非官方）。cn_guide_score=2：游侠只有攻略汇总与试玩向内容，无角色/配装/掉落/全流程；gap_level=高：仅粉丝 wiki 与 IGN 试玩，无 Game8/Fandom 完整攻略",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": null,
          "origin": "Google Trends",
          "kind": "Fallback: Google Search",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 8,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 0,
          "weight": 20,
          "weighted": 0.0,
          "value": null,
          "origin": "Google Trends",
          "kind": "Fallback: Google Search",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 60,
          "weight": 15,
          "weighted": 9.0,
          "value": 8,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 90,
          "weight": 20,
          "weighted": 18.0,
          "value": 9,
          "origin": "人工基线（缺口评估 高）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 25.0,
          "weight": 15,
          "weighted": 3.75,
          "value": 2,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 10.0,
          "weight": 15,
          "weighted": 1.5,
          "value": null,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "无确定档期"
        }
      ],
      "total": 47.2,
      "prev_total": 45.8,
      "delta": 1.4,
      "action_engine": "监控不投入",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 47.2,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 38.2,
          "action_engine": "暂不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 32.2,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 23.2,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Google Search",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 9,
      "launch_days": null,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 0,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": null,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "arknights-endfield",
      "seq": 25,
      "name_cn": "明日方舟：终末地",
      "name_en": "Arknights: Endfield",
      "publisher": "鹰角网络/Gryphline",
      "type": "跨端",
      "status": "已上线",
      "cn_status": "同步上线",
      "launch_date_raw": "2026-01-22（全球公测）｜Steam 2026-10-14 追加",
      "launch_date": "2026-01-22",
      "cn_guide_score": 5,
      "gap_level": "低",
      "trends_7d": -35.9,
      "reddit_daily": 14,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "对标监控（供给充足）",
      "priority": "P2",
      "note": "与已收录《明日方舟 / Arknights》是不同作品；2026-01-22 全球公测（PC/PS5/iOS/Android，国服同刻），Steam 版 2026-10-14 追加。cn_guide_score=5：17173 阵容构建与武器选择、GameKee 干员配队 wiki、NGA 养成速查+毕业面板、TapTap 攻略区完整；gap_level=低：arknightsendfield.wiki 武器调校/装备/日常、Game8 新手攻略、Epic 角色榜与工厂指南均已覆盖",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": -35.9,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 14,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 0,
          "weight": 20,
          "weighted": 0.0,
          "value": -35.9,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 80,
          "weight": 15,
          "weighted": 12.0,
          "value": 14,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 20,
          "weight": 20,
          "weighted": 4.0,
          "value": 2,
          "origin": "人工基线（缺口评估 低）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 5,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 0.0,
          "weight": 15,
          "weighted": 0.0,
          "value": -316,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "已上线"
        }
      ],
      "total": 46.0,
      "prev_total": 46.0,
      "delta": 0.0,
      "action_engine": "监控不投入",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 46.0,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 34.0,
          "action_engine": "暂不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 31.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 20.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 2,
      "launch_days": -316,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 0,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": -35.9,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "azur-promilia",
      "seq": 26,
      "name_cn": "蓝色星原：旅谣",
      "name_en": "Azur Promilia",
      "publisher": "蛮啾网络（韩国 NEXON）",
      "type": "跨端",
      "status": "测试中",
      "cn_status": "国服先行",
      "launch_date_raw": "亚洲区 2026 年内｜英文版 2027 夏季（官方窗口）",
      "launch_date": null,
      "cn_guide_score": 3,
      "gap_level": "高",
      "trends_7d": -62.8,
      "reddit_daily": 5,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "提前占词占位",
      "priority": "P1",
      "note": "蛮啾网络研发并全球自发，韩国由 NEXON 代理；亚洲区多轮 CBT（国服「旅迹测试」2026-10-07 结束），英文版 OBT 官方定于 2027 夏季、亚洲区本体 2026 年内。cn_guide_score=3：TapTap 三测开荒强度榜/配队/常驻自选、游侠角色技能，但均为测试版，缺掉落表与公测全流程；gap_level=高：Game8 仅有发售时间页，无英文角色/配装/掉落 wiki",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": -62.8,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 5,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 0,
          "weight": 20,
          "weighted": 0.0,
          "value": -62.8,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 60,
          "weight": 15,
          "weighted": 9.0,
          "value": 5,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 90,
          "weight": 20,
          "weighted": 18.0,
          "value": 9,
          "origin": "人工基线（缺口评估 高）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 50.0,
          "weight": 15,
          "weighted": 7.5,
          "value": 3,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 10.0,
          "weight": 15,
          "weighted": 1.5,
          "value": null,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "无确定档期"
        }
      ],
      "total": 51.0,
      "prev_total": 51.0,
      "delta": 0.0,
      "action_engine": "监控不投入",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 51.0,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 42.0,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 36.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 27.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 9,
      "launch_days": null,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 0,
      "cn_media_count": 2,
      "cn_media_titles": [
        {
          "source": "cn_media_chuapp",
          "label": "触乐",
          "title": "我与《蓝色星原：旅谣》的十年之约",
          "url": "http://www.chuapp.com/article/291805.html",
          "published": "2026-12-02",
          "hit": "蓝色星原：旅谣"
        },
        {
          "source": "cn_media_chuapp",
          "label": "触乐",
          "title": "触乐本周行业大事：《GTA6》首周末销量预估超4490万份，《蓝色星原：旅谣》流水破亿，年末二游混战正式拉开序幕",
          "url": "http://www.chuapp.com/article/291796.html",
          "published": "2026-11-28",
          "hit": "蓝色星原：旅谣"
        }
      ],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": -62.8,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "honor-of-kings-world",
      "seq": 27,
      "name_cn": "王者荣耀世界",
      "name_en": "Honor of Kings: World",
      "publisher": "腾讯天美/Level Infinite",
      "type": "跨端",
      "status": "未上线",
      "cn_status": "国服先行",
      "launch_date_raw": "未公布（国服 PC 2026-04-10 / 移动端 2026-04-17 已上线）",
      "launch_date": null,
      "cn_guide_score": 5,
      "gap_level": "高",
      "trends_7d": null,
      "reddit_daily": 25,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "提前占词占位",
      "priority": "P1",
      "note": "腾讯天美研发，海外预计 Level Infinite 发行（未官宣）；国服 PC 2026-04-10、移动端 2026-04-17 已上线，海外仅 gamescom 线下试玩、档期未公布（德媒预估 2027，非官方）。cn_guide_score=5：17173 开服保姆攻略/终极攻略/装备属性与最佳搭配，游侠配装与强度提升，角色/装备/副本掉落齐全；gap_level=高：仅 thegameswiki 与 MuMu 零散指南，无 Game8/IGN 完整攻略",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": null,
          "origin": "Google Trends",
          "kind": "Fallback: Google Search",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 0,
          "weight": 20,
          "weighted": 0.0,
          "value": null,
          "origin": "Google Trends",
          "kind": "Fallback: Google Search",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 90,
          "weight": 20,
          "weighted": 18.0,
          "value": 9,
          "origin": "人工基线（缺口评估 高）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 5,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 10.0,
          "weight": 15,
          "weighted": 1.5,
          "value": null,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "无确定档期"
        }
      ],
      "total": 64.5,
      "prev_total": 64.5,
      "delta": 0.0,
      "action_engine": "做数据表占位",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 64.5,
          "action_engine": "做数据表占位",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 49.5,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 49.5,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 34.5,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Google Search",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 9,
      "launch_days": null,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 0,
      "cn_media_count": 1,
      "cn_media_titles": [
        {
          "source": "cn_media_chuapp",
          "label": "触乐",
          "title": "在《王者荣耀世界》S2里，“事业粉”看到了什么？",
          "url": "http://www.chuapp.com/article/291811.html",
          "published": "2026-12-03",
          "hit": "王者荣耀世界"
        }
      ],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": null,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "lost-castle-2",
      "seq": 28,
      "name_cn": "失落城堡 2",
      "name_en": "Lost Castle 2",
      "publisher": "Hunter Studio/雷霆游戏（国服手游）",
      "type": "PC/手游",
      "status": "已上线",
      "cn_status": "国际服先行",
      "launch_date_raw": "2026-06-10（Steam 1.0）｜国服手游 2026-10-21 公测",
      "launch_date": "2026-06-10",
      "cn_guide_score": 4,
      "gap_level": "中",
      "trends_7d": null,
      "reddit_daily": 25,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "做机制/成就攻略",
      "priority": "P2",
      "note": "Hunter Studio 自研、Steam 自发（EA 2024-07-25，1.0 2026-06-10）；国服手游由雷霆游戏发行，2026-10-21 公测。cn_guide_score=4：TapTap 武器/装备攻略与提灯召唤流 build、游侠近战武器及附魔推荐，缺系统化全掉落表；gap_level=中：Game8 有 EA 评测、allthings.how 全成就指南、Steam 社区指南，但无 Game8 wiki/Fandom 完整数据库",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": null,
          "origin": "Google Trends",
          "kind": "Fallback: Google Search",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 0,
          "weight": 20,
          "weighted": 0.0,
          "value": null,
          "origin": "Google Trends",
          "kind": "Fallback: Google Search",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 60,
          "weight": 20,
          "weighted": 12.0,
          "value": 6,
          "origin": "人工基线（缺口评估 中）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 75.0,
          "weight": 15,
          "weighted": 11.25,
          "value": 4,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 0.0,
          "weight": 15,
          "weighted": 0.0,
          "value": -177,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "已上线"
        }
      ],
      "total": 53.2,
      "prev_total": 53.2,
      "delta": 0.0,
      "action_engine": "监控不投入",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 53.2,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 38.2,
          "action_engine": "暂不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 38.2,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 23.2,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Google Search",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 6,
      "launch_days": -177,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 0,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": null,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "renjian-yixiang",
      "seq": 29,
      "name_cn": "人间异想计划",
      "name_en": "Ordinary Oddness",
      "publisher": "腾讯",
      "type": "PC/主机",
      "status": "未上线",
      "cn_status": "未知",
      "launch_date_raw": "未公布",
      "launch_date": null,
      "cn_guide_score": 1,
      "gap_level": "中",
      "trends_7d": null,
      "reddit_daily": 23,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "待人工评估（信号未积累）",
      "priority": "P1",
      "note": "腾讯开放世界 RPG，前网易制作人带队，2026-10-21 22 分钟实机首曝，登陆 PS5/Xbox/PC；英文名为暂定拼音，官方公布后需复核。需人工补：国内攻略成熟度 / 海外供给缺口 / 上线档期",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": null,
          "origin": "Google Trends",
          "kind": "Fallback: Google Search",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 23,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Reddit: HTTP 404"
        },
        "x_twitter": {
          "available": true,
          "value": 10,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 10 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 0,
          "weight": 20,
          "weighted": 0.0,
          "value": null,
          "origin": "Google Trends",
          "kind": "Fallback: Google Search",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 90,
          "weight": 15,
          "weighted": 13.5,
          "value": 23,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Reddit: HTTP 404"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 80,
          "weight": 15,
          "weighted": 12.0,
          "value": 10,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 10 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 60,
          "weight": 20,
          "weighted": 12.0,
          "value": 6,
          "origin": "人工基线（缺口评估 中）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 0,
          "weight": 15,
          "weighted": 0.0,
          "value": 1,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 10.0,
          "weight": 15,
          "weighted": 1.5,
          "value": null,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "无确定档期"
        }
      ],
      "total": 39.0,
      "prev_total": 39.0,
      "delta": 0.0,
      "action_engine": "暂不投入",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 39.0,
          "action_engine": "暂不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 25.5,
          "action_engine": "暂不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 27.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 20.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Google Search",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 10 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 10,
      "gap_score": 6,
      "launch_days": null,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 0,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": null,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "aniimo",
      "seq": 30,
      "name_cn": "伊莫",
      "name_en": "Aniimo",
      "publisher": "米哈游",
      "type": "手游",
      "status": "未上线",
      "cn_status": "未知",
      "launch_date_raw": "未公布",
      "launch_date": null,
      "cn_guide_score": 1,
      "gap_level": "中",
      "trends_7d": -30.1,
      "reddit_daily": 25,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "待人工评估（信号未积累）",
      "priority": "P1",
      "note": "候选来源：趣加 FunPlus｜FunPlus《伊莫》全球同步开服，米哈游新作发布预告！｜2026-09-24 08:08｜http://www.bing.com/news/apiclick.aspx?ref=FexRss&aid=&tid=6ada43390b194fd9b11d7ec7d70924d0&url=https%3a%2f%2fm.sohu.com%2fa%2f1080206921_122004016&c=15403086876617453334&mkt=en-us\n需人工补：国内攻略成熟度 / 海外供给缺口 / 上线档期",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": -30.1,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "预算接近用尽（预留给其余源），跳过调用"
        },
        "x_twitter": {
          "available": true,
          "value": 11,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 11 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 0,
          "weight": 20,
          "weighted": 0.0,
          "value": -30.1,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "预算接近用尽（预留给其余源），跳过调用"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 90,
          "weight": 15,
          "weighted": 13.5,
          "value": 11,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 11 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 60,
          "weight": 20,
          "weighted": 12.0,
          "value": 6,
          "origin": "人工基线（缺口评估 中）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 0,
          "weight": 15,
          "weighted": 0.0,
          "value": 1,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 10.0,
          "weight": 15,
          "weighted": 1.5,
          "value": null,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "无确定档期"
        }
      ],
      "total": 42.0,
      "prev_total": 42.0,
      "delta": 0.0,
      "action_engine": "监控不投入",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 42.0,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 27.0,
          "action_engine": "暂不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 28.5,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 20.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 11 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 11,
      "gap_score": 6,
      "launch_days": null,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 0,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": -30.1,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "neverness-to-everness",
      "seq": 31,
      "name_cn": "异环",
      "name_en": "Neverness to Everness",
      "publisher": "完美世界/Hotta Studio",
      "type": "PC/主机/手游",
      "status": "已上线",
      "cn_status": "同步上线",
      "launch_date_raw": "2026-04-29",
      "launch_date": "2026-04-29",
      "cn_guide_score": 4,
      "gap_level": "低",
      "trends_7d": -2.6,
      "reddit_daily": 25,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "对标监控（供给充足）",
      "priority": "P2",
      "note": "2026-04-29 全球同步公测（PC/移动/PS5/Mac/Epic）；海外攻略生态已成熟，Reddit 实测约 24 篇，供给缺口机会已过，主要看版本节点声量",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": -2.6,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "预算接近用尽（预留给其余源），跳过调用"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 15,
          "weight": 20,
          "weighted": 3.0,
          "value": -2.6,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 25,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "预算接近用尽（预留给其余源），跳过调用"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 20,
          "weight": 20,
          "weighted": 4.0,
          "value": 2,
          "origin": "人工基线（缺口评估 低）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 75.0,
          "weight": 15,
          "weighted": 11.25,
          "value": 4,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 0.0,
          "weight": 15,
          "weighted": 0.0,
          "value": -219,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "已上线"
        }
      ],
      "total": 48.2,
      "prev_total": 48.2,
      "delta": 0.0,
      "action_engine": "监控不投入",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 45.2,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 33.2,
          "action_engine": "暂不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 33.2,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 20.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 2,
      "launch_days": -219,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 0,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": -2.6,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "silver-palace",
      "seq": 32,
      "name_cn": "白银之城",
      "name_en": "Silver Palace",
      "publisher": "乐元素",
      "type": "PC/主机/手游",
      "status": "未上线",
      "cn_status": "同步上线",
      "launch_date_raw": "2026-12-14(全球公测)",
      "launch_date": "2026-12-14",
      "cn_guide_score": 3,
      "gap_level": "高",
      "trends_7d": 20.9,
      "reddit_daily": 21,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "抢首发攻略",
      "priority": "P1",
      "note": "2026-10-31 官方宣布 2026-12-14 全球公测（PC/PS5/安卓/iOS 同步），全球预约量破 1000 万，入围 gamescom Best Mobile Game；入库日距上线 43 天，正处关键词占位峰值区。海外供给缺口未实测，gap_level 暂按高估，可采样后调整",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": 20.9,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 21,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "预算接近用尽（预留给其余源），跳过调用"
        },
        "x_twitter": {
          "available": true,
          "value": 11,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 11 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 100,
          "weight": 20,
          "weighted": 20.0,
          "value": 20.9,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 90,
          "weight": 15,
          "weighted": 13.5,
          "value": 21,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "预算接近用尽（预留给其余源），跳过调用"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 90,
          "weight": 15,
          "weighted": 13.5,
          "value": 11,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 11 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 90,
          "weight": 20,
          "weighted": 18.0,
          "value": 9,
          "origin": "人工基线（缺口评估 高）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 50.0,
          "weight": 15,
          "weighted": 7.5,
          "value": 3,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 53.3,
          "weight": 15,
          "weighted": 8.0,
          "value": 10,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "距上线 10 天"
        }
      ],
      "total": 80.5,
      "prev_total": 80.6,
      "delta": -0.1,
      "action_engine": "抢首发攻略",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 31,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 60.5,
          "action_engine": "做数据表占位",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 67.0,
          "action_engine": "做数据表占位",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 67.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 33.5,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 11 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 11,
      "gap_score": 9,
      "launch_days": 10,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 0,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": 20.9,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    },
    {
      "id": "honkai-nexus-anima",
      "seq": 33,
      "name_cn": "崩坏：因缘精灵",
      "name_en": "Honkai: Nexus Anima",
      "publisher": "米哈游",
      "type": "PC/手游",
      "status": "未上线",
      "cn_status": "未知",
      "launch_date_raw": "未公布",
      "launch_date": null,
      "cn_guide_score": 1,
      "gap_level": "中",
      "trends_7d": -51.2,
      "reddit_daily": 19,
      "x_mentions": null,
      "total_score": null,
      "action_manual": "待人工评估（信号未积累）",
      "priority": "P1",
      "note": "候选来源：米哈游｜《崩坏：因缘精灵》上线在即，米哈游能否破局二次元捉宠新赛道？｜2026-11-05 19:02｜http://www.bing.com/news/apiclick.aspx?ref=FexRss&aid=&tid=6aed3da055dc421595585ae4f6549419&url=https%3a%2f%2fwww.sohu.com%2fa%2f1097673184_122066679&c=623317353749551992&mkt=en-us\n需人工补：国内攻略成熟度 / 海外供给缺口 / 上线档期",
      "signal_source": "P1: Trends+Reddit+X",
      "confidence": "中",
      "last_update": "2026-12-04",
      "signals": {
        "trends": {
          "available": false,
          "value": -51.2,
          "origin": "Google Trends",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "Trends 限流/异常：The request failed: Google returned a response with code 429",
          "level": {
            "value": null,
            "raw": null,
            "stale": false,
            "note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
            "mode": null,
            "anchor_low": "mobile game",
            "anchor_low_raw": null,
            "anchor_high": "video games",
            "anchor_high_raw": null
          }
        },
        "reddit": {
          "available": false,
          "value": 19,
          "origin": "Reddit",
          "kind": "stale（沿用本款上次有效值）",
          "stale": true,
          "error": "预算接近用尽（预留给其余源），跳过调用"
        },
        "x_twitter": {
          "available": true,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "error": null,
          "tier": "P2"
        }
      },
      "components": [
        {
          "key": "trends_rise",
          "label": "Trends 上升",
          "score": 0,
          "weight": 20,
          "weighted": 0.0,
          "value": -51.2,
          "origin": "Google Trends",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "Trends 限流/异常：The request failed: Google returned a response with code 429"
        },
        {
          "key": "reddit",
          "label": "Reddit 讨论量",
          "score": 80,
          "weight": 15,
          "weighted": 12.0,
          "value": 19,
          "origin": "Reddit",
          "kind": "stale（沿用上次有效值）",
          "stale": true,
          "note": "预算接近用尽（预留给其余源），跳过调用"
        },
        {
          "key": "x_official",
          "label": "X 官方公告",
          "score": 100,
          "weight": 15,
          "weighted": 15.0,
          "value": 12,
          "origin": "Bing News RSS",
          "kind": "Bing News RSS 命中 12 条",
          "stale": false,
          "note": ""
        },
        {
          "key": "supply_gap",
          "label": "海外供给不足",
          "score": 60,
          "weight": 20,
          "weighted": 12.0,
          "value": 6,
          "origin": "人工基线（缺口评估 中）",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "cn_maturity",
          "label": "国内攻略成熟度",
          "score": 0,
          "weight": 15,
          "weighted": 0.0,
          "value": 1,
          "origin": "TapTap/B站/NGA 人工评估",
          "kind": "P3 兜底",
          "stale": false,
          "note": ""
        },
        {
          "key": "launch_window",
          "label": "上线窗口近",
          "score": 10.0,
          "weight": 15,
          "weighted": 1.5,
          "value": null,
          "origin": "官网/游戏日历",
          "kind": "P3 兜底",
          "stale": false,
          "note": "无确定档期"
        }
      ],
      "total": 40.5,
      "prev_total": 40.5,
      "delta": 0.0,
      "action_engine": "监控不投入",
      "action_basis": "规则引擎",
      "base_score_applied": false,
      "days_tracked": 28,
      "ranking_eligible": true,
      "ranking_note": "正式排名",
      "scenarios": [
        {
          "key": "trends_dead",
          "label": "Google Trends 失活",
          "total": 40.5,
          "action_engine": "监控不投入",
          "confidence": "中",
          "stale_sources": [
            "trends"
          ]
        },
        {
          "key": "reddit_dead",
          "label": "Reddit 失活",
          "total": 28.5,
          "action_engine": "暂不投入",
          "confidence": "中",
          "stale_sources": [
            "reddit"
          ]
        },
        {
          "key": "x_dead",
          "label": "X/Twitter 失活",
          "total": 25.5,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "x_twitter"
          ]
        },
        {
          "key": "p1_all_dead",
          "label": "P1 全部失败",
          "total": 20.0,
          "action_engine": "人工复核（P1 全部不可用）",
          "confidence": "低",
          "stale_sources": [
            "trends",
            "reddit",
            "x_twitter"
          ]
        }
      ],
      "sources_used": [
        "Trends（stale）",
        "Reddit（stale）",
        "P2·X"
      ],
      "fallbacks": [
        "Fallback: Trends（沿用上次值）",
        "Fallback: Reddit（沿用上次值）",
        "Bing News RSS 命中 12 条"
      ],
      "stale_sources": [
        "trends",
        "reddit"
      ],
      "trends_level": null,
      "trends_level_raw": null,
      "trends_level_note": "水位不可用：批次异常 The request failed: Google returned a response with code 429",
      "trends_level_stale": false,
      "trends_level_mode": null,
      "trends_level_rank": null,
      "trends_anchor_low": "mobile game",
      "trends_anchor_low_raw": null,
      "trends_anchor_high": "video games",
      "trends_anchor_high_raw": null,
      "x_state": 12,
      "gap_score": 6,
      "launch_days": null,
      "overseas_supply": null,
      "guide_posts": null,
      "guide_hits": null,
      "guide_saturated": false,
      "guide_supply_kind": "none",
      "keywords_count": 0,
      "cn_media_count": 0,
      "cn_media_titles": [],
      "stale": true,
      "opportunity": {
        "key": "unknown",
        "label": "象限未知",
        "rank": 7,
        "water": null,
        "rise": -51.2,
        "trend": null,
        "water_band": null,
        "note": "无搜索水位：无法判断需求规模"
      }
    }
  ]
};
