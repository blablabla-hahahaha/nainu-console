<script setup lang="ts">
import {SwapOutlined, CloseOutlined, SendOutlined, ExclamationCircleOutlined, EyeOutlined} from "@ant-design/icons-vue";
import {createVNode, h, ref, watch} from "vue";
import CollapseComponent from "@/components/Collapse/CollapseComponent.vue";
import DrawerComponent from "@/components/drawer/DrawerComponent.vue";
import {message, Modal} from "ant-design-vue";
import CoverComponent from "@/components/Cover/CoverComponent.vue";
import {useAttachmentStore} from "@/stores/attachment";
import {download} from "@/request/request";

interface Props {
  open?: boolean,
  value?: any,
}

const props = withDefaults(defineProps<Props>(), {
  open: false
})

const emits = defineEmits<{
  (e: 'close'): void,
  (e: 'publish', from: any): Promise<void>,
  (e: 'revokePublish', id: string): Promise<void>
}>()

const attachmentStore = useAttachmentStore()
const formRef = ref();
const currentValue = ref<any>({
  topStatus: false,
  visibleStatus: 'PRIVATE'
})

/**
 * 发布文章
 */
const onPublish = async () => {
  const form = await formRef.value.validate()
  Modal.confirm({
    title: '文章发布',
    icon: createVNode(ExclamationCircleOutlined),
    content: '文章发布后，将可能被除您之外的用户查看！',
    maskClosable: true,
    okText: '确认',
    cancelText: '取消',
    onOk: async () => {
      await emits('publish', form)
      message.success('文章发布成功');
    }
  });
}

/**
 * 撤销发布
 */
const onRevokePublish = () => {
  Modal.confirm({
    title: '撤销发布',
    icon: createVNode(ExclamationCircleOutlined),
    content: '撤销发布后，此文章将不会对外公开！',
    maskClosable: true,
    okText: '确认',
    cancelText: '取消',
    onOk: async () => {
      await emits('revokePublish', currentValue.value.id)
      message.success('文章发布成功');
    }
  });
}

/**
 * 选择封面
 */
const onSelectCover =()=> {
  attachmentStore.setAttachmentModal(true, async (selectedRowKeys: any[], selectedRows: any[]) => {
    const urls = selectedRows.filter(({ mediaType }) => mediaType.startsWith('image')).map(({ id }) => download(id))
    if (selectedRows?.length === 1 && urls?.length === 1) {
      currentValue.value.cover = urls[0]
      return attachmentStore.setAttachmentModal(false);
    }
    message.warn('请选择附件，必须是图片，且只能选择一项！');
  })
}

/**
 * 监听 Props 变化，用于初始化组件
 */
watch(props, ({ value }) => {
  if (value) {
    currentValue.value = Object.assign(currentValue.value, value)
  }
}, { immediate: true, deep: true })
</script>

<template>
  <drawer-component title="文章设置" :open="open" @close="emits('close')">
    <a-form
      ref="formRef"
      layout="vertical"
      :model="currentValue"
    >
      <collapse-component
        :options="[{ key: 'first', title: '基础设置' }, { key: 'second', title: '高级设置' }]"
        :default-active="['first', 'second']"
      >
        <template #first>
          <a-form-item
            label="文章标题"
            name="title"
            :rules="[{ required: true, message: '文章标题不可为空!' }]"
          >
            <a-input placeholder="请输入文章标题" v-model:value="currentValue.title"/>
          </a-form-item>
          <a-form-item
            label="文章摘要"
            name="summary"
            :rules="[{ required: true, message: '文章摘要不可为空!' }]"
          >
            <a-textarea
              v-model:value="currentValue.summary"
              placeholder="请输入文章摘要（150个字符以内）"
              :maxlength="150"
              :auto-size="{ minRows: 6, maxRows: 6  }"
            />
          </a-form-item>
          <a-form-item
            label="文章封面"
            name="cover"
            :rules="[{ required: true, message: '文章封面不可为空!' }]"
          >
            <cover-component
              :disabled="!!currentValue.cover"
              :src="currentValue.cover"
              :preview="true"
              :button="true"
              :dashed="true"
              @click="onSelectCover"
            >
              <template #404 v-if="!currentValue.cover">
                <a-flex justify="center" vertical style="height: 100%">
                  <p>点击上传</p>
                  <p>上传后可点击预览图片</p>
                </a-flex>
              </template>
              <template #previewMask="{ setPreviewVisible }">
                <a-space size="middle">
                  <span class="preview-btn" @click="setPreviewVisible(true)"><eye-outlined/> 预览</span>
                  <span class="preview-btn" @click="currentValue.cover = undefined"><eye-outlined/> 删除</span>
                </a-space>
              </template>
            </cover-component>
          </a-form-item>
        </template>
        <template #second>
          <a-form-item ref="topStatus" label="是否置顶" name="topStatus">
            <a-radio-group v-model:value="currentValue.topStatus">
              <a-radio :value="true">是</a-radio>
              <a-radio :value="false">否</a-radio>
            </a-radio-group>
          </a-form-item>
          <a-form-item ref="visibleStatus" label="可见状态" name="visibleStatus">
            <a-radio-group v-model:value="currentValue.visibleStatus">
              <a-radio-button value="PUBLIC">公开可见</a-radio-button>
              <a-radio-button value="SECURED">加密可见</a-radio-button>
              <a-radio-button value="PRIVATE">仅我可见</a-radio-button>
            </a-radio-group>
          </a-form-item>
        </template>
      </collapse-component>
    </a-form>
    <template #footer>
      <a-button
        v-if="currentValue.publishStatus"
        type="primary" ghost
        :icon="h(SwapOutlined)"
        @click="onRevokePublish"
      >撤销发布</a-button>
      <a-button type="default" style="margin-left: 10px" :icon="h(CloseOutlined)" @click="emits('close')">关闭</a-button>
      <a-button type="primary" style="float: right" :icon="h(SendOutlined)" @click="onPublish">发布</a-button>
    </template>
  </drawer-component>
</template>

<style lang="less" scoped>
.preview-btn {
  color: rgba(255, 255, 255, 0.65);
  transition: 0.3s;
}
.preview-btn:hover {
  color: rgba(255, 255, 255, 0.85);
}
</style>