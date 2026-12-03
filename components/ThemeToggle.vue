<template>
  <button type="button" class="toggle nv-icon-trigger" :aria-label="$t('theme.toggle')" :title="$t('theme.toggle')" @click="toggle">
    <ClientOnly>
      <NvIcon :key="isDark ? 'sun' : 'moon'" :name="isDark ? 'sun' : 'moon'" :size="18" :stroke-width="1.8" animate="load" />
      <template #fallback>
        <NvIcon name="sun" :size="18" :stroke-width="1.8" />
      </template>
    </ClientOnly>
  </button>
</template>

<script setup lang="ts">
import { NvIcon } from '@nervure/icons/vue'

const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === 'dark')

function toggle() {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
</script>

<style scoped>
.toggle {
  width: 40px;
  height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  border: 1px solid var(--rule);
  background: transparent;
  color: var(--ink);
  cursor: pointer;
}

.toggle:hover {
  border-color: var(--ink-2);
}
</style>
