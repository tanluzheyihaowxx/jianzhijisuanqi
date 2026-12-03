/* 食材营养数据库
 * schemaVersion: 1
 * kcal: 热量（kcal）
 * protein/fat/carbs: 蛋白质/脂肪/碳水（g）
 * basis: 数值基准；克类为每100g，牛奶类为每100ml，鸡蛋类为每个
 * 数据为估算值；包装食品优先使用产品营养标签
 */
window.FOOD_DATABASE = {
  schemaVersion: 1,
  unitRules: { gram: "每100g", milliliter: "每100ml", piece: "每个" },
  foods: [
  {
    "name": "鸡胸肉",
    "kcal": 118,
    "protein": 24.6,
    "fat": 1.9,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "去皮鸡腿肉",
    "kcal": 130,
    "protein": 20,
    "fat": 5,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "瘦牛肉",
    "kcal": 125,
    "protein": 20,
    "fat": 4.2,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "瘦猪肉",
    "kcal": 143,
    "protein": 20.3,
    "fat": 6.2,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "猪里脊",
    "kcal": 125,
    "protein": 20.5,
    "fat": 4,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "虾仁",
    "kcal": 93,
    "protein": 18.6,
    "fat": 0.8,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "鳕鱼",
    "kcal": 88,
    "protein": 20.4,
    "fat": 0.5,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "龙利鱼",
    "kcal": 83,
    "protein": 17.7,
    "fat": 1.4,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "鸡蛋",
    "kcal": 72,
    "protein": 6.3,
    "fat": 4.8,
    "carbs": 0.4,
    "category": "肉蛋鱼",
    "unit": "个",
    "basis": "每个"
  },
  {
    "name": "鸡蛋清",
    "kcal": 17,
    "protein": 3.6,
    "fat": 0,
    "carbs": 0.2,
    "category": "肉蛋鱼",
    "unit": "个",
    "basis": "每个"
  },
  {
    "name": "金枪鱼（水浸）",
    "kcal": 116,
    "protein": 26,
    "fat": 1,
    "carbs": 0,
    "category": "肉蛋鱼",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "大米（生）",
    "kcal": 346,
    "protein": 7.4,
    "fat": 0.8,
    "carbs": 77.9,
    "category": "主食",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "燕麦（干）",
    "kcal": 377,
    "protein": 15,
    "fat": 6.7,
    "carbs": 66,
    "category": "主食",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "土豆",
    "kcal": 77,
    "protein": 2,
    "fat": 0.2,
    "carbs": 17.2,
    "category": "主食",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "芋头",
    "kcal": 56,
    "protein": 2.2,
    "fat": 0.2,
    "carbs": 13,
    "category": "主食",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "红薯",
    "kcal": 86,
    "protein": 1.6,
    "fat": 0.1,
    "carbs": 20.1,
    "category": "主食",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "玉米粒",
    "kcal": 112,
    "protein": 4,
    "fat": 1.2,
    "carbs": 22.8,
    "category": "主食",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "山药",
    "kcal": 57,
    "protein": 1.9,
    "fat": 0.2,
    "carbs": 12.4,
    "category": "主食",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "南瓜",
    "kcal": 23,
    "protein": 0.7,
    "fat": 0.1,
    "carbs": 5.3,
    "category": "主食",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "荞麦（干）",
    "kcal": 343,
    "protein": 9.6,
    "fat": 2.3,
    "carbs": 73,
    "category": "主食",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "全麦面包",
    "kcal": 250,
    "protein": 10,
    "fat": 4,
    "carbs": 43,
    "category": "主食",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "挂面（干）",
    "kcal": 350,
    "protein": 11,
    "fat": 1.5,
    "carbs": 74,
    "category": "主食",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "西兰花",
    "kcal": 34,
    "protein": 2.8,
    "fat": 0.4,
    "carbs": 6.6,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "包菜",
    "kcal": 22,
    "protein": 1.5,
    "fat": 0.2,
    "carbs": 5.4,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "大白菜",
    "kcal": 17,
    "protein": 1.5,
    "fat": 0.1,
    "carbs": 3.2,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "菠菜",
    "kcal": 23,
    "protein": 2.9,
    "fat": 0.4,
    "carbs": 3.6,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "胡萝卜",
    "kcal": 41,
    "protein": 0.9,
    "fat": 0.2,
    "carbs": 9.6,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "黄瓜",
    "kcal": 16,
    "protein": 0.8,
    "fat": 0.2,
    "carbs": 3.6,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "西红柿",
    "kcal": 15,
    "protein": 0.9,
    "fat": 0.2,
    "carbs": 3.3,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "生菜",
    "kcal": 16,
    "protein": 1.3,
    "fat": 0.3,
    "carbs": 2.9,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "冬瓜",
    "kcal": 12,
    "protein": 0.4,
    "fat": 0.2,
    "carbs": 2.6,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "菜花",
    "kcal": 24,
    "protein": 1.9,
    "fat": 0.3,
    "carbs": 4.6,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "茄子",
    "kcal": 23,
    "protein": 1.1,
    "fat": 0.2,
    "carbs": 5.5,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "菌菇",
    "kcal": 25,
    "protein": 2.5,
    "fat": 0.3,
    "carbs": 4,
    "category": "蔬菜",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "纯牛奶",
    "kcal": 54,
    "protein": 3,
    "fat": 3.2,
    "carbs": 3.4,
    "category": "乳品水果",
    "unit": "ml",
    "basis": "每100ml"
  },
  {
    "name": "无糖酸奶",
    "kcal": 70,
    "protein": 3.5,
    "fat": 3,
    "carbs": 5,
    "category": "乳品水果",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "希腊酸奶",
    "kcal": 75,
    "protein": 10,
    "fat": 2,
    "carbs": 4,
    "category": "乳品水果",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "脱脂牛奶",
    "kcal": 35,
    "protein": 3.4,
    "fat": 0.2,
    "carbs": 5,
    "category": "乳品水果",
    "unit": "ml",
    "basis": "每100ml"
  },
  {
    "name": "苹果",
    "kcal": 53,
    "protein": 0.3,
    "fat": 0.2,
    "carbs": 13.7,
    "category": "乳品水果",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "橙子",
    "kcal": 48,
    "protein": 0.8,
    "fat": 0.2,
    "carbs": 11.1,
    "category": "乳品水果",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "猕猴桃",
    "kcal": 61,
    "protein": 1.1,
    "fat": 0.5,
    "carbs": 14.7,
    "category": "乳品水果",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "草莓",
    "kcal": 32,
    "protein": 0.7,
    "fat": 0.3,
    "carbs": 7.7,
    "category": "乳品水果",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "蓝莓",
    "kcal": 57,
    "protein": 0.7,
    "fat": 0.3,
    "carbs": 14.5,
    "category": "乳品水果",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "花生",
    "kcal": 574,
    "protein": 24.8,
    "fat": 44.3,
    "carbs": 21.7,
    "category": "脂肪坚果",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "核桃",
    "kcal": 646,
    "protein": 15,
    "fat": 64,
    "carbs": 14,
    "category": "脂肪坚果",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "芝麻",
    "kcal": 560,
    "protein": 19,
    "fat": 50,
    "carbs": 24,
    "category": "脂肪坚果",
    "unit": "克",
    "basis": "每100g"
  },
  {
    "name": "食用油",
    "kcal": 899,
    "protein": 0,
    "fat": 99.9,
    "carbs": 0,
    "category": "脂肪坚果",
    "unit": "克",
    "basis": "每100g"
  }
]
};
