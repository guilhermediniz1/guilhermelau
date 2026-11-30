<script setup lang="ts">
useSeoMeta({ title: 'blog' })
const { data: posts } = await useAsyncData('all-posts', () =>
  queryCollection('posts').where('draft', '=', false).order('date', 'DESC').all()
)
const byYear = computed(() => {
  const groups: Record<string, typeof posts.value> = {}
  for (const p of posts.value ?? []) (groups[new Date(p.date).getUTCFullYear()] ??= []).push(p)
  return Object.entries(groups).sort(([a], [b]) => Number(b) - Number(a))
})
</script>

<template>
  <div class="max-w-[65ch]">
    <h2 class="text-base font-medium mb-4">blog</h2>
    <section v-for="[year, list] in byYear" :key="year" class="mb-6">
      <h3 class="font-medium">{{ year }}</h3>
      <ul class="flex flex-col">
        <li v-for="post in list" :key="post.path" class="flex gap-3">
          <span class="aside w-20 shrink-0 pt-0.5">{{ formatDate(post.date) }}</span>
          <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
        </li>
      </ul>
    </section>
    <p v-if="!posts?.length" class="aside">nenhum post publicado ainda.</p>
  </div>
</template>
