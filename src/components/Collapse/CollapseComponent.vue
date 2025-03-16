<script setup lang="ts">
import {theme} from "ant-design-vue";
import {ref, watch} from "vue";

interface CollapseOptions {
  key: string,
  title: string
}

interface CollapseProps {
  options?: CollapseOptions[];
  defaultActive?: string[]
  bordered?: boolean,
  accordion?: boolean
}

const props = withDefaults(defineProps<CollapseProps>(), {
  bordered: false,
  accordion: false
})

const { useToken } = theme;
const { token } = useToken();
const currentValue = ref<string[]>()

watch(props, (newVal) => {
  const options = newVal.options || []
  currentValue.value = newVal.defaultActive || [options[0].key]

}, { immediate: true, deep: true })
</script>

<template>
  <a-collapse
    v-model:activeKey="currentValue"
    :bordered="bordered"
    :accordion="accordion"
    :style="{ backgroundColor: token.colorBgLayout }"
  >
    <template v-for="item of options" :key="item.key">
      <a-collapse-panel
        :header="item.title"
        :style="{
          backgroundColor: token.colorBgContainer,
          marginBottom: '24px',
          borderRadius: '6px',
          overflow: 'hidden',
          border: 0
        }"
      >
        <slot :name="item.key"/>
      </a-collapse-panel>
    </template>
  </a-collapse>
</template>

<style scoped>
:deep(.ant-collapse-content-box) {
  padding-top: 16px !important;
}
</style>