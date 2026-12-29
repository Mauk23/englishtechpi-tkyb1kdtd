/* Vite plugin: gera public/og-image.png (1200x630) a partir da logo do curso
   (src/assets/logotextobranco2-6e484.png), aplicada sobre o gradiente
   azul-marinho da marca (mesmo do Hero) para a prévia de compartilhamento
   (Open Graph / Twitter). PNG puro em Node — sem dependências externas. */
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'

const OG_WIDTH = 1200
const OG_HEIGHT = 630
const LOGO_BOX_HEIGHT = 560 // altura da logo na imagem final
const LOGO_SRC = path.join('src', 'assets', 'logotextobranco2-6e484.png')
const OG_DEST = path.join('public', 'og-image.png')

// Gradiente do Hero: #2E3192 → #1B2A5E → #141B3D
const GRADIENT = [
  [0x2e, 0x31, 0x92],
  [0x1b, 0x2a, 0x5e],
  [0x14, 0x1b, 0x3d],
]

function gradientAt(x, y) {
  const t = Math.min(1, Math.max(0, (x / (OG_WIDTH - 1) + y / (OG_HEIGHT - 1)) / 2))
  const scaled = t * (GRADIENT.length - 1)
  const i = Math.min(GRADIENT.length - 2, Math.floor(scaled))
  const f = scaled - i
  const c0 = GRADIENT[i]
  const c1 = GRADIENT[i + 1]
  return [
    Math.round(c0[0] + (c1[0] - c0[0]) * f),
    Math.round(c0[1] + (c1[1] - c0[1]) * f),
    Math.round(c0[2] + (c1[2] - c0[2]) * f),
  ]
}

// ---------- CRC32 (necessário para os chunks do PNG) ----------
const CRC_TABLE = (() => {
  const table = new Int32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    table[n] = c
  }
  return table
})()

function crc32(buf) {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length, 0)
  const typeBuf = Buffer.from(type, 'ascii')
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0)
  return Buffer.concat([len, typeBuf, data, crc])
}

// ---------- Decode PNG (bit depth 8, não entrelaçado) ----------
function decodePng(buf) {
  if (buf.length < 8 || buf.readUInt32BE(0) !== 0x89504e47) {
    throw new Error('og-image: arquivo de origem não é um PNG válido')
  }
  let pos = 8
  let width = 0
  let height = 0
  let bitDepth = 0
  let colorType = 0
  let interlace = 0
  let palette = null
  let trns = null
  const idat = []
  while (pos + 8 <= buf.length) {
    const len = buf.readUInt32BE(pos)
    const type = buf.toString('ascii', pos + 4, pos + 8)
    const data = buf.subarray(pos + 8, pos + 8 + len)
    if (type === 'IHDR') {
      width = data.readUInt32BE(0)
      height = data.readUInt32BE(4)
      bitDepth = data[8]
      colorType = data[9]
      interlace = data[12]
    } else if (type === 'PLTE') {
      palette = Buffer.from(data)
    } else if (type === 'tRNS') {
      trns = Buffer.from(data)
    } else if (type === 'IDAT') {
      idat.push(data)
    }
    pos += 12 + len
    if (type === 'IEND') break
  }
  if (!width || !height) throw new Error('og-image: IHDR não encontrado no PNG')
  if (interlace !== 0) throw new Error('og-image: PNG entrelaçado (Adam7) não suportado')
  if (bitDepth !== 8) throw new Error('og-image: bit depth ' + bitDepth + ' não suportado')
  const channels = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[colorType]
  if (!channels) throw new Error('og-image: color type ' + colorType + ' não suportado')

  const raw = zlib.inflateSync(Buffer.concat(idat))
  const stride = width * channels
  if (raw.length < height * (stride + 1)) throw new Error('og-image: dados de PNG truncados')

  const pixels = Buffer.alloc(width * height * 4) // RGBA
  let prev = Buffer.alloc(stride)
  let p = 0
  for (let y = 0; y < height; y++) {
    const filter = raw[p]
    p++
    const rec = Buffer.alloc(stride)
    for (let i = 0; i < stride; i++) {
      const rawByte = raw[p + i]
      const a = i >= channels ? rec[i - channels] : 0
      const b = prev[i]
      const c = i >= channels ? prev[i - channels] : 0
      let val = rawByte
      if (filter === 1) {
        val = rawByte + a
      } else if (filter === 2) {
        val = rawByte + b
      } else if (filter === 3) {
        val = rawByte + ((a + b) >> 1)
      } else if (filter === 4) {
        const pp = a + b - c
        const pa = Math.abs(pp - a)
        const pb = Math.abs(pp - b)
        const pc = Math.abs(pp - c)
        val = rawByte + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)
      }
      rec[i] = val & 0xff
    }
    p += stride
    for (let x = 0; x < width; x++) {
      const o = x * channels
      let r = 0
      let g = 0
      let b = 0
      let alpha = 255
      if (colorType === 0) {
        r = g = b = rec[o]
      } else if (colorType === 2) {
        r = rec[o]
        g = rec[o + 1]
        b = rec[o + 2]
      } else if (colorType === 3) {
        const idx = rec[o]
        if (!palette) throw new Error('og-image: PLTE ausente para color type 3')
        r = palette[idx * 3]
        g = palette[idx * 3 + 1]
        b = palette[idx * 3 + 2]
        if (trns && idx < trns.length) alpha = trns[idx]
      } else if (colorType === 4) {
        r = g = b = rec[o]
        alpha = rec[o + 1]
      } else {
        r = rec[o]
        g = rec[o + 1]
        b = rec[o + 2]
        alpha = rec[o + 3]
      }
      const d = (y * width + x) * 4
      pixels[d] = r
      pixels[d + 1] = g
      pixels[d + 2] = b
      pixels[d + 3] = alpha
    }
    prev = rec
  }
  return { width, height, pixels }
}

// ---------- Composição: logo (com alpha) sobre o gradiente da marca ----------
function compositeOnGradient(logo) {
  const out = Buffer.alloc(OG_WIDTH * OG_HEIGHT * 3) // RGB
  for (let y = 0; y < OG_HEIGHT; y++) {
    for (let x = 0; x < OG_WIDTH; x++) {
      const c = gradientAt(x, y)
      const d = (y * OG_WIDTH + x) * 3
      out[d] = c[0]
      out[d + 1] = c[1]
      out[d + 2] = c[2]
    }
  }

  const boxH = Math.min(OG_HEIGHT, LOGO_BOX_HEIGHT)
  const boxW = Math.min(OG_WIDTH, Math.round((logo.width / logo.height) * boxH))
  const boxX = Math.round((OG_WIDTH - boxW) / 2)
  const boxY = Math.round((OG_HEIGHT - boxH) / 2)
  const scaleX = logo.width / boxW
  const scaleY = logo.height / boxH

  for (let dy = 0; dy < boxH; dy++) {
    const py = boxY + dy
    if (py < 0 || py >= OG_HEIGHT) continue
    const srcY0 = Math.min(logo.height - 1, Math.floor(dy * scaleY))
    const srcY1 = Math.min(logo.height, Math.max(srcY0 + 1, Math.floor((dy + 1) * scaleY)))
    for (let dx = 0; dx < boxW; dx++) {
      const px = boxX + dx
      if (px < 0 || px >= OG_WIDTH) continue
      const srcX0 = Math.min(logo.width - 1, Math.floor(dx * scaleX))
      const srcX1 = Math.min(logo.width, Math.max(srcX0 + 1, Math.floor((dx + 1) * scaleX)))
      let rSum = 0
      let gSum = 0
      let bSum = 0
      let aSum = 0
      let count = 0
      for (let sy = srcY0; sy < srcY1; sy++) {
        for (let sx = srcX0; sx < srcX1; sx++) {
          const s = (sy * logo.width + sx) * 4
          const a = logo.pixels[s + 3] / 255
          rSum += logo.pixels[s] * a
          gSum += logo.pixels[s + 1] * a
          bSum += logo.pixels[s + 2] * a
          aSum += a
          count++
        }
      }
      if (count === 0 || aSum <= 0) continue
      const aAvg = aSum / count
      const sr = rSum / aSum
      const sg = gSum / aSum
      const sb = bSum / aSum
      const bg = gradientAt(px, py)
      const d = (py * OG_WIDTH + px) * 3
      out[d] = Math.round(sr * aAvg + bg[0] * (1 - aAvg))
      out[d + 1] = Math.round(sg * aAvg + bg[1] * (1 - aAvg))
      out[d + 2] = Math.round(sb * aAvg + bg[2] * (1 - aAvg))
    }
  }
  return out
}

// ---------- Encode PNG (RGB, bit depth 8, filtro 0) ----------
function encodePng(rgb, width, height) {
  const stride = width * 3
  const raw = Buffer.alloc((stride + 1) * height)
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0
    rgb.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride)
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 2 // color type: RGB
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    pngChunk('IEND', Buffer.alloc(0)),
  ])
}

function generate(rootDir) {
  const src = path.join(rootDir, LOGO_SRC)
  const dest = path.join(rootDir, OG_DEST)
  if (!fs.existsSync(src)) {
    throw new Error('og-image: logo de origem não encontrada em ' + LOGO_SRC)
  }
  const logo = decodePng(fs.readFileSync(src))
  const rgb = compositeOnGradient(logo)
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  fs.writeFileSync(dest, encodePng(rgb, OG_WIDTH, OG_HEIGHT))
}

export default function ogImagePlugin() {
  return {
    name: 'vite-plugin-og-image',
    buildStart() {
      generate(process.cwd())
    },
    configureServer() {
      generate(process.cwd())
    },
    configurePreviewServer() {
      generate(process.cwd())
    },
  }
}
