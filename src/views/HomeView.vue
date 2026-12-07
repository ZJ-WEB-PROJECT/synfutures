<template>
  <div>
    <Home1 />
    <Home2 />
    <Home3 />
    <Home4 />
    <!-- <BackedBy /> -->
    <!-- <CtaSection /> -->
    <!-- <FaqSection /> -->
  </div>
</template>

<script setup>
import { onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import Home1 from '@/components/home/Home1.vue'
import Home2 from '@/components/home/Home2.vue'
import Home3 from '@/components/home/Home3.vue'
import Home4 from '@/components/home/Home4.vue'

const route = useRoute()

function scrollToSection() {
  const id = route.query.s
  if (!id) return
  const el = document.getElementById(String(id))
  el?.scrollIntoView({ behavior: 'smooth' })
}

onMounted(scrollToSection)
watch(() => route.query.s, scrollToSection)
</script>
