<template>
  <div class="home-view">
    <AppSidebar />
    <el-main class="main-content">
      <div class="welcome-section">
        <el-card class="welcome-card">
          <template #header>
            <div class="card-header">
              <el-icon>
                <House />
              </el-icon>
              <span>欢迎使用个人知识库</span>
            </div>
          </template>
          <div class="welcome-content">
            <p>个人知识库是一个用于整理和管理个人知识的工具，支持 Markdown 格式的文档编辑和预览。</p>
            <h3>功能特点</h3>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-card shadow="hover" class="feature-card">
                  <div class="feature-icon">
                    <el-icon>
                      <Document />
                    </el-icon>
                  </div>
                  <h4>Markdown 编辑</h4>
                  <p>使用 Markdown 语法编辑文档，支持实时预览</p>
                </el-card>
              </el-col>
              <el-col :span="8">
                <el-card shadow="hover" class="feature-card">
                  <div class="feature-icon">
                    <el-icon>
                      <Folder />
                    </el-icon>
                  </div>
                  <h4>分类管理</h4>
                  <p>创建和管理文档分类，更好地组织你的知识</p>
                </el-card>
              </el-col>
              <el-col :span="8">
                <el-card shadow="hover" class="feature-card">
                  <div class="feature-icon">
                    <el-icon>
                      <Search />
                    </el-icon>
                  </div>
                  <h4>全文搜索</h4>
                  <p>快速搜索文档内容，找到你需要的信息</p>
                </el-card>
              </el-col>
              <el-col :span="8">
                <el-card shadow="hover" class="feature-card">
                  <div class="feature-icon">
                    <el-icon>
                      <Download />
                    </el-icon>
                  </div>
                  <h4>数据备份</h4>
                  <p>导出和导入数据，确保你的知识安全</p>
                </el-card>
              </el-col>
              <el-col :span="8">
                <el-card shadow="hover" class="feature-card">
                  <div class="feature-icon">
                    <el-icon>
                      <Monitor />
                    </el-icon>
                  </div>
                  <h4>响应式设计</h4>
                  <p>适配不同设备，随时随地访问你的知识库</p>
                </el-card>
              </el-col>
              <el-col :span="8">
                <el-card shadow="hover" class="feature-card">
                  <div class="feature-icon">
                    <el-icon>
                      <Star />
                    </el-icon>
                  </div>
                  <h4>标签系统</h4>
                  <p>为文档添加标签，更灵活地组织和查找内容</p>
                </el-card>
              </el-col>
            </el-row>
            <div class="action-section">
              <el-button type="primary" size="large" @click="handleNewDocument">
                <el-icon>
                  <Plus />
                </el-icon>
                <span>开始创建文档</span>
              </el-button>
            </div>
          </div>
        </el-card>
      </div>

      <div class="recent-section" v-if="recentDocuments.length > 0">
        <h3>最近更新的文档</h3>
        <el-scrollbar>
          <div class="recent-doc-list">
            <el-card v-for="doc in recentDocuments" :key="doc.id" class="recent-doc-item"
              @click="handleDocumentClick(doc.id)">
              <div class="recent-doc-header">
                <div class="recent-doc-info">
                  <div class="recent-doc-title">
                    <el-icon>
                      <Document />
                    </el-icon>
                    <span>{{ doc.title }}</span>
                  </div>
                  <div class="recent-doc-meta">
                    <span class="recent-doc-category">{{ doc.category }}</span>
                    <span class="recent-doc-date">{{ formatDate(doc.updatedAt) }}</span>
                  </div>
                </div>
                <el-button-group>
                  <el-button type="primary" size="small" @click.stop="handleEditDocument(doc.id)">
                    编辑
                  </el-button>
                  <el-button type="default" size="small" @click.stop="handlePreviewDocument(doc.id)">
                    预览
                  </el-button>
                </el-button-group>
              </div>
              <div class="recent-doc-preview">{{ getPreview(doc.content) }}</div>
            </el-card>
          </div>
        </el-scrollbar>
      </div>
    </el-main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AppSidebar from '../components/AppSidebar.vue'
import { useDocumentStore } from '../store'
import dayjs from 'dayjs'

const router = useRouter()
const store = useDocumentStore()

// 获取最近更新的文档
const recentDocuments = computed(() => {
  return [...store.documents]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 5)
})

// 格式化日期
const formatDate = (dateStr) => {
  return dayjs(dateStr).format('YYYY-MM-DD HH:mm')
}

// 获取文档预览
const getPreview = (content) => {
  // 移除 Markdown 标记，获取纯文本预览
  const plainText = content
    .replace(/#{1,6}\s+/g, '') // 移除标题
    .replace(/\*\*|\*/g, '') // 移除粗体和斜体
    .replace(/`{1,3}[\s\S]*?`{1,3}/g, '') // 移除代码块和行内代码
    .replace(/>\s+/g, '') // 移除引用
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // 移除链接，保留文本
    .replace(/!\[([^\]]+)\]\([^)]+\)/g, '$1') // 移除图片，保留描述
    .replace(/^-\s+|^\d+\.\s+/gm, '') // 移除列表标记
    .trim()

  return plainText.length > 100 ? plainText.substring(0, 100) + '...' : plainText
}

// 处理新建文档
const handleNewDocument = () => {
  router.push('/edit')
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

// 初始化
onMounted(() => {
  // 可以在这里加载初始数据
})
</script>

<style scoped>
.home-view {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background-color: #f5f7fa;
}

.welcome-section {
  margin-bottom: 40px;
}

.welcome-card {
  max-width: 100%;
}

.card-header {
  display: flex;
  align-items: center;
  font-size: 18px;
  font-weight: bold;
  color: #303133;
}

.card-header span {
  margin-left: 8px;
}

.welcome-content {
  padding: 20px 0;
}

.welcome-content p {
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 20px;
  color: #606266;
}

.welcome-content h3 {
  font-size: 18px;
  font-weight: bold;
  margin: 30px 0 20px 0;
  color: #303133;
}

.feature-card {
  height: 100%;
  transition: all 0.3s;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1) !important;
}

.feature-icon {
  font-size: 32px;
  color: #409eff;
  margin-bottom: 16px;
}

.feature-card h4 {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 8px;
  color: #303133;
}

.feature-card p {
  font-size: 14px;
  line-height: 1.4;
  color: #606266;
  margin: 0;
}

.action-section {
  margin-top: 40px;
  text-align: center;
}

.recent-section {
  margin-top: 40px;
}

.recent-section h3 {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 16px;
  color: #303133;
}

.recent-doc-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.recent-doc-item {
  cursor: pointer;
  transition: all 0.3s;
}

.recent-doc-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1) !important;
}

.recent-doc-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.recent-doc-info {
  flex: 1;
  margin-right: 16px;
}

.recent-doc-title {
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 8px;
  color: #303133;
  display: flex;
  align-items: center;
}

.recent-doc-title el-icon {
  margin-right: 8px;
}

.recent-doc-meta {
  font-size: 12px;
  color: #909399;
  margin-bottom: 8px;
  display: flex;
  gap: 16px;
}

.recent-doc-category {
  background-color: #ecf5ff;
  color: #409eff;
  padding: 0 8px;
  border-radius: 10px;
  font-size: 11px;
}

.recent-doc-preview {
  font-size: 14px;
  color: #606266;
  line-height: 1.4;
  margin-top: 8px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .home-view {
    flex-direction: column;
  }

  .main-content {
    padding: 10px;
  }

  .feature-card {
    margin-bottom: 20px;
  }
}
</style>