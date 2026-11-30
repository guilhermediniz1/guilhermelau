<script setup lang="ts">
const route = useRoute()
const lang = langOf(route.path)
const path = route.path.replace(/\/$/, '')
const { data: page } = await useAsyncData('page-' + path, () =>
  queryCollection(collections(lang).pages).path(path).first()
)
if (!page.value) throw createError({ statusCode: 404, statusMessage: i18n[lang].t.notFound, fatal: true })
usePageSeo({ title: page.value.title, description: page.value.description })
</script>

<template>
  <div v-if="page" class="prose">
    <ContentRenderer :value="page" />
  </div>
</template>
