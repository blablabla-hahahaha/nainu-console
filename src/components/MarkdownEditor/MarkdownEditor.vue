<script setup lang="ts">
import { ref, watch } from 'vue';
import 'md-editor-v3/lib/style.css';
import {MdEditor, MdPreview, NormalToolbar, type ToolbarNames} from 'md-editor-v3';
import { useSystemStore } from "@/stores/system";
import { storeToRefs } from "pinia";
import MarkdownIt from 'markdown-it'
import {download} from "@/request/request";
import {message} from "ant-design-vue";
import {useAttachmentStore} from "@/stores/attachment";

const toolbars: ToolbarNames[] = [
  'bold', 'underline', 'italic', 'strikeThrough',
  '-', 'title', 'sub', 'sup', 'quote', 'unorderedList', 'orderedList', 'task',
  '-',
  'codeRow', 'code', 'link', 0, 'table',
  '=',
  'preview', 'previewOnly', 'catalog', 'fullscreen'
];

const props = withDefaults(defineProps<{ markdown?: string, preview?: boolean }>(), {
  markdown: '',
  preview: false
});

const emits = defineEmits<{
  (e: 'update:markdown', value?: string): void,
  (e: 'markdown', value?: string): void,
  (e: 'update:html', value?: string): void,
  (e: 'html', value?: string): void,
  (e: 'update:text', value?: string): void,
  (e: 'text', value?: string): void,
  (e: 'save'): void,
  (e: 'change', markdown?: string, html?: string, text?: string,): void,
}>()

const editorRef = ref<any>(null);
const attachmentStore = useAttachmentStore()
const themeStore = useSystemStore()
const { dark } = storeToRefs(themeStore)
const currentValue = ref(props.markdown);

/**
 * 监听 Props 变化，用于初始化组件
 */
watch(props, ({ markdown }) => {
  currentValue.value = markdown
}, { immediate: true, deep: true })

/**
 * 监听编辑器 Change 事件，用于回调
 * @param markdown
 */
const onChange = (markdown: string) => {
  emits('update:markdown',markdown)
  emits('markdown',markdown)

  // 将 markdown 转换为 html
  const html = new MarkdownIt().render(markdown || '')
  emits('update:html', html)
  emits('html', html)

  // 将 markdown 转换为 text
  const tempDoc = document.createElement('div');
  tempDoc.innerHTML = html;
  const text = tempDoc.textContent || '';
  tempDoc.remove();
  emits('update:text', text)
  emits('text', text)

  // 触发修改事件
  emits('change', markdown, html, text)
}

const handler = () => {
  attachmentStore.setAttachmentModal(true, async (_: any[], selectedRows: any[]) => {
    const urls = selectedRows.filter(({ mediaType }) => mediaType !== 'folder').map((attachment: any) => {
      const { id, name, suffix, mediaType } = attachment
      if (mediaType.startsWith('image')) {
        return `![${id}](${download(id)})`
      }
      if (mediaType.startsWith('video')) {
        return `<video controls><source src="${download(id)}" type="${mediaType}">您的浏览器不支持视频播放。</video>`
      }
      return `[${name}.${suffix}](${download(id)})`
    })
    if (selectedRows?.length && selectedRows?.length === urls?.length) {
      editorRef.value?.insert(() => { return { targetValue: urls.join("\n") } });
      return attachmentStore.setAttachmentModal(false);
    }
    message.warn('请选择附件，不允许选择目录！');
  })
}
</script>

<template>
  <div style="position: relative; min-height: 0">
    <MdEditor
      ref="editorRef"
      v-show="!preview"
      v-model="currentValue"
      :toolbars="toolbars"
      :theme="dark ? 'dark' : 'light'"
      :style="{ width: '100%', height: '100%' }"
      @change="onChange"
      @save="emits('save')"
    >
      <template #defToolbars>
        <NormalToolbar title="mark" @onClick="handler">
          <template #trigger>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-image-icon md-editor-icon">
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect>
              <circle cx="9" cy="9" r="2"></circle>
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>
            </svg>
          </template>
        </NormalToolbar>
      </template>
    </MdEditor>
    <div class="preview-container" v-show="preview">
      <a-flex justify="center" align="flex-start">
        <MdPreview
          v-model="currentValue"
          :theme="dark ? 'dark' : 'light'"
          :style="{ maxWidth: '780px', backgroundColor: 'unset' }"
        />
      </a-flex>
    </div>
  </div>
</template>

<style scoped>
:deep(svg.md-editor-icon) {
  width: 24px;
  height: 24px;
}
:deep(.md-editor-preview-wrapper) {
  padding: 10px;
}
.preview-container {
  width: 100%;
  height: 100%;
  position: absolute;
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-width: none;
}
</style>