<script setup lang="ts">
import { StarOutlined, AlertOutlined } from '@ant-design/icons-vue';
import { useSystemStore } from "@/stores/system";

const { toggleDark } = useSystemStore()
</script>

<template>
  <a-float-button-group trigger="click" type="primary" >
    <template #icon>
      <StarOutlined />
    </template>
    <a-float-button @click="toggleDark">
      <template #icon>
        <AlertOutlined />
      </template>
    </a-float-button>
  </a-float-button-group>
</template>

<style scoped>

</style>