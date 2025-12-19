// 名人名言和哲理短句数据
export const quotes = [
  {
    id: 1,
    text: "人生苦短，及时行乐。",
    author: "古罗马谚语"
  },
  {
    id: 2,
    text: "时间是一切财富中最宝贵的财富。",
    author: "德奥弗拉斯多"
  },
  {
    id: 3,
    text: "浪费时间是所有支出中最奢侈和最昂贵的。",
    author: "本杰明·富兰克林"
  },
  {
    id: 4,
    text: "你热爱生命吗？那么别浪费时间，因为时间是构成生命的材料。",
    author: "本杰明·富兰克林"
  },
  {
    id: 5,
    text: "一万年太久，只争朝夕。",
    author: "毛泽东"
  },
  {
    id: 6,
    text: "时间就像海绵里的水，只要愿挤，总还是有的。",
    author: "鲁迅"
  },
  {
    id: 7,
    text: "盛年不重来，一日难再晨。及时当勉励，岁月不待人。",
    author: "陶渊明"
  },
  {
    id: 8,
    text: "抛弃时间的人，时间也抛弃他。",
    author: "莎士比亚"
  },
  {
    id: 9,
    text: "时间是世界上一切成就的土壤。时间给空想者痛苦，给创造者幸福。",
    author: "麦金西"
  },
  {
    id: 10,
    text: "时间最不偏私，给任何人都是二十四小时；时间也最偏私，给任何人都不是二十四小时。",
    author: "赫胥黎"
  },
  {
    id: 11,
    text: "把活着的每一天看作生命的最后一天。",
    author: "海伦·凯勒"
  },
  {
    id: 12,
    text: "黄金时代在我们面前而不在我们背后。",
    author: "马克·吐温"
  },
  {
    id: 13,
    text: "一个人越知道时间的价值，越倍觉失时的痛苦呀！",
    author: "但丁"
  },
  {
    id: 14,
    text: "逝者如斯夫，不舍昼夜。",
    author: "孔子"
  },
  {
    id: 15,
    text: "人生天地之间，若白驹过隙，忽然而已。",
    author: "庄子"
  },
  {
    id: 16,
    text: "时间会治愈一切，请给时间一点时间。",
    author: "佚名"
  },
  {
    id: 17,
    text: "生命不在于长度，而在于深度。",
    author: "列夫·托尔斯泰"
  },
  {
    id: 18,
    text: "今天所做之事勿候明天，自己所做之事勿候他人。",
    author: "歌德"
  },
  {
    id: 19,
    text: "一寸光阴一寸金，寸金难买寸光阴。",
    author: "增广贤文"
  },
  {
    id: 20,
    text: "时间是最好的医生。",
    author: "英国谚语"
  }
];

/**
 * 随机获取一条名言
 * @returns {Object} 名言对象
 */
export const getRandomQuote = () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
};