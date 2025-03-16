<script setup lang="ts">
import { watch, ref } from "vue";
import { storeToRefs } from 'pinia';
import { RouterView } from 'vue-router'
import { useSystemStore } from "@/stores/system";
import zhCN from 'ant-design-vue/es/locale/zh_CN';
import { theme as antDesignTheme } from "ant-design-vue";

const themeStore = useSystemStore()
const { dark } = storeToRefs(themeStore)
const { darkAlgorithm, defaultAlgorithm } = antDesignTheme;

/**
 * 获取主题配置
 * @param isDark
 */
const getThemeConfig = (isDark: boolean) => {
  return {
    token: {
      colorPrimary: '#ff176a',
      colorInfo: '#dc175d',
      colorBgBase: isDark ? '#1a1c1f' : '#fff'
    },
    algorithm: [ isDark ? darkAlgorithm : defaultAlgorithm ]
  }
}

const theme = ref(getThemeConfig(dark.value))

watch(dark, (obj)=> {
  theme.value = getThemeConfig(obj)
})
</script>

<template>
  <a-config-provider :theme="theme" :locale="zhCN">
    <a-app>
      <router-view />
    </a-app>
  </a-config-provider>
</template>

<style scoped>
</style>
