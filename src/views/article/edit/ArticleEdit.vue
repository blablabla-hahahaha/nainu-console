<script setup lang="ts">
import {
  DownloadOutlined, RollbackOutlined, SendOutlined, InfoCircleOutlined
} from "@ant-design/icons-vue";
import {h, onMounted, ref} from "vue";
import MarkdownEditor from "@/components/MarkdownEditor/MarkdownEditor.vue";
import {useRoute, useRouter} from "vue-router";
import ArticleRequest from '@/request/article.request'
import {useSystemStore} from "@/stores/system";
import ArticleSettingsComponent from "@/views/article/components/ArticleSettingsComponent.vue";
import ArticleVersionSelectComponent from "@/views/article/components/ArticleVersionSelectComponent.vue";
import {message} from "ant-design-vue";
import dayjs from 'dayjs';

const { setLoading } = useSystemStore()
const router = useRouter();
const route = useRoute();

const isSetting = ref(false)
const isReadOnly = ref(false)
const currentValue = ref<any>({})

/**
 * 保存文章
 */
const onSave = async () => {
  if (!currentValue.value.id && !currentValue.value.title) {
    currentValue.value.title = dayjs().format('YYYY-MM-DD HH:mm:ss')
  }
  if (!currentValue.value.title) {
    return message.warn("请填写文章标题")
  }
  try {
    setLoading(true)
    currentValue.value = {...currentValue.value, ...await ArticleRequest.save(currentValue.value)}
  } finally {
    setLoading(false)
  }
}

/**
 * 选择指定的文章版本
 * @param promise 异步获取文章版本信息
 */
const onSelectedVersion = async (promise: Promise<any>) => {
  try {
    setLoading(true)
    const { content, versionStatus } = await promise || {}
    currentValue.value.markdown = content.toString()
    isReadOnly.value = versionStatus !== 'DRAFT'
  } finally {
    setLoading(false)
  }
}

/**
 * 刷新文章编辑页数据
 * @param id
 */
const onRefresh = async (id?: any) => {
  if (id) {
    // 刷新文章元数据
    setLoading(true)
    currentValue.value = {}
    const { records } = await ArticleRequest.page(1, 1, { id: id.toString() });
    currentValue.value = records[0]
  }
}

/**
 * 发布文章
 * @param form  发布参数
 */
const onPublish = async (form: any) => {
  const id = await ArticleRequest.publish({...currentValue.value, ...form});
  isSetting.value = false
  onRefresh(id).then()
}

/**
 * 撤销发布
 * @param id  文章ID
 */
const onRevokePublish = async (id: string) => {
  await ArticleRequest.revokePublish(id);
  isSetting.value = false
  onRefresh(id).then()
}

/**
 * 监听路由，用于加载文章内容
 */
onMounted(async () => {
  const { id } = route.query || {}
  await onRefresh(id)
})
</script>

<template>
  <a-flex justify="flex-start" align="flex-start" gap="large" vertical style="width: 100%; height: 100%;">
    <a-flex justify="flex-end" align="center" gap="large" style="width: 100%">
      <a-flex flex="1 1 100px" gap="middle">
        <a-input
          style="width: 520px"
          placeholder="请输入文章标题！"
          :disabled="isReadOnly || currentValue.publishStatus === true"
          v-model:value="currentValue.title"
        >
          <template #suffix v-if="currentValue.publishStatus === true">
            <a-tooltip title="发布文章以更新标题">
              <info-circle-outlined  />
            </a-tooltip>
          </template>
        </a-input>
        <article-version-select-component
          style="width: 150px"
          v-if="currentValue?.id"
          :article-id="currentValue.id"
          @change="onSelectedVersion"
        />
      </a-flex>
      <a-flex gap="middle">
        <a-button :disabled="isReadOnly" :icon="h(DownloadOutlined)" type="default" @click="onSave">
          保存
        </a-button>
        <a-button :disabled="isReadOnly" :icon="h(SendOutlined)" type="primary" @click="isSetting = true">
          发布
        </a-button>
        <a-button :icon="h(RollbackOutlined)" @click="router.back()"/>
      </a-flex>
    </a-flex>
    <markdown-editor
      :style="{ width: '100%', height: '100%' }"
      v-model:markdown="currentValue.markdown"
      :preview="isReadOnly"
      @save="onSave"
    />
    <article-settings-component
      v-model:open="isSetting"
      v-model:value="currentValue"
      @close="isSetting = false"
      @publish="onPublish"
      @revoke-publish="onRevokePublish"
    />
  </a-flex>
</template>

<style scoped>
:deep(.ant-tag) {
  margin-inline-end: unset;
}
</style>