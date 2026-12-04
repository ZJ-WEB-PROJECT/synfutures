<script setup>
import { ref, nextTick, watch, onMounted, onBeforeUnmount } from 'vue'
import { guidePath } from '../navigation.js'
import { useGuideI18n } from '../useGuideI18n.js'

const props = defineProps({ groups: Array, currentId: String, currentGroup: String, menuOpen: Boolean })
const { t, locale } = useGuideI18n()
const openGroups = ref(new Set([props.currentGroup]))
const sidebar = ref(null)
const narrow = ref(false)
let media
function updateWidth(event) { narrow.value = event.matches }
onMounted(() => {
  media = matchMedia('(max-width: 760px)')
  narrow.value = media.matches
  media.addEventListener('change', updateWidth)
})
onBeforeUnmount(() => media?.removeEventListener('change', updateWidth))
function toggle(group, event) {
  const next = new Set(openGroups.value)
  event.target.open ? next.add(group) : next.delete(group)
  openGroups.value = next
}
async function revealCurrent() {
  openGroups.value = new Set([...openGroups.value, props.currentGroup])
  await nextTick()
  const active = sidebar.value?.querySelector('[aria-current="page"]')
  if (!active) return
  const bounds = sidebar.value.getBoundingClientRect()
  const rect = active.getBoundingClientRect()
  if (rect.top < bounds.top || rect.bottom > bounds.bottom - 85) sidebar.value.scrollTop += rect.top - bounds.top - 40
}
watch(() => [props.currentId, props.menuOpen], revealCurrent)
</script>
<template>
  <aside id="chapter-sidebar" ref="sidebar" class="sidebar" :class="{ 'is-open': menuOpen }" :inert="narrow && !menuOpen">
    <nav :aria-label="t('navigation')">
      <details v-for="group in groups" :key="group.id" class="nav-section" :open="openGroups.has(group.id)" @toggle="toggle(group.id, $event)">
        <summary>{{ t(`groups.${group.id}`) }}</summary>
        <div class="group-links"><a v-for="page in group.pages" :key="page.id" class="navlink" :class="{ active: page.id === currentId }" :href="guidePath(locale, page.id)" :aria-current="page.id === currentId ? 'page' : undefined">{{ page.title }}</a></div>
      </details>
    </nav>
    <div class="sidebar-bottom"><div>▱ &nbsp; {{ t('projectName') }} · {{ t('documentationCenter') }}</div></div>
  </aside>
</template>
