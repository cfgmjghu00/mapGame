import { computed } from "vue";
import { windowWidth } from "./windowWidth";

export function screenInfo(mobileMaxWidth: number = 1024) {
    const width = windowWidth()
    const isMobile = computed(() => width.value <= mobileMaxWidth)
    return {
        width,
        isMobile
    }
}