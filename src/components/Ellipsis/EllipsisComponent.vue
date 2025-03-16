<script setup lang="ts">
const {
  value = '',
  lineClamp = 1,
  placement = 'top'
} = defineProps<{ value?: string, lineClamp?: number, placement?: string }>()
</script>

<template>
  <div>
    <a-tooltip :placement="placement" :title="value">
      <div class="ellipsis" :style="{ lineClamp: lineClamp }">{{ value }}</div>
    </a-tooltip>
  </div>
</template>

<style lang="less" scoped>
.ellipsis {
  display: -webkit-box;           /* 关键：启用弹性盒模型 */
  -webkit-box-orient: vertical;   /* 文本垂直排列 */
  overflow: hidden;               /* 隐藏溢出内容 */
  line-height: 1.5;               /* 推荐设置行高，避免截断异常 */
  text-overflow: ellipsis;
}
</style>