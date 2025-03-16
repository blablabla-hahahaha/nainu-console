import request from "@/request/request";

export default {

    /**
     * 保存文章
     * @param articleSaveModel 文章保存模型
     */
    save<T = any>(articleSaveModel: any): Promise<T> {
        return request.post<T>({url: 'console/article/save', data: articleSaveModel})
    },

    /**
     * 发布文章
     * @param articlePublishModel 文章发布模型
     */
    publish<T = any>(articlePublishModel: any): Promise<T> {
        return request.post<T>({url: 'console/article/publish', data: articlePublishModel})
    },

    /**
     * 设置文章
     * @param articleSettingModel 文章设置模型
     */
    setting<T = any>(articleSettingModel: any): Promise<T> {
        return request.post<T>({url: 'console/article/setting', data: articleSettingModel})
    },

    /**
     * 设置文章
     * @param id    文章ID
     */
    revokePublish<T = any>(id: string): Promise<T> {
        return request.post<T>({url: `console/article/revoke_publish/${id}`})
    },

    /**
     * 将文章移入回收站
     * @param id    文章ID
     */
    recycle<T = any>(id: string): Promise<T> {
        return request.post<T>({url: `console/article/recycle/${id}`})
    },

    /**
     * 将文章彻底删除
     * @param id    文章ID
     */
    delete<T = any>(id: string): Promise<T> {
        return request.post<T>({url: `console/article/delete/${id}`})
    },

    /**
     * 将文章移出回收站
     * @param id    文章ID
     */
    recover<T = any>(id: string): Promise<T> {
        return request.post<T>({url: `console/article/recover/${id}`})
    },

    /**
     * 分页查询
     * @param pageNo    页码
     * @param pageSize  页大小
     * @param query     查询参数
     */
    page<T = any>(pageNo: number, pageSize: number, query?: any): Promise<T> {
        return request.post<T>({url: 'console/article/page', data: { pageNo, pageSize, ...query }})
    },

    /**
     * 获取文章版本列表
     * @param id    文章id
     */
    version<T = any>(id?: string): Promise<T> {
        return request.post<T>({url: `console/article/version/${id}`})
    },

    /**
     * 查询文章正文
     * @param contentId 正文id
     */
    content<T = any>(contentId?: string): Promise<T> {
        return request.post<T>({url: `console/article/content/${contentId}`})
    },
}