import { defineStore } from 'pinia'

export const useThemeStore = defineStore('useThemeStore', {
  state: () => ({
    dark: true,
    isMobile: window.innerWidth <= 768,
  }),
  actions: {
    toggleDark () {
      this.dark = !this.dark
    },
    toggleMobile(isMobile: boolean) {
      this.isMobile = isMobile
    }
  }
})