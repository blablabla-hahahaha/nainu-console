<script setup lang="ts">
import {nextTick, ref, watch} from "vue";
import AttachmentRequest from "@/request/attachment.request";

const { id, oldName } = defineProps<{ id: string, oldName: string }>()
const emits = defineEmits<{ (e: 'rename'): void }>()

const renameFormRef = ref()
const renameInputRef = ref()
const currentOpen = ref(false)
const confirmLoading = ref(false)
const currentValue = ref<any>({})

/**
 * 重命名
 */
const onRename = async () => {
  try {
    confirmLoading.value = true
    const { name } = await renameFormRef.value.validate()
    await AttachmentRequest.rename(id, name)
    currentOpen.value = false
    emits('rename')
  } finally {
    confirmLoading.value = false
  }
}

/**
 * 监听Modal，打开时自动获取焦点
 */
watch(currentOpen, async (open) => {
  if (open) {
    await nextTick()
    renameInputRef.value.focus()
    renameInputRef.value.select();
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
      title="重命名"
      :confirm-loading="confirmLoading"
      @cancel="currentOpen = false"
      @ok="onRename"
    >
      <a-form
        ref="renameFormRef"
        :model="currentValue"
        :rules="{ name: [{ required: true, message: '请输入文件夹名称', trigger: 'blur' }]}"
        class="container"
      >
        <a-form-item name="name">
          <a-input
            ref="renameInputRef"
            v-model:value="currentValue.name"
            :default-value="oldName"
            placeholder="请输入文件名称"
            @keyup.enter="onRename"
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