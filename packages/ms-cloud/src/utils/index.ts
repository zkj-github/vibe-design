import { flatMapDeep, isArray, isNil, isString } from 'lodash-es';

/**
 * 将数据序列化并保存到sessionStorage中。
 * @param {string} key - 用于存储数据的键名。
 * @param {Record<string, any>} value - 要存储的数据值。可JSON化的对象
 */
export function setSessionItem(key: string, value: Record<string, any>) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(e);
  }
}

/**
 * 从sessionStorage中获取数据并反序列化。
 * @param {string} key - 获取数据时使用的键名。
 * @returns 解析后的JavaScript对象或原始值。
 */
export function getSessionItem(key: string) {
  try {
    const item = sessionStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (e) {
    console.error(e);
    return null;
  }
}

import type { NamePath } from 'antd/es/form/interface';
export function mergeNamePath(...namePathList: NamePath): NamePath {
  const toArrayDeep: any = (namePath?: NamePath) => {
    if (isNil(namePath)) return undefined;
    if (isString(namePath))
      return namePath
        .replace(/\[(.*?)\]/g, '.$1')
        .split(/\.|\,/)
        .map((str) => str.trim())
        .filter((item) => item !== '');
    if (isArray(namePath)) return flatMapDeep(namePath).map(toArrayDeep).flat();
    // 其他基础数据类型
    return [namePath];
  };
  const mergedNamePathList = namePathList
    .map((item: any) => toArrayDeep(item))
    .flat()
    .filter((item: any) => !isNil(item));

  if (mergedNamePathList.length === 0) {
    return undefined;
  }
  return mergedNamePathList;
}
