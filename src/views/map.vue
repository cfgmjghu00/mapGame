<template>
    <RouterLink id="gogo" :to="'/gogo'" style="display: none;">AAAAAAAAAAAA</RouterLink>
    <div style="display: flex; justify-content: center;">
        <div class="game-container" @keydown="onKeyDown" @keyup="onKeyUp" tabindex="0" ref="gameRef">
            <img class="map" id="map" :src="`src/assets/${mapPic}`" :style="{
                left: gameInfo.mapInfo.x + 'px',
                top: -gameInfo.mapInfo.y + 'px'

            }">
            </img>
            <img class="player" :style="{
                left: gameInfo.playerInfo.x + 'px',
                top: -(gameInfo.playerInfo.y) + 'px',
            }" :src="gameInfo.currentPlayerImage"></img>
        </div>
        <div class="levelInfo" v-if="keys.levelInfo">
            <p>等級：{{ gameInfo.playerInfo.level }}</p>
            <p>距離下一等級尚需{{ gameInfo.playerInfo.diffToNextLevel }}經驗</p>
        </div>
    </div>
</template>
<script setup lang="ts">
import { gameSetting, mapSettings } from '@/components/data/gameSetting'
import { simpleWatch } from '@/components/script/simpleWatch'
import { gameStore } from '@/stores/GameInfo'
import { ref, onMounted, onUnmounted } from 'vue'
import { questQuestions } from '@/components/data/gameSetting'
import { useRoute, useRouter } from 'vue-router'
import { vhToPx, vwToPx } from '@/components/script/vhvwtopx'

const gameInfo = gameStore()

const route = useRoute()
const mapPic = (route.query.map || mapSettings[0].picurl).toString()
const defaultPos = (route.query.defaultPos || "true").toString()



const lasttime = ref(new Date())

// type PlayerFace = 'u' | 'd' | 'l' | 'r' | 'n'
// const playerFace = ref<PlayerFace>('n')

const keys = ref({
    left: false,
    right: false,
    up: false,
    down: false,
    levelInfo: false,
})


const updateFrequency = 1000 / 60



simpleWatch({
    playerx: () => gameInfo.playerInfo.x,
    playery: () => gameInfo.playerInfo.y,
    mapx: () => gameInfo.mapInfo.x,
    mapy: () => gameInfo.mapInfo.y,
})


const onKeyDown = (e: KeyboardEvent) => {
    // console.log(e.key)
    if (e.key == 'ArrowLeft' || e.key == 'a') {
        keys.value.left = true
    }
    if (e.key == 'ArrowRight' || e.key == 'd') {
        keys.value.right = true
    }
    if (e.key == 'ArrowUp' || e.key == 'w') {
        keys.value.up = true
    }
    if (e.key == 'ArrowDown' || e.key == 's') {
        keys.value.down = true
    }
}

const onKeyUp = (e: KeyboardEvent) => {
    if (e.key == 'ArrowLeft' || e.key == 'a') {
        keys.value.left = false
    }
    if (e.key == 'ArrowRight' || e.key == 'd') {
        keys.value.right = false
    }
    if (e.key == 'ArrowUp' || e.key == 'w') {
        keys.value.up = false
    }
    if (e.key == 'ArrowDown' || e.key == 's') {
        keys.value.down = false
    }
    if (e.key == "q") {
        console.log(gameInfo.print())
        console.log(lasttime.value)
    }
    if (e.key == "e" || e.key == "Escape" || e.key == ".") {
        keys.value.levelInfo = !keys.value.levelInfo
    }

}

function update() {
    if (keys.value.up) {
        gameInfo.movePlayer("up")
    }
    if (keys.value.right) {
        gameInfo.movePlayer("right")
    }
    if (keys.value.left) {
        gameInfo.movePlayer("left")
    }
    if (keys.value.down) {
        gameInfo.movePlayer("down")
    }

    if (!keys.value.down && !keys.value.left && !keys.value.right && !keys.value.up) {
        gameInfo.movePlayer("stop", true)
        return
    }

    let ram1 = Math.random()
    let ram2 = Math.random()
    if (
        // false &&
        Math.abs(ram1 - ram2) < 1 - Math.sqrt(1 - gameSetting.questprobabilityPerSec / 60) && gameInfo.intoQuest()) {
        keys.value.down = false
        keys.value.right = false
        keys.value.up = false
        keys.value.left = false
        keys.value.levelInfo = false
        gameInfo.movePlayer("stop", true)
        goToQuest()
    }
}


const router = useRouter()

function goToQuest() {
    const randomIndex = Math.floor(Math.random() * questQuestions.length)
    const selected = questQuestions[randomIndex]

    router.push({
        path: '/gogo',
        query: {
            ansCN: selected.ansCN,
            ansEN: selected.ansEN,
            backMap: mapPic,
        },
    })
}



const gameRef = ref<HTMLDivElement | null>(null)
let gameLoop: number | null = null
onMounted(() => {
    gameRef.value?.focus()
    gameLoop = window.setInterval(update, updateFrequency)

    const mapdom = document.getElementById("map") as HTMLImageElement

    mapdom?.addEventListener('load', () => {
        const originalWidth = mapdom.naturalWidth
        const originalHeight = mapdom.naturalHeight
        const magnification = gameSetting.mapMagnify


        mapdom.style.width = originalWidth * magnification + 'px'
        mapdom.style.height = originalHeight * magnification + 'px'

        console.log(originalWidth * magnification, originalHeight * magnification)

        gameInfo.initMap(originalWidth * magnification, originalHeight * magnification
            , mapPic, defaultPos != "false")

    })

})

onUnmounted(() => {
    if (gameLoop != null) {
        clearInterval(gameLoop)
    }
})


</script>
<style scoped>
.map {
    /* width: 100vw;
    height: 100vh;
    background-color: #a3d3f5; */
    position: absolute;
    z-index: 1;
    top: 0;
    left: 0;
}

.player {
    /* width: 20px;
    height: 20px;
    background-color: red; */
    position: absolute;
    z-index: 2;
}

.levelInfo {
    background-color: #6cd9b5;
    z-index: 3;
}
</style>