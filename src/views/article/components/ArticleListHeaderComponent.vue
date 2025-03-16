<script setup lang="ts">
import {h, reactive, ref, watch} from "vue";
import {SyncOutlined} from "@ant-design/icons-vue";

interface SearchOptions {
  namespace?: string;
  recycleStatus?: boolean;
}

const props = withDefaults(defineProps<{ search?: SearchOptions }>(), {
  search: () => ({
    namespace: 'default',
    recycleStatus: false
  })
});

const emits = defineEmits<{
  (e: 'update:search', value?: SearchOptions): void,
  (e: 'search', value?: SearchOptions): Promise<void>
}>()

const currentSearch = reactive<SearchOptions>({...props.search});
const isReload = ref<boolean>(false)

/**
 * 触发搜索事件
 * @param search  搜索参数
 */
const onSearch = async (search: SearchOptions) => {
  isReload.value = true
  try {
    await emits('search', {...search})
  } finally {
    isReload.value = false
  }
}

/**
 * 监听搜索参数的变化，并及时触发搜索事件
 */
watch(currentSearch, (newVal: SearchOptions) => {
  emits('update:search', newVal)
  onSearch(newVal)
}, { immediate: true, deep: true })
</script>

<template>
  <a-flex justify="flex-end" align="center" gap="middle">
    <a-flex justify="flex-end" align="center" gap="small">
      <div>工作空间：</div>
      <a-select
        :options="[{ label: '默认', value: 'default' }]"
        :style="{ width: '200px' }"
        v-model:value="currentSearch.namespace"
        placeholder="请选择工作空间"
      />
    </a-flex>
    <a-radio-group v-model:value="currentSearch.recycleStatus">
      <a-radio-button :value="false">正常</a-radio-button>
      <a-radio-button :value="true">回收站</a-radio-button>
    </a-radio-group>
    <slot/>
    <a-button :icon="h(SyncOutlined)" :loading="isReload" @click="onSearch(currentSearch)"/>
  </a-flex>
</template>

<style scoped>

</style>