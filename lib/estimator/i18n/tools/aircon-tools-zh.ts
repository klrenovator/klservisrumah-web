import type { MessageDictionary } from "../../../i18n";

export const airconToolsZhDict: MessageDictionary = {
  "common": {
    "duration": "现场评估后确认",
    "package": "空调服务",
    "relatedService": "空调服务",
    "relatedServiceDesc": "查看完整空调服务页面",
    "relatedPrice": "空调价格指南",
    "relatedPriceDesc": "查看 2026 价格表",
    "assumption": "仅为估算——最终报价需现场勘查后确认。",
    "access": {
      "easy": "容易接近",
      "difficult": "难以接近"
    }
  },
  "install": {
    "meta": { "name": "空调安装费用计算器" },
    "unit": {
      "wall1": "挂壁机 1.0–1.5 HP",
      "wall2": "挂壁机 2.0–2.5 HP",
      "wall25": "挂壁机 2.0–2.5 HP",
      "wall3": "挂壁机 3.0–3.5 HP",
      "cassette": "天花卡式 1.0–1.5 HP"
    },
    "steps": {
      "unit": { "title": "您要安装哪种机型？", "subtitle": "选择机型和匹数" },
      "extra": { "title": "安装范围", "subtitle": "请书面确认主机供应与材料数量" }
    },
    "fields": {
      "unit": "机型",
      "copper": "单独计价材料（如需要）",
      "access": "接近条件"
    },
    "breakdown": {
      "base": "安装基础价",
      "baseNote": "价格表未说明主机供应或包含材料数量，请书面确认",
      "copper": "额外铜管",
      "copperNote": "材料单独列价；具体范围与数量需确认",
      "copperNone": "无额外铜管"
    },
    "result": { "service": "空调安装" }
  },
  "gas": {
    "meta": { "name": "空调加雪种费用计算器" },
    "steps": {
      "gas": { "title": "哪种制冷剂？", "subtitle": "查看室外机铭牌" },
      "amount": { "title": "输入实测 PSI", "subtitle": "检漏后输入现场实测值；确认前请保留零值" }
    },
    "fields": {
      "gas": "制冷剂类型",
      "psi": "所需 PSI",
      "leak": "检漏费用"
    },
    "types": {
      "r22": "R22",
      "r410a": "R410A",
      "r32": "R32"
    },
    "leak": {
      "yes": "是",
      "no": "否"
    },
    "breakdown": {
      "gas": "加雪种",
      "leak": "检漏",
      "leakNone": "未包含",
      "leakNote": "每次 RM 120，与制冷剂费用分开列明"
    },
    "result": { "service": "空调加雪种" }
  },
  "size": {
    "meta": { "name": "空调匹数计算器" },
    "steps": {
      "room": { "title": "房间信息", "subtitle": "面积、层高与日照" }
    },
    "fields": {
      "area": "房间面积",
      "ceiling": "层高",
      "exposure": "日照"
    },
    "ceiling": {
      "standard": "标准（9–10 英尺）",
      "high": "挑高 / 复式"
    },
    "exposure": {
      "low": "低（阴凉）",
      "high": "高（西晒 / 炎热）"
    },
    "breakdown": {
      "area": "房间面积",
      "btu": "制冷负荷初步估算",
      "hp": "参考匹数档：{hp}，并非最终选型",
      "quote": "超出公开的壁挂机容量档位，需要现场评估。",
      "method": "此结果根据输入提供示例性制冷负荷计算，并非正式热负荷评估或设备选型建议。建筑结构、窗户、朝向、通风、室内设备与使用条件都会改变需求。选择设备前请由合格技术人员评估房间。"
    },
    "result": { "service": "空调" }
  },
  "btu": {
    "meta": { "name": "空调 BTU 计算器" },
    "steps": {
      "dims": { "title": "房间尺寸", "subtitle": "长、宽与人数" }
    },
    "fields": {
      "length": "长",
      "width": "宽",
      "occupancy": "房间人数"
    },
    "people": "人",
    "breakdown": {
      "area": "地面面积",
      "occupancy": "人数",
      "btu": "制冷负荷估算（BTU）"
    },
    "result": { "service": "空调" }
  },
  "elec": {
    "meta": { "name": "空调电费计算器" },
    "steps": {
      "usage": { "title": "使用情况", "subtitle": "匹数与每日小时数" }
    },
    "fields": {
      "hp": "匹数",
      "inputKw": "查看设备铭牌上的输入功率",
      "hours": "每日小时数",
      "tariff": "电价"
    },
    "breakdown": {
      "usage": "每日用电",
      "monthly": "预计每月电费",
      "note": "按 RM {tariff}/度——仅为估算"
    },
    "result": { "service": "空调" }
  },
  "save": {
    "meta": { "name": "变频空调省电计算器" },
    "steps": {
      "usage": { "title": "使用情况", "subtitle": "匹数与每日小时数" }
    },
    "fields": {
      "hp": "匹数",
      "inputKw": "查看设备铭牌上的输入功率",
      "hours": "每日小时数",
      "tariff": "电价"
    },
    "breakdown": {
      "saving": "变频节电假设",
      "pct": "示例假设35%——不作保证",
      "monthly": "预计每月节省",
      "note": "按 RM {tariff}/度——仅为估算"
    },
    "result": { "service": "空调" }
  },
  "pick": {
    "meta": { "name": "我需要哪种空调服务？" },
    "steps": {
      "symptoms": { "title": "您看到什么情况？", "subtitle": "选择所有相关症状" }
    },
    "fields": { "symptoms": "症状" },
    "symptoms": {
      "not-cold": "不冷 / 出热风",
      "leaking": "漏水",
      "noise": "有噪音",
      "smell": "有异味",
      "weak": "风量小",
      "not-on": "无法开机",
      "ice": "结冰"
    },
    "breakdown": {
      "symptoms": "症状",
      "service": "推荐服务",
      "inspection": "先进行故障诊断 / 检查"
    },
    "findings": { "detail": "这些症状不能确认雪种泄漏或具体故障，应先检查诊断；检漏后才按实测PSI计算雪种费用。" }
  }
};
