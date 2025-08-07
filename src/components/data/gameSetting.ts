import { vhToPx, vwToPx } from '../script/vhvwtopx'
import { GameSetting, type MapSetting, type PlayerPic, type QuestQuestion } from '../type/GameSetting'

export const gameSetting: GameSetting = new GameSetting({
  moveSpeed: 5
})

export const playerPic: PlayerPic = {
  up: ['背-1.png', '背-2.png', '背-3.png', '背-4.png'],
  down: ['正-1.png', '正-2.png', '正-3.png', '正-4.png'],
  left: ['左-1.png', '左-2.png', '左-3.png', '左-4.png'],
  right: ['右-1.png', '右-2.png', '右-3.png', '右-4.png'],
  stop: '正-1.png',
  frequency: 1,
}


export const mapSettings: MapSetting[] = [
  {
    picurl: '地洞.jpg',
    playerDefultx: vwToPx(20),
    playerDefulty: vhToPx(20),
  }, {
    picurl: '城.png',
  }]

export const questQuestions: QuestQuestion[] = [
  { ansCN: '貓', ansEN: 'cat' },
  { ansCN: '狗', ansEN: 'dog' },
  { ansCN: '鳥', ansEN: 'bird' },
  { ansCN: '魚', ansEN: 'fish' },
  { ansCN: '蘋果', ansEN: 'apple' },
  { ansCN: '香蕉', ansEN: 'banana' },
  { ansCN: '橘子', ansEN: 'orange' },
  { ansCN: '西瓜', ansEN: 'watermelon' },
  { ansCN: '桌子', ansEN: 'table' },
  { ansCN: '椅子', ansEN: 'chair' },
  { ansCN: '書', ansEN: 'book' },
  { ansCN: '筆', ansEN: 'pen' },
  { ansCN: '鉛筆', ansEN: 'pencil' },
  { ansCN: '手機', ansEN: 'phone' },
  { ansCN: '電腦', ansEN: 'computer' },
  { ansCN: '鞋子', ansEN: 'shoes' },
  { ansCN: '褲子', ansEN: 'pants' },
  { ansCN: '衣服', ansEN: 'clothes' },
  { ansCN: '帽子', ansEN: 'hat' },
  { ansCN: '太陽', ansEN: 'sun' },
  { ansCN: '月亮', ansEN: 'moon' },
  { ansCN: '星星', ansEN: 'star' },
  { ansCN: '水', ansEN: 'water' },
  { ansCN: '牛奶', ansEN: 'milk' },
  { ansCN: '果汁', ansEN: 'juice' },
  { ansCN: '麵包', ansEN: 'bread' },
  { ansCN: '飯', ansEN: 'rice' },
  { ansCN: '雞肉', ansEN: 'chicken' },
  { ansCN: '蛋', ansEN: 'egg' },
  { ansCN: '學校', ansEN: 'school' },
  { ansCN: '教室', ansEN: 'classroom' },
  { ansCN: '老師', ansEN: 'teacher' },
  { ansCN: '學生', ansEN: 'student' },
  { ansCN: '家庭', ansEN: 'family' },
  { ansCN: '爸爸', ansEN: 'father' },
  { ansCN: '媽媽', ansEN: 'mother' },
  { ansCN: '兄弟', ansEN: 'brother' },
  { ansCN: '姐妹', ansEN: 'sister' },
  { ansCN: '家', ansEN: 'home' },
  { ansCN: '門', ansEN: 'door' },
  { ansCN: '窗戶', ansEN: 'window' },
  { ansCN: '車', ansEN: 'car' },
  { ansCN: '巴士', ansEN: 'bus' },
  { ansCN: '腳踏車', ansEN: 'bicycle' },
  { ansCN: '飛機', ansEN: 'airplane' },
  { ansCN: '火車', ansEN: 'train' },
  { ansCN: '地鐵', ansEN: 'subway' },
]
