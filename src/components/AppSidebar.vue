<template>
  <el-aside width="280px" class="app-sidebar">
    <div class="sidebar-header">
      <el-button type="primary" class="new-doc-button" @click="handleNewDocument">
        <el-icon>
          <Plus />
        </el-icon>
        <span>新建文档</span>
      </el-button>
    </div>

    <div class="sidebar-section">
      <h3 class="section-title">
        <el-icon>
          <folder />
        </el-icon>
        <span>分类管理</span>
        <el-button type="text" size="small" @click="handleCategoryManage" class="manage-button">
          管理
        </el-button>
      </h3>
      <el-tree v-model="currentCategory" :data="categoryTree" node-key="label" @node-click="handleCategoryClick"
        class="category-tree" />
    </div>

    <div class="sidebar-section">
      <h3 class="section-title">
        <el-icon>
          <document />
        </el-icon>
        <span>文档列表</span>
        <span class="doc-count">({{ filteredDocuments.length }})</span>
      </h3>
      <el-scrollbar class="document-list-container">
        <div class="document-list">
          <div v-for="doc in filteredDocuments" :key="doc.id" class="document-item"
            @click="handleDocumentClick(doc.id)">
            <div class="doc-content">
              <div class="doc-prefix">
                <el-icon>
                  <document />
                </el-icon>
              </div>
              <div class="doc-info">
                <div class="doc-title">{{ doc.title }}</div>
                <div class="doc-meta">
                  <span class="doc-category">{{ doc.category }}</span>
                  <span class="doc-date">{{ formatDate(doc.updatedAt) }}</span>
                </div>
              </div>
              <div class="doc-suffix">
                <el-dropdown>
                  <el-button type="text" size="small">
                    <el-icon>
                      <More />
                    </el-icon>
                  </el-button>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item @click="handleEditDocument(doc.id)">
                        <el-icon>
                          <Edit />
                        </el-icon>
                        <span>编辑</span>
                      </el-dropdown-item>
                      <el-dropdown-item @click="handlePreviewDocument(doc.id)">
                        <el-icon>
                          <View />
                        </el-icon>
                        <span>预览</span>
                      </el-dropdown-item>
                      <el-dropdown-item @click="handleDeleteDocument(doc.id)" confirm="确定要删除这篇文档吗？">
                        <el-icon>
                          <Delete />
                        </el-icon>
                        <span>删除</span>
                      </el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </div>
            </div>
          </div>
        </div>
        <div v-if="filteredDocuments.length === 0" class="empty-docs">
          <el-icon class="empty-icon">
            <Document />
          </el-icon>
          <p>暂无文档</p>
          <el-button type="primary" size="small" @click="handleNewDocument">
            创建新文档
          </el-button>
        </div>
      </el-scrollbar>
    </div>
  </el-aside>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useDocumentStore } from '../store'
import dayjs from 'dayjs'

const router = useRouter()
const store = useDocumentStore()
const currentCategory = ref('')

// 格式化日期
const formatDate = (dateStr) => {
  return dayjs(dateStr).format('YYYY-MM-DD HH:mm')
}

// 生成分类树
const categoryTree = computed(() => {
  return store.categories.map(category => ({
    label: category,
    children: []
  }))
})

// 过滤文档列表
const filteredDocuments = computed(() => {
  if (!currentCategory.value) {
    return store.documents
  }
  return store.documents.filter(doc => doc.category === currentCategory.value)
})

// 处理新建文档
const handleNewDocument = () => {
  router.push('/edit')
}

// 处理分类管理
const handleCategoryManage = () => {
  // 这里可以打开分类管理对话框
  console.log('分类管理')
}

// 处理分类点击
const handleCategoryClick = (data) => {
  currentCategory.value = data.label
}

// 处理文档点击
const handleDocumentClick = (id) => {
  router.push(`/preview/${id}`)
}

// 处理编辑文档
const handleEditDocument = (id) => {
  router.push(`/edit/${id}`)
}

// 处理预览文档
const handlePreviewDocument = (id) => {
  router.push(`/preview/${id}`)
}

// 处理删除文档
const handleDeleteDocument = (id) => {
  if (confirm('确定要删除这篇文档吗？')) {
    store.deleteDocument(id)
  }
}

// 初始化
onMounted(() => {
  // 可以在这里加载初始数据
})
</script>

<style scoped>
.app-sidebar {
  background-color: #f5f7fa;
  border-right: 1px solid #e0e0e0;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 20px;
}

.sidebar-header {
  margin-bottom: 20px;
}

.new-doc-button {
  width: 100%;
  justify-content: center;
}

.sidebar-section {
  margin-bottom: 30px;
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 10px;
  color: #303133;
}

.section-title span {
  margin-left: 5px;
}

.manage-button {
  font-size: 12px;
  color: #606266;
}

.category-tree {
  margin-bottom: 20px;
}

.document-list-container {
  height: 400px;
}

.document-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.document-item {
  padding: 12px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
  background-color: #fff;
  border: 1px solid #e0e0e0;
}

.document-item:hover {
  background-color: #ecf5ff;
  border-color: #c6e2ff;
}

.doc-content {
  display: flex;
  align-items: flex-start;
}

.doc-prefix {
  margin-right: 12px;
  color: #409eff;
}

.doc-info {
  flex: 1;
  margin-right: 12px;
}

.doc-suffix {
  display: flex;
  align-items: flex-start;
}

.doc-title {
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 4px;
  color: #303133;
}

.doc-meta {
  font-size: 12px;
  color: #909399;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.doc-category {
  background-color: #ecf5ff;
  color: #409eff;
  padding: 0 8px;
  border-radius: 10px;
  font-size: 11px;
}

.doc-count {
  font-size: 12px;
  color: #909399;
  font-weight: normal;
}

.empty-docs {
  text-align: center;
  padding: 40px 0;
  color: #909399;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 10px;
  opacity: 0.5;
}

.empty-docs p {
  margin-bottom: 20px;
}
</style>