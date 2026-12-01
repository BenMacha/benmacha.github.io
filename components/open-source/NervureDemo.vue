<template>
  <figure class="demo card">
    <figcaption class="demo__title">{{ title }}</figcaption>
    <!-- Charts are drawn left to right in every language -->
    <div ref="host" class="demo__chart" dir="ltr" :style="{ height: `${height}px` }" />
  </figure>
</template>

<script setup lang="ts">
import { createChart, type ChartHandle, type ChartSpec } from 'nervure'
import { append, live, poll, type Live } from 'nervure/live'

/** A chart drawn by nervure. With `feed`, it is fed every second by made-up figures. */
const props = withDefaults(defineProps<{ title: string, spec: ChartSpec, height?: number, feed?: () => Record<string, number> }>(), { height: 240, feed: undefined })

const { locale } = useI18n()
const colorMode = useColorMode()
const host = ref<HTMLElement>()
let chart: ChartHandle | undefined
let updates: Live | undefined

/** The site's own colours: exports and labels need real values, not CSS variables. */
function theme() {
  const css = getComputedStyle(document.documentElement)
  const v = (name: string) => css.getPropertyValue(name).trim()
  return {
    font: v('--font-body'), strong: v('--ink'), label: v('--ink-2'), muted: v('--muted'), grid: v('--rule'), halo: v('--panel'), surface: v('--panel'),
    palette: [v('--red'), v('--green'), v('--amber'), '#4c8dd6', '#9b6fc4', '#2a9d8f', '#8a93a3', '#d98a4b'],
  }
}

onMounted(() => {
  chart = createChart(host.value!, props.spec, { theme: theme(), locale: locale.value === 'ar' ? 'en' : locale.value })
  const { feed, spec } = props
  if (feed && spec.type === 'xy') {
    updates = live(chart, spec, poll(async () => feed(), { every: 1000 }), {
      apply: (data, last) => append(last as typeof spec, new Date().toLocaleTimeString('fr-FR'), data, 30),
    })
  }
})
watch(() => colorMode.value, async () => {
  await nextTick()
  chart?.update(props.spec, { theme: theme() })
})
onBeforeUnmount(() => {
  updates?.stop()
  chart?.destroy()
})
</script>

<style scoped>
.demo {
  margin: 0;
  padding: 18px;
  min-width: 0;
}

.demo__title {
  margin-bottom: 10px;
  font-weight: 700;
  color: var(--ink);
}
</style>
