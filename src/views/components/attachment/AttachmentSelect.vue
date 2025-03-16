<script setup lang="ts">
import {ref} from "vue";
import AttachmentIndex from "@/views/components/attachment/AttachmentIndex.vue";
import {useAttachmentStore} from "@/stores/attachment";
import {storeToRefs} from "pinia";

const themeStore = useAttachmentStore()
const { attachmentModal } = storeToRefs(themeStore)

const confirmLoading = ref(false)
const currentModalOpen = ref(false)
const currentSelectedRowKeys = ref<any[]>([])
const currentSelectedRows = ref<any[]>([])

/**
 * 选择附件
 */
const onSelected = async () => {
  try {
    confirmLoading.value = true
    await themeStore.publishSelectedEvent(currentSelectedRowKeys.value, currentSelectedRows.value)
  } finally {
    confirmLoading.value = false
  }
}

/**
 * 关闭附件选择器
 */
const onCancel = () => {
  currentModalOpen.value = false
  themeStore.setAttachmentModal(false)
}
</script>

<template>
  <div>
    <div @click="currentModalOpen = true">
      <slot></slot>
    </div>
    <a-modal
      :open="attachmentModal || currentModalOpen"
      :width="1600"
      title="附件管理"
      :ok-text="'选择'"
      :cancel-text="'关闭'"
      :destroy-on-close="true"
      :confirm-loading="confirmLoading"
      @cancel="onCancel"
      @ok="onSelected"
    >
      <div class="container">
        <attachment-index
          @selected="(selectedRowKeys: any[], selectedRows: any[]) => {
            currentSelectedRowKeys = selectedRowKeys
            currentSelectedRows = selectedRows
          }"
        />
      </div>
      <template #footer>
        <a-space size="middle" v-if="attachmentModal">
          <a-button type="default" @click="onCancel">关闭</a-button>
          <a-button type="primary" @click="onSelected">选择</a-button>
        </a-space>
      </template>
    </a-modal>
  </div>
</template>

<style scoped lang="less">
.container {
  padding-top: 16px;
  height: 856px;
}
</style>