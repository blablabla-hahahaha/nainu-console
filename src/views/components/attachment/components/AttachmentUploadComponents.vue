<script setup lang="ts">
import {ref} from "vue";
import {upload} from "@/request/request";
import {InboxOutlined} from "@ant-design/icons-vue";
import {theme} from "ant-design-vue";
import EllipsisComponent from "@/components/Ellipsis/EllipsisComponent.vue";

const { parentId } = defineProps<{ parentId: string }>()
const emits = defineEmits<{ (e: 'uploaded'): void }>()

const { useToken } = theme;
const { token } = useToken();

const currentOpen = ref(false)
const currentFileList = ref()
const currentUploaded = ref(false)

/**
 * 监听上传事件
 * @param status  上传状态
 */
const onChange = ({ file: { status } }: any) => {
  if (status === 'done') {
    currentUploaded.value = true
  }
}

/**
 * 获取上传列表的文本颜色
 * @param uploadStatus  上传状态
 */
const getFileListItemColor = (uploadStatus: string) => {
  if (uploadStatus === 'done') {
     return token.value.colorSuccess
  }
  if (uploadStatus === 'error') {
    return token.value.colorErrorTextActive
  }
  return token.value.colorText
}

/**
 * 关闭上传 Modal
 */
const onClose = () => {
  if (currentUploaded.value) {
    emits('uploaded')
  }
  currentOpen.value = false
  currentFileList.value = []
  currentUploaded.value = false
}

/**
 * 计算上传总进度
 */
const computeTotalPercent = (fileList: any[]) => {
  if (fileList) {
    const doneList = fileList.filter((file:any) => file.status === 'done')
    return doneList.length / fileList.length * 100
  }
  return 0
}
</script>

<template>
  <div>
    <div @click="currentOpen = true">
      <slot></slot>
    </div>
    <a-modal
      :open="currentOpen"
      :width="800"
      :footer="false"
      :destroy-on-close="true"
      title="上传附件"
      @cancel="onClose"
    >
      <a-flex gap="middle" class="container">
        <a-upload-dragger
          name="file"
          class="upload-dragger"
          :multiple="true"
          :show-upload-list="false"
          :action="upload(parentId)"
          v-model:file-list="currentFileList"
          @change="onChange"
        >
          <a-flex justify="center" align="center" vertical style="height: 100%">
            <p class="ant-upload-drag-icon"><InboxOutlined/></p>
            <p class="ant-upload-text">点击上传</p>
            <p class="ant-upload-hint">上传后可点击预览图片</p>
          </a-flex>
        </a-upload-dragger>
        <a-flex
          vertical
          gap="small"
          class="upload-list"
          :style="{ backgroundColor: token.colorFillQuaternary }"
        >
          <a-flex justify="space-between" align="flex-start" gap="middle" class="upload-list-header">
            <div>
              <span style="margin-right: 8px">上传列表</span>
              <a-progress
                v-if="currentFileList?.length"
                type="circle"
                :percent="computeTotalPercent(currentFileList)"
                :stroke-width="20"
                :size="12"
              />
            </div>
            <a @click="currentFileList = []">清空</a>
          </a-flex>
          <div class="upload-list-container">
            <template v-for="(file) in currentFileList" :key="file.uid">
              <div class="upload-list-item">
                <a-flex
                  justify="space-between"
                  align="center"
                  :style="{
                    color: getFileListItemColor(file.status),
                    fontSize: '12px',
                    width: '100%',
                  }"
                >
                  <EllipsisComponent :value="file.name" style="width: 80%" />
                </a-flex>
                <a-progress
                  v-if="file.status === 'uploading'"
                  :percent="file.percent"
                  :size="2"
                  :show-info="false"
                  status="active"
                  class="upload-list-item-progress"
                />
              </div>
            </template>
          </div>
        </a-flex>
      </a-flex>
    </a-modal>
  </div>
</template>

<style scoped lang="less">
.container {
  padding-top: 12px;
  .upload-dragger {
    flex: 1;
    min-height: 350px;
  }
  .upload-list {
    min-width: 250px;
    max-width: 250px;
    max-height: 350px;
    border-radius: 8px;
    .upload-list-header {
      padding: 10px 14px;
    }
    .upload-list-container {
      overflow-y: auto;
      height: 100%;
      padding: 0 14px;
      margin-bottom: 8px;
      margin-right: 2px;
      .upload-list-item {
        width: 100%;
        height: 34px;
        font-size: 12px;
        .upload-list-item-progress {
          top: -12px;
          margin-bottom: 0;
        }
      }
    }
    .upload-list-container::-webkit-scrollbar {
      width: 4px; /* 设置滚动条的宽度 */
      height: 4px;
    }
  }
}
</style>