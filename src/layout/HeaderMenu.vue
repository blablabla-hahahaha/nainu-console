<script setup lang="ts">
import {theme} from "ant-design-vue";
import AttachmentSelect from "@/views/components/attachment/AttachmentSelect.vue";

const { useToken } = theme;
const { token } = useToken();
</script>

<template>
  <a-menu
    mode="horizontal"
    :selected-keys="[]"
    :style="{ backgroundColor: token.colorBgLayout, height: '63px', margin: '0 20px', border: 'unset' }"
  >
    <attachment-select>
      <a-menu-item>附件管理</a-menu-item>
    </attachment-select>
  </a-menu>
</template>

<style scoped lang="less">

</style>