/* 食材营养数据库
 * schemaVersion: 2
 * 营养数值基准：克类每100g，牛奶类每100ml，鸡蛋类每个
 * count 表示该营养项目是否纳入计算；不计项目在界面显示“不计”
 * carbType 为便于记录的食物分类，不代表精确 GI；实际血糖反应受烹调和搭配影响
 * 牛奶、燕麦、酸奶数值按用户提供的包装营养标签；其他为常见食物成分估算值
 */
window.FOOD_DATABASE = {
  schemaVersion: 2,
  unitRules: { gram: "每100g", milliliter: "每100ml", piece: "每个" },
  foods: [
  {
    "name": "鸡胸肉",
    "kcal": 120,
    "protein": 23.3,
    "fat": 1.9,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": false
    },
    "carbType": null
  },
  {
    "name": "去皮鸡腿肉",
    "kcal": 125,
    "protein": 20,
    "fat": 4.5,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": false
    },
    "carbType": null
  },
  {
    "name": "瘦牛肉",
    "kcal": 130,
    "protein": 21,
    "fat": 4.5,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": false
    },
    "carbType": null
  },
  {
    "name": "瘦猪肉",
    "kcal": 143,
    "protein": 20.3,
    "fat": 6.2,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": false
    },
    "carbType": null
  },
  {
    "name": "猪里脊",
    "kcal": 120,
    "protein": 21,
    "fat": 3.5,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": false
    },
    "carbType": null
  },
  {
    "name": "虾仁",
    "kcal": 85,
    "protein": 18.5,
    "fat": 0.8,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": false
    },
    "carbType": null
  },
  {
    "name": "鳕鱼",
    "kcal": 82,
    "protein": 18,
    "fat": 0.7,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": false
    },
    "carbType": null
  },
  {
    "name": "龙利鱼",
    "kcal": 90,
    "protein": 15.7,
    "fat": 2,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": false
    },
    "carbType": null
  },
  {
    "name": "鸡蛋",
    "kcal": 72,
    "protein": 6.3,
    "fat": 4.8,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "个",
    "basis": "每个",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": false
    },
    "carbType": null
  },
  {
    "name": "鸡蛋清",
    "kcal": 17,
    "protein": 3.6,
    "fat": 0,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "个",
    "basis": "每个",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": false
    },
    "carbType": null
  },
  {
    "name": "金枪鱼（水浸）",
    "kcal": 116,
    "protein": 26,
    "fat": 1,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": false
    },
    "carbType": null
  },
  {
    "name": "大米（生）",
    "kcal": 346,
    "protein": 7.4,
    "fat": 0.8,
    "carbs": 77.9,
    "category": "主食",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "快碳"
  },
  {
    "name": "燕麦（干）",
    "kcal": 373,
    "protein": null,
    "fat": null,
    "carbs": 55.2,
    "category": "主食",
    "unit": "克",
    "basis": "每100g",
    "source": "用户提供营养标签",
    "count": {
      "kcal": true,
      "protein": false,
      "fat": false,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "土豆",
    "kcal": 77,
    "protein": 2,
    "fat": 0.1,
    "carbs": 17.5,
    "category": "主食",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "芋头",
    "kcal": 56,
    "protein": 1.5,
    "fat": 0.2,
    "carbs": 13,
    "category": "主食",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "红薯",
    "kcal": 86,
    "protein": 1.6,
    "fat": 0.1,
    "carbs": 20.1,
    "category": "主食",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "玉米粒",
    "kcal": 112,
    "protein": 4,
    "fat": 1.2,
    "carbs": 22.8,
    "category": "主食",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "快碳"
  },
  {
    "name": "山药",
    "kcal": 57,
    "protein": 1.9,
    "fat": 0.2,
    "carbs": 12.4,
    "category": "主食",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "南瓜",
    "kcal": 26,
    "protein": 1,
    "fat": 0.1,
    "carbs": 6.5,
    "category": "主食",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "荞麦（干）",
    "kcal": 343,
    "protein": 13.3,
    "fat": 3.4,
    "carbs": 71.5,
    "category": "主食",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "全麦面包",
    "kcal": 247,
    "protein": 9.5,
    "fat": 4.2,
    "carbs": 41.3,
    "category": "主食",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "快碳"
  },
  {
    "name": "挂面（干）",
    "kcal": 355,
    "protein": 11.3,
    "fat": 1.5,
    "carbs": 74,
    "category": "主食",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "快碳"
  },
  {
    "name": "西兰花",
    "kcal": 34,
    "protein": 2.8,
    "fat": 0.4,
    "carbs": 6.6,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "包菜",
    "kcal": 22,
    "protein": 1.5,
    "fat": 0.2,
    "carbs": 5.4,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": false,
      "protein": false,
      "fat": false,
      "carbs": false
    },
    "excluded": true,
    "carbType": "慢碳"
  },
  {
    "name": "大白菜",
    "kcal": 17,
    "protein": 1.5,
    "fat": 0.1,
    "carbs": 3.2,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": false,
      "protein": false,
      "fat": false,
      "carbs": false
    },
    "excluded": true,
    "carbType": "慢碳"
  },
  {
    "name": "菠菜",
    "kcal": 23,
    "protein": 2.9,
    "fat": 0.4,
    "carbs": 3.6,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": false,
      "protein": false,
      "fat": false,
      "carbs": false
    },
    "excluded": true,
    "carbType": "慢碳"
  },
  {
    "name": "胡萝卜",
    "kcal": 41,
    "protein": 0.9,
    "fat": 0.2,
    "carbs": 9.6,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "黄瓜",
    "kcal": 16,
    "protein": 0.8,
    "fat": 0.2,
    "carbs": 3.6,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "西红柿",
    "kcal": 15,
    "protein": 0.9,
    "fat": 0.2,
    "carbs": 3.3,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "生菜",
    "kcal": 16,
    "protein": 1.3,
    "fat": 0.3,
    "carbs": 2.9,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": false,
      "protein": false,
      "fat": false,
      "carbs": false
    },
    "excluded": true,
    "carbType": "慢碳"
  },
  {
    "name": "冬瓜",
    "kcal": 12,
    "protein": 0.4,
    "fat": 0.2,
    "carbs": 2.6,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "菜花",
    "kcal": 24,
    "protein": 1.9,
    "fat": 0.3,
    "carbs": 4.6,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "茄子",
    "kcal": 23,
    "protein": 1.1,
    "fat": 0.2,
    "carbs": 5.5,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "菌菇",
    "kcal": 25,
    "protein": 2.5,
    "fat": 0.3,
    "carbs": 4,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "纯牛奶",
    "kcal": 66,
    "protein": 3,
    "fat": 3.7,
    "carbs": 5.2,
    "category": "乳品水果",
    "unit": "ml",
    "basis": "每100ml",
    "source": "用户提供营养标签",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "快碳"
  },
  {
    "name": "无糖酸奶",
    "kcal": 83,
    "protein": 4,
    "fat": 5,
    "carbs": 5.6,
    "category": "乳品水果",
    "unit": "克",
    "basis": "每100g",
    "source": "用户提供营养标签",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "快碳"
  },
  {
    "name": "希腊酸奶",
    "kcal": 97,
    "protein": 9,
    "fat": 4,
    "carbs": 3.6,
    "category": "乳品水果",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "快碳"
  },
  {
    "name": "脱脂牛奶",
    "kcal": 35,
    "protein": 3.4,
    "fat": 0.2,
    "carbs": 5,
    "category": "乳品水果",
    "unit": "ml",
    "basis": "每100ml",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "快碳"
  },
  {
    "name": "苹果",
    "kcal": 53,
    "protein": 0.3,
    "fat": 0.2,
    "carbs": 13.7,
    "category": "乳品水果",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "快碳"
  },
  {
    "name": "橙子",
    "kcal": 48,
    "protein": 0.8,
    "fat": 0.2,
    "carbs": 11.1,
    "category": "乳品水果",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "快碳"
  },
  {
    "name": "猕猴桃",
    "kcal": 61,
    "protein": 1.1,
    "fat": 0.5,
    "carbs": 14.7,
    "category": "乳品水果",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "快碳"
  },
  {
    "name": "草莓",
    "kcal": 32,
    "protein": 0.7,
    "fat": 0.3,
    "carbs": 7.7,
    "category": "乳品水果",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "快碳"
  },
  {
    "name": "蓝莓",
    "kcal": 57,
    "protein": 0.7,
    "fat": 0.3,
    "carbs": 14.5,
    "category": "乳品水果",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "快碳"
  },
  {
    "name": "花生",
    "kcal": 567,
    "protein": 25.8,
    "fat": 49.2,
    "carbs": 16.1,
    "category": "脂肪坚果",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "核桃",
    "kcal": 654,
    "protein": 15.2,
    "fat": 65.2,
    "carbs": 13.7,
    "category": "脂肪坚果",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "芝麻",
    "kcal": 573,
    "protein": 17.7,
    "fat": 49.7,
    "carbs": 23.4,
    "category": "脂肪坚果",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": "慢碳"
  },
  {
    "name": "食用油",
    "kcal": 899,
    "protein": 0,
    "fat": 99.9,
    "carbs": 0,
    "category": "脂肪坚果",
    "unit": "克",
    "basis": "每100g",
    "count": {
      "kcal": true,
      "protein": true,
      "fat": true,
      "carbs": true
    },
    "carbType": null
  }
]
};
