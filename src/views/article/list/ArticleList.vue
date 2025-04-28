<script setup lang="ts">
import ArticleListHeaderComponent from "@/views/article/components/ArticleListHeaderComponent.vue";
import {h, ref} from "vue";
import {useRouter} from "vue-router";
import {PlusOutlined} from '@ant-design/icons-vue';
import ArticleRequest from "@/request/article.request";
import {useSystemStore} from "@/stores/system";
import ArticleItemComponent from "@/views/article/components/ArticleItemComponent.vue";
import ArticleSettingsComponent from "@/views/article/components/ArticleSettingsComponent.vue";

const { setLoading } = useSystemStore()
const router = useRouter();

const currentSetting = ref()
const currentSearch = ref()
const currentPagination = ref({
  total: 1,
  current: 1,
  pageSize: 6,
  records: [],
  showQuickJumper: true,
  showSizeChanger: false,
  hideOnSinglePage: true,
  showTotal: (total: number) => `${total}条`,
  onChange: (current: number, pageSize: number) => {
    onLoad(current, pageSize).then()
  }
})

/**
 * 加载文章
 * @param pageNo    页码
 * @param pageSize  页大小
 * @param search    搜索参数
 */
const onLoad = async (pageNo?:number, pageSize?:number, search?: any) => {
  setLoading(true)
  try {
    const {total, size, current, records} = await ArticleRequest.page(
        pageNo || currentPagination.value.current,
        pageSize || currentPagination.value.pageSize,
        search || currentSearch.value
    )
    currentPagination.value.total = total
    currentPagination.value.pageSize = size
    currentPagination.value.current = current
    currentPagination.value.records = records
  } finally {
    setLoading(false)
  }
}

/**
 * 设置文章
 * @param form
 */
const onSetting = async (form: any) => {
  await ArticleRequest.setting({...currentSetting.value, ...form});
  currentSetting.value = undefined
  onLoad().then()
}

/**
 * 撤销发布
 * @param id  文章ID
 */
const onRevokePublish = async (id: string) => {
  await ArticleRequest.revokePublish(id);
  currentSetting.value = undefined
  onLoad().then()
}

/**
 * 文章的单点操作
 * @param id  文章ID
 * @param operationCode 操作码
 */
const onOperation = async (id:string, operationCode: 'recycle' | 'delete' | 'recover') => {
  if (operationCode === 'recycle') {
    await ArticleRequest.recycle(id)
  }
  if (operationCode === 'delete') {
    await ArticleRequest.delete(id)
  }
  if (operationCode === 'recover') {
    await ArticleRequest.recover(id)
  }
  onLoad().then()
}
</script>

<template>
  <a-page-header>
    <a-flex justify="flex-start" align="flex-start" gap="small" vertical style="width: 100%; height: 100%;">
      <article-list-header-component
        style="width: 100%;"
        v-model:search="currentSearch"
        @search="search => onLoad(currentPagination.current, currentPagination.pageSize, search)"
      >
        <a-button :icon="h(PlusOutlined)" type="primary" @click="router.push({ name: 'ArticleEdit' })">
          新建文章
        </a-button>
      </article-list-header-component>
      <a-list
        item-layout="horizontal"
        :pagination="currentPagination"
        :data-source="currentPagination.records"
        style="width: 100%; height: 100%;"
      >
        <template #renderItem="{ item }">
          <article-item-component
            :title="item.title"
            :cover="item.cover"
            :summary="item.summary"
            :views="item.views"
            :likes="item.likes"
            :comments="item.comments"
            :top-status="item.topStatus"
            :recycle-status="item.recycleStatus"
            :has-updated="item.hasUpdated"
            :publish-status="item.publishStatus"
            :visible-status="item.visibleStatus"
            :update-time="item.updateTime"
            @edit="router.push({ name: 'ArticleEdit', query: { id: item.id } })"
            @recycle="onOperation(item.id, 'recycle')"
            @delete="onOperation(item.id, 'delete')"
            @recover="onOperation(item.id, 'recover')"
            @setting="currentSetting = item"
          />
        </template>
      </a-list>
      <article-settings-component
        v-model:value="currentSetting"
        :open="!!currentSetting"
        @close="currentSetting = undefined"
        @publish="onSetting"
        @revoke-publish="onRevokePublish"
      />
    </a-flex>
  </a-page-header>
</template>

<style lang="less" scoped>
:deep(.ant-list-item) {
  padding-left: 12px;
}
</style>