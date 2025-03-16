<script setup lang="ts">
import {ref} from "vue";
import AttachmentHeaderComponent from "@/views/components/attachment/components/AttachmentHeaderComponent.vue";
import AttachmentRequest from "@/request/attachment.request";
import AttachmentPreviewComponents from "@/views/components/attachment/components/AttachmentPreviewComponents.vue";
import AttachmentTableComponents from "@/views/components/attachment/components/AttachmentTableComponents.vue";

const emits = defineEmits<{ (e: 'selected', selectedRowKeys: any[], selectedRows: any[]): void }>()

const currentSearch = ref()
const currentLoading = ref()
const currentPreview = ref()
const currentSelectedRowKeys = ref()
const currentBreadcrumb = ref([{ key: 'default', name: 'Default' }])
const currentPagination = ref({
  total: 1,
  current: 1,
  pageSize: 100,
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
 * 加载附件
 * @param pageNo    页码
 * @param pageSize  页大小
 * @param search    搜索参数
 */
const onLoad = async (pageNo?:number, pageSize?:number, search?: any) => {
  currentLoading.value = true
  try {
    const {total, size, current, records} = await AttachmentRequest.page(
        pageNo || currentPagination.value.current,
        pageSize || currentPagination.value.pageSize,
        search || currentSearch.value
    )
    currentPagination.value.total = total
    currentPagination.value.pageSize = size
    currentPagination.value.current = current
    currentPagination.value.records = records
    currentSelectedRowKeys.value = []
    currentPreview.value = currentSearch.value.status !== 'DEFAULT' ? {} : records.find((item: any) => {
      return item.id === currentPreview.value?.id
    }) || records?.[0]
  } finally {
    currentLoading.value = false
  }
}

/**
 * 打开文件夹
 * @param record  附件信息
 */
const onFolder = (record: any) => {
  currentBreadcrumb.value.push({ key: record.id, name: record.name })
  currentSearch.value.parentId = record.id
}

/**
 * 选择附件
 * @param selectedRowKeys 已选择的附件 key
 * @param selectedRows    已选择的附件内容
 */
const onSelected = (selectedRowKeys: any[], selectedRows: any[]) => {
  currentSelectedRowKeys.value = selectedRowKeys
  emits('selected', selectedRowKeys, selectedRows)
}

/**
 * 滚动预览项
 * @param down  是否向下
 */
const onScrollPreview = (down: boolean) => {
  const { records = [] } = currentPagination.value || {}
  for (const [index, item] of records.entries()) {
    const anyItem = item as any
    if (currentPreview.value?.id === anyItem.id) {
      const nextPreviewIndex = down ? index + 1 : index - 1
      if (nextPreviewIndex >= 0 && nextPreviewIndex <= (records.length - 1)) {
        currentPreview.value = records[nextPreviewIndex]
        break;
      }
    }
  }
}
</script>

<template>
  <a-spin :spinning="currentLoading">
    <a-flex justify="flex-start" align="flex-start" gap="large" vertical style="width: 100%; height: 100%;">
      <attachment-header-component
        style="width: 100%;"
        v-model:search="currentSearch"
        v-model:breadcrumb="currentBreadcrumb"
        v-model:selected-row-keys="currentSelectedRowKeys"
        @search="search => onLoad(currentPagination.current, currentPagination.pageSize, search)"
      />
      <a-flex style="width: 100%" gap="large">
        <attachment-table-components
          :records="currentPagination.records"
          :recycle="currentSearch.status !== 'DEFAULT'"
          :selected-row-keys="currentSelectedRowKeys"
          :style="{ maxWidth: '50%' }"
          v-model:preview="currentPreview"
          @reload="onLoad"
          @folder="onFolder"
          @selected="onSelected"
        />
        <attachment-preview-components
          :attachment="currentPreview" :style="{ width: '50%' }"
          @scroll-preview="onScrollPreview"
          @reload="onLoad"
        />
      </a-flex>
      <a-flex align="flex-end" vertical style="width: 100%; height: 100%;">
        <a-pagination
          show-quick-jumper
          :current="currentPagination.current"
          :page-size="currentPagination.pageSize"
          :total="currentPagination.total"
          :show-total="(total: number) => `共 ${total} 条`"
          @change="currentPagination.onChange"
        />
      </a-flex>
    </a-flex>
  </a-spin>
</template>

<style scoped>
</style>