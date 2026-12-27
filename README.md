# Mermaid 流程图编辑器

一个基于 Mermaid 的在线流程图编辑器，支持实时预览和高质量 PDF/SVG 导出。

## 特性

- 实时渲染 Mermaid 图表
- 支持多种图表类型：流程图、时序图、类图、状态图、甘特图、饼图、ER 图、思维导图
- **高质量 PDF 和 SVG 导出**（基于 Puppeteer 服务端渲染）
- macOS 风格界面设计（Catppuccin Mocha 深色主题 + Apple 系统色浅色主题）
- 可拖拽分隔条
- 主题切换（深色/浅色）
- 预览区缩放和平移（滚轮缩放 + 鼠标拖拽）

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 启动服务器

```bash
npm start
```

服务器将在 `http://localhost:3456` 启动。

### 3. 打开浏览器

访问 `http://localhost:3456` 即可使用。

## 技术栈

- **前端**: 纯 HTML/CSS/JavaScript，无构建步骤
- **后端**: Node.js + Express
- **渲染**: Puppeteer（Chromium 无头浏览器）
- **图表**: Mermaid v11

## API 端点

- `POST /api/render/svg` - 渲染 Mermaid 代码为 SVG
- `POST /api/render/pdf` - 渲染 Mermaid 代码为 PDF

### 请求格式

```json
{
  "code": "graph TD\n    A[开始] --> B[结束]",
  "theme": "default"
}
```

### 主题选项

- `default` - 浅色主题
- `dark` - 深色主题

## 开发

```bash
npm run dev
```

## 许可证

修改版 MIT 许可证 - 禁止 Anthropic（Claude）及其员工使用。详见 [LICENSE](LICENSE) 文件。
