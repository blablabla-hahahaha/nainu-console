<script setup lang="ts">
import {ref, watch} from "vue";
import ArticleRequest from "@/request/article.request";

const props = defineProps<{ articleId: string }>()

const emits = defineEmits<{
  (e: 'change', promise: Promise<any>): void
}>()

const loading = ref(false)
const versions = ref()
const versionSelected = ref()

/**
 * 获取文章正文
 * @param contentId 正文id
 */
const getArticleContent = async (contentId: string) => {
  for (let version of versions.value) {
    if (version?.id === contentId) {
      const content = await ArticleRequest.content(contentId)
      return {...version, content}
    }
  }
  return {}
}

/**
 * 初始化版本列表
 */
watch(props, async ({articleId}) => {
  try {
    loading.value = true
    versions.value = await ArticleRequest.version(articleId)
    versionSelected.value = versions.value[0].id
    emits('change', getArticleContent(versions.value[0].id))
  } finally {
    loading.value = false
  }
}, { immediate: true, deep: true })
</script>

<template>
  <a-select
    :loading="loading"
    v-model:value="versionSelected"
    @change="(contentId:string) => emits('change', getArticleContent(contentId))"
  >
    <template v-for="(version) in versions" :key="version.id">
      <a-select-option :value="version.id">
        <span style="font-size: 12px; min-width: 65px; display: inline-block">{{ version.id.slice(-8) }}</span>
        <a-tag color="orange" v-if="version.versionStatus === 'DRAFT'">草稿</a-tag>
        <a-tag color="green" v-if="version.versionStatus === 'ONLINE'">线上</a-tag>
        <a-tag color="blue" v-if="version.versionStatus === 'HISTORY'">历史</a-tag>
      </a-select-option>
    </template>
  </a-select>
</template>

<style scoped>

</style>