<script setup lang="ts">
const { data: posts } = await useAsyncData('recent-posts', () =>
  queryCollection('posts').where('draft', '=', false).order('date', 'DESC').limit(5).all()
)
</script>

<template>
  <div class="max-w-[65ch]">
    <p class="text-base">sou guilherme lau, um desenvolvedor de software</p>
    <p class="text-base mt-2">aqui guardo notas sobre tecnologia, desenvolvimento web, livros e ideias que valem a pena registrar.</p>

    <h2 class="font-medium text-base mt-8 mb-2">últimos posts</h2>
    <ul v-if="posts?.length" class="flex flex-col gap-3">
      <li v-for="post in posts" :key="post.path">
        <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
        <span class="aside"> — {{ formatDate(post.date) }}</span>
        <p v-if="post.description" class="aside mt-0.5">{{ post.description }}</p>
      </li>
    </ul>
    <p v-else class="aside">nenhum post ainda.</p>
    <p class="mt-4"><NuxtLink to="/blog">mais posts →</NuxtLink></p>
  </div>
</template>
