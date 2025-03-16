<script setup lang="ts">
import { useSystemStore } from "@/stores/system";
import { storeToRefs } from "pinia";

const themeStore = useSystemStore()
const { isMobile, loading, loadingTip } = storeToRefs(themeStore)
</script>

<template>
  <main class="layout-content">
    <router-view v-slot="{ Component, route }">
      <a-spin :spinning="loading" :tip="loadingTip">
        <transition name="slide-left" mode="out-in">
          <div
            :key="route.path"
            :style="{
              paddingLeft: isMobile ? '12px' : '24px',
              paddingRight: isMobile ? '12px' : '24px',
              paddingTop: isMobile ? '12px' : '28px',
              paddingBottom: isMobile ? '12px' : '28px'
            }"
            class="layout-content-absolute"
          >
            <component :is="Component"/>
          </div>
        </transition>
      </a-spin>
    </router-view>
  </main>
</template>

<style scoped>
.layout-content {
  position: relative;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  .layout-content-absolute {
    width: 100%;
    height: 100%;
    position: absolute;
    overflow-x: hidden;
    overflow-y: auto;
  }
}
</style>