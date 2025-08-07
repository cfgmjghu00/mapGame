export class GameSetting {
  /**
   * 地圖放大倍率，預設為3
   */
  mapMagnify: number

  /**
   * 人物移動速度，預設為3
   */
  moveSpeed: number

  /**
   * 通關經驗，預設為3
   */
  eachQuestExp: number

  /**
   * 每秒出現關卡機率，預設為0.3
   */
  questprobabilityPerSec: number

  /**
   * 關卡出現最低間隔，預設為機率倒數
   */
  questGapSmallSec: number

  constructor({
    mapMagnify = 3,
    moveSpeed = 3,
    eachQuestExp = 3,
    questprobabilityPerSec = 0.3,
    questGapSmallSec = Math.floor(1 / questprobabilityPerSec),
  }: Partial<{
    mapMagnify: number
    moveSpeed: number
    eachQuestExp: number
    questprobabilityPerSec: number
    questGapSmallSec: number
  }> = {}) {
    this.mapMagnify = mapMagnify
    this.moveSpeed = moveSpeed
    this.eachQuestExp = eachQuestExp
    this.questprobabilityPerSec = questprobabilityPerSec
    this.questGapSmallSec = questGapSmallSec
  }
}

export interface PlayerPic {
  up: Array<string>
  down: Array<string>
  left: Array<string>
  right: Array<string>
  stop: string
  frequency: number
}

export interface QuestQuestion {
  ansCN: string
  ansEN: string
}

export interface MapSetting {
  picurl: string
  playerDefultx?: number
  playerDefulty?: number
}
