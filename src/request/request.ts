import { h } from 'vue'
import axios from "axios";
import type { AxiosRequestConfig, AxiosInstance } from "axios";
import { message as Message, notification as Notification } from 'ant-design-vue';
import type { VNode } from "vue";

/**
 * 处理 400 Bad Request
 * @param errors
 */
const handleBadRequest = ({ data, message }: any)  => {
    const childrenVNode: VNode[] = []

    for (const key of Object.keys(data)) {
        childrenVNode.push(h('p', {
            style: {
                marginBottom: '0'
            }
        }, data[key]))
    }
    Notification.warn({
        message: message,
        description: h('div', childrenVNode)
    })
}

class Request {

    private instance: AxiosInstance

    constructor(options: AxiosRequestConfig) {
        this.instance = axios.create(options)

        this.instance.interceptors.response.use(({ data: { data } }: any) => data,
            async (error) => {
                const { response, message } = error;
                const { data } = response || {}

                if (data && data.message) {
                    if (data.status === 400) {
                        // 请求参数不正确
                        handleBadRequest(data)
                    } else {
                        // 非预期错误
                        await Message.error(data.message)
                    }
                } else {
                    // 非预期异常
                    await Message.error(message)
                }
                return Promise.reject(error)
            }
        )
    }

    /**
     * 公共方法
     * @param options   请求参数
     */
    private fetchData<T>(options: AxiosRequestConfig): Promise<T> {
        return new Promise<T>((resolve, reject) => {
            this.instance.request<any, T>(options).then(res => {
                resolve(res)
            }).catch(err => {
                reject(err)
            })
        })
    }

    /**
     * GET
     * @param options   请求参数
     */
    get<T = any>(options: AxiosRequestConfig): Promise<T> {
        return this.fetchData<T>({ ...options, method: "GET" })
    }

    /**
     * POST
     * @param options   请求参数
     */
    post<T = any>(options: AxiosRequestConfig): Promise<T> {
        return this.fetchData<T>({ ...options, method: "POST" })
    }

    /**
     * DELETE
     * @param options   请求参数
     */
    delete<T = any>(options: AxiosRequestConfig): Promise<T> {
        return this.fetchData<T>({ ...options, method: "DELETE" })
    }
}

export const BASE_URL = 'http://127.0.0.1:8080'

export const download = (id: string) => {
    return `${BASE_URL}/file/${id}`
}

export const upload = (parentId: string) => {
    return `${BASE_URL}/console/attachment/upload/${parentId}`
}

export default new Request({
    baseURL: BASE_URL
})