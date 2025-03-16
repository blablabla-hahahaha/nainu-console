<script setup lang="ts">

export interface Props {
  src: string,
  scale?: number,
  mediaType?: string,
}

const {
  scale = 9/16,
  mediaType = 'video/mp4'
} = defineProps<Props>()
</script>

<template>
  <div class="video" :style="{ height: `${100 * scale}%` }">
    <span class="video-container" :style="{ paddingBottom: `calc(100% * ${ scale })` }">
      <video controls :key="`video-${src}-${Math.random().toString(36).slice(2, 10).padEnd(8, '0').slice(0, 8)}`">
        <source :src="src" :type="mediaType">
        您的浏览器不支持视频播放。
      </video>
    </span>
  </div>
</template>

<style scoped lang="less">
.video {
  width: 100%;
  position: relative;
  display: block;
  cursor: pointer;
  border-radius: 8px;
  .video-container {
    width: 100%;
    display: block;
    position: relative;
    video {
      position: absolute;
      top: 0;
      right: 0;
      width: 100%;
      height: 100%;
      border-radius: 8px;
      object-fit: cover;
    }
  }
}
</style>