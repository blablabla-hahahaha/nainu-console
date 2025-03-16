import { defineStore } from 'pinia'

export const useSystemStore = defineStore('useSystemStore', {
  state: () => ({
    dark: true,
    loading: false,
    loadingTip: '',
    isMobile: window.innerWidth <= 768,
  }),
  actions: {
    /**
     * 切换黑暗模式
     */
    toggleDark () {
      this.dark = !this.dark
    },

    /**
     * 设置全局 Loading
     * @param loading       是否 Loading
     * @param loadingTip    Loading Tip
     */
    setLoading (loading: boolean, loadingTip?: string) {
      this.loading = loading
      this.loadingTip = loadingTip || ''
    },

    /**
     * 切换 Mobile 模式
     * @param isMobile
     */
    toggleMobile(isMobile: boolean) {
      this.isMobile = isMobile
    }
  }
})