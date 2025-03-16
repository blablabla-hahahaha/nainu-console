<script setup lang="ts">
import {download} from "@/request/request";
import {getSizeOfFile} from "@/util/utils";
import VideoComponent from "@/components/Video/VideoComponent.vue";
import CoverComponent from "@/components/Cover/CoverComponent.vue";
import {ref, watch} from "vue";

const props = withDefaults(defineProps<{ attachment: any }>(), {
  attachment: {}
});

const emits = defineEmits<{
  (e: 'reload'): void,
  (e: 'scroll-preview', down: boolean): void
}>()

const currentFilename = ref()

/**
 * 计算附件 Media
 */
const computeMediaType = () => {
  const { mediaType } = props.attachment
  return mediaType ? mediaType : '-'
}

/**
 * 监听Props
 */
watch(props, ({ attachment }) => {
  const { name, suffix } = attachment
  if (name) {
    currentFilename.value = suffix ? `${name}.${suffix}` : `${name}`
  } else {
    currentFilename.value = '-'
  }
}, { immediate: true, deep: true })
</script>

<template>
  <a-card @wheel.stop="({wheelDelta}: any) => emits('scroll-preview', wheelDelta > 0)">
    <a-flex align="flex-start"  vertical class="list">
      <a-flex gap="middle" align="center" justify="flex-start" class="list-item">
        <cover-component
          v-if="attachment.mediaType?.startsWith('image')"
          :src="download(attachment.id)"
          :object-fit="'contain'"
          :preview="true"
        />
        <video-component
          v-else-if="attachment.mediaType?.startsWith('video')"
          :src="download(attachment.id)"
          :media-type="attachment.mediaType"
        />
        <cover-component v-else>
          <template #404>
            <a-flex align="center" justify="center" style="width: 100%; height: 100%">
              <div>此文件暂不支持预览</div>
            </a-flex>
          </template>
        </cover-component>
      </a-flex>
      <a-divider />
      <a-flex gap="middle" align="center" justify="flex-start" class="list-item">
        <div class="list-item-title">文件名称</div>
        <a-typography-paragraph v-model:content="currentFilename"/>
      </a-flex>
      <a-divider />
      <a-flex gap="middle" align="center" justify="flex-start" class="list-item">
        <div class="list-item-title">文件类型</div>
        <div>{{ `${computeMediaType()}` }}</div>
      </a-flex>
      <a-divider />
      <a-flex gap="middle" align="center" justify="flex-start" class="list-item">
        <div class="list-item-title">文件大小</div>
        <div>{{ getSizeOfFile(attachment.size) }}</div>
      </a-flex>
      <a-divider />
      <a-flex gap="middle" align="center" justify="flex-start" class="list-item">
        <div class="list-item-title">上传时间</div>
        <div>{{ getSizeOfFile(attachment.createTime) }}</div>
      </a-flex>
    </a-flex>
  </a-card>
</template>

<style scoped lang="less">
:deep(.ant-card-body) {
  padding: 0 24px;
}
.list {
  .list-item {
    width: 100%;
    padding: 20px 0;
    .list-item-title {
      width: 100px;
      font-size: 14px;
      font-weight: bold;
    }
  }
}
:deep(.ant-divider) {
  margin: 0;
}
:deep(.ant-typography) {
  margin: 0;
}
</style>