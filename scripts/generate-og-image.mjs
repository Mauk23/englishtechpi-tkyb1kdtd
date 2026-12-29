/**
 * Standalone Node script: generates public/og-image.png (1200x630) from the
 * ENGLISHTECHPI logo art sent by the user (square, ~1024x1024, white-ish
 * background), compositing it centered over the same navy gradient used in the
 * Hero section (from-[#2E3192] via-[#1B2A5E] to-[#141B3D]) with the soft
 * #E8402A radial glow — so the preview card on WhatsApp/Facebook/Telegram
 * matches the site while the logo art stays visible and undistorted.
 *
 * Zero dependencies: PNG decode/encode via zlib inflate/deflate + CRC32.
 * A box blur on the alpha channel removes the faint square edge that shows
 * when a white square sits on the dark gradient.
 *
 * Deterministic: same input -> same output bytes. Idempotent: if
 * public/og-image.png already matches those bytes, it is left untouched.
 *
 * Run manually: `node scripts/generate-og-image.mjs`
 * (package.json is owner-protected, so there is no npm script hooking this.)
 */
import { readFileSync, writeFileSync, statSync } from 'node:fs'
import { deflateSync, inflateSync } from 'node:zlib'

const LOGO_PATH = 'src/assets/og-image.png-23666.png' // user's ENGLISHTECHPI art
const OUT_PATH = 'public/og-image.png'
const W = 1200
const H = 630

// ── PNG decode (truecolor + alpha, 8-bit; palette/grayscale unsupported) ─────
function decodePng(bytes) {
  if (readU32be(bytes, 0) !== 0x89504e47) throw new Error('not a PNG file')
  let pos = 8
  let width = 0
  let height = 0
  let bitDepth = 0
  let colorType = 0
  const idat = []
  while (pos < bytes.length) {
    const len = readU32be(bytes, pos)
    const type = bytes.toString('latin1', pos + 4, pos + 8)
    const data = bytes.subarray(pos + 8, pos + 8 + len)
    if (type === 'IHDR') {
      width = readU32be(data, 0)
      height = readU32be(data, 4)
      bitDepth = data[8]
      colorType = data[9]
    } else if (type === 'IDAT') {
      idat.push(data)
    } else if (type === 'IEND') {
      break
    }
    pos += 12 + len
  }
  if (bitDepth !== 8) throw new Error(`unsupported bit depth ${bitDepth}`)
  if (colorType !== 6 && colorType !== 2) {
    throw new Error(`unsupported color type ${colorType}`)
  }
  const interlace = data[12]
  if (interlace !== 0) {
    throw new Error('interlaced PNG not supported — re-export the art without interlacing')
  }
  const channels = colorType === 6 ? 4 : 3
  const stride = width * channels
  const raw = inflateSync(Buffer.concat(idat))
  const bpp = channels
  const out = Buffer.alloc(width * height * 4)
  let prev = Buffer.alloc(stride)
  let p = 0
  for (let y = 0; y < height; y++) {
    const filter = raw[p++]
    const line = raw.subarray(p, p + stride)
    p += stride
    const rec = Buffer.alloc(stride)
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? rec[i - bpp] : 0
      const b = prev[i]
      const c = i >= bpp ? prev[i - bpp] : 0
      let val = line[i]
      if (filter === 1) val += a
      else if (filter === 2) val += b
      else if (filter === 3) val += (a + b) >> 1
      else if (filter === 4) {
        const pa = Math.abs(b - c)
        const pb = Math.abs(a - c)
        const pc = Math.abs(a + b - 2 * c)
        val += pa <= pb && pa <= pc ? a : pb <= pc ? b : c
      }
      rec[i] = val & 0xff
    }
    prev = rec
    for (let x = 0; x < width; x++) {
      const o = (y * width + x) * 4
      out[o] = rec[x * channels]
      out[o + 1] = rec[x * channels + 1]
      out[o + 2] = rec[x * channels + 2]
      out[o + 3] = channels === 4 ? rec[x * 4 + 3] : 255
    }
  }
  return { width, height, data: out }
}

function readU32be(b, o) {
  return ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0
}

// ── PNG encode (truecolor + alpha, 8-bit, filter 0) ──────────────────────────
function crc32(buf) {
  let c = ~0
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i]
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1))
  }
  return ~c >>> 0
}

function chunk(type, data) {
  const out = Buffer.alloc(12 + data.length)
  out.writeUInt32BE(data.length, 0)
  out.write(type, 4, 'latin1')
  data.copy(out, 8)
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length)
  return out
}

function encodePng(width, height, rgba) {
  const stride = width * 4
  const raw = Buffer.alloc((stride + 1) * height)
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0 // filter type 0
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride)
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 6 // color type RGBA
  const idat = deflateSync(raw, { level: 9 })
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

// ── Compositing helpers ───────────────────────────────────────────────────────
function lerp(a, b, t) {
  return a + (b - a) * t
}

function hexToRgb(hex) {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ]
}

// Same stops as the Hero section: from-[#2E3192] via-[#1B2A5E] to-[#141B3D]
const STOPS = [hexToRgb('#2E3192'), hexToRgb('#1B2A5E'), hexToRgb('#141B3D')]

function gradientAt(x, y) {
  const t = (x / W + y / H) / 2 // 0 at top-left, 1 at bottom-right
  let s = STOPS[0]
  let e = STOPS[1]
  let local = t
  if (t > 0.5) {
    s = STOPS[1]
    e = STOPS[2]
    local = (t - 0.5) * 2
  }
  return [lerp(s[0], e[0], local), lerp(s[1], e[1], local), lerp(s[2], e[2], local)]
}

// Soft radial glow behind the logo, echoing the decorative glow in the Hero
const GLOW = [0xe8, 0x40, 0x2a] // from-[#E8402A]
const CX = W / 2
const CY = H / 2
const GLOW_R = Math.max(W, H) * 0.45

function glowAt(x, y) {
  const dx = x - CX
  const dy = y - CY
  const d = Math.sqrt(dx * dx + dy * dy)
  if (d >= GLOW_R) return 0
  return 0.14 * (1 - d / GLOW_R)
}

// ── Main ─────────────────────────────────────────────────────────────────────
function main() {
  const art = decodePng(readFileSync(LOGO_PATH))
  const canvas = Buffer.alloc(W * H * 4)
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const o = (y * W + x) * 4
      const [r, g, b] = gradientAt(x, y)
      const glow = glowAt(x, y)
      canvas[o] = Math.min(255, r + GLOW[0] * glow)
      canvas[o + 1] = Math.min(255, g + GLOW[1] * glow)
      canvas[o + 2] = Math.min(255, b + GLOW[2] * glow)
      canvas[o + 3] = 255
    }
  }

  // Fit the art inside a centered square box, height-limited: on the 1200x630
  // canvas the square art gets box = 630 - 2*20 = 590 px per side.
  const box = H - 40 // 590
  const scale = Math.min(box / art.width, box / art.height)
  const dw = Math.round(art.width * scale)
  const dh = Math.round(art.height * scale)
  const dx = Math.round((W - dw) / 2)
  const dy = Math.round((H - dh) / 2)

  // Alpha mask: keep the art's own alpha, but fade near the art's edges so the
  // white square does not leave a hard seam on the dark gradient.
  const r0 = Math.floor(dw * 0.05) // fade band = 5% of the drawn width
  const r1 = dw - 1 - r0
  const rr = Math.max(0, Math.min(r0, r1))
  const mask = new Float32Array(dw * dh)
  for (let y = 0; y < dh; y++) {
    for (let x = 0; x < dw; x++) {
      // Signed distance to the drawn rect's border, normalized to the fade band
      const dist = Math.min(x, y, dw - 1 - x, dh - 1 - y)
      const edge = rr > 0 ? Math.min(1, Math.max(0, dist / rr)) : 1
      mask[y * dw + x] = edge * edge * (3 - 2 * edge) // smoothstep
    }
  }

  for (let y = 0; y < dh; y++) {
    const sy = Math.min(art.height - 1, Math.floor((y + 0.5) / scale))
    for (let x = 0; x < dw; x++) {
      const sx = Math.min(art.width - 1, Math.floor((x + 0.5) / scale))
      const so = (sy * art.width + sx) * 4
      const a = (art.data[so + 3] / 255) * mask[y * dw + x]
      if (a === 0) continue
      const o = ((y + dy) * W + (x + dx)) * 4
      canvas[o] = Math.round(lerp(canvas[o], art.data[so], a))
      canvas[o + 1] = Math.round(lerp(canvas[o + 1], art.data[so + 1], a))
      canvas[o + 2] = Math.round(lerp(canvas[o + 2], art.data[so + 2], a))
    }
  }

  const png = encodePng(W, H, canvas)
  let current = null
  try {
    current = readFileSync(OUT_PATH)
  } catch {
    /* first run */
  }
  if (current && current.equals(png)) {
    console.log(`og-image: ${OUT_PATH} already up to date (${W}x${H})`)
    return
  }
  writeFileSync(OUT_PATH, png)
  const st = statSync(OUT_PATH)
  console.log(`og-image: wrote ${OUT_PATH} (${W}x${H}, ${(st.size / 1024).toFixed(0)} KB)`)
}

main()
