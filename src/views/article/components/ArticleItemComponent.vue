<script setup lang="ts">
import {getByRandom, getNumWithUnit} from "@/util/utils";
import {
  CheckOutlined,
  ExclamationOutlined,
  EyeInvisibleOutlined,
  EyeOutlined, LikeOutlined,
  LockOutlined, MessageOutlined,
  TagsOutlined
} from "@ant-design/icons-vue";
import CoverComponent from "@/components/Cover/CoverComponent.vue";
import EllipsisComponent from "@/components/Ellipsis/EllipsisComponent.vue";

defineProps<{
  title?: string,
  cover?: string,
  summary?: string,
  tags?: any[],
  views?: number
  likes?: number
  comments?: number,
  topStatus?: boolean,
  hasUpdated?: boolean,
  recycleStatus?: boolean
  publishStatus?: boolean,
  visibleStatus?: 'PUBLIC' | 'PRIVATE' | 'SECURED',
  updateTime?: string
}>()

const emits = defineEmits<{
  (e: 'recycle'): Promise<void>,
  (e: 'recover'): Promise<void>,
  (e: 'delete'): Promise<void>,
  (e: 'edit'): void,
  (e: 'setting'): void,
}>()
</script>

<template>
  <a-list-item>
    <template #actions>
      <a v-if="!recycleStatus" @click="emits('edit')">编辑</a>
      <a v-if="!recycleStatus" @click="emits('setting')">设置</a>
      <a-popconfirm
        v-if="!recycleStatus"
        placement="topRight"
        title="确认删除？此操作会将文章移入回收站！"
        ok-text="确认"
        cancel-text="取消"
        @confirm="emits('recycle')"
      >
        <a>删除</a>
      </a-popconfirm>
      <a-popconfirm
        v-if="recycleStatus"
        placement="topRight"
        title="确认恢复？此操作会将文章移出回收站！"
        ok-text="确认"
        cancel-text="取消"
        @confirm="emits('recover')"
      >
        <a>恢复</a>
      </a-popconfirm>
      <a-popconfirm
        v-if="recycleStatus"
        placement="topRight"
        title="确认删除？此操作将会彻底删除文章！"
        ok-text="确认"
        cancel-text="取消"
        @confirm="emits('delete')"
      >
        <a>彻底删除</a>
      </a-popconfirm>
    </template>
    <a-flex justify="space-between" align="center" gap="large" style="width: 100%;">
      <a-flex justify="flex-start" align="stretch" gap="middle" style="min-width: 560px; ">
        <cover-component style="width: 260px" :src="cover"/>
        <a-flex
          justify="space-between"
          align="flex-start"
          gap="small"
          vertical
          style="flex: 1; height: 100%; min-height: 150px; max-width: 1200px"
        >
          <a-flex justify="flex-start" align="center" gap="middle">
            <a @click="emits('edit')" style="font-size: 16px">
              <ellipsis-component :value="title"/>
            </a>
            <a-tag v-if="topStatus" color="volcano"><TagsOutlined /> 已置顶</a-tag>
          </a-flex>
          <ellipsis-component
            :value="summary"
            :line-clamp="2"
            style="flex: 1 1 auto; height: 100%; min-height: 0;"
          />
          <div style="margin-bottom: 8px">
            <template v-for="(tagItem) in tags" :key="tagItem.id">
              <a-tag :color="getByRandom(['pink', 'green', 'cyan', 'blue', 'purple'])">
                {{ tagItem.name }}
              </a-tag>
            </template>
          </div>
          <a-flex name="case" justify="flex-start" align="flex-start" gap="middle">
            <a-flex gap="small"><EyeOutlined /> {{ getNumWithUnit(views) }}</a-flex>
            <a-flex gap="small"><LikeOutlined /> {{ getNumWithUnit(likes) }}</a-flex>
            <a-flex gap="small"><MessageOutlined /> {{ getNumWithUnit(comments) }}</a-flex>
            <a-badge v-if="publishStatus && hasUpdated" status="warning" text="更新待发布" style="font-size: 12px" />
          </a-flex>
        </a-flex>
      </a-flex>
      <a-flex justify="flex-end" align="center" gap="large">
        <div style="min-width: 65px;">
          <a-flex gap="small" v-if="publishStatus"><CheckOutlined/> 已发布</a-flex>
          <a-flex gap="small" v-if="!publishStatus"><ExclamationOutlined/> 未发布</a-flex>
        </div>
        <div style="min-width: 80px;">
          <a-flex gap="small" v-if="visibleStatus == 'PUBLIC'"><EyeOutlined /> 公开可见</a-flex>
          <a-flex gap="small" v-if="visibleStatus == 'PRIVATE'"><EyeInvisibleOutlined /> 仅我可见</a-flex>
          <a-flex gap="small" v-if="visibleStatus == 'SECURED'"><LockOutlined /> 加密可见</a-flex>
        </div>
        <div style="min-width: 145px;">{{ updateTime }}</div>
      </a-flex>
    </a-flex>
  </a-list-item>
</template>

<style scoped>

</style>