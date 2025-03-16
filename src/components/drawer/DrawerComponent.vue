<script setup lang="ts">
import {useSystemStore} from "@/stores/system";
import {storeToRefs} from "pinia";
import {theme} from "ant-design-vue";

interface DrawerProps {
  open?: boolean,
  title?: string,
  width?: number,
  placement?: 'right'
}

withDefaults(defineProps<DrawerProps>(), {
  width: 500,
  open: false,
  placement: 'right'
});

const emits = defineEmits<{
  (e: 'update:open', open: boolean): void,
  (e: 'close'): void
}>()

const themeStore = useSystemStore()
const { dark } = storeToRefs(themeStore)
const { useToken } = theme;
const { token } = useToken();
</script>

<template>
  <a-drawer
    :placement="placement"
    :title="title"
    :width="width"
    :open="open"
    :keyboard="false"
    :get-container="false"
    :style="{ backgroundColor: token.colorBgLayout }"
    :mask-style="{ backgroundColor: dark ? 'rgba(0, 0, 0, 0.5)': 'rgba(0, 0, 0, 0.08)' }"
    :footer-style="{ padding: '20px 30px', boxShadow: `10px 10px 10px 10px rgba(0, 0, 0, ${dark ? 0.45 : 0.12})` }"
    :content-wrapper-style="{ boxShadow: 'unset !important' }"
    @close="() => emits('close')"
  >
    <slot name="default"/>
    <template #footer>
      <slot name="footer"/>
    </template>
  </a-drawer>
</template>

<style scoped>

</style>