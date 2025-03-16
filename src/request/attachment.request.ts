import request from "@/request/request";

export default {

    /**
     * 分页查询
     * @param pageNo    页码
     * @param pageSize  页大小
     * @param query     查询参数
     */
    page<T = any>(pageNo: number, pageSize: number, query?: any): Promise<T> {
        return request.post<T>({url: 'console/attachment/page', data: { pageNo, pageSize, ...query }})
    },

    /**
     * 查询所有文件夹
     */
    allDirectory<T = any>(): Promise<T> {
        return request.post<T>({url: 'console/attachment/all_directory'})
    },

    /**
     * 将附件移入回收站
     * @param ids   附件ID
     */
    recycle<T = any>(ids: string[]): Promise<T> {
        return request.post<T>({url: `console/attachment/recycle`, data: ids})
    },

    /**
     * 将附件彻底删除
     * @param ids   附件ID
     */
    delete<T = any>(ids: string[]): Promise<T> {
        return request.post<T>({url: `console/attachment/delete`, data: ids})
    },

    /**
     * 将附件移出回收站
     * @param id    附件ID
     */
    recover<T = any>(id: string): Promise<T> {
        return request.post<T>({url: `console/attachment/recover/${id}`})
    },

    /**
     * 重命名
     * @param id    附件ID
     * @param name      文件夹名称
     */
    rename<T = any>(id: string, name: string): Promise<T> {
        return request.post<T>({url: `console/attachment/rename`, data: { id, name }})
    },

    /**
     * 移动附件
     * @param ids   附件ID
     * @param parentId  将要移动到的文件夹ID
     */
    move<T = any>(ids: string[], parentId: string): Promise<T> {
        return request.post<T>({url: `console/attachment/move`, data: { ids, parentId }})
    },

    /**
     * 新建文件夹
     * @param parentId  父级ID
     * @param name      文件夹名称
     */
    createDirectory<T = any>(parentId: string, name: string): Promise<T> {
        return request.post<T>({url: `console/attachment/create_directory`, data: { parentId, name }})
    },
}