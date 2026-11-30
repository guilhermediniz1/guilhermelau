<script setup lang="ts">
const route = useRoute()
const lang = computed(() => langOf(route.path))
const L = computed(() => i18n[lang.value])
const { data: recent } = await useAsyncData(() => `sidebar-recent-${lang.value}`, () =>
  queryCollection(collections(lang.value).posts).where('draft', '=', false).order('date', 'DESC').limit(3).all()
)
const home = computed(() => (lang.value === 'pt' ? '/pt' : '/'))
const nav = computed(() => lang.value === 'pt'
  ? [{ to: '/pt', label: L.value.t.home }, { to: '/pt/blog', label: L.value.t.blog }, { to: '/pt/sobre', label: L.value.t.about }]
  : [{ to: '/', label: L.value.t.home }, { to: '/blog', label: L.value.t.blog }, { to: '/about', label: L.value.t.about }])
const photos = [
  '20260905_171808',
  '20251115_175610',
  '20250103_090204',
  '20241205_234343',
  'car',
]
const isActive = (to: string) => (to === home.value ? (route.path.replace(/\/$/, '') || '/') === to : route.path.startsWith(to))

// json-ld da pessoa em todas as páginas, com os mesmos textos de site.ts
useHead(() => ({
  script: [{ type: 'application/ld+json', key: 'ld-person', innerHTML: JSON.stringify(personJsonLd(lang.value)) }],
}))

const open = ref<string | null>(null)
const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') open.value = null }
onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="max-w-5xl mx-auto my-8 sm:my-16 text-sm">
    <div class="frame flex flex-col-reverse sm:flex-row">
      <aside class="sm:w-48 w-full shrink-0 sm:border-r border-t sm:border-t-0 rule">
        <figure class="hidden sm:block border-b rule">
          <img src="/media/me.webp" :alt="L.t.photoOf" width="400" height="400" class="block w-full aspect-square object-cover border-b rule">
          <figcaption class="aside px-4 py-3">{{ L.t.me }}</figcaption>
        </figure>

        <div class="px-4 py-3 border-b rule">
          <p class="font-medium">{{ L.t.recent }}</p>
          <ul class="flex flex-col">
            <li v-for="p in recent" :key="p.path" class="flex gap-1 min-w-0">
              <span>›</span>
              <NuxtLink :to="p.path" class="lowercase truncate">{{ p.title }}</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="px-4 py-3 border-b rule">
          <p class="font-medium">{{ L.t.photos }}</p>
          <div class="grid grid-cols-3 gap-1 mt-1">
            <a v-for="(f, i) in photos" :key="f" :href="`/media/${f}.webp`" :aria-label="`${L.t.photos} ${i + 1}`" class="!bg-transparent" @click.prevent="open = f">
              <img :src="`/media/${f}-thumb.webp`" alt="" width="300" height="300" loading="lazy" decoding="async" class="block w-full aspect-square object-cover">
            </a>
          </div>
        </div>

        <div class="px-4 py-3">
          <p class="font-medium">{{ L.t.archive }}</p>
          <ul class="flex flex-col">
            <li><NuxtLink :to="lang === 'pt' ? '/pt/blog' : '/blog'">{{ L.t.all }}</NuxtLink></li>
          </ul>
        </div>
      </aside>

      <div class="flex-1 min-w-0 flex flex-col">
        <header class="px-4 py-3 border-b rule">
          <h1 class="text-xl font-medium">
            <NuxtLink :to="home" class="!text-black !bg-transparent no-underline">guilherme lau</NuxtLink>
          </h1>
          <nav class="flex flex-wrap gap-x-2 max-w-[65ch]">
            <NuxtLink
              v-for="n in nav" :key="n.to" :to="n.to"
              class="font-medium" :class="{ active: isActive(n.to) }"
            >{{ n.label }}</NuxtLink>
            <NuxtLink :to="altPath(route.path)" :hreflang="lang === 'pt' ? 'en' : 'pt-BR'" class="ml-auto">{{ L.t.switchTo }}</NuxtLink>
          </nav>
        </header>

        <main class="flex-1 px-4 py-6">
          <slot />
        </main>

        <footer class="aside px-4 py-3 border-t rule">guilhermelau // {{ new Date().getFullYear() }}</footer>
      </div>
    </div>

    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-12 bg-white/40 backdrop-blur-md cursor-zoom-out"
      @click="open = null"
    >
      <img :src="`/media/${open}.webp`" :alt="L.t.photos" class="max-w-full max-h-full object-contain border rule">
    </div>
  </div>
</template>
