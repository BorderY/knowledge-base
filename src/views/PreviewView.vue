<template>
  <div class="preview-view">
    <el-main class="preview-content">
      <div class="preview-header">
        <h2>{{ doc?.title || '文档预览' }}</h2>
        <el-button-group>
          <el-button type="primary" @click="handleEdit">
            <el-icon>
              <Edit />
            </el-icon>
            <span>编辑</span>
          </el-button>
          <el-button @click="handleBack">
            <el-icon>
              <ArrowLeft />
            </el-icon>
            <span>返回</span>
          </el-button>
        </el-button-group>
      </div>

      <div v-if="doc" class="doc-preview">
        <MarkdownPreview :title="doc.title" :content="doc.content" :category="doc.category" :tags="doc.tags"
          :updated-at="doc.updatedAt" :show-toc="true" />
      </div>

      <div v-else class="doc-not-found">
        <el-empty description="
            <span>文档不存在或已被删除</span>
          ">
          <el-button type="primary" @click="handleBack">
            <el-icon>
              <ArrowLeft />
            </el-icon>
            <span>返回首页</span>
          </el-button>
        </el-empty>
      </div>
    </el-main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import MarkdownPreview from '../components/MarkdownPreview.vue'
import { useDocumentStore } from '../store'

const router = useRouter()
const route = useRoute()
const store = useDocumentStore()

const docId = computed(() => route.params.id)
const doc = ref(null)

// 加载文档
const loadDocument = () => {
  const document = store.getDocument(docId.value)
  if (document) {
    doc.value = document
  } else {
    doc.value = null
  }
}

// 处理编辑
const handleEdit = () => {
  if (doc.value) {
    router.push(`/edit/${doc.value.id}`)
  }
}

// 处理返回
const handleBack = () => {
  router.push('/')
}

// 初始化
onMounted(() => {
  loadDocument()
})
</script>

<style scoped>
.preview-view {
  height: 100vh;
  overflow: hidden;
}

.preview-content {
  height: 100%;
  overflow-y: auto;
  padding: 20px;
  background-color: #f5f7fa;
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e0e0e0;
}

.preview-header h2 {
  margin: 0;
  font-size: 24px;
  font-weight: bold;
  color: #303133;
}

.doc-preview {
  background-color: #fff;
  padding: 30px;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.doc-not-found {
  margin-top: 100px;
  text-align: center;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .preview-content {
    padding: 10px;
  }

  .preview-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .doc-preview {
    padding: 16px;
  }

  .doc-not-found {
    margin-top: 50px;
  }
}
</style>