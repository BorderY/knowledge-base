import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { v4 as uuidv4 } from 'uuid'

// 模拟初始数据
const initialDocuments = [
  {
    id: '1',
    title: '欢迎使用个人知识库',
    content: '# 个人知识库\n\n这是你的个人知识库，用于整理和管理个人知识。\n\n## 功能特点\n\n- ✅ Markdown 文档编辑\n- ✅ 实时预览\n- ✅ 文档分类管理\n- ✅ 全文搜索\n- ✅ 数据备份与恢复\n\n## 开始使用\n\n1. 点击左侧边栏的"新建文档"按钮创建新文档\n2. 使用 Markdown 语法编辑文档内容\n3. 点击"保存"按钮保存文档\n4. 在左侧边栏查看和管理你的文档\n\n祝你使用愉快！',
    category: '默认分类',
    tags: ['指南', '入门'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
]

export const useDocumentStore = defineStore('document', () => {
  const documents = ref(JSON.parse(localStorage.getItem('documents') || JSON.stringify(initialDocuments)))
  const categories = ref(['默认分类'])
  const currentDocument = ref(null)

  // 保存文档到本地存储
  const saveToLocalStorage = () => {
    localStorage.setItem('documents', JSON.stringify(documents.value))
  }

  // 创建新文档
  const createDocument = (title, content, category, tags) => {
    const newDoc = {
      id: uuidv4(),
      title,
      content,
      category: category || '默认分类',
      tags: tags || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    documents.value.push(newDoc)
    saveToLocalStorage()
    return newDoc
  }

  // 更新文档
  const updateDocument = (id, updates) => {
    const index = documents.value.findIndex(doc => doc.id === id)
    if (index !== -1) {
      documents.value[index] = {
        ...documents.value[index],
        ...updates,
        updatedAt: new Date().toISOString()
      }
      saveToLocalStorage()
      return documents.value[index]
    }
    return null
  }

  // 删除文档
  const deleteDocument = (id) => {
    const index = documents.value.findIndex(doc => doc.id === id)
    if (index !== -1) {
      documents.value.splice(index, 1)
      saveToLocalStorage()
      return true
    }
    return false
  }

  // 获取单个文档
  const getDocument = (id) => {
    const doc = documents.value.find(doc => doc.id === id)
    currentDocument.value = doc
    return doc
  }

  // 获取文档列表（支持过滤）
  const getDocuments = (filters) => {
    if (!filters) return documents.value
    
    return documents.value.filter(doc => {
      if (filters.category && doc.category !== filters.category) return false
      if (filters.tag && !doc.tags.includes(filters.tag)) return false
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        return doc.title.toLowerCase().includes(searchLower) || 
               doc.content.toLowerCase().includes(searchLower)
      }
      return true
    })
  }

  // 创建分类
  const createCategory = (name) => {
    if (!categories.value.includes(name)) {
      categories.value.push(name)
      return true
    }
    return false
  }

  // 删除分类
  const deleteCategory = (name) => {
    if (name === '默认分类') return false
    const index = categories.value.findIndex(cat => cat === name)
    if (index !== -1) {
      categories.value.splice(index, 1)
      // 将该分类下的文档移到默认分类
      documents.value.forEach(doc => {
        if (doc.category === name) {
          doc.category = '默认分类'
        }
      })
      saveToLocalStorage()
      return true
    }
    return false
  }

  // 导出所有数据
  const exportData = () => {
    return {
      documents: documents.value,
      categories: categories.value,
      exportTime: new Date().toISOString()
    }
  }

  // 导入数据
  const importData = (data) => {
    if (data.documents) {
      documents.value = data.documents
      saveToLocalStorage()
    }
    if (data.categories) {
      categories.value = data.categories
    }
    return true
  }

  return {
    documents,
    categories,
    currentDocument,
    createDocument,
    updateDocument,
    deleteDocument,
    getDocument,
    getDocuments,
    createCategory,
    deleteCategory,
    exportData,
    importData
  }
})