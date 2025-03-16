<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { theme } from "ant-design-vue";
import { useSystemStore } from "@/stores/system";
import FloatLayout from "@/layout/FloatLayout.vue";
import SiderLayout from "@/layout/SiderLayout.vue";
import HeaderLayout from "@/layout/HeaderLayout.vue";
import ContentLayout from "@/layout/ContentLayout.vue";

const { useToken } = theme;
const { token } = useToken();
const collapsed = ref<boolean>(window.innerWidth <= 992);

const { toggleMobile } = useSystemStore()
/**
 * 监听窗口大小，判断是否适应手机
 */
onMounted(() => {
  window.addEventListener('resize', (event: any) => {
    toggleMobile(event.target.innerWidth <= 768)
  });
})
</script>

<template>
  <a-layout :style="{ minHeight: '100vh', backgroundColor: token.colorBgBase }">
    <sider-layout v-model:collapsed="collapsed"/>
    <a-layout>
      <header-layout v-model:collapsed="collapsed"/>
      <content-layout/>
      <float-layout/>
    </a-layout>
  </a-layout>
</template>

<style scoped>
</style>
