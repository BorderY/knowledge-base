<template>
  <div class="markdown-preview-container">
    <div class="preview-header">
      <h2>{{ title }}</h2>
      <div class="doc-meta">
        <span class="doc-category">{{ category }}</span>
        <span class="doc-date">{{ formatDate(updatedAt) }}</span>
      </div>
      <div class="doc-tags" v-if="tags && tags.length > 0">
        <el-tag v-for="tag in tags" :key="tag" size="small" effect="light">
          {{ tag }}
        </el-tag>
      </div>
    </div>

    <div class="preview-content">
      <div class="toc-sidebar" v-if="showTOC && toc.length > 0">
        <div class="toc-header">
          <el-icon>
            <Menu />
          </el-icon>
          <span>目录</span>
        </div>
        <el-scrollbar class="toc-scrollbar">
          <ul class="toc-list">
            <li v-for="(item, index) in toc" :key="index" :class="['toc-item', 'level-' + item.level]"
              @click="scrollToHeading(item.id)">
              {{ item.text }}
            </li>
          </ul>
        </el-scrollbar>
      </div>

      <div class="content-main">
        <div class="markdown-content" v-html="renderedContent"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { parseMarkdown, generateTOC } from '../utils/markdown'
import dayjs from 'dayjs'

const props = defineProps({
  title: {
    type: String,
    default: '文档预览'
  },
  content: {
    type: String,
    default: ''
  },
  category: {
    type: String,
    default: ''
  },
  tags: {
    type: Array,
    default: () => []
  },
  updatedAt: {
    type: String,
    default: ''
  },
  showTOC: {
    type: Boolean,
    default: true
  }
})

const renderedContent = ref('')
const toc = ref([])

// 格式化日期
const formatDate = (dateStr) => {
  return dayjs(dateStr).format('YYYY-MM-DD HH:mm')
}

// 渲染 Markdown 内容
const renderContent = () => {
  renderedContent.value = parseMarkdown(props.content)
  toc.value = generateTOC(props.content)
}

// 滚动到指定标题
const scrollToHeading = (id) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

// 监听内容变化
watch(() => props.content, () => {
  renderContent()
}, { immediate: true })

// 初始化
onMounted(() => {
  renderContent()
})
</script>

<style scoped>
.markdown-preview-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.preview-header {
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e0e0e0;
}

.preview-header h2 {
  margin: 0 0 10px 0;
  font-size: 24px;
  font-weight: bold;
  color: #303133;
}

.doc-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 12px;
  font-size: 14px;
  color: #909399;
}

.doc-category {
  background-color: #ecf5ff;
  color: #409eff;
  padding: 0 8px;
  border-radius: 10px;
  font-size: 12px;
}

.doc-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.preview-content {
  flex: 1;
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 30px;
  overflow: hidden;
}

.toc-sidebar {
  background-color: #f5f7fa;
  border-radius: 4px;
  padding: 16px;
  height: fit-content;
  position: sticky;
  top: 20px;
  max-height: calc(100vh - 120px);
}

.toc-header {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
  font-size: 14px;
  font-weight: bold;
  color: #303133;
}

.toc-header span {
  margin-left: 8px;
}

.toc-scrollbar {
  max-height: 400px;
}

.toc-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.toc-item {
  padding: 6px 8px;
  margin-bottom: 4px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.toc-item:hover {
  background-color: #ecf5ff;
  color: #409eff;
}

.level-1 {
  padding-left: 0;
  font-weight: 500;
}

.level-2 {
  padding-left: 16px;
}

.level-3 {
  padding-left: 32px;
  font-size: 13px;
}

.level-4,
.level-5,
.level-6 {
  padding-left: 48px;
  font-size: 12px;
  color: #909399;
}

.content-main {
  flex: 1;
  overflow-y: auto;
}

.markdown-content {
  font-size: 16px;
  line-height: 1.8;
  color: #303133;
}

.markdown-content h1,
.markdown-content h2,
.markdown-content h3,
.markdown-content h4,
.markdown-content h5,
.markdown-content h6 {
  margin-top: 32px;
  margin-bottom: 16px;
  font-weight: 600;
  line-height: 1.25;
}

.markdown-content h1 {
  font-size: 2em;
  border-bottom: 1px solid #eaecef;
  padding-bottom: 0.3em;
}

.markdown-content h2 {
  font-size: 1.5em;
  border-bottom: 1px solid #eaecef;
  padding-bottom: 0.3em;
}

.markdown-content h3 {
  font-size: 1.25em;
}

.markdown-content h4 {
  font-size: 1em;
}

.markdown-content h5 {
  font-size: 0.875em;
}

.markdown-content h6 {
  font-size: 0.85em;
  color: #6a737d;
}

.markdown-content p {
  margin-top: 0;
  margin-bottom: 16px;
}

.markdown-content ul,
.markdown-content ol {
  margin-top: 0;
  margin-bottom: 16px;
  padding-left: 2em;
}

.markdown-content li {
  margin-top: 0.25em;
}

.markdown-content code {
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  padding: 0.2em 0.4em;
  margin: 0;
  font-size: 85%;
  background-color: rgba(27, 31, 35, 0.05);
  border-radius: 3px;
}

.markdown-content pre {
  margin-top: 0;
  margin-bottom: 16px;
  padding: 16px;
  overflow: auto;
  font-size: 85%;
  line-height: 1.45;
  background-color: #f6f8fa;
  border-radius: 3px;
}

.markdown-content pre code {
  display: inline;
  max-width: auto;
  padding: 0;
  margin: 0;
  overflow: visible;
  line-height: inherit;
  word-wrap: normal;
  background-color: transparent;
  border: 0;
}

.markdown-content blockquote {
  margin: 0;
  padding: 0 1em;
  color: #6a737d;
  border-left: 0.25em solid #dfe2e5;
}

.markdown-content table {
  display: block;
  width: 100%;
  overflow: auto;
  margin-top: 0;
  margin-bottom: 16px;
  border-spacing: 0;
  border-collapse: collapse;
}

.markdown-content table th {
  font-weight: 600;
  padding: 6px 13px;
  border: 1px solid #dfe2e5;
  background-color: #f6f8fa;
}

.markdown-content table td {
  padding: 6px 13px;
  border: 1px solid #dfe2e5;
}

.markdown-content table tr {
  background-color: #fff;
  border-top: 1px solid #c6cbd1;
}

.markdown-content table tr:nth-child(2n) {
  background-color: #f6f8fa;
}

.markdown-content img {
  max-width: 100%;
  box-sizing: content-box;
  background-color: #fff;
  border-radius: 4px;
  margin: 16px 0;
}

.markdown-content a {
  color: #0366d6;
  text-decoration: none;
}

.markdown-content a:hover {
  text-decoration: underline;
}

/* 代码高亮样式 */
.markdown-content pre code.hljs {
  display: block;
  overflow-x: auto;
  padding: 1em;
}

.markdown-content code.hljs {
  padding: 3px 5px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .preview-content {
    grid-template-columns: 1fr;
  }

  .toc-sidebar {
    display: none;
  }

  .markdown-content {
    font-size: 14px;
    line-height: 1.6;
  }
}
</style>