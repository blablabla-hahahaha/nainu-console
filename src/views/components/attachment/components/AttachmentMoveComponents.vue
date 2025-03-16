<script setup lang="ts">
import {ref} from "vue";
import AttachmentRequest from "@/request/attachment.request";
import {message} from "ant-design-vue";

const { ids, parentId } = defineProps<{ ids: string[], parentId: string }>()
const emits = defineEmits<{ (e: 'move'): void }>()

const confirmLoading = ref(false)

const currentOpen = ref(false)
const currentTree = ref<any[]>([])
const currentSelectedKeys = ref()
const currentExpandedKeys = ref()
const currentTreeLoading = ref(false)

/**
 * 移动附件
 */
const onMove = async () => {
  const [ targetId ] = currentSelectedKeys.value
  if (!targetId) {
    return message.warn("请选择将要移动到的目录")
  }
  try {
    confirmLoading.value = true
    await AttachmentRequest.move(ids, targetId)
    currentOpen.value = false
    emits('move')
  } finally {
    confirmLoading.value = false
  }
}

/**
 * 打开 Modal
 */
const onModal = async () => {
  try {
    currentOpen.value = true
    currentTreeLoading.value = true
    // 所以文件夹（不包含自己，避免循环依赖）
    let allDirectories = (await AttachmentRequest.allDirectory())
        ?.filter((directory: any) => !ids.includes(directory.id))

    // 构建目录树
    currentTree.value = [{
      key: 'default',
      title: 'default',
      children: allDirectories.map((directory: any) => {
        directory.children = allDirectories.filter((item: any) => item.parentId === directory.id)
        directory.key = directory.id
        directory.title = directory.name
        return directory
      }).filter((directory: any) => directory.parentId === 'default')
    }]
    currentExpandedKeys.value = [parentId]
    currentSelectedKeys.value = [parentId]
  } finally {
    currentTreeLoading.value = false
  }
}
</script>

<template>
  <div>
    <div @click="onModal">
      <slot></slot>
    </div>
    <a-modal
      :open="currentOpen"
      :width="600"
      title="移动"
      :confirm-loading="confirmLoading"
      @cancel="currentOpen = false"
      @ok="onMove"
    >
      <a-spin :spinning="currentTreeLoading">
        <div class="container">
          <a-tree
            :style="{ height: '400px', margin: '10px' }"
            :height="400"
            :auto-expand-parent="true"
            :tree-data="currentTree"
            v-model:expanded-keys="currentExpandedKeys"
            v-model:selected-keys="currentSelectedKeys"
          />
        </div>
      </a-spin>
    </a-modal>
  </div>
</template>

<style scoped lang="less">
.container {
  padding-top: 12px;
}
</style>