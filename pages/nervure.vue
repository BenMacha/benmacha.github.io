<template>
  <div class="container page">
    <ChapterHead :title="$t('nervure.title')" :lead="$t('nervure.lead')" :eyebrow-text="$t('nervure.eyebrow')" />

    <p class="links">
      <a href="https://nervurejs.github.io" target="_blank" rel="noopener" class="btn">{{ $t('nervure.docs') }} ↗</a>
      <a href="https://nervurejs.github.io/editor" target="_blank" rel="noopener" class="btn btn--ghost">{{ $t('nervure.playground') }} ↗</a>
      <a href="https://github.com/nervurejs/nervure" target="_blank" rel="noopener" class="btn btn--ghost">GitHub ↗</a>
    </p>

    <section class="block" aria-labelledby="nv-live">
      <h2 id="nv-live" class="block__title">{{ $t('nervure.live.title') }}</h2>
      <p class="block__text">{{ $t('nervure.live.text') }}</p>
      <div class="grid" style="--min: 320px">
        <NervureDemo :title="$t('nervure.demos.price')" :spec="priceSpec" :feed="nextPrice" />
        <NervureDemo :title="$t('nervure.demos.cpu')" :spec="cpuSpec" :feed="nextCpu" />
      </div>
    </section>

    <section class="block" aria-labelledby="nv-demos">
      <h2 id="nv-demos" class="block__title">{{ $t('nervure.demosTitle') }}</h2>
      <div class="grid" style="--min: 300px">
        <NervureDemo v-for="demo in demos" :key="demo.key" :title="$t(`nervure.demos.${demo.key}`)" :spec="demo.spec" />
      </div>
    </section>

    <section class="block" aria-labelledby="nv-icons">
      <h2 id="nv-icons" class="block__title">{{ $t('nervure.icons.title') }}</h2>
      <p class="block__text">{{ $t('nervure.icons.text') }}</p>
      <ul class="icon-strip" aria-hidden="true">
        <li v-for="name in iconStrip" :key="name" class="nv-icon-trigger" :title="name">
          <NvIcon :name="name" :size="36" variant="color" animate="hover" />
        </li>
      </ul>
      <p class="links">
        <a href="https://nervurejs.github.io/icons/" target="_blank" rel="noopener" class="btn btn--ghost">{{ $t('nervure.icons.link') }} ↗</a>
      </p>
    </section>

    <section class="block" aria-labelledby="nv-use">
      <h2 id="nv-use" class="block__title">{{ $t('nervure.use.title') }}</h2>
      <p class="block__text">{{ $t('nervure.use.text') }}</p>
      <pre dir="ltr" class="code mono"><code>{{ code }}</code></pre>
    </section>

    <section class="block" aria-labelledby="nv-features">
      <h2 id="nv-features" class="block__title">{{ $t('nervure.featuresTitle') }}</h2>
      <ul class="bullets">
        <li v-for="feature in features" :key="feature">{{ feature }}</li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { ChartSpec } from 'nervure'
import { NvIcon, type IconName } from '@nervure/icons/vue'
import NervureDemo from '~/components/open-source/NervureDemo.vue'
import { nervureDemos } from '~/data/nervure'

const { t, tm, rt } = useI18n()
const localePath = useLocalePath()
const demos = nervureDemos
/** A few icons of @nervure/icons, one per family. */
const iconStrip: IconName[] = ['server', 'terminal', 'cloud-server', 'chart-line', 'house', 'rocket', 'heart-pulse', 'swimming', 'cutlery', 'sun', 'wallet', 'shield-check']
const features = computed(() => (tm('nervure.features') as unknown[]).map(f => rt(f as any)))

const priceSpec: ChartSpec = { type: 'xy', categories: [], series: [{ name: 'Price', data: [], curve: 'smooth', dots: false }] }
const cpuSpec: ChartSpec = { type: 'xy', categories: [], legend: true, axes: [{ min: 0, max: 100 }], series: [{ name: 'CPU', data: [], dots: false }, { name: 'RAM', data: [], dots: false }] }
let price = 100
let cpu = 40
const nextPrice = () => {
  price = Math.max(20, price + (Math.random() - 0.48) * 4)
  return { Price: Math.round(price * 100) / 100 }
}
const nextCpu = () => {
  cpu = Math.min(98, Math.max(4, cpu + (Math.random() - 0.5) * 16))
  return { CPU: Math.round(cpu), RAM: Math.round(52 + cpu / 6) }
}

const code = `<!-- HTML, no build tool -->
<script src="https://cdn.jsdelivr.net/npm/nervure"><\/script>
<nervure-chart style="height: 300px" spec='{"type":"gauge","value":64,"unit":" %"}'></nervure-chart>

// React, Next.js
import { Chart } from 'nervure/react'
<Chart spec={spec} style={{ height: 300 }} />

// Vue, Nuxt
import { NervureChart } from 'nervure/vue'
<NervureChart :spec="spec" />

// Live data: call an API every second
import { append, live, poll } from 'nervure/live'
live(chart, spec, poll('/api/price', { every: 1000 }), {
  apply: (data, last) => append(last, data.time, { Price: data.price }, 60),
})`

usePageSeo({
  title: () => t('seo.nervure.title'),
  description: () => t('seo.nervure.description'),
  breadcrumb: () => [{ name: t('nav.open-source'), path: '/open-source' }, { name: 'nervure', path: '/nervure' }],
})
useHead(() => ({
  script: [{
    key: 'nervure',
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      'name': 'nervure',
      'description': t('seo.nervure.description'),
      'url': 'https://nervurejs.github.io',
      'mainEntityOfPage': `${SITE_URL}${localePath('/nervure')}`,
      'codeRepository': 'https://github.com/nervurejs/nervure',
      'programmingLanguage': 'TypeScript',
      'license': 'https://opensource.org/licenses/MIT',
      'author': { '@id': PERSON_ID },
    }),
  }],
}))
</script>

<style scoped>
.icon-strip {
  list-style: none;
  margin: 18px 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.icon-strip li {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border: 1px solid var(--rule);
  border-radius: 12px;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 28px 0 0;
}

.block {
  margin-top: 56px;
}

.block__title {
  margin: 0 0 12px;
  font-size: clamp(24px, 3vw, 30px);
}

.block__text {
  max-width: 720px;
  margin: 0 0 20px;
  color: var(--ink-2);
}

.code {
  margin: 0;
  padding: 20px;
  overflow-x: auto;
  border: 1px solid var(--rule);
  border-radius: 12px;
  background: var(--term);
  color: #eef1f5;
  font-size: 13px;
  line-height: 1.6;
}
</style>
