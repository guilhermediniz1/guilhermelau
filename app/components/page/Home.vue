<script setup lang="ts">
const { lang, L } = usePageSeo()
const { data: posts } = await useAsyncData(`recent-posts-${lang}`, () =>
  queryCollection(collections(lang).posts).where('draft', '=', false).order('date', 'DESC').limit(5).all()
)
</script>

<template>
  <div class="max-w-[65ch]">
    <h2 class="text-base font-medium">{{ site.name.toLowerCase() }} — {{ L.role }}</h2>
    <p class="text-base mt-2">{{ L.intro }}<a :href="site.employer.url" target="_blank" rel="noopener">{{ site.employer.name.toLowerCase() }}</a>{{ L.introEnd }}</p>
    <p class="text-base mt-2">{{ L.intro2 }}</p>

    <h2 id="services" class="font-medium text-base mt-8 mb-2">{{ L.t.services }}</h2>
    <dl class="flex flex-col gap-3">
      <div v-for="s in L.services" :key="s.name">
        <dt class="font-medium">{{ s.name }}</dt>
        <dd>{{ s.description }}</dd>
      </div>
    </dl>

    <h2 class="font-medium text-base mt-8 mb-2">{{ L.t.latest }}</h2>
    <ul v-if="posts?.length" class="flex flex-col gap-3">
      <li v-for="post in posts" :key="post.path">
        <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
        <span class="aside"> — {{ formatDate(post.date, lang) }}</span>
        <p v-if="post.description" class="aside mt-0.5">{{ post.description }}</p>
      </li>
    </ul>
    <p v-else class="aside">{{ L.t.none }}</p>
    <p class="mt-4"><NuxtLink :to="lang === 'pt' ? '/pt/blog' : '/blog'">{{ L.t.more }}</NuxtLink></p>
  </div>
</template>
