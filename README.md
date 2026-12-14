# Office Robotics · MuJoCo Simulation Showcase

纯静态、零外部依赖（无 Google Fonts / CDN 外链）的 MuJoCo 机器人仿真成果演示展厅，开箱支持离线双击预览、微信/飞书内置浏览器以及移动端自适应访问。

A zero-dependency static showcase for MuJoCo real-to-sim asset fidelity and manipulation rollouts. Designed to load instantaneously offline (`file://`), on mobile devices, and behind restricted corporate or mainland China networks.

---

## 目录结构 / Structure

```text
office-robotics-showcase/
├── index.html   # 展厅入口页 / Main entry
├── styles.css   # 样式表 / Editorial light & cinema stage styles
├── app.js       # 交互逻辑（筛选、视频墙、统一倍速/联播、影院弹窗与灯箱）
├── data.js      # 任务与媒体清单数据（window.SHOWCASE_DATA）
├── media/       # 本地优化后的参考图、渲染图、缩略图与 MP4 演示视频
└── README.md
```

---

## 本地查看 / View Locally

### 方式 1：直接双击打开（离线 `file://`）
直接在访达 / 文件资源管理器中双击 `index.html` 即可用任意现代浏览器（Chrome / Edge / Safari / Firefox）打开，无需启动后端或联网。

Double-click `index.html` directly in Finder / Explorer — no build step, server, or internet connection required.

### 方式 2：启动本地 HTTP 服务（推荐，支持完整视频拖动与局域网手机预览）
```bash
cd office-robotics-showcase
python3 -m http.server 8080
```
随后浏览器访问 `http://localhost:8080`（同一 Wi-Fi 下手机可访问 `http://<本机局域网IP>:8080`）。

---

## 在线发布与分享 / Publish & Share

本目录为完整自包含的静态站点，无需任何打包或构建命令，可直接上传部署：

### 1. Cloudflare Pages（国内与海外访问速度快，推荐）
1. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Direct Upload**。
2. 直接拖入整个 `office-robotics-showcase/` 文件夹并部署，即可获得公开 HTTPS 分享链接。
3. 或使用 Wrangler CLI：
   ```bash
   npx wrangler pages deploy . --project-name office-robotics-showcase
   ```

### 2. GitHub Pages
1. 将本目录内容推送到 GitHub 仓库的 `main` 分支（根目录或 `docs/` 目录）。
2. 在仓库 **Settings → Pages → Build and deployment** 中选择 **Deploy from a branch**（`main` / `/ (root)` 或 `/docs`）。
3. 保存后约 1–2 分钟即可通过 `https://<username>.github.io/<repo>/` 访问。

### 3. 打包离线发送
直接将整个 `office-robotics-showcase/` 文件夹压缩为 `.zip` 发送给合作方，对方解压后双击 `index.html` 即可浏览全部实拍对比图、细节图集与仿真视频。

---

## 快捷操作 / Quick Tips

- **纯视频墙模式**：点击顶栏「纯视频墙」，配合「全部播放」与 `2×` 倍速，可一屏同播对比全部演示视频。
- **影院大图与图片灯箱**：点击视频右上角「影院大图」或任意实拍图/细节图即可全屏沉浸浏览；支持键盘 `←` / `→` 切换上一项/下一项，`Esc` 关闭弹窗。
