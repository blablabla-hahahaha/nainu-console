<script setup lang="ts">
import { EyeOutlined } from "@ant-design/icons-vue";
import {theme} from "ant-design-vue";
import {ref, watch} from "vue";

export interface Props {
  alt?: string,                 // 封面 alt
  src?: string,                 // 封面加载地址
  scale?: number,               // 封面尺寸
  score?: number,               // 封面的得分角标
  button?: boolean,             // 是否像 button 一样可以点按
  ranking?: number,             // 封面的排名角标
  dashed?: boolean,             // 虚线边框，仅当 button 开启时生效
  preview?: boolean,            // 正常状态下，是否开启预览
  disabled?: boolean,           // 禁用 click 事件
  objectFit?: string,           // 图片样式
  hoverable?: boolean,          // 鼠标移过时，可浮起
  errPreview?: boolean          // 图片加载失败时，是否开启预览能力
  borderRadius?: number,        // 圆角
  hoverableStatus?: boolean,    // 受控的浮起状态
}

const props = withDefaults(defineProps<Props>(), {
  scale: 9/16,
  button: false,
  dashed: false,
  preview: false,
  disabled: false,
  borderRadius: 8,
  hoverable: false,
  errPreview: false,
  objectFit: 'cover',
  hoverableStatus: false,
})

const { useToken } = theme;
const { token } = useToken();

const currentSrc = ref(props.src)
const currentError = ref(false)
const currentIsHover = ref(false)
const currentPreviewVisible = ref(false)

/**
 * 判断封面是否浮动
 */
const onHover = () => {
  return props.hoverableStatus || (props.hoverable && currentIsHover.value)
}

/**
 * 获取浮动参数
 */
const hoverBoxShadow = () => {
  return `
    0 -1px 2px -2px ${token.value.colorTextSecondary},
    0 -1px 6px 0 ${token.value.colorTextTertiary},
    0 -1px 12px 4px ${token.value.colorTextQuaternary}
  `
}

/**
 * 判断封面是否开启预览
 * @param err   是否为错误预览
 */
const onPreview = (err = false) => {
  if ((!err && props.preview) || (err && props.errPreview)) {
    return {
      visible: currentPreviewVisible.value,
      onVisibleChange: (val: boolean) => {
        if (!val) {
          currentPreviewVisible.value = false
        }
      }
    }
  }
  return false
}

/**
 * 监听 Props 变化，用于初始化组件
 */
watch(props, ({ src }) => {
  if (src !== currentSrc.value) {
    currentError.value = false
    currentSrc.value = src
  }
}, {immediate: true, deep: true})
</script>

<template>
  <a-button
    class="cover"
    :disabled="!button || disabled"
    :type="dashed ? 'dashed' : 'default'"
    :style="{
      boxShadow: onHover() ? hoverBoxShadow() : 'unset',
      borderWidth: button ? '1px' : 0,
      borderRadius: `${borderRadius}px`
    }"
    @mouseover="currentIsHover = true" @mouseout="currentIsHover = false"
  >
    <span v-if="ranking"
      :class="{
        'cover-ranking': true,
        'cover-ranking-1': ranking == 1,
        'cover-ranking-2': ranking == 2,
        'cover-ranking-3': ranking == 3,
      }"
    >{{ ranking }}{{ !button }}</span>
    <span class="cover-picture" :style="{ paddingBottom: `calc(100% * ${ scale })` }">
      <a-image
        v-if="currentSrc && !currentError"
        :alt="alt"
        :src="currentSrc"
        :preview="onPreview()"
        :style="{ objectFit }"
        @error="currentError = true"
      >
        <template #placeholder>
          <span class="img-placeholder">
            <slot name="default">
              <a-spin :spinning="true">
                <div class="img-placeholder-default"></div>
              </a-spin>
            </slot>
          </span>
        </template>
        <template #previewMask>
          <slot name="previewMask" :setPreviewVisible="(val: boolean) => currentPreviewVisible = val">
            <span class="preview-btn" @click="currentPreviewVisible = true"><eye-outlined/> 预览</span>
          </slot>
        </template>
      </a-image>
      <a-image v-if="!currentSrc || currentError" :preview="onPreview(true)" :style="{ objectFit }">
        <template #placeholder>
          <span class="img-not-found">
            <slot name="404">
              <div class="img-not-found-default"></div>
            </slot>
          </span>
        </template>
        <template #previewMask>
          <slot name="previewMask" :setPreviewVisible="(val: boolean) => currentPreviewVisible = val">
            <span class="preview-btn" @click="currentPreviewVisible = true"><eye-outlined/> 预览</span>
          </slot>
        </template>
      </a-image>
    </span>
    <div v-if="score" class="cover-score">{{ score }}</div>
  </a-button>
</template>

<style lang="less" scoped>
:deep(img:not([src])) {
  opacity: 0;
  visibility: hidden;
}
.cover {
  width: 100%;
  height: unset;
  padding: 0;
  position: relative;
  display: block;
  cursor: pointer;
  overflow: hidden;
  .cover-picture {
    width: 100%;
    display: block;
    position: relative;
    :deep(.ant-image) {
      display: block;
      position: static;
    }
    :deep(img) {
      position: absolute;
      top: 0;
      right: 0;
      width: 100%;
      height: 100% !important;
      font-size: 0;
    }
    .img-placeholder {
      position: absolute;
      top: 0;
      right: 0;
      width: 100%;
      height: 100%;
      .img-placeholder-default {
        position: absolute;
        left: 0;
        top: 0;
        background: #6e6b6b;
        height: 100%;
        width: 100%;
      }
    }
    .img-not-found {
      position: absolute;
      top: 0;
      right: 0;
      width: 100%;
      height: 100%;
      .img-not-found-default::before {
        content: '404';
        color: #aaaaaa;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 30px;
        font-weight: 700;
        text-align: center;
        position: absolute;
        left: 0;
        top: 0;
        height: 100%;
        width: 100%;
      }
    }
    .preview-btn {
      color: rgba(255, 255, 255, 0.65);
      transition: 0.3s;
    }
    .preview-btn:hover {
      color: rgba(255, 255, 255, 0.85);
    }
  }
  .cover-score {
    position: absolute;
    right: 0;
    bottom: 0;
    color: #fff;
    font-size: 18px;
    text-indent: 9px;
    text-shadow: 1px 1px 0 rgba(0,0,0,.1);
    font-weight: 700;
    padding: 0 8px 2px 0;
    box-sizing: border-box;
    background: linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.5));
    width: 100%;
    height: 28px;
    text-align: right;
  }
  .cover-ranking {
    position: absolute;
    left: 0;
    top: 0;
    overflow: hidden;
    z-index: 1;
    color: #fff;
    font-size: 20px;
    width: 40px;
    height: 50px;
    text-indent: -9px;
    text-shadow: 1px 1px 0 rgba(0,0,0,.1);
    font-weight: 700;
  }
  .cover-ranking::after {
    content: '';
    position: absolute;
    left: -100%;
    top: -44%;
    z-index: -1;
    background: #9e9e9e;
    height: 150%;
    width: 150%;
    border-radius: 16px;
    transform: rotateZ(45deg);
  }
  .cover-ranking-1::after {
    background: #e50914;
  }
  .cover-ranking-2::after {
    background: #f73;
  }
  .cover-ranking-3::after {
    background: #ffa82e;
  }
}
</style>