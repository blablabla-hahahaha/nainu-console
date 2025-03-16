/**
 * 保留小数点，精确计算，不四舍五入
 * @param num               数字
 * @param fractionDigits    保留位数
 */
export const toFixed = (num: number = 0, fractionDigits: number) =>  {
    const numStr = num.toString()
    const decimalIndex = numStr.indexOf('.');

    if (decimalIndex === -1) {
        return numStr
    }

    return numStr.slice(0, decimalIndex + fractionDigits + 1)
}

/**
 * 获取携带单位的数字
 * @param num
 */
export const getNumWithUnit = (num: number = 0) => {
    if (num >= 100000000) {
        return `${toFixed(num / 100000000, 1)} 亿`
    }
    if (num >= 10000) {
        return `${toFixed(num / 10000, 1)} 万`
    }
    return num;
}

/**
 * 随机获取数组中的某个元素
 * @param arr
 */
export const getByRandom = (arr: any[]) => {
    const random = Math.floor(Math.random() * arr.length);
    return arr[random];
}

/**
 * 获取文件大小
 * @param size  字节数
 */
export const getSizeOfFile = (size?: number) => {
    if (!size) {
        return '-'
    }
    if (size > (1024 * 1024 * 1024)) {
        return `${toFixed(size / 1024 / 1024 / 1024, 2)}GB`
    }
    if (size > (1024 * 1024)) {
        return `${toFixed(size / 1024 / 1024, 2)}MB`
    }
    if (size > 1024) {
        return `${toFixed(size / 1024, 2)}KB`
    }
    return `${size}B`
}

export default {
    getNumWithUnit
}