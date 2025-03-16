import { defineStore } from 'pinia'

type SubscribeSelectedEvent = (selectedRowKeys: any[], selectedRows: any[]) => Promise<void>

export const useAttachmentStore = defineStore('useAttachmentStore', {
  state: (): {
    attachmentModal: boolean,
    subscribeSelectedEvent?: SubscribeSelectedEvent
  } => ({
    attachmentModal: false
  }),
  actions: {
    /**
     * 设置全局附件管理器
     * @param open                    是否打开附件管理器
     * @param subscribeSelectedEvent  订阅附件管理器选择事件
     */
    setAttachmentModal (open: boolean, subscribeSelectedEvent?: SubscribeSelectedEvent) {
      this.attachmentModal = open
      if (open) {
        this.subscribeSelectedEvent = subscribeSelectedEvent
      }
    },
    /**
     * 发布附件选择事件
     * @param selectedRowKeys
     * @param selectedRows
     */
    async publishSelectedEvent (selectedRowKeys: any[], selectedRows: any[]) {
      if (this.subscribeSelectedEvent) {
        await this.subscribeSelectedEvent(selectedRowKeys, selectedRows)
      }
    }
  }
})