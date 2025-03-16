<script setup lang="ts">
import {createVNode} from "vue";
import {ExclamationCircleOutlined} from "@ant-design/icons-vue";
import AttachmentRequest from "@/request/attachment.request";
import {Modal} from "ant-design-vue";

const { ids } = defineProps<{ ids: string[] }>()
const emits = defineEmits<{ (e: 'recycle'): void }>()

/**
 * 移入回收站
 */
const onRecycle = async () => {
  Modal.confirm({
    title: '确认操作',
    icon: createVNode(ExclamationCircleOutlined),
    content: '确认后，附件将会被移入回收站！',
    maskClosable: true,
    okText: '确认',
    cancelText: '取消',
    onOk: async () => {
      await AttachmentRequest.recycle(ids)
      emits('recycle')
    }
  });
}
</script>

<template>
  <div @click="onRecycle">
    <slot></slot>
  </div>
</template>

<style scoped lang="less">
.container {
  padding-top: 12px;
}
</style>