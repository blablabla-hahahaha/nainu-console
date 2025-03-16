<script setup lang="ts">
import {createVNode} from "vue";
import {ExclamationCircleOutlined} from "@ant-design/icons-vue";
import AttachmentRequest from "@/request/attachment.request";
import {Modal} from "ant-design-vue";

const { id } = defineProps<{ id: string }>()
const emits = defineEmits<{ (e: 'recover'): void }>()

/**
 * 放回原处
 */
const onRecover = async () => {
  Modal.confirm({
    title: '确认操作',
    icon: createVNode(ExclamationCircleOutlined),
    content: '确认后，附件将会被放回原处！',
    maskClosable: true,
    okText: '确认',
    cancelText: '取消',
    onOk: async () => {
      await AttachmentRequest.recover(id)
      emits('recover')
    }
  });
}
</script>

<template>
  <div @click="onRecover">
    <slot></slot>
  </div>
</template>

<style scoped lang="less">
.container {
  padding-top: 12px;
}
</style>