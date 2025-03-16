<script setup lang="ts">
import { h, watch, ref } from 'vue'
import { storeToRefs } from "pinia";
import { useRouter } from 'vue-router'
import { getIcon } from '@/core/icons'
import { useSystemStore } from "@/stores/system";
import { type ItemType, theme } from 'ant-design-vue';
import { MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons-vue';
import Logo from '@/assets/logo.svg'

const { useToken } = theme;
const { token } = useToken();

const collapsed = defineModel("collapsed", { type: Boolean, default: false })
const selectedKeys = ref<any>(['/home'])
const openKeys = ref<any>([])

const themeStore = useSystemStore()
const { isMobile, dark } = storeToRefs(themeStore)

const router = useRouter();

/**
 * 获取菜单树
 */
const getMenuTree = () => {
  const childrenRoute = router.getRoutes().find((route) => route.path === "/");
  return !childrenRoute ? undefined : childrenRoute.children
}

/**
 * 获取图标组件
 * @param icon
 */
const getIconComponent = (icon: string) => {
  const iconComponent = getIcon(icon);
  if (iconComponent) {
    return h(iconComponent, { style: 'font-size: 16px' })
  }
  return h('span', { class: `iconfont ${icon}`, style: 'font-size:16px' })
}

/**
 * 将 RouteRecord 转换为 ItemType
 * @param routes
 */
const getItems = (routes: any[] | undefined): ItemType[] | undefined => {
  if (!routes) {
    return undefined
  }
  const filteredRoutes = routes.filter(({meta: { hidden }}) => {
    return !hidden
  });
  if (!filteredRoutes || filteredRoutes.length === 0) {
    return undefined;
  }
  return filteredRoutes.map(({path, children, meta: { title, icon, type }}: any) => {
    return {
      key: path,
      label: title,
      type: type,
      children: getItems(children),
      icon:  getIconComponent(icon)
    }
  })
}

/**
 * 动态计算的菜单树
 */
const items = getItems(getMenuTree())

/**
 * 监听当前页面路径
 */
watch(
  router.currentRoute,
  () => {
    const matched = router.currentRoute.value.matched.concat();
    selectedKeys.value = matched.filter(r => r.name !== 'index').map(r => r.path);
    openKeys.value = matched.filter(r => r.path !== router.currentRoute.value.path).map(r => r.path);
  },
  {
    immediate: true,
  },
);
</script>

<template>
  <!-- PC 端侧边栏 -->
  <a-layout-sider
    :style="{ zIndex: 9, backgroundColor: token.colorBgLayout, borderRight: `1px solid ${token.colorFillSecondary}` }"
    :collapsed="isMobile || collapsed"
    :collapsed-width="isMobile ? 0 : 48"
    :zero-width-trigger-style="null"
  >
    <div style="min-height: 100vh; display:flex; flex-direction: column">
      <div @click="router.push({ name: 'Index' })">
        <a-menu
          :selectable="false"
          :mode="'inline'"
          :items="[{
            disabled: true,
            key: 'collapsed',
            label: 'Nainu Pro',
            icon: h('img', {
              src: Logo,
              width: 22
            })
          }]"
          :style="{ backgroundColor: token.colorBgLayout }"
          :class="{ logo: true, dark: dark, light: !dark }"
        />
      </div>
      <a-menu
        v-model:selectedKeys="selectedKeys"
        v-model:openKeys="openKeys"
        :mode="'inline'"
        :items="items"
        :style="{ backgroundColor: token.colorBgLayout }"
        style="border: unset; flex: 1 1 0; font-size:15px;"
        @click="({ key }: any) => router.push({ path: key })"
      />
      <a-menu
        :selectable="false"
        :mode="'inline'"
        :items="[{
          key: 'collapsed',
          icon: collapsed ? h(MenuUnfoldOutlined) : h(MenuFoldOutlined)
        }]"
        :style="{ backgroundColor: token.colorBgLayout }"
        style="border: unset; font-size:15px;"
        @click="collapsed = !collapsed"
      />
    </div>
  </a-layout-sider>
  <!-- 手机端侧边栏 -->
  <a-drawer
    :body-style="{ padding:0, backgroundColor: token.colorBgLayout }"
    :open="isMobile && !collapsed"
    :closable="false"
    placement="left"
    width="208"
    @close="collapsed = !collapsed"
  >
    <div @click="router.push({ name: 'Index' })">
      <a-menu
        :selectable="false"
        :mode="'inline'"
        :items="[{
          disabled: true,
          key: 'collapsed',
          label: 'Nainu Pro',
          icon: h('img', {
            src: Logo,
            width: 22
          })
        }]"
        :style="{ backgroundColor: token.colorBgLayout }"
        :class="{ logo: true, dark: dark, light: !dark }"
      />
    </div>
    <a-menu
      v-model:selectedKeys="selectedKeys"
      v-model:openKeys="openKeys"
      :mode="'inline'"
      :items="items"
      :style="{ backgroundColor: token.colorBgLayout }"
      style="border: unset; flex: 1 1 0; font-size:15px;"
      @click="({ key }: any) => router.push({ path: key })"
    />
  </a-drawer>
</template>

<style lang="less" scoped>
.logo {
  padding: 10px 0;
  font-weight: 600;
  font-size: 18px;
  border: unset !important;
  margin-left: -4px;
  :deep(.ant-menu-item) {
    cursor: pointer !important;
  }
}
.light {
  :deep(.ant-menu-item) {
    color: rgba(0, 0, 0, 0.88) !important;
  }
}
.dark {
  :deep(.ant-menu-item) {
    color: rgba(255, 255, 255, 0.85) !important;
  }
}

:deep(.ant-menu-item-icon) {
  font-size: 16px !important;
}
:deep(.ant-menu-item-divider) {
  margin: 10px 16px;
}
</style>


