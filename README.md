# 午饭搭子 V1.1｜双分支纯净版

这是根据《午饭搭子网页 PRD 需求文档 V1.1 双分支纯净版》生成的可部署静态网页项目。

## 本次版本重点

- 选择“附近一人食”后，后续流程不出现“发送给搭子”“午饭搭子”“聊天确认”“搭子评价”等内容。
- 选择“匹配午饭搭子”后，保留原有搭子匹配、发起邀约、聊天确认、发送餐厅、餐厅 + 搭子评价等流程。
- 评价提交后新增“当前店铺打卡成功”的足迹快照页。
- 项目为纯静态网页，不依赖后端，可直接部署到 Vercel / GitHub Pages。

## 文件结构

```text
lunch-buddy-v1.1-clean/
├─ index.html
├─ styles.css
├─ app.js
├─ data/restaurants.json
├─ assets/favicon.svg
├─ docs/午饭搭子_PRD需求文档_V1.1_双分支纯净版.md
├─ package.json
├─ vercel.json
├─ .gitignore
└─ README.md
```

## 本地预览

直接打开 `index.html` 即可。

也可以运行：

```bash
npm run dev
```

然后访问：

```text
http://localhost:5173
```

## Vercel 部署

1. 将本项目文件上传到 GitHub 仓库根目录。
2. 在 Vercel 中导入该仓库。
3. 保持默认设置即可，项目内已包含 `vercel.json`。
4. 如果需要手动设置：

```text
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

## GitHub Pages 部署

如果使用 GitHub Pages，可直接部署根目录静态文件。也可以执行：

```bash
npm run build
```

然后将 `dist` 目录作为发布目录。

## 重要交互验收

### 一人食分支

- 导航栏不出现“午饭搭子”。
- 导航栏不出现“聊天确认”。
- 附近美食页不出现“发送给搭子”。
- 不出现搭子推荐卡片。
- 打卡页不出现同行人信息。
- 评价页只评价餐厅。
- 评价提交后生成“一人食”足迹快照。

### 匹配午饭搭子分支

- 保留午饭搭子导航。
- 保留聊天确认导航。
- 附近美食页可发送餐厅给搭子。
- 保留搭子推荐卡片。
- 评价页包含餐厅评价和搭子评价。
- 评价提交后生成“午饭搭子”足迹快照。
