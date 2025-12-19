import { useState, useEffect } from 'react'

/**
 * 本地存储自定义Hook
 * @param {string} key - 存储键名
 * @param {any} initialValue - 初始值
 * @returns {Array} 包含存储值、设置值函数和导出数据函数的数组
 */
const useLocalStorage = (key, initialValue) => {
  // 从本地存储加载初始值
  const loadFromStorage = () => {
    try {
      const storedValue = localStorage.getItem(key)
      return storedValue ? JSON.parse(storedValue) : initialValue
    } catch (error) {
      console.error('Error loading from localStorage:', error)
      return initialValue
    }
  }

  const [value, setValue] = useState(loadFromStorage)

  // 当值变化时保存到本地存储
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Error saving to localStorage:', error)
    }
  }, [key, value])

  // 导出数据为JSON文件
  const exportData = () => {
    try {
      const dataStr = JSON.stringify(value, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${key}_${new Date().toISOString().slice(0, 10)}.json`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
      return true
    } catch (error) {
      console.error('Error exporting data:', error)
      return false
    }
  }

  // 导入数据
  const importData = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (event) => {
        try {
          const importedData = JSON.parse(event.target.result)
          setValue(importedData)
          resolve(true)
        } catch (error) {
          console.error('Error importing data:', error)
          reject(error)
        }
      }
      reader.onerror = (error) => {
        console.error('Error reading file:', error)
        reject(error)
      }
      reader.readAsText(file)
    })
  }

  return [value, setValue, exportData, importData]
}

export default useLocalStorage