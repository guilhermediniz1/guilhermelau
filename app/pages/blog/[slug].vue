<script setup lang="ts">
const route = useRoute()

const { data: post } = await useAsyncData('post-' + route.path, () =>
  queryCollection('posts').path(route.path).first()
)

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'post não encontrado', fatal: true })
}

useSeoMeta({ title: post.value.title, description: post.value.description })
</script>

<template>
  <article v-if="post">
    <header class="mb-8 max-w-[65ch]">
      <h2 class="text-2xl font-medium">{{ post.title }}</h2>
      <p class="aside mt-1">{{ formatDate(post.date) }}</p>
    </header>
    <div class="prose">
      <ContentRenderer :value="post" />
    </div>
  </article>
</template>
