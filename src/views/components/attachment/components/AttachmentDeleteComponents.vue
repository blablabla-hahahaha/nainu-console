<script setup lang="ts">
import {createVNode} from "vue";
import {ExclamationCircleOutlined} from "@ant-design/icons-vue";
import AttachmentRequest from "@/request/attachment.request";
import {Modal} from "ant-design-vue";

const { ids } = defineProps<{ ids: string[] }>()
const emits = defineEmits<{ (e: 'delete'): void }>()

/**
 * 彻底删除
 */
const onDelete = async () => {
  Modal.confirm({
    title: '确认操作',
    icon: createVNode(ExclamationCircleOutlined),
    content: '确认后，附件将会被彻底删除！',
    maskClosable: true,
    okText: '确认',
    cancelText: '取消',
    onOk: async () => {
      await AttachmentRequest.delete(ids)
      emits('delete')
    }
  });
}
</script>

<template>
  <div @click="onDelete">
    <slot></slot>
  </div>
</template>

<style scoped lang="less">
.container {
  padding-top: 12px;
}
</style>