<template>
  <canvas
    ref="canvas"
    class="pixel-cat"
    :class="{ flipped: dir < 0 }"
    :style="{ left: `${x}px` }"
    role="img"
    aria-label="Miaou"
    title="Miaou !"
    @click="addHeart"
  />
  <span v-for="h in hearts" :key="h" class="pixel-cat-heart" aria-hidden="true" :style="{ left: `${x + 10}px` }">❤️</span>
</template>

<script setup lang="ts">
// Pixel cat walking along the bottom of every page, drawn like the cat of lesvlogsdundev.com (cat-wp, royalty-free
// sprite): a 300 × 150 canvas shown at 45 × 45 px, the sheet drawn at 1400 × 1400 and shifted frame by frame every
// 100 ms, 2 px per step. Walks with the walk-right row (flipped when going left), rests with the grooming row after a
// random number of steps (30 to 200), turns around at the edges. Position kept in localStorage; a click sends a heart.
const KEY = 'pixel-cat-x'
const canvas = ref<HTMLCanvasElement | null>(null)
const x = ref(0)
const dir = ref<1 | -1>(1)
const hearts = ref<number[]>([])
let timer: ReturnType<typeof setTimeout> | undefined
let walking = true
let steps = 0
let maxSteps = 30 + Math.random() * 170
let frameX = 0
const img = new Image()

function tick() {
  const c = canvas.value
  const ctx = c?.getContext('2d')
  if (!c || !ctx) return
  // Brain: turn around at the edges, alternate walking and resting
  steps++
  if (x.value > window.innerWidth - 20 - 45) { steps = 0; walking = true; dir.value = -1 }
  if (x.value < 0) { steps = 0; walking = true; dir.value = 1 }
  if (steps > maxSteps) { steps = 0; walking = !walking; maxSteps = 30 + Math.random() * 170 }
  if (walking) {
    x.value += 2 * dir.value
    if (steps % 20 === 0) { try { localStorage.setItem(KEY, String(x.value)) } catch { /* storage unavailable */ } }
  }
  ctx.clearRect(0, 0, c.width, c.height)
  if (frameX > 1200) frameX = 0
  ctx.drawImage(img, -frameX, walking ? -160 : -900, 1400, 1400)
  frameX += 365
  timer = setTimeout(tick, 100)
}

onMounted(() => {
  try { const v = parseInt(localStorage.getItem(KEY) ?? '', 10); x.value = Number.isNaN(v) ? 0 : v } catch { x.value = 0 }
  img.onload = () => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      canvas.value?.getContext('2d')?.drawImage(img, 0, -900, 1400, 1400)
      return
    }
    tick()
  }
  img.src = '/images/pixel-cat.png'
})
onBeforeUnmount(() => clearTimeout(timer))

function addHeart() {
  const id = Date.now()
  hearts.value.push(id)
  setTimeout(() => { hearts.value = hearts.value.filter(h => h !== id) }, 900)
}
</script>

<style scoped>
.pixel-cat {
  display: block;
  position: fixed;
  bottom: -4px;
  z-index: 60;
  width: 45px;
  height: 45px;
  cursor: pointer;
  transition: 0.2s transform ease-in-out;
}

.flipped {
  transform: scaleX(-1);
}

.pixel-cat-heart {
  position: fixed;
  bottom: 30px;
  z-index: 60;
  font-size: 14px;
  pointer-events: none;
  animation: pixel-cat-heart 0.9s ease-in-out both;
}

@keyframes pixel-cat-heart {
  0% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-20px) scale(1.2); }
  100% { transform: translateY(-40px) scale(1); opacity: 0; }
}
</style>
