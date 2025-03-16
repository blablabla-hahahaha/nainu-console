<script setup lang="ts">
import { theme } from "ant-design-vue";
import RightContent from "@/layout/RightContent.vue";
import { MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons-vue';
import HeaderMenu from "@/layout/HeaderMenu.vue";

const { useToken } = theme;
const { token } = useToken();
const collapsed = defineModel("collapsed", { type: Boolean, default: false })
</script>

<template>
  <a-layout-header :style="{
    zIndex: 9,
    padding: 0,
    backgroundColor: token.colorBgLayout,
    borderBottom: `1px solid ${token.colorFillSecondary}`
  }">
    <div style="display:flex; flex-direction: row; padding: 0 16px;">
      <a-space size="middle">
        <div class="trigger">
          <menu-unfold-outlined v-if="collapsed" @click="() => (collapsed = !collapsed)"/>
          <menu-fold-outlined v-else @click="() => (collapsed = !collapsed)" />
        </div>
      </a-space>
      <header-menu />
      <div style="flex: 1 1 0;"></div>
      <div>
        <right-content/>
      </div>
    </div>
  </a-layout-header>
</template>

<style lang="less" scoped>
.trigger {
  align-items: center;
  font-size: 20px;
}
</style>