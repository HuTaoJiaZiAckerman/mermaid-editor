# Mermaid 流程图编辑器

一个基于 Mermaid 的在线流程图编辑器，支持实时预览和 PDF/SVG 导出。

## 特性

- 实时渲染 Mermaid 图表
- 支持多种图表类型：流程图、时序图、类图、状态图、甘特图、饼图、ER 图、思维导图
- PDF 和 SVG 导出
- macOS 风格界面设计（Catppuccin Mocha 深色主题 + Apple 系统色浅色主题）
- 可拖拽分隔条
- 主题切换（深色/浅色）

## 使用

直接在浏览器中打开 `index.html` 即可使用，或使用本地服务器：

```bash
npx serve .
```

## 技术栈

- [Mermaid v11](https://mermaid.js.org/) - 图表渲染引擎
- [jsPDF](https://github.com/parallax/jsPDF) - PDF 导出
- 纯 HTML/CSS/JavaScript，无构建步骤

## 许可证

修改版 MIT 许可证 - 禁止 Anthropic（Claude）及其员工使用。详见 [LICENSE](LICENSE) 文件。
