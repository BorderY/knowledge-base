import MarkdownIt from 'markdown-it'

// 初始化 Markdown-it 实例
const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  highlight: function (str, lang) {
    if (lang && window.hljs) {
      try {
        return window.hljs.highlight(str, { language: lang }).value
      } catch (__) {}
    }
    return '' // 使用默认的转义
  }
})

/**
 * 解析 Markdown 内容为 HTML
 * @param {string} content - Markdown 内容
 * @returns {string} 解析后的 HTML 内容
 */
export const parseMarkdown = (content) => {
  return md.render(content)
}

/**
 * 生成目录结构
 * @param {string} content - Markdown 内容
 * @returns {Array} 目录结构数组
 */
export const generateTOC = (content) => {
  const toc = []
  const headingRegex = /^(#{1,6})\s+(.+)$/gm
  let match

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length
    const text = match[2]
    const id = text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')

    toc.push({
      level,
      text,
      id
    })
  }

  return toc
}

/**
 * 提取文档中的所有标签
 * @param {string} content - Markdown 内容
 * @returns {Array} 标签数组
 */
export const extractTags = (content) => {
  const tagRegex = /#tag\{([^}]+)\}/g
  const tags = []
  let match

  while ((match = tagRegex.exec(content)) !== null) {
    const tag = match[1].trim()
    if (tag && !tags.includes(tag)) {
      tags.push(tag)
    }
  }

  return tags
}