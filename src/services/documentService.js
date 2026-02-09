import { useDocumentStore } from '../store'
import { v4 as uuidv4 } from 'uuid'

/**
 * 文档服务类
 * 提供文档的 CRUD 操作和业务逻辑处理
 */
export class DocumentService {
  constructor() {
    this.store = useDocumentStore()
  }

  /**
   * 创建新文档
   * @param {string} title - 文档标题
   * @param {string} content - 文档内容
   * @param {string} category - 文档分类
   * @param {Array} tags - 文档标签
   * @returns {Object} 新创建的文档对象
   */
  createDocument(title, content, category, tags) {
    return this.store.createDocument(title, content, category, tags)
  }

  /**
   * 更新文档
   * @param {string} id - 文档 ID
   * @param {Object} updates - 更新内容
   * @returns {Object} 更新后的文档对象
   */
  updateDocument(id, updates) {
    return this.store.updateDocument(id, updates)
  }

  /**
   * 删除文档
   * @param {string} id - 文档 ID
   * @returns {boolean} 操作结果
   */
  deleteDocument(id) {
    return this.store.deleteDocument(id)
  }

  /**
   * 获取单个文档
   * @param {string} id - 文档 ID
   * @returns {Object} 文档对象
   */
  getDocument(id) {
    return this.store.getDocument(id)
  }

  /**
   * 获取文档列表
   * @param {Object} filters - 过滤条件
   * @returns {Array} 文档列表
   */
  getDocuments(filters) {
    return this.store.getDocuments(filters)
  }

  /**
   * 创建分类
   * @param {string} name - 分类名称
   * @returns {boolean} 操作结果
   */
  createCategory(name) {
    return this.store.createCategory(name)
  }

  /**
   * 删除分类
   * @param {string} name - 分类名称
   * @returns {boolean} 操作结果
   */
  deleteCategory(name) {
    return this.store.deleteCategory(name)
  }

  /**
   * 获取所有分类
   * @returns {Array} 分类列表
   */
  getCategories() {
    return this.store.categories
  }

  /**
   * 导出所有数据
   * @returns {Object} 导出的数据
   */
  exportData() {
    return this.store.exportData()
  }

  /**
   * 导入数据
   * @param {Object} data - 导入的数据
   * @returns {boolean} 操作结果
   */
  importData(data) {
    return this.store.importData(data)
  }

  /**
   * 搜索文档
   * @param {string} query - 搜索关键词
   * @returns {Array} 搜索结果
   */
  searchDocuments(query) {
    return this.store.getDocuments({ search: query })
  }

  /**
   * 按分类筛选文档
   * @param {string} category - 分类名称
   * @returns {Array} 筛选后的文档列表
   */
  filterByCategory(category) {
    return this.store.getDocuments({ category })
  }

  /**
   * 按标签筛选文档
   * @param {string} tag - 标签名称
   * @returns {Array} 筛选后的文档列表
   */
  filterByTag(tag) {
    return this.store.getDocuments({ tag })
  }

  /**
   * 获取所有标签
   * @returns {Array} 标签列表
   */
  getAllTags() {
    const tags = new Set()
    this.store.documents.forEach(doc => {
      doc.tags.forEach(tag => tags.add(tag))
    })
    return Array.from(tags)
  }
}

// 导出单例实例
export const documentService = new DocumentService()