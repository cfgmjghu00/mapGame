<template>
    <RouterLink id="back" :to="'/'" style="display: none;">BBBBBBBBBBB</RouterLink>
    <div style="background-color: aquamarine;height: 90vh;width: 100vw;position: relative;" @keydown="onKeyDown"
        @keyup="onKeyUp" tabindex="0" ref="gameRef">
        <p>請拼出英文的{{ ansCN }}：{{ ansEN }}</p>
        <p>現在進度：{{ playerAns.join("") }}</p>
        <div v-if="!started"
            style="position: absolute; top: 40vh; left: 0; width: 100vw; text-align: center; z-index: 10;">
            <p>請拼出英文的{{ ansCN }}：{{ ansEN }}</p>
            <p>使用上下來移動碰觸答案吧</p>
            <button @click="startGame">開始</button>
        </div>
        <img class="player" :style="{
            left: '20vw',
            bottom: (playerInfo.y) + 'px',
        }" :src="gameInfo.currentPlayerImage"></img>
        <CircleLabel v-for="item, i in circles" :label="item.label" :key="i" :style="{
            bottom: item.bottom + 'vh',
            right: item.right + 'px'
        }"></CircleLabel>
    </div>
</template>
<script setup lang="ts">
import { vhToPx, vwToPx } from '@/components/script/vhvwtopx'
import { gameStore } from '@/stores/GameInfo'
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import CircleLabel from '@/components/CircleLabel.vue'
import { useRoute, useRouter } from 'vue-router'
import { mapSettings } from '@/components/data/gameSetting'

const playerInfo = ref({
    x: vwToPx(20),
    y: vhToPx(50)
})

interface Circle {
    label: string
    right: number
    bottom: number
}

const circles = ref<Array<Circle>>([])

type UpDown = "u" | "d" | "n"
const updown = ref<UpDown>("n")

const playerH = 50
const playerW = 50
const playerSpeed = 7
const circleSpeed = 5
const circleR = 40
const circleGapSec = 1

const gameInfo = gameStore()


const route = useRoute()
const ansCN = (route.query.ansCN || '貓').toString()
const ansEN = (route.query.ansEN || 'CAT').toString()
const backMap = (route.query.backMap || mapSettings[0].picurl).toString()

const router = useRouter()


let ans = ansEN
const playerAns = ref<Array<string>>([])
const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
let nowAns = ans[0]
const lastCreatSec = ref(new Date().getSeconds())

let playGroundH: number

function onKeyDown(e: KeyboardEvent) {
    if (e.key == 'ArrowUp' || e.key == 'w') {
        updown.value = "u"
    }
    if (e.key == 'ArrowDown' || e.key == 's') {
        updown.value = "d"
    }
}

function onKeyUp(e: KeyboardEvent) {
    if (e.key == 'ArrowUp' || e.key == 'w' || e.key == 'ArrowDown' || e.key == 's') {
        updown.value = "n"
    }
}

function circleControl() {

    for (let index = 0; index < circles.value.length; index++) {
        const element = circles.value[index]
        //#region 答案球移動及邊界消失
        if (element.right > vwToPx(80)) {
            circles.value.splice(index, 1)
            index--
        } else {
            element.right += circleSpeed
        }
        //#endregion

        //#region 答題判斷
        const playerTop = playerInfo.value.y + playerH
        const playerBottom = playerInfo.value.y
        const circleTop = vhToPx(element.bottom) + circleR * 2
        const circleBottom = vhToPx(element.bottom)
        const playerLeft = playerInfo.value.x
        const playerRight = playerInfo.value.x + playerW
        const circleLeft = vwToPx(100) - element.right - circleR * 2
        const circleRight = vwToPx(100) - element.right

        const isColliding =
            playerRight > circleLeft &&
            playerLeft < circleRight &&
            playerTop > circleBottom &&
            playerBottom < circleTop

        if (isColliding) {
            circles.value.splice(index, 1)
            index--
            // nowAns = ans[playerAns.value.length]
            if (element.label.toLowerCase() == ans[playerAns.value.length].toLowerCase()) {
                playerAns.value.push(element.label.toLowerCase())
                // circles.value.splice(index, 1)
                // index--

                if (playerAns.value.join('') == ans) {
                    gameInfo.success()
                    router.push({
                        path: "/", query: {
                            map: backMap,
                            defaultPos: "false",
                        }
                    })
                }
            } else {
                // circles.value = []
                nowAns = ans[playerAns.value.length]
                lastCreatSec.value = -1
            }
        }
        //#endregion
    }
}


function update() {
    switch (updown.value) {
        case 'u':
            if (playerInfo.value.y < playGroundH - playerH) {
                playerInfo.value.y += playerSpeed
            }
            break
        case 'd':
            if (playerInfo.value.y > playerW) {
                playerInfo.value.y -= playerSpeed
            }
            break
        case 'n':
        default:
            break
    }
    if (playerInfo.value.y < playerH * 2 || playerInfo.value.y > playGroundH - playerW) {
        updown.value = "n"
    }

    circleControl()
}

function generateCircleGroup() {
    if (nowAns == "fin") return

    let cricleCount = Math.floor(Math.random() * 2) + 3
    let ansIndex = Math.floor(Math.random() * cricleCount) + 1

    for (let index = 0; index < cricleCount; index++) {
        const cricle: Circle = {
            label: letters[Math.floor(Math.random() * letters.length)],
            bottom: (90 / cricleCount / 2) * (2 * index + 1),
            right: circleR * 1.5
        }
        if (index + 1 == ansIndex) {
            cricle.label = nowAns
        }
        circles.value.push(cricle)
    }

    let nowAnsIndex = ans.indexOf(nowAns) + 1
    if (nowAnsIndex == ans.length) {
        if (playerAns.value.length >= ans.length) {
            nowAns = "fin"
        } else {
            nowAns = ans[playerAns.value.length]
        }
    } else {
        nowAns = ans[nowAnsIndex]
    }
}

const started = ref(false)
const gameRef = ref<HTMLDivElement | null>(null)
let circleTimer: number | null = null
let gameLoop: number | null = null
const updateFrequency = 1000 / 60
function startGame() {
    if (!started.value) {
        started.value = true
        gameRef.value?.focus()
        gameLoop = window.setInterval(update, updateFrequency)
        circleTimer = window.setInterval(generateCircleGroup, circleGapSec * 1000)
        window.removeEventListener('keydown', handleStartKey)
    }
}

function handleStartKey(e: KeyboardEvent) {
    if (!started.value && (e.code == 'Space' || e.key == 'Enter')) {
        startGame()
    }
}

function clearAllInterval() {
    if (gameLoop != null) {
        clearInterval(gameLoop)
    }
    if (circleTimer != null) {
        clearInterval(circleTimer)
    }

}

onMounted(async () => {
    window.addEventListener('keydown', handleStartKey)

    await nextTick()
    playGroundH = gameRef.value?.clientHeight || vhToPx(90)
})

onUnmounted(() => {
    clearAllInterval()
})
</script>
<style>
.player {
    /* width: 20px;
    height: 20px;
    background-color: red; */
    position: absolute;
    z-index: 2;
}

.eng {
    position: absolute;
    z-index: 3;

}
</style>