<script setup lang="ts">
import {getSizeOfFile} from "@/util/utils";
import AttachmentOperationComponents from "@/views/components/attachment/components/AttachmentOperationComponents.vue";
import {ref, watch} from "vue";
import {theme} from "ant-design-vue";
import FileIconComponents from "@/components/Icon/FileIconComponents.vue";
import {download} from "@/request/request";
import CoverComponent from "@/components/Cover/CoverComponent.vue";

const props = defineProps<{ records?: any[], recycle?: boolean, selectedRowKeys?: any[], preview?: any }>()

const emits = defineEmits<{
  (e: 'reload'): void,
  (e: 'folder', record: any): void,
  (e: 'update:preview', record: any): void,
  (e: 'selected', selectedRowKeys: any[], selectedRows: any[]): void
}>()

const { useToken } = theme;
const { token } = useToken();
const currentPreview = ref<any>({})
const currentRecords = ref<any[]>()
const currentSelectedRowKeys = ref<any[]>()

/**
 * 选择附件
 * @param selectedRowKeys 已选择的附件 key
 * @param selectedRows    已选择的附件内容
 */
const onSelected = (selectedRowKeys: any[], selectedRows: any[]) => {
  currentSelectedRowKeys.value = selectedRowKeys
  emits('selected', selectedRowKeys, selectedRows)
}

/**
 * 单击附件行
 * @param record
 */
const onClickRow = (record = {}) => {
  currentPreview.value = (!props.recycle) ? record : {}
  emits('update:preview', {...currentPreview.value})
}

/**
 * 双击附件行
 * @param record
 */
const onDoubleClickRow = (record: any) => {
  if (!props.recycle) {
    const { mediaType } = record
    if (mediaType === 'folder') {
      emits('folder', record)
    }
  }
}

/**
 * 监听选择项，即使同步
 */
watch(props, ({ preview, records, selectedRowKeys }) => {
  currentSelectedRowKeys.value = JSON.parse(JSON.stringify(selectedRowKeys || []))
  currentRecords.value = JSON.parse(JSON.stringify(records || []))
  currentPreview.value = preview || {}
}, { immediate: true, deep: true })
</script>

<template>
  <div class="table-wrapper" :style="{ border: `1px solid ${token.colorBorderSecondary}` }">
    <a-table
      :columns="[
        { title: '文件名', dataIndex: 'name', key: 'name', width: 360 },
        { title: '大小', dataIndex: 'size', key: 'size' },
        { title: '类型', dataIndex: 'mediaType', key: 'mediaType' },
        { title: '操作', key: 'operation', fixed: 'right', width: 160 }
      ]"
      :row-selection="{
        selectedRowKeys: currentSelectedRowKeys,
        onChange: onSelected,
      }"
      :custom-row="(record: any) => ({
        onClick: () => { onClickRow(record) },
        onDblclick: () => { onDoubleClickRow(record) }
      })"
      :size="'middle'"
      :row-key="'id'"
      :pagination="false"
      :data-source="currentRecords"
      :scroll="{ y: '656px' }"
      :style="{ width: '100%', height: '100%' }"
    >
      <template #bodyCell="{ column, record }">
        <a-flex gap="small" align="center" v-if="column.key === 'name'">
          <cover-component
            :src="download(record.id)"
            :scale="10/16"
            :border-radius="4"
            style="max-width: 65px;"
          >
            <template #404>
              <a-flex align="center" justify="center" style="width: 100%; height: 100%">
                <file-icon-components style="font-size: 34px" :media-type="record.mediaType"/>
              </a-flex>
            </template>
          </cover-component>
          <a-typography-paragraph :content="`${record.name + (record.suffix ? '.' + record.suffix : '')}`" ellipsis/>
          <a-tag v-if="record.id === currentPreview.id" color="orange">预览中...</a-tag>
        </a-flex>
        <a-flex gap="middle" align="center" v-if="column.key === 'size'">
          <span>{{ `${getSizeOfFile(record.size)}` }}</span>
        </a-flex>
        <a-flex gap="middle" align="center" v-if="column.key === 'mediaType'">
          <a-typography-paragraph :content="`${record.mediaType === 'folder' ? '-' : record.mediaType}`" ellipsis/>
        </a-flex>
        <attachment-operation-components
          v-if="column.key === 'operation'"
          :attachment="record"
          @recover="emits('reload')"
          @recycle="emits('reload')"
          @delete="emits('reload')"
          @rename="emits('reload')"
          @move="emits('reload')"
        />
      </template>
    </a-table>
  </div>
</template>

<style scoped lang="less">
.table-wrapper {
  border-radius: 8px;
  :deep(.ant-table) {
    border-radius: 8px;
  }
  :deep(.ant-table-body) {
    height: 656px;
    overflow: auto !important;
  }
}
:deep(.ant-typography) {
  margin: 0;
}
</style>