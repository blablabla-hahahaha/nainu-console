<script setup lang="ts">
import { useEditor, EditorContent } from '@tiptap/vue-3'
import TextAlign from '@tiptap/extension-text-align'
import Superscript from '@tiptap/extension-superscript'
import Subscript from '@tiptap/extension-subscript'
import Underline from '@tiptap/extension-underline'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import StarterKit from '@tiptap/starter-kit'
import Link from "@tiptap/extension-link";
import TableHeader from '@tiptap/extension-table-header'
import TableCell from '@tiptap/extension-table-cell'
import TableRow from '@tiptap/extension-table-row'
import Table from '@tiptap/extension-table'
import {onUnmounted, watch} from "vue";
import EditorHeaderComponents from "@/components/editor/components/EditorHeaderComponents.vue";

const props = withDefaults(defineProps<{ value?: string }>(), {
  value: ''
});

const editor = useEditor({
  content: "<p>I'm running Tiptap with Vue.js. 🎉</p>",
  extensions: [
    StarterKit, Underline, Superscript, Subscript, TaskList, TableRow, TableHeader, TableCell,
    TaskItem.configure({
      nested: true,
    }),
    Link.configure({
      openOnClick: true,
      defaultProtocol: 'https',
    }),
    TextAlign.configure({
      types: ['heading', 'paragraph'],
    }),
    Table.configure({
      resizable: true,
    }),
  ],
  autofocus: true,
  injectCSS: true,
  onUpdate: (props) => {
    console.log('xx', props.editor.getHTML())
  }
})

/**
 * 更新编辑器内容
 */
watch(props, ({ value }) => {
  if (editor.value?.getHTML() !== value) {
    editor.value?.commands.setContent(value, false)
  }
})

/**
 * 卸载编辑器
 */
onUnmounted(() => {
  editor.value?.destroy()
})
</script>

<template>
  <a-flex justify="flex-start" align="center" gap="small" vertical class="editor">
    <editor-header-components class="editor-header" :editor="editor"/>
    <editor-content class="editor-container" :editor="editor"/>
  </a-flex>
</template>

<style scoped lang="less">
@import "editor-components";
.editor {
  width: 100%;
  height: 100%;
  .editor-header {
    width: 100%;
  }
  .editor-container {
    padding-top: 32px;
    width: 800px;
    height: 100%;
  }
}
</style>