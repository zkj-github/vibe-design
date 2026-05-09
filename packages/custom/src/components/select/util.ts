// 辅助函数：安全地获取嵌套属性值
export function getFieldValue(obj: any, path: string): any {
  if (!obj || !path) return undefined;
  return path.split('.').reduce((current, key) => {
    return current != null && current[key] !== undefined ? current[key] : undefined;
  }, obj);
}
