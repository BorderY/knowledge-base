<template>
  <el-header height="60px" class="app-header">
    <div class="header-left">
      <el-button type="primary" @click="navigateHome" class="logo-button">
        <el-icon>
          <Document />
        </el-icon>
        <span class="logo-text">个人知识库</span>
      </el-button>
    </div>
    <div class="header-center">
      <el-input v-model="searchQuery" placeholder="搜索文档..." prefix-icon="Search" class="search-input"
        @keyup.enter="handleSearch" />
      <el-button type="primary" size="small" @click="handleSearch" class="search-button">
        搜索
      </el-button>
    </div>
    <div class="header-right">
      <el-dropdown>
        <el-button type="default">
          <el-icon>
            <Setting />
          </el-icon>
          <span>设置</span>
          <el-icon class="el-icon--right"><arrow-down /></el-icon>
        </el-button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="handleExport">
              <el-icon>
                <Download />
              </el-icon>
              <span>导出数据</span>
            </el-dropdown-item>
            <el-dropdown-item @click="handleImport">
              <el-icon>
                <Upload />
              </el-icon>
              <span>导入数据</span>
            </el-dropdown-item>
            <el-dropdown-item @click="handleClearData" confirm="确定要清除所有数据吗？">
              <el-icon>
                <Delete />
              </el-icon>
              <span>清除数据</span>
            </el-dropdown-item>
            <el-dropdown-item divided @click="handleAbout">
              <el-icon>
                <InfoFilled />
              </el-icon>
              <span>关于</span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </el-header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useDocumentStore } from '../store'
import { exportToJsonFile, importFromJsonFile, clearAllData } from '../utils/storage'

const router = useRouter()
const store = useDocumentStore()
const searchQuery = ref('')

// 导航到首页
const navigateHome = () => {
  router.push('/')
}

// 处理搜索
const handleSearch = () => {
  if (searchQuery.value.trim()) {
    // 这里可以跳转到搜索结果页面，或者在当前页面过滤
    console.log('搜索:', searchQuery.value)
  }
}

// 处理数据导出
const handleExport = () => {
  const data = store.exportData()
  exportToJsonFile(data)
}

// 处理数据导入
const handleImport = async () => {
  try {
    const data = await importFromJsonFile()
    store.importData(data)
    ElMessage.success('数据导入成功')
  } catch (error) {
    ElMessage.error('数据导入失败: ' + error.message)
  }
}

// 处理清除数据
const handleClearData = async () => {
  if (confirm('确定要清除所有数据吗？')) {
    await clearAllData()
    location.reload()
  }
}

// 处理关于
const handleAbout = () => {
  ElMessage.info('个人知识库 v1.0.0\n基于 Vue 3 + Element Plus 构建')
}
</script>

<style scoped>
.app-header {
  background-color: #fff;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header-left {
  display: flex;
  align-items: center;
}

.logo-button {
  display: flex;
  align-items: center;
  padding: 0 20px;
  font-weight: bold;
}

.logo-text {
  margin-left: 8px;
  font-size: 18px;
}

.header-center {
  flex: 1;
  max-width: 600px;
  margin: 0 40px;
  display: flex;
  align-items: center;
}

.search-input {
  flex: 1;
}

.search-button {
  margin-left: 10px;
}

.header-right {
  display: flex;
  align-items: center;
}
</style>