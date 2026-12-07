import { deflateSync } from "zlib"

// ---------- dates ----------
// All dates are relative to the day of the run, so the data never gets "stale"
// (upcoming overrides stay upcoming, active lessons stay active).

const startOfToday = () => {
    const date = new Date()
    date.setHours(0, 0, 0, 0)
    return date
}

export const daysFromToday = (days: number) => {
    const date = startOfToday()
    date.setDate(date.getDate() + days)
    return date
}

export const hoursAgo = (hours: number) => new Date(Date.now() - hours * 60 * 60 * 1000)

export const daysAgo = (days: number) => hoursAgo(days * 24)

export const daysAhead = (days: number) => new Date(Date.now() + days * 24 * 60 * 60 * 1000)

// ISO 8601: 1 - monday ... 7 - sunday
const isoWeekday = (date: Date) => (date.getDay() === 0 ? 7 : date.getDay())

// the nearest future date (starting from tomorrow) with the given ISO weekday, + N weeks
export const nextWeekday = (weekday: number, weeksAhead = 0) => {
    const date = daysFromToday(1)
    while (isoWeekday(date) !== weekday) date.setDate(date.getDate() + 1)
    date.setDate(date.getDate() + weeksAhead * 7)
    return date
}

// the nearest past date (starting from yesterday) with the given ISO weekday
export const lastWeekday = (weekday: number) => {
    const date = daysFromToday(-1)
    while (isoWeekday(date) !== weekday) date.setDate(date.getDate() - 1)
    return date
}


// ---------- placeholder images ----------
// Valid PNG without any dependencies, so lesson images from the seed open in the browser.

const CRC_TABLE = (() => {
    const table: number[] = []
    for (let n = 0; n < 256; n++) {
        let c = n
        for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
        table.push(c >>> 0)
    }
    return table
})()

const crc32 = (buffer: Buffer) => {
    let crc = 0xffffffff
    for (const byte of buffer) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8)
    return (crc ^ 0xffffffff) >>> 0
}

const pngChunk = (type: string, data: Buffer) => {
    const length = Buffer.alloc(4)
    length.writeUInt32BE(data.length)
    const body = Buffer.concat([Buffer.from(type, "ascii"), data])
    const crc = Buffer.alloc(4)
    crc.writeUInt32BE(crc32(body))
    return Buffer.concat([length, body, crc])
}

export const createPlaceholderPng = (width: number, height: number, [r, g, b]: [number, number, number]) => {
    const rowSize = 1 + width * 3
    const raw = Buffer.alloc(rowSize * height)

    for (let y = 0; y < height; y++) {
        // vertical gradient: the color fades to darker towards the bottom
        const factor = 1 - 0.4 * (y / height)
        const offset = y * rowSize
        raw[offset] = 0 // filter type: none
        for (let x = 0; x < width; x++) {
            raw[offset + 1 + x * 3] = Math.round(r * factor)
            raw[offset + 2 + x * 3] = Math.round(g * factor)
            raw[offset + 3 + x * 3] = Math.round(b * factor)
        }
    }

    const header = Buffer.alloc(13)
    header.writeUInt32BE(width, 0)
    header.writeUInt32BE(height, 4)
    header[8] = 8 // bit depth
    header[9] = 2 // color type: RGB

    return Buffer.concat([
        Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
        pngChunk("IHDR", header),
        pngChunk("IDAT", deflateSync(raw)),
        pngChunk("IEND", Buffer.alloc(0)),
    ])
}