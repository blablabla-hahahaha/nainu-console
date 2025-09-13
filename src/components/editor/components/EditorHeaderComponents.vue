<script setup lang="ts">
import {theme} from "ant-design-vue";
import {h, ref} from "vue";
import { type Editor } from '@tiptap/vue-3'
import { MinusOutlined } from '@ant-design/icons-vue';
import { type Level } from '@tiptap/extension-heading'
import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";

const { editor } = defineProps<{ editor?: Editor }>()

const { useToken } = theme;
const { token } = useToken();

const linkOpen = ref(false)
const linkText = ref()
const linkHref = ref()

/**
 * 打开设置链接窗口
 */
const onLinkOpen = () => {
  const { selection, doc } = editor?.state || {}
  linkText.value = (selection && !selection.empty) ? doc?.textBetween(selection.from, selection.to) : '链接'
  linkHref.value = editor?.getAttributes('link').href
}

/**
 * 设置链接
 */
const onLinkSet = () => {
  editor?.chain().focus().extendMarkRange('link').setLink({ href: linkHref.value }).run()
  linkOpen.value = false
}
</script>

<template>
  <a-flex
    justify="center"
    align="center"
    :gap="4"
    :style="{ borderBottom: `1px solid ${token.colorFillSecondary}`, height: '42px' }"
  >
    <a-tooltip placement="bottom" title="撤销">
      <a-button
        class="editor-item-btn" type="text"
        :disabled="!editor?.can().undo()"
        :icon="h(FontAwesomeIcon, { icon: ['fas', 'rotate-left'], style: { fontSize: '14px' } })"
        @click="editor?.chain().focus().undo().run()"
      />
    </a-tooltip>
    <a-tooltip placement="bottom" title="重做">
      <a-button
        class="editor-item-btn" type="text"
        :disabled="!editor?.can().redo()"
        :icon="h(FontAwesomeIcon, { icon: ['fas', 'rotate-right'], style: { fontSize: '14px' } })"
        @click="editor?.chain().focus().redo().run()"
      />
    </a-tooltip>

    <a-divider type="vertical" />

    <a-dropdown :trigger="['click']">
      <a-button
        class="editor-item-btn" type="text"
        :style="{
          backgroundColor: editor?.isActive('heading', { level: 1 }) ||
            editor?.isActive('heading', { level: 2 }) ||
            editor?.isActive('heading', { level: 3 }) ||
            editor?.isActive('heading', { level: 4 }) ? token.colorFill : null,
          padding: '0 5px'
        }"
        :icon="h(FontAwesomeIcon, { icon: ['fas', 'heading'] })"
      >
        <font-awesome-icon :icon="['fas', 'caret-down']" style="margin-left: 4px"/>
      </a-button>
      <template #overlay>
        <a-menu
          :selected-keys="[
            editor?.isActive('heading', { level: 1 }) ? 'heading-1' : null,
            editor?.isActive('heading', { level: 2 }) ? 'heading-2' : null,
            editor?.isActive('heading', { level: 3 }) ? 'heading-3' : null,
            editor?.isActive('heading', { level: 4 }) ? 'heading-4' : null,
          ]"
        >
          <a-menu-item
            v-for="(index) in 4"
            :key="`heading-${index}`"
            :icon="h(FontAwesomeIcon, { icon: ['fas', 'heading'], style: { fontSize: '14px' } })"
            @click="editor?.chain().focus().toggleHeading({ level: index as Level }).run()"
          >
            {{ `标题 ${index}` }}
          </a-menu-item>
        </a-menu>
      </template>
    </a-dropdown>
    <a-dropdown :trigger="['click']">
      <a-button
        class="editor-item-btn" type="text"
        :style="{
          backgroundColor: editor?.isActive('bulletList') ||
            editor?.isActive('orderedList') ||
            editor?.isActive('taskList') ? token.colorFill : null,
          padding: '0 5px'
        }"
        :icon="h(FontAwesomeIcon, { icon: ['fas', 'list'] })"
      >
        <font-awesome-icon :icon="['fas', 'caret-down']" style="margin-left: 4px"/>
      </a-button>
      <template #overlay>
        <a-menu
          :selected-keys="[
            editor?.isActive('bulletList') ? 'list' : null,
            editor?.isActive('orderedList') ? 'list-ol' : null,
            editor?.isActive('taskList') ? 'list-check' : null,
          ]"
        >
          <a-menu-item
            :key="'list'"
            :icon="h(FontAwesomeIcon, { icon: ['fas', 'list'], style: { fontSize: '14px' } })"
            @click="editor?.chain().focus().toggleBulletList().run()"
          >
            无序列表
          </a-menu-item>
          <a-menu-item
            :key="'list-ol'"
            :icon="h(FontAwesomeIcon, { icon: ['fas', 'list-ol'], style: { fontSize: '14px' } })"
            @click="editor?.chain().focus().toggleOrderedList().run()"
          >
            有序列表
          </a-menu-item>
          <a-menu-item
            :key="'list-check'"
            :icon="h(FontAwesomeIcon, { icon: ['fas', 'list-check'], style: { fontSize: '14px' } })"
            @click="editor?.chain().focus().toggleTaskList().run()"
          >
            任务列表
          </a-menu-item>
        </a-menu>
      </template>
    </a-dropdown>

    <a-divider type="vertical" />

    <a-tooltip placement="bottom" title="粗体">
      <a-button
        class="editor-item-btn" type="text"
        :style="{ backgroundColor: editor?.isActive('bold') ? token.colorFill : null }"
        :icon="h(FontAwesomeIcon, { icon: ['fa-solid', 'fa-bold'] })"
        @click="editor?.chain().focus().toggleBold().run()"
      />
    </a-tooltip>
    <a-tooltip placement="bottom" title="斜体">
      <a-button
        class="editor-item-btn" type="text"
        :style="{ backgroundColor: editor?.isActive('italic') ? token.colorFill : null }"
        :icon="h(FontAwesomeIcon, { icon: ['fa-solid', 'fa-italic'] })"
        @click="editor?.chain().focus().toggleItalic().run()"
      />
    </a-tooltip>
    <a-tooltip placement="bottom" title="删除线">
      <a-button
        class="editor-item-btn" type="text"
        :style="{ backgroundColor: editor?.isActive('strike') ? token.colorFill : null }"
        :icon="h(FontAwesomeIcon, { icon: ['fa-strike', 'fa-strikethrough'] })"
        @click="editor?.chain().focus().toggleStrike().run()"
      />
    </a-tooltip>
    <a-tooltip placement="bottom" title="行内代码">
      <a-button
        class="editor-item-btn" type="text"
        :style="{ backgroundColor: editor?.isActive('code') ? token.colorFill : null }"
        :icon="h(FontAwesomeIcon, { icon: ['fas', 'code'] })"
        @click="editor?.chain().focus().toggleCode().run()"
      />
    </a-tooltip>
    <a-tooltip placement="bottom" title="下划线">
      <a-button
        class="editor-item-btn" type="text"
        :style="{ backgroundColor: editor?.isActive('underline') ? token.colorFill : null }"
        :icon="h(FontAwesomeIcon, { icon: ['fa-strike', 'fa-underline'] })"
        @click="editor?.chain().focus().toggleUnderline().run()"
      />
    </a-tooltip>

    <a-divider type="vertical" />

    <a-tooltip placement="bottom" title="上标">
      <a-button
        class="editor-item-btn" type="text"
        :style="{ backgroundColor: editor?.isActive('superscript') ? token.colorFill : null }"
        :icon="h(FontAwesomeIcon, { icon: ['fas', 'superscript'] })"
        @click="editor?.chain().focus().toggleSuperscript().run()"
      />
    </a-tooltip>

    <a-tooltip placement="bottom" title="下标">
      <a-button
        class="editor-item-btn" type="text"
        :style="{ backgroundColor: editor?.isActive('subscript') ? token.colorFill : null }"
        :icon="h(FontAwesomeIcon, { icon: ['fas', 'subscript'] })"
        @click="editor?.chain().focus().toggleSubscript().run()"
      />
    </a-tooltip>

    <a-divider type="vertical" />

    <a-tooltip placement="bottom" title="左对齐">
      <a-button
        class="editor-item-btn" type="text"
        :style="{ backgroundColor: editor?.isActive({ textAlign: 'left' }) ? token.colorFill : null }"
        :icon="h(FontAwesomeIcon, { icon: ['fa-strike', 'fa-align-left'] })"
        @click="editor?.chain().focus().setTextAlign('left').run()"
      />
    </a-tooltip>
    <a-tooltip placement="bottom" title="剧中对齐">
      <a-button
        class="editor-item-btn" type="text"
        :style="{ backgroundColor: editor?.isActive({ textAlign: 'center' }) ? token.colorFill : null }"
        :icon="h(FontAwesomeIcon, { icon: ['fa-strike', 'fa-align-center'] })"
        @click="editor?.chain().focus().setTextAlign('center').run()"
      />
    </a-tooltip>
    <a-tooltip placement="bottom" title="右对齐">
      <a-button
        class="editor-item-btn" type="text"
        :style="{ backgroundColor: editor?.isActive({ textAlign: 'right' }) ? token.colorFill : null }"
        :icon="h(FontAwesomeIcon, { icon: ['fa-strike', 'fa-align-right'] })"
        @click="editor?.chain().focus().setTextAlign('right').run()"
      />
    </a-tooltip>

    <a-divider type="vertical" />

    <a-dropdown v-model:open="linkOpen" :trigger="['click']" @click.prevent="onLinkOpen">
      <a-button
        class="editor-item-btn" type="text"
        :style="{ backgroundColor: editor?.isActive({ textAlign: 'right' }) ? token.colorFill : null }"
        :icon="h(FontAwesomeIcon, { icon: ['fas', 'paperclip'] })"
      />
      <template #overlay>
        <a-flex justify="center" align="flex-start" :gap="4" vertical class="link-contain">
          <a-input v-model:value="linkText" placeholder="文本" />
          <a-input v-model:value="linkHref" placeholder="链接地址" @pressEnter="onLinkSet"/>
          <a-button size="small" @click.prevent="onLinkSet" :disabled="!linkHref">确认</a-button>
        </a-flex>
      </template>
    </a-dropdown>
    <a-tooltip placement="bottom" title="插入引用">
      <a-button
        class="editor-item-btn" type="text"
        :style="{ backgroundColor: editor?.isActive('blockquote') ? token.colorFill : null }"
        :icon="h(FontAwesomeIcon, { icon: ['fas', 'quote-left'] })"
        @click="editor?.chain().focus().toggleBlockquote().run()"
      />
    </a-tooltip>
    <a-tooltip placement="bottom" title="插入分割线">
      <a-button
        class="editor-item-btn" type="text"
        :icon="h(MinusOutlined)"
        @click="editor?.chain().focus().setHorizontalRule().run()"
      />
    </a-tooltip>
  </a-flex>
</template>

<style scoped lang="less">
.editor-item-btn {
  font-size: 14px;
  font-weight: 100;
}
.link-contain {
  padding: 14px 12px;
  input {
    min-width: 260px;
    margin-bottom: 4px;
  }
  button {
    margin-bottom: 2px;
    margin-top: 4px;
  }
}
</style>