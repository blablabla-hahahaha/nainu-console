<script setup lang="ts">
import { h } from 'vue'
import {
  LogoutOutlined,
  UserOutlined
} from '@ant-design/icons-vue';

import { useRouter } from "vue-router";
const router = useRouter();
</script>

<template>
  <a-space size="large">
    <a-dropdown placement="bottomRight">
      <template #overlay>
        <a-menu style="min-width: 160px">
          <a-menu-item :icon="h(UserOutlined)" @click="router.push({ name: 'User' })">个人中心</a-menu-item>
          <a-menu-divider />
          <a-menu-item :icon="h(LogoutOutlined)">退出登陆</a-menu-item>
        </a-menu>
      </template>
      <div style="cursor: pointer;">
        <a-avatar :icon="h(UserOutlined)" shape="square" size="small">
          <template #icon>
            <UserOutlined />
          </template>
        </a-avatar>
        <span style="margin-left: 10px">Nainu Pro</span>
      </div>
    </a-dropdown>
  </a-space>
</template>

<style scoped>
</style>