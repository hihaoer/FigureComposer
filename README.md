<p align="center">
  <img src="docs/assets/logo.png" alt="Figure Composer Logo" width="88" />
</p>

<h1 align="center">Figure Composer</h1>

<p align="center">
  <strong>科研图片组图与出版级矢量标注桌面工具</strong><br />
  面向生物医学、材料电镜（SEM/TEM）、显微荧光与工程仿真论文配图的一体化工作台
</p>

<p align="center">
  <a href="https://github.com/hihaoer/FigureComposer/releases/latest">
    <img src="https://img.shields.io/github/v/release/hihaoer/FigureComposer?display_name=tag&color=2563eb&label=最新版本" alt="Latest Release" />
  </a>
  <a href="https://github.com/hihaoer/FigureComposer/releases">
    <img src="https://img.shields.io/github/downloads/hihaoer/FigureComposer/total?color=059669&label=总下载量" alt="Downloads" />
  </a>
  <img src="https://img.shields.io/badge/平台-Windows%2010%2F11%2064--bit-0284c7" alt="Windows 64-bit" />
  <a href="https://hihaoer.github.io/FigureComposer/">
    <img src="https://img.shields.io/badge/官方网站-GitHub%20Pages-7c3aed" alt="Homepage" />
  </a>
  <img src="https://img.shields.io/badge/许可-免费闭源软件-475569" alt="Closed-Source Freeware" />
</p>

<p align="center">
  <a href="https://hihaoer.github.io/FigureComposer/"><strong>🌐 访问软件主页</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="https://github.com/hihaoer/FigureComposer/releases"><strong>📥 前往 Releases 下载最新版</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="https://github.com/hihaoer/FigureComposer/issues"><strong>💬 问题反馈与建议</strong></a>
</p>

---

> **说明**：本仓库用于发布 **Figure Composer** 的 Windows 可执行程序（Releases）、官方网站（GitHub Pages）与使用文档，**软件源码暂不开源**，但编译版**免费供个人与学术科研使用**，所有导出论文插图均无任何水印或分辨率限制。

## 📥 下载与运行

1. 前往 [**GitHub Releases**](https://github.com/hihaoer/FigureComposer/releases) 下载最新版本的 **`FigureComposer.exe`**（Windows 64-bit 独立单文件版，约 49 MB）。
2. **绿色免安装**：无需安装 Python 或任何额外运行库，双击即可运行。
3. **软件内检查更新**：打开软件后点击顶部菜单 **`帮助 → 检查更新...`**（或在 **`关于 Figure Composer`** 窗口点击 **`检查更新`**），即可自动检测本仓库 Releases 最新版本并直达下载页。
4. **隐私承诺**：软件 100% 本地离线运行，所有实验原图与 `.fcproj` 工程均仅存储在您的本地硬盘中，绝不上传云端。

---

## 🖼️ 界面预览

<p align="center">
  <img src="docs/assets/hero_workspace.png" alt="Figure Composer 主工作台" width="96%" />
</p>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/assets/feature_scale_calibrate.png" alt="统一标尺比例校准与独立 2 点纠偏" /><br />
      <sub><strong>统一标尺比例校准（宏观 mm/cm &amp; SEM nm/μm）+ 独立 2 点旋转纠偏</strong></sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/assets/feature_smart_cutout.png" alt="智能主体抠图与白底填充" /><br />
      <sub><strong>智能主体抠图与白底/自定义背景填充（支持 2000% 锚点精修）</strong></sub>
    </td>
  </tr>
</table>

---

## ✨ 核心功能介绍

### 1. 弹性科研网格布局与 100% 原图等比裁切
- **自由网格编辑**：默认 2×2 网格（600 DPI），支持任意增删行列、类 Excel 左键拖拽框选合并、**任意层级递归嵌套等分拆分**（支持子格 0 间距与同级比例联动缩放）、单格独立尺寸位置微调，尺寸可在 **`px` / `mm`** 间按 DPI 无损实时换算。
- **标尺严格一致显示**：默认 `100% 原始像素` 模式并默认锁定「**全图统一缩放比例**」，新拖入单元格的图片自动继承统一缩放值，支持全屏红框精确定位与方向键逐像素微调裁切。
- **16-bit 显微 TIFF 直读**：内置 16-bit 显微/荧光图自动对比度拉伸（0.1%–99.9% / Min-Max / 原始直出）。

### 2. 图片统一标尺比例校准与独立 2 点旋转纠偏
- **多图统一真实物理比例**：适用于手机不同高度实拍的带直尺样品对比照（如小鼠结肠、肿瘤、心脏）及不同倍率的 **SEM / TEM 扫描电镜**图像，完整支持 **`nm / μm / mm / cm`** 公制单位。
- **独立 2 点纠偏参考线**：内置与直尺测距线 `A→B` 完全解耦的独立纠偏线 **`纠偏 1→2`**，可沿样品自身主轴自由画线并一键 **`自动竖直`** / **`自动水平`** 旋正图像（支持自动边缘色/纯白/纯黑/透明填角与对齐网格）。
- **无损闭环与灵活换基准**：每张已校准图片均在工程内完整保留**无损原图、旋转参数与原始测量选点**；重开校准窗完整保留全部状态；点击 **`以本图实测比例为基准`** 即可一键切换基准图并自动批量重算全部图片；删除基准图支持下拉自由选择新基准图并全自动重算；随时可一键 **`还原原图`** 或按占位符模板批量导出无损 `.tif`。

### 3. 智能主体抠图与背景填充
- **专为实验样品优化**：内置 **结肠/灰白盘精细物理模型**（保护极黑盲肠与暖色组织、自动剔除侧面与底端冷蓝灰投影）与 **通用彩色垫板/器官模型**。
- **高效交互与精修工具**：支持**矩形框选**与**多边形框选**排除斜向标尺干扰、前景/背景画笔（与轮廓原子化撤销）、**滑动路径切边(`切边-`)/补边(`补边+`)（无需手动闭合）**、**选区比例外扩/内缩 (`50%–200%`)**、**2000% 放大增删锚点微调**，并采用防自交贝塞尔曲线彻底消除锯齿毛刺；支持纯白/透明/自定义底色与单元格视图批量导出。

### 4. 独立图内 / 图外自动编号与纯矢量 LaTeX 公式
- **双轨独立自动编号**：图内编号与图外编号互不互斥、可同时开启，支持 `A/B/C`、`a/b/c`、`(a)/(b)`、`1/2/3`、`i/ii/iii` 等格式与单格排除自动连续重排。
- **零依赖纯矢量 LaTeX 公式**：自由文本框、图内标注与图外标注**全部原生支持** Markdown LaTeX 数学公式（如 `$E=mc^2$`、`$\Delta G = \Delta H - T\Delta S$`、`$\mathrm{H}_2\mathrm{O}$`），内置 7 大类科研公式实时预览示例库，支持中英双字体独立设置。

### 5. 出版级科研标注、标尺、云图色阶与局部放大镜
- **PPT 风格矢量图形与布尔运算**：支持直线、燕尾箭头、逐锚点局部平滑曲线、多边形、可编辑顶点块状填充箭头、3D 圆柱、**联合/组合/拆分/相交/剪除布尔运算**、图片填充与线性/径向渐变填充、对齐分布与 45° 步进旋转。
- **科研专用标注**：像素标定微米比例尺、双模式标尺（**长度直尺 `cm/mm/μm/nm`** 与 **云图色阶 Colorbar** 内置 Jet/Turbo/Viridis/Plasma/Inferno/Coolwarm/Grayscale）、矩形/圆形/椭圆**原图高清局部放大框**。

### 6. 工程打包、6 格式出版导出与本地 MCP AI 服务
- **`.fcproj` 单文件工程**：一键打包所有无损原图与矢量排版数据，跨电脑拷贝随时二次修改。
- **6 种出版级导出**：**PNG / TIFF (LZW 无损) / JPEG / BMP / SVG (可编辑纯矢量，可直接导入 Illustrator 二次编辑) / PDF (原生矢量)**，导出前支持所见即所得无辅助线成图预览。
- **本地 MCP AI 服务**：状态栏右下角一键启停本地认证 WebSocket MCP 服务，方便对接外部 AI 助手辅助排版与抠图。

---

## ⌨️ 常用快捷键速查

| 快捷键 | 功能 |
| --- | --- |
| `Ctrl + N / O / S / Shift+S` | 新建 / 打开 / 保存 / 另存为 `.fcproj` 工程 |
| `Ctrl + Shift + P` / `Ctrl + E` | 成图效果预览 / 导出成图 |
| `Ctrl + Z / Ctrl + Y` | 撤销 / 重做 |
| `Ctrl + Shift + V` | 从剪贴板粘贴截图到选中单元格 |
| `Ctrl + 0 / Ctrl + 1` | 适应窗口 / 100% 原始像素视图 |
| `Ctrl + ,` | 打开偏好设置 |
| `方向键` / `Shift + 方向键` | 微调选中标注或格内原图裁切位置（1px / 10px） |
| `按住 Shift 拖拽` | 画正圆/正方形；直线 45° 吸附；旋转 45° 步进吸附 |
| `空格 + 左键拖动` / `中键拖动` | 平移画布视口 |

---

## 💡 反馈与联系

- **官方网站**：[https://hihaoer.github.io/FigureComposer/](https://hihaoer.github.io/FigureComposer/)
- **版本下载**：[https://github.com/hihaoer/FigureComposer/releases](https://github.com/hihaoer/FigureComposer/releases)
- **Bug 反馈与功能建议**：[GitHub Issues](https://github.com/hihaoer/FigureComposer/issues)
- **开发者**：zhanghao（`zhanghaocq@foxmail.com`）

## 📄 版权声明

Copyright © 2026 zhanghao. All rights reserved.  
本软件目前为免费闭源软件（Freeware），免费供个人及学术科研使用；未经作者书面授权，禁止反编译、破解或用于商业二次分发。
