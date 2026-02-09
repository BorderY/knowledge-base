<template>
  <div class="markdown-editor">
    <div class="editor-header">
      <h3>Markdown 编辑器</h3>
      <div class="editor-tools">
        <el-dropdown>
          <el-button type="default" size="small">
            <el-icon>
              <Edit />
            </el-icon>
            <span>格式</span>
          </el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="insertMarkdown('# ', '标题 1')">
                <span style="font-size: 18px; font-weight: bold;">H1</span>
              </el-dropdown-item>
              <el-dropdown-item @click="insertMarkdown('## ', '标题 2')">
                <span style="font-size: 16px; font-weight: bold;">H2</span>
              </el-dropdown-item>
              <el-dropdown-item @click="insertMarkdown('### ', '标题 3')">
                <span style="font-size: 14px; font-weight: bold;">H3</span>
              </el-dropdown-item>
              <el-dropdown-item divided @click="insertMarkdown('**', '粗体')">
                <span style="font-weight: bold;">粗体</span>
              </el-dropdown-item>
              <el-dropdown-item @click="insertMarkdown('*', '斜体')">
                <span style="font-style: italic;">斜体</span>
              </el-dropdown-item>
              <el-dropdown-item @click="insertMarkdown('`', '行内代码')">
                <span style="font-family: monospace; background: #f5f5f5; padding: 0 4px;">代码</span>
              </el-dropdown-item>
              <el-dropdown-item divided @click="insertMarkdown('- ', '无序列表')">
                <span>• 列表项</span>
              </el-dropdown-item>
              <el-dropdown-item @click="insertMarkdown('1. ', '有序列表')">
                <span>1. 列表项</span>
              </el-dropdown-item>
              <el-dropdown-item divided @click="insertMarkdown('[链接文本](https://)', '链接')">
                <span>链接</span>
              </el-dropdown-item>
              <el-dropdown-item @click="insertMarkdown('![图片描述](https://)', '图片')">
                <span>图片</span>
              </el-dropdown-item>
              <el-dropdown-item divided @click="insertMarkdown('```\n代码\n```', '代码块')">
                <span>代码块</span>
              </el-dropdown-item>
              <el-dropdown-item @click="insertMarkdown('> ', '引用')">
                <span>引用</span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        <el-button type="default" size="small" @click="insertTable">
          <el-icon>
            <grid />
          </el-icon>
          <span>表格</span>
        </el-button>
        <el-button type="default" size="small" @click="insertTOC">
          <el-icon>
            <menu />
          </el-icon>
          <span>目录</span>
        </el-button>
      </div>
    </div>
    <div class="editor-content">
      <div class="editor-section">
        <h4>编辑区</h4>
        <el-input v-model="content" type="textarea" :rows="20" class="editor-textarea" placeholder="请输入 Markdown 内容..."
          @input="handleInput" />
      </div>
      <div class="preview-section">
        <h4>预览区</h4>
        <div class="markdown-preview" v-html="previewContent"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { parseMarkdown } from '../utils/markdown'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])

const content = ref(props.modelValue)
const previewContent = ref('')

// 监听内容变化，更新预览
watch(content, (newValue) => {
  emit('update:modelValue', newValue)
  updatePreview()
}, { immediate: true })

// 监听外部值变化
watch(() => props.modelValue, (newValue) => {
  if (newValue !== content.value) {
    content.value = newValue
  }
})

// 更新预览
const updatePreview = () => {
  previewContent.value = parseMarkdown(content.value)
}

// 处理输入
const handleInput = () => {
  emit('update:modelValue', content.value)
}

// 插入 Markdown 格式
const insertMarkdown = (prefix, placeholder) => {
  const textarea = document.querySelector('.editor-textarea textarea')
  if (!textarea) return

  const start = textarea.selectionStart
  const end = textarea.selectionEnd
  const selectedText = content.value.substring(start, end)

  let insertText
  if (selectedText) {
    // 如果有选中文本，用格式包裹选中内容
    if (prefix === '**' || prefix === '*' || prefix === '`') {
      insertText = prefix + selectedText + prefix
    } else {
      insertText = prefix + selectedText
    }
  } else {
    // 如果没有选中文本，插入格式和占位符
    insertText = prefix + placeholder
  }

  // 更新内容
  content.value = content.value.substring(0, start) + insertText + content.value.substring(end)

  // 更新预览
  updatePreview()

  // 聚焦并设置光标位置
  setTimeout(() => {
    textarea.focus()
    const newCursorPos = start + insertText.length
    textarea.setSelectionRange(newCursorPos, newCursorPos)
  }, 0)
}

// 插入表格
const insertTable = () => {
  const table = `| 表头 1 | 表头 2 | 表头 3 |
| --- | --- | --- |
| 单元格 1 | 单元格 2 | 单元格 3 |
| 单元格 4 | 单元格 5 | 单元格 6 |
`

  const textarea = document.querySelector('.editor-textarea textarea')
  if (!textarea) return

  const start = textarea.selectionStart
  const end = textarea.selectionEnd

  content.value = content.value.substring(0, start) + table + content.value.substring(end)
  updatePreview()

  setTimeout(() => {
    textarea.focus()
    textarea.setSelectionRange(start + table.length, start + table.length)
  }, 0)
}

// 插入目录
const insertTOC = () => {
  const toc = `[TOC]
`

  const textarea = document.querySelector('.editor-textarea textarea')
  if (!textarea) return

  const start = textarea.selectionStart
  const end = textarea.selectionEnd

  content.value = content.value.substring(0, start) + toc + content.value.substring(end)
  updatePreview()

  setTimeout(() => {
    textarea.focus()
    textarea.setSelectionRange(start + toc.length, start + toc.length)
  }, 0)
}

// 暴露方法
defineExpose({
  content,
  updatePreview
})
</script>

<style scoped>
.markdown-editor {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.editor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e0e0e0;
}

.editor-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: bold;
  color: #303133;
}

.editor-tools {
  display: flex;
  gap: 8px;
}

.editor-content {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  overflow: hidden;
}

.editor-section,
.preview-section {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.editor-section h4,
.preview-section h4 {
  margin: 0 0 10px 0;
  font-size: 14px;
  font-weight: 500;
  color: #606266;
}

.editor-textarea {
  flex: 1;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 14px;
  line-height: 1.6;
  resize: none;
}

.editor-textarea textarea {
  min-height: 500px;
  resize: vertical;
}

.markdown-preview {
  flex: 1;
  padding: 16px;
  background-color: #f5f7fa;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  overflow-y: auto;
  font-size: 14px;
  line-height: 1.6;
}

.markdown-preview h1,
.markdown-preview h2,
.markdown-preview h3,
.markdown-preview h4,
.markdown-preview h5,
.markdown-preview h6 {
  margin-top: 24px;
  margin-bottom: 16px;
  font-weight: 600;
  line-height: 1.25;
}

.markdown-preview h1 {
  font-size: 2em;
  border-bottom: 1px solid #eaecef;
  padding-bottom: 0.3em;
}

.markdown-preview h2 {
  font-size: 1.5em;
  border-bottom: 1px solid #eaecef;
  padding-bottom: 0.3em;
}

.markdown-preview h3 {
  font-size: 1.25em;
}

.markdown-preview p {
  margin-top: 0;
  margin-bottom: 16px;
}

.markdown-preview ul,
.markdown-preview ol {
  margin-top: 0;
  margin-bottom: 16px;
  padding-left: 2em;
}

.markdown-preview li {
  margin-top: 0.25em;
}

.markdown-preview code {
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  padding: 0.2em 0.4em;
  margin: 0;
  font-size: 85%;
  background-color: rgba(27, 31, 35, 0.05);
  border-radius: 3px;
}

.markdown-preview pre {
  margin-top: 0;
  margin-bottom: 16px;
  padding: 16px;
  overflow: auto;
  font-size: 85%;
  line-height: 1.45;
  background-color: #f6f8fa;
  border-radius: 3px;
}

.markdown-preview pre code {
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

.markdown-preview blockquote {
  margin: 0;
  padding: 0 1em;
  color: #6a737d;
  border-left: 0.25em solid #dfe2e5;
}

.markdown-preview table {
  display: block;
  width: 100%;
  overflow: auto;
  margin-top: 0;
  margin-bottom: 16px;
  border-spacing: 0;
  border-collapse: collapse;
}

.markdown-preview table th {
  font-weight: 600;
  padding: 6px 13px;
  border: 1px solid #dfe2e5;
  background-color: #f6f8fa;
}

.markdown-preview table td {
  padding: 6px 13px;
  border: 1px solid #dfe2e5;
}

.markdown-preview table tr {
  background-color: #fff;
  border-top: 1px solid #c6cbd1;
}

.markdown-preview table tr:nth-child(2n) {
  background-color: #f6f8fa;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .editor-content {
    grid-template-columns: 1fr;
    grid-template-rows: 1fr 1fr;
  }
}
</style>