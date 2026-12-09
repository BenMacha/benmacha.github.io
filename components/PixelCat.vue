<template>
  <button
    type="button"
    class="pixel-cat"
    :aria-label="'Miaou'"
    title="Miaou !"
    :style="catStyle"
    @click="addHeart"
  />
  <span v-for="h in hearts" :key="h" class="pixel-cat-heart" aria-hidden="true" :style="{ left: `${state.x + SIZE / 2 - 8}px` }">❤️</span>
</template>

<script setup lang="ts">
// Pixel cat walking along the bottom of every page (sprite after lesvlogsdundev.com, royalty free). Its position is
// kept in localStorage so it carries on from page to page; a click sends a heart up. Sits still with reduced motion.
const SIZE = 48
const SHEET_W = 611
const SHEET_H = 1216
const SCALE = (SIZE * 4) / SHEET_W
const KEY = 'pixel-cat-x'
const FRAME_MS = 120

const readX = (): number => {
  try { const v = Number(localStorage.getItem(KEY)); return Number.isFinite(v) && v > 0 ? v : 40 } catch { return 40 }
}

const state = ref<CatState>(initialCat(40))
const hearts = ref<number[]>([])
let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  state.value = initialCat(readX())
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    state.value = { ...state.value, mode: 'rest', rest: 'sit', frame: 3 }
    return
  }
  let n = 0
  timer = setInterval(() => {
    state.value = nextCat(state.value, window.innerWidth, SIZE)
    if (++n % 20 === 0) { try { localStorage.setItem(KEY, String(Math.round(state.value.x))) } catch { /* storage unavailable */ } }
  }, FRAME_MS)
})
onBeforeUnmount(() => clearInterval(timer))

const catStyle = computed(() => {
  const [col, row] = catCell(state.value)
  return {
    transform: `translateX(${state.value.x}px)`,
    backgroundSize: `${SHEET_W * SCALE}px ${SHEET_H * SCALE}px`,
    backgroundPosition: `${-col * (SHEET_W / 4) * SCALE}px ${-row * (SHEET_H / 8) * SCALE}px`,
  }
})

function addHeart() {
  const id = Date.now()
  hearts.value.push(id)
  setTimeout(() => { hearts.value = hearts.value.filter(h => h !== id) }, 900)
}
</script>

<style scoped>
.pixel-cat {
  position: fixed;
  left: 0;
  bottom: -4px;
  z-index: 60;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 0;
  cursor: pointer;
  background: url('/images/pixel-cat.png') no-repeat transparent;
  image-rendering: pixelated;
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
