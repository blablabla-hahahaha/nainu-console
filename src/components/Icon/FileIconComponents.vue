<script setup lang="ts">
import ZipIcon from '@/assets/file-icons/zip.svg'
import TxtIcon from '@/assets/file-icons/txt.svg'
import WordIcon from '@/assets/file-icons/word.svg'
import ImageIcon from '@/assets/file-icons/image.svg'
import VideoIcon from '@/assets/file-icons/video.svg'
import FolderIcon from '@/assets/file-icons/folder.svg'
import UnknownIcon from '@/assets/file-icons/unknown.svg'

const {
  mediaType = 'folder'
} = defineProps<{ mediaType?: string }>()

const computeSrc = (_mediaType: string) => {
  if (_mediaType.endsWith('document')) {
    return WordIcon
  }
  if (_mediaType.startsWith('application/zip')) {
    return ZipIcon
  }
  if (_mediaType.startsWith('text')) {
    return TxtIcon
  }
  if (_mediaType.startsWith('image')) {
    return ImageIcon
  }
  if (_mediaType.startsWith('video')) {
    return VideoIcon
  }
  if (_mediaType.startsWith('folder')) {
    return FolderIcon
  }
  return UnknownIcon
}
</script>

<template>
  <span class="icon-wrapper">
    <img
      alt="icon"
      class="svg-icon"
      :src="computeSrc(mediaType)"
      :style="{
        position: 'relative',
        fontSize: 'inherit',
        objectFit: 'contain',
        width: '1em !important',
        height: '1em !important',
        verticalAlign: '-0.15em !important',
      }"
    />
  </span>
</template>

<style scoped lang="less">
.icon-wrapper {
  display: inline-flex; /* 或 inline-block */
  align-items: center;  /* 垂直居中 */
  gap: 0.25em;          /* 图标与文字间距 */
}
</style>

