<template>
  <div class="edit-view">
    <el-main class="edit-content">
      <div class="edit-header">
        <h2>{{ isEditing ? '编辑文档' : '新建文档' }}</h2>
        <el-button-group>
          <el-button type="primary" @click="handleSave">
            <el-icon>
              <Save />
            </el-icon>
            <span>保存</span>
          </el-button>
          <el-button @click="handleCancel">
            <el-icon>
              <Close />
            </el-icon>
            <span>取消</span>
          </el-button>
        </el-button-group>
      </div>

      <el-form :model="docForm" label-width="80px" class="doc-form">
        <el-form-item label="标题">
          <el-input v-model="docForm.title" placeholder="请输入文档标题" class="title-input" maxlength="100" show-word-limit />
        </el-form-item>

        <el-form-item label="分类">
          <el-select v-model="docForm.category" placeholder="请选择文档分类">
            <el-option v-for="category in categories" :key="category" :label="category" :value="category" />
          </el-select>
          <el-button type="text" size="small" @click="handleAddCategory" class="add-category-button">
            <el-icon>
              <Plus />
            </el-icon>
            <span>添加分类</span>
          </el-button>
        </el-form-item>

        <el-form-item label="标签">
          <el-tag v-for="tag in docForm.tags" :key="tag" closable @close="removeTag(tag)" class="tag-item">
            {{ tag }}
          </el-tag>
          <el-input v-model="tagInput" placeholder="输入标签后按回车添加" class="tag-input" @keyup.enter="addTag"
            :disabled="docForm.tags.length >= 10" />
          <div class="tag-hint" v-if="docForm.tags.length >= 10">
            最多添加 10 个标签
          </div>
        </el-form-item>

        <el-form-item label="内容">
          <MarkdownEditor v-model="docForm.content" />
        </el-form-item>
      </el-form>
    </el-main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import MarkdownEditor from '../components/MarkdownEditor.vue'
import { useDocumentStore } from '../store'

const router = useRouter()
const route = useRoute()
const store = useDocumentStore()

const docId = computed(() => route.params.id)
const isEditing = computed(() => !!docId.value)

const categories = computed(() => store.categories)
const tagInput = ref('')

const docForm = ref({
  title: '',
  content: '',
  category: '默认分类',
  tags: []
})

// 初始化表单数据
const initForm = () => {
  if (isEditing.value) {
    const doc = store.getDocument(docId.value)
    if (doc) {
      docForm.value = {
        title: doc.title,
        content: doc.content,
        category: doc.category,
        tags: [...doc.tags]
      }
    } else {
      // 文档不存在，重定向到首页
      router.push('/')
    }
  } else {
    // 新建文档，重置表单
    docForm.value = {
      title: '',
      content: '',
      category: '默认分类',
      tags: []
    }
  }
}

// 添加标签
const addTag = () => {
  const tag = tagInput.value.trim()
  if (tag && !docForm.value.tags.includes(tag) && docForm.value.tags.length < 10) {
    docForm.value.tags.push(tag)
    tagInput.value = ''
  }
}

// 移除标签
const removeTag = (tag) => {
  const index = docForm.value.tags.indexOf(tag)
  if (index !== -1) {
    docForm.value.tags.splice(index, 1)
  }
}

// 添加分类
const handleAddCategory = () => {
  const categoryName = prompt('请输入新分类名称：')
  if (categoryName && categoryName.trim()) {
    store.createCategory(categoryName.trim())
  }
}

// 保存文档
const handleSave = () => {
  if (!docForm.value.title.trim()) {
    ElMessage.error('请输入文档标题')
    return
  }

  if (!docForm.value.content.trim()) {
    ElMessage.error('请输入文档内容')
    return
  }

  if (isEditing.value) {
    // 更新现有文档
    store.updateDocument(docId.value, {
      title: docForm.value.title.trim(),
      content: docForm.value.content.trim(),
      category: docForm.value.category,
      tags: docForm.value.tags
    })
    ElMessage.success('文档更新成功')
  } else {
    // 创建新文档
    store.createDocument(
      docForm.value.title.trim(),
      docForm.value.content.trim(),
      docForm.value.category,
      docForm.value.tags
    )
    ElMessage.success('文档创建成功')
  }

  // 重定向到首页
  router.push('/')
}

// 取消编辑
const handleCancel = () => {
  if (confirm('确定要取消编辑吗？未保存的更改将丢失。')) {
    router.push('/')
  }
}

// 初始化
onMounted(() => {
  initForm()
})
</script>

<style scoped>
.edit-view {
  height: 100vh;
  overflow: hidden;
}

.edit-content {
  height: 100%;
  overflow-y: auto;
  padding: 20px;
  background-color: #f5f7fa;
}

.edit-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e0e0e0;
}

.edit-header h2 {
  margin: 0;
  font-size: 24px;
  font-weight: bold;
  color: #303133;
}

.doc-form {
  background-color: #fff;
  padding: 20px;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.title-input {
  width: 100%;
  max-width: 600px;
}

.add-category-button {
  margin-left: 16px;
}

.tag-item {
  margin-right: 8px;
  margin-bottom: 8px;
}

.tag-input {
  width: 100%;
  max-width: 400px;
  margin-top: 8px;
}

.tag-hint {
  font-size: 12px;
  color: #909399;
  margin-top: 8px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .edit-content {
    padding: 10px;
  }

  .edit-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .doc-form {
    padding: 16px;
  }

  .title-input,
  .tag-input {
    max-width: 100%;
  }
}
</style>