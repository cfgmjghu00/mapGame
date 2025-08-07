import { ref, computed, type Ref, watch, onUnmounted } from 'vue'
import { defineStore } from 'pinia'
import type { Player } from '@/components/type/Player'
import { vhToPx, vwToPx } from '@/components/script/vhvwtopx'
import type { GameMap } from '@/components/type/Map'
import { gameSetting, mapSettings, playerPic } from '@/components/data/gameSetting'
import { smallestMultipleGreater } from '@/components/script/smallestMultipleGreater'

export const gameStore = defineStore('playerInfo', () => {
  //#region 初始設定
  const speed = gameSetting.moveSpeed
  const exp = gameSetting.eachQuestExp

  const playerDefaultx = Math.floor(vwToPx(50) / speed) * speed
  const playerDefaulty = Math.floor(vhToPx(50) / speed) * speed

  const playerInfo = ref<Player>({
    x: playerDefaultx,
    y: -playerDefaulty,
    exp: 1,
    level: 1,
    diffToNextLevel: 8,
  })

  const mapInfo = ref<GameMap>({
    x: 0,
    y: 0,
  })

  const frameUnit = smallestMultipleGreater(speed, Math.min(vhToPx(10), vwToPx(20)))
  const frame = {
    top: frameUnit,
    bottom: Math.floor(vhToPx(100) / speed) * speed - frameUnit - 50,
    left: frameUnit,
    right: Math.floor(vwToPx(100) / speed) * speed - frameUnit - 50,
  }

  // 由initmap初始化
  const mapSize = {
    x: vhToPx(100),
    y: vwToPx(100),
  }

  /**
   *
   * @param x 地圖寬
   * @param y 地圖高
   * @param magnification 是否需放大(於gamesetting設定，預設為3倍)
   */
  function initMap(x: number, y: number, mapPic: string = "", playerDefultPos: boolean = true, magnification: boolean = false) {
    if (magnification) {
      x = x * gameSetting.mapMagnify
      y = y * gameSetting.mapMagnify
    }
    mapSize.x = x
    mapSize.y = y
    const mapSetting = mapSettings.filter(x => x.picurl == mapPic)[0]
    if (playerDefultPos) {
      playerInfo.value.x = mapSetting.playerDefultx ?? playerDefaultx
      mapInfo.value.x = 0
      playerInfo.value.y = -(mapSetting.playerDefulty ?? playerDefaulty)
      mapInfo.value.y = 0
    }

  }

  const lastQuestTime = ref(Date.now())

  //#endregion

  //#region 等級計算
  const countLevel = (exp: number): { level: number; diffToNext: number } => {
    let left = 1
    let right = 20000
    let level = 0
    let sum = 0

    while (left <= right) {
      const mid = Math.floor((left + right) / 2)
      const totalExp = ((mid * (mid + 1)) / 2) ** 2

      if (totalExp <= exp) {
        level = mid
        sum = totalExp
        left = mid + 1
      } else {
        right = mid - 1
      }
    }

    const nextCube = (level + 1) ** 3
    const diffToNext = nextCube - (exp - sum)

    return { level, diffToNext }
  }
  watch(
    () => playerInfo.value.exp,
    (exp) => {
      let { level, diffToNext } = countLevel(exp)
      playerInfo.value.level = level
      playerInfo.value.diffToNextLevel = diffToNext
    },
    { immediate: true },
  )
  //#endregion

  //#region 移動動畫
  let movingTimer: ReturnType<typeof setInterval> | null = null
  const currentMovingIndex = ref(0)
  const originalPlayerImage = `src/assets/player/${playerPic.stop}`
  const currentPlayerImage = ref(originalPlayerImage)
  type PlayerFace = 'u' | 'd' | 'l' | 'r' | 'n'
  const playerFace = ref<PlayerFace>('n')

  watch(playerFace, (a, b) => {
    movePlayer("stop")

    let imageList: string[]
    switch (a) {
      case 'u':
        imageList = playerPic.up
        break
      case 'l':
        imageList = playerPic.left
        break
      case 'r':
        imageList = playerPic.right
        break
      case 'd':
        imageList = playerPic.down
        break
      case 'n':
      default:
        return
    }

    currentMovingIndex.value = 0
    currentPlayerImage.value = `src/assets/player/${imageList[currentMovingIndex.value]}`
    movingTimer = setInterval(
      () => {
        currentMovingIndex.value = (currentMovingIndex.value + 1) % imageList.length
        currentPlayerImage.value = `src/assets/player/${imageList[currentMovingIndex.value]}`
      },
      (playerPic.frequency * 1000) / imageList.length,
    )
  })
  //#endregion

  //#region 人物移動
  function movePlayer(
    direction: 'up' | 'down' | 'left' | 'right' | 'stop',
    setNoDirection: boolean = false
  ) {
    switch (direction) {
      case 'up':
        playerFace.value = 'u'
        if (-playerInfo.value.y > frame.top) {
          playerInfo.value.y += speed
        } else if (mapInfo.value.y > 0) {
          mapInfo.value.y -= speed
        }
        break

      case 'down':
        playerFace.value = 'd'
        if (-playerInfo.value.y < frame.bottom) {
          playerInfo.value.y -= speed
        } else if (
          mapInfo.value.y - playerInfo.value.y <
          mapSize.y - frameUnit - 20
        ) {
          mapInfo.value.y += speed
        }
        break

      case 'left':
        playerFace.value = 'l'
        if (playerInfo.value.x > frame.left) {
          playerInfo.value.x -= speed
        } else if (mapInfo.value.x < 0) {
          mapInfo.value.x += speed
        }
        break

      case 'right':
        playerFace.value = 'r'
        if (playerInfo.value.x < frame.right) {
          playerInfo.value.x += speed
        } else if (
          -mapInfo.value.x + playerInfo.value.x <
          mapSize.x - frameUnit - 20
        ) {
          mapInfo.value.x -= speed
        }
        break

      case 'stop':
      default:
        if (movingTimer) {
          clearInterval(movingTimer)
          movingTimer = null
        }
        if (setNoDirection) {
          playerFace.value = 'n'
        }
        currentPlayerImage.value = originalPlayerImage
        break
    }
  }

  //#endregion

  //#region 關卡結算
  /**
   * 獲勝結算
   * 勝利經驗需到gamesetting設定
   */
  function success() {
    playerInfo.value.exp += exp
    lastQuestTime.value = Date.now()
  }
  //#endregion

  //#region 進入關卡
  /**
   *
   * @param sec 設定關卡只少需間隔幾秒:預設值可於gamesetting設定
   * @returns 是否進入關卡
   */
  function intoQuest(sec: number = gameSetting.questGapSmallSec): boolean {
    // return false
    if ((Date.now() - lastQuestTime.value) / 1000 > sec) {
      lastQuestTime.value = Date.now()
      return true
    }
    return false
  }
  //#endregion

  function print() {
    console.log(JSON.parse(JSON.stringify(playerInfo.value)))
    console.log(JSON.parse(JSON.stringify(mapInfo.value)))
    console.log(mapSize)
  }

  onUnmounted(() => {
    if (movingTimer) {
      clearInterval(movingTimer)
      movingTimer = null
    }
  })

  return {
    playerInfo,
    mapInfo,
    currentPlayerImage,
    playerFace,
    movePlayer,
    success,
    initMap,
    intoQuest,
    print,
  }
})
