<script setup lang="ts">
import {ref, watch, nextTick} from "vue";
import AttachmentRequest from "@/request/attachment.request";

const { parentId } = defineProps<{ parentId: string }>()
const emits = defineEmits<{ (e: 'mkdir'): void }>()

const mkdirFormRef = ref()
const mkdirInputRef = ref()
const confirmLoading = ref(false)
const currentOpen = ref(false)
const currentValue = ref({ name: '新建文件夹' })

/**
 * 新建文件夹
 */
const onCreateDirectory = async () => {
  try {
    confirmLoading.value = true
    const { name } = await mkdirFormRef.value.validate()
    await AttachmentRequest.createDirectory(parentId, name)
    currentOpen.value = false
    currentValue.value.name = '新建文件夹'
    emits('mkdir')
  } finally {
    confirmLoading.value = false
  }
}

/**
 * 关闭新建文件夹弹窗
 */
const onClose = () => {
  currentOpen.value = false
  currentValue.value.name = '新建文件夹'
}

/**
 * 监听Modal，打开时自动获取焦点
 */
watch(currentOpen, async (open) => {
  if (open) {
    await nextTick()
    mkdirInputRef.value.focus()
    mkdirInputRef.value.select();
  }
}, { immediate: true, deep: true })
</script>

<template>
  <div>
    <div @click="currentOpen = true">
      <slot></slot>
    </div>
    <a-modal
      :open="currentOpen"
      :width="350"
      title="新建文件夹"
      :confirm-loading="confirmLoading"
      @cancel="onClose"
      @ok="onCreateDirectory"
    >
      <a-form
        ref="mkdirFormRef"
        :model="currentValue"
        :rules="{ name: [{ required: true, message: '请输入文件夹名称', trigger: 'blur' }]}"
        class="container"
      >
        <a-form-item name="name">
          <a-input
            ref="mkdirInputRef"
            v-model:value="currentValue.name"
            placeholder="请输入文件夹名称"
            @keyup.enter="onCreateDirectory"
          />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<style scoped lang="less">
.container {
  padding-top: 12px;
}
</style>