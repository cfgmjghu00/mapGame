import { watch, type WatchSource, isRef } from "vue"

export function simpleWatch<T>(value: WatchSource<T>, consoleText?: string): void
export function simpleWatch<T>(value: Record<string, WatchSource<unknown>>): void
export function simpleWatch<T>(
    value: WatchSource<T> | Record<string, WatchSource<unknown>>,
    consoleText: string = ""
): void {
    if (typeof value === 'function' || isRef(value)) {
        // 是單個 watch source
        watch(value, (a, b) => {
            consoleWatch(b, a, consoleText)
        })
    } else {
        // 是object
        for (const key in value) {
            watch(value[key], (a, b) => {
                consoleWatch(b, a, key)
            })
        }
    }
}

export function watchobj<T>(value: { [key: string]: WatchSource<T> }) {
    for (const key in value) {
        watch(value[key], (a, b) => {
            consoleWatch(b, a, key)
        })
    }
}

function consoleWatch<T>(beforeText: T, afterText: T, consoleText: string = "") {
    console.log(`${consoleText}${consoleText ? "：" : ""}${beforeText} => ${afterText}`)
}