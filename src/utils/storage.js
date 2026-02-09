import localforage from 'localforage'

// 配置 localforage
localforage.config({
  name: 'knowledge-base',
  storeName: 'documents',
  description: '个人知识库本地存储'
})

/**
 * 保存数据到本地存储
 * @param {string} key - 存储键名
 * @param {any} data - 存储数据
 * @returns {Promise<boolean>} 操作结果
 */
export const saveData = async (key, data) => {
  try {
    // 小型数据使用 localStorage
    if (JSON.stringify(data).length < 1024 * 1024) { // 小于 1MB
      localStorage.setItem(key, JSON.stringify(data))
    } else {
      // 大型数据使用 IndexedDB
      await localforage.setItem(key, data)
    }
    return true
  } catch (error) {
    console.error('保存数据失败:', error)
    return false
  }
}

/**
 * 从本地存储获取数据
 * @param {string} key - 存储键名
 * @returns {Promise<any>} 存储的数据
 */
export const getData = async (key) => {
  try {
    // 先尝试从 localStorage 获取
    const localStorageData = localStorage.getItem(key)
    if (localStorageData !== null) {
      return JSON.parse(localStorageData)
    }
    
    // 再尝试从 IndexedDB 获取
    return await localforage.getItem(key)
  } catch (error) {
    console.error('获取数据失败:', error)
    return null
  }
}

/**
 * 从本地存储删除数据
 * @param {string} key - 存储键名
 * @returns {Promise<boolean>} 操作结果
 */
export const removeData = async (key) => {
  try {
    // 从 localStorage 删除
    localStorage.removeItem(key)
    
    // 从 IndexedDB 删除
    await localforage.removeItem(key)
    
    return true
  } catch (error) {
    console.error('删除数据失败:', error)
    return false
  }
}

/**
 * 清除所有本地存储数据
 * @returns {Promise<boolean>} 操作结果
 */
export const clearAllData = async () => {
  try {
    // 清除 localStorage
    localStorage.clear()
    
    // 清除 IndexedDB
    await localforage.clear()
    
    return true
  } catch (error) {
    console.error('清除数据失败:', error)
    return false
  }
}

/**
 * 导出所有数据为 JSON 文件
 * @param {Object} data - 要导出的数据
 * @param {string} filename - 文件名
 */
export const exportToJsonFile = (data, filename = 'knowledge-base-backup.json') => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * 从 JSON 文件导入数据
 * @returns {Promise<Object>} 导入的数据
 */
export const importFromJsonFile = () => {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    
    input.onchange = (e) => {
      const file = e.target.files[0]
      if (!file) {
        reject(new Error('未选择文件'))
        return
      }
      
      const reader = new FileReader()
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result)
          resolve(data)
        } catch (error) {
          reject(new Error('文件格式错误'))
        }
      }
      
      reader.onerror = () => {
        reject(new Error('文件读取失败'))
      }
      
      reader.readAsText(file)
    }
    
    input.click()
  })
}