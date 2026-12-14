# Office Robotics · MuJoCo Simulation Showcase

纯静态、零外部依赖（无 Google Fonts / CDN 外链）的 MuJoCo 双臂精细操作仿真成果展厅，收录 **28 个任务模块 / 72 段仿真执行视频 / 3 组 1:1 实拍对照套件与细节图集**。开箱支持离线双击预览（`file://`）、微信/飞书内置浏览器以及桌面与移动端 60fps 流畅浏览。

A zero-dependency static showcase featuring 72 verified MuJoCo manipulation rollout videos across 28 task modules and 3 flagship 1:1 Real-to-Sim asset comparison suites. Built for instant loading offline (`file://`), over HTTPS, and on mobile devices without external CDNs.

---

## 核心特性 / Highlights

- **三视图无缝切换**：
  - **视频网格**：封面优先按需加载（零首屏 `<video>` 挂载），支持 `3列` / `4列` 密度切换与页内静音试播（自动限制最多 4 路并发并在滚出视口时自动暂停）。
  - **按模块分组**：按 28 个任务模块清晰归类，支持展开/折叠与单模块一键连播。
  - **实拍对照**：深度展示 3 组核心资产的「实拍参考图 vs MuJoCo 1:1 渲染」并排对比、物理指标、核心亮点及 15 张高清细节验证图集（点击进入灯箱大图）。
- **多维检索与即时筛选**：支持按 7 大领域分类、任务状态（`最新精选` / `待合 PR` / `已合主干`）以及中英文关键词与 PR 编号（如 `乌萨奇`、`倒油`、`锤子`、`空调`、`#31`）毫秒级过滤，按 `/` 快捷键直达搜索框。
- **双栏影院连播弹窗**：左侧大屏播放与倍速控制（`0.5×`–`2×`）、`单集循环` / `自动连播` 模式切换，右侧为当前筛选队列缩略图列表，支持点击跳转及键盘快捷键。

---

## 目录结构 / Structure

```text
office-robotics-showcase/
├── index.html   # 展厅入口页 / Main entry
├── styles.css   # 样式表 / Editorial light canvas & dark cinema screening room
├── app.js       # 交互逻辑（多维筛选、三视图、封面懒加载、双栏影院队列与图片灯箱）
├── data.js      # 任务模块、实拍对照套件与 72 段视频元数据（window.SHOWCASE_DATA）
├── media/       # 本地优化后的参考图、细节图、视频封面与 MP4 演示视频
└── README.md
```

---

## 本地查看 / View Locally

### 方式 1：直接双击打开（离线 `file://`）
直接在访达 / 文件资源管理器中双击 `index.html` 即可用任意现代浏览器（Chrome / Edge / Safari / Firefox）打开，无需构建工具、后端服务或联网环境。

Double-click `index.html` directly in Finder / Explorer — no build step, server, or internet connection required.

### 方式 2：启动本地 HTTP 服务（推荐，支持完整视频拖动与局域网手机预览）
```bash
cd office-robotics-showcase
python3 -m http.server 8080
```
随后浏览器访问 `http://localhost:8080`（同一 Wi-Fi 下手机可访问 `http://<本机局域网IP>:8080`）。

---

## 在线发布与分享 / Publish & Share

本目录为完整自包含的静态站点，无需打包或构建命令，可直接上传部署：

### 1. Cloudflare Pages（推荐）
1. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Direct Upload**。
2. 直接拖入整个 `office-robotics-showcase/` 文件夹并部署，即可获得公开 HTTPS 分享链接。
3. 或使用 Wrangler CLI：
   ```bash
   npx wrangler pages deploy . --project-name office-robotics-showcase
   ```

### 2. GitHub Pages
1. 将本目录内容推送至静态站点仓库的 `main` 分支（根目录或 `docs/` 目录）。
2. 在仓库 **Settings → Pages → Build and deployment** 中选择 **Deploy from a branch**（`main` / `/ (root)` 或 `/docs`）。
3. 保存后约 1–2 分钟即可通过 HTTPS 链接访问。

### 3. 打包离线发送
直接将整个 `office-robotics-showcase/` 文件夹压缩为 `.zip` 发送给合作方，对方解压后双击 `index.html` 即可完整浏览全部 72 段仿真视频与实拍对照图集。

---

## 快捷键 / Keyboard Shortcuts

- `/`：聚焦顶部搜索框（中文输入法友好，支持空格多词组合搜索）
- `←` / `→`：在影院连播弹窗或图片灯箱中切换上一项 / 下一项
- `Space`：在影院弹窗中播放 / 暂停当前视频
- `Esc`：关闭当前弹窗或清空搜索框
