<script setup lang="ts">
import {h, reactive, watch} from "vue";
import {DeleteOutlined, SyncOutlined, SwapOutlined, UploadOutlined, FolderAddOutlined} from "@ant-design/icons-vue";
import AttachmentMkdirComponents from "@/views/components/attachment/components/AttachmentMkdirComponents.vue";
import AttachmentMoveComponents from "@/views/components/attachment/components/AttachmentMoveComponents.vue";
import AttachmentRecycleComponents from "@/views/components/attachment/components/AttachmentRecycleComponents.vue";
import AttachmentDeleteComponents from "@/views/components/attachment/components/AttachmentDeleteComponents.vue";
import AttachmentUploadComponents from "@/views/components/attachment/components/AttachmentUploadComponents.vue";

interface SearchOptions {
  name?: string
  parentId: string,
  namespace: string;
  status: 'DEFAULT' | 'RECYCLE';
}

const {
  breadcrumb=[],
  selectedRowKeys=[],
  search = {
    parentId: 'default',
    namespace: 'default',
    status: 'DEFAULT'
  }
} = defineProps<{ search?: SearchOptions, breadcrumb?: any[], selectedRowKeys?: any[] }>()

const emits = defineEmits<{
  (e: 'update:breadcrumb', value?: any[]): void,
  (e: 'update:search', value?: SearchOptions): void,
  (e: 'search', value?: SearchOptions): Promise<void>
}>()

const currentSearch = reactive<SearchOptions>({...search});

/**
 * 选择指定面包屑
 * @param index
 */
const onSelectBreadcrumb = (index: number) => {
  emits('update:breadcrumb', [...breadcrumb].slice(0, index + 1))
  currentSearch.parentId = breadcrumb[index].key
}

/**
 * 监听搜索参数的变化，并及时触发搜索事件
 */
watch(currentSearch, (newVal: SearchOptions) => {
  emits('update:search', newVal)
  emits('search', newVal)
}, { immediate: true, deep: true })
</script>

<template>
  <a-flex justify="space-between" align="flex-start" gap="middle">
    <a-flex justify="flex-end" align="flex-start" gap="middle" vertical>
      <a-flex justify="flex-end" align="center" gap="middle">
        <a-input-search
          placeholder="输入关键字搜索"
          style="width: 320px"
          @search="(name: string) => currentSearch.name = name"
        />
        <a-flex gap="middle" v-if="selectedRowKeys.length">
          <attachment-move-components
            :ids="selectedRowKeys"
            :parent-id="currentSearch.parentId"
            @move="emits('search', {...currentSearch})"
          >
            <a-button :icon="h(SwapOutlined)">移动到</a-button>
          </attachment-move-components>
          <attachment-recycle-components
            v-if="currentSearch.status === 'DEFAULT'"
            :ids="selectedRowKeys"
            @recycle="emits('search', {...currentSearch})"
          >
            <a-button :icon="h(DeleteOutlined)">移入回收站</a-button>
          </attachment-recycle-components>
          <attachment-delete-components
            v-if="currentSearch.status === 'RECYCLE'"
            :ids="selectedRowKeys"
            @delete="emits('search', {...currentSearch})"
          >
            <a-button :icon="h(DeleteOutlined)">彻底删除</a-button>
          </attachment-delete-components>
        </a-flex>
      </a-flex>
      <a-breadcrumb v-if="currentSearch.status === 'DEFAULT'">
        <a-breadcrumb-item v-for="(route, index) in breadcrumb" :key="route.key">
          <a v-if="index < breadcrumb?.length - 1" @click="onSelectBreadcrumb(index)">{{ route.name }}</a>
          <template v-if="index === breadcrumb?.length - 1">{{ route.name }}</template>
        </a-breadcrumb-item>
      </a-breadcrumb>
      <a-breadcrumb v-if="currentSearch.status === 'RECYCLE'">
        <a-breadcrumb-item>回收站</a-breadcrumb-item>
      </a-breadcrumb>
    </a-flex>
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
      <a-radio-group v-model:value="currentSearch.status">
        <a-radio-button value="DEFAULT">正常</a-radio-button>
        <a-radio-button value="RECYCLE">回收站</a-radio-button>
      </a-radio-group>
      <attachment-upload-components :parent-id="currentSearch.parentId" @uploaded="emits('search', {...currentSearch})">
        <a-button :icon="h(UploadOutlined)" type="primary">上传</a-button>
      </attachment-upload-components>
      <attachment-mkdir-components :parent-id="currentSearch.parentId" @mkdir="emits('search', {...currentSearch})">
        <a-button :icon="h(FolderAddOutlined)" type="primary" ghost>新建文件夹</a-button>
      </attachment-mkdir-components>
      <a-button :icon="h(SyncOutlined)" @click="emits('search', {...currentSearch})"/>
    </a-flex>
  </a-flex>
</template>

<style scoped>

</style>