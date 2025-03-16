<script setup lang="ts">
import AttachmentRenameComponents from "@/views/components/attachment/components/AttachmentRenameComponents.vue";
import AttachmentMoveComponents from "@/views/components/attachment/components/AttachmentMoveComponents.vue";
import AttachmentRecycleComponents from "@/views/components/attachment/components/AttachmentRecycleComponents.vue";
import AttachmentRecoverComponents from "@/views/components/attachment/components/AttachmentRecoverComponents.vue";
import AttachmentDeleteComponents from "@/views/components/attachment/components/AttachmentDeleteComponents.vue";

defineProps<{
  attachment?: any,
}>()

const emits = defineEmits<{
  (e: 'recycle'): void,
  (e: 'recover'): void,
  (e: 'delete'): void,
  (e: 'rename'): void,
  (e: 'move'): void,
}>()
</script>

<template>
  <a-flex gap="middle" align="center">
    <attachment-rename-components
      :id="attachment.id"
      :old-name="attachment.name"
      @rename="emits('rename')"
      v-if="attachment.status === 'DEFAULT'"
    >
      <a>重命名</a>
    </attachment-rename-components>
    <a-dropdown v-if="attachment.status === 'DEFAULT'">
      <a>更多</a>
      <template #overlay>
        <a-menu>
          <attachment-move-components :ids="[attachment.id]" :parent-id="attachment.parentId" @move="emits('move')">
            <a-menu-item>移动到</a-menu-item>
          </attachment-move-components>
          <a-menu-divider />
          <attachment-recycle-components :ids="[attachment.id]" @recycle="emits('recycle')">
            <a-menu-item>移入回收站</a-menu-item>
          </attachment-recycle-components>
        </a-menu>
      </template>
    </a-dropdown>
    <attachment-recover-components
      :id="attachment.id"
      @recover="emits('recover')"
      v-if="attachment.status === 'RECYCLE'"
    >
      <a>放回原处</a>
    </attachment-recover-components>
    <a-dropdown v-if="attachment.status === 'RECYCLE'">
      <a>更多</a>
      <template #overlay>
        <a-menu>
          <attachment-move-components :ids="[attachment.id]" :parent-id="attachment.parentId" @move="emits('move')">
            <a-menu-item>移动到</a-menu-item>
          </attachment-move-components>
          <a-menu-divider />
          <attachment-delete-components :ids="[attachment.id]" @delete="emits('delete')">
            <a-menu-item>彻底删除</a-menu-item>
          </attachment-delete-components>
        </a-menu>
      </template>
    </a-dropdown>
  </a-flex>
</template>

<style scoped>

</style>