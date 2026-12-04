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

1. 前往 [**GitHub Releases (v1.0.1)**](https://github.com/hihaoer/FigureComposer/releases/tag/v1.0.1) 下载最新版本的 **`FigureComposer.exe`**（Windows 64-bit 独立单文件版，约 47.5 MB；也可查看 [全部历史版本](https://github.com/hihaoer/FigureComposer/releases)）。
2. **绿色免安装**：无需安装 Python 或任何额外运行库，双击即可运行。
3. **软件内检查更新**：打开软件后点击顶部菜单 **`帮助 → 关于 Figure Composer`**，在窗口下方点击 **`检查更新`**，即可自动检测本仓库 Releases 最新版本并直达下载页。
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

### 1. 弹性科研网格布局、Excel 式文本/边框与 100% 原图裁切
- **自由网格与 Excel 交互**：默认 2×2 网格（600 DPI），支持任意增删行列、类 Excel 拖拽框选合并、**任意层级递归嵌套拆分**、**双击单元格就地填写文本**、**格式刷**（主网格与浮动表格样式互刷）、**Excel 式边框下拉预设**、可拖拽调宽的**浮动表格**及任意两格位置互换，尺寸可在 **`px` / `mm`** 间按 DPI 无损实时换算。
- **标尺严格一致显示**：默认 `100% 原始像素` 模式并默认锁定「**全图统一缩放比例**」，新拖入单元格的图片自动继承统一缩放值，支持全屏红框精确定位与方向键逐像素微调裁切。
- **16-bit 显微 TIFF 直读**：内置 16-bit 显微/荧光图自动对比度拉伸（0.1%–99.9% / Min-Max / 原始直出）。

### 2. 双工作流统一标尺校准、独立纠偏与全部图测量汇总 Excel
- **多图统一真实物理比例**：支持「**以基准图实测比例为基准 (1:1)**」与「**固定目标比例 (如 20 px/mm)**」双工作流，适用于小鼠结肠/器官对比照及 **SEM / TEM 扫描电镜**图像，完整支持 **`nm / μm / mm / cm`** 公制单位。
- **独立 2 点纠偏参考线**：内置与直尺测距线 `A→B` 解耦的 **`纠偏 1→2`**，沿样品主轴一键 **`自动竖直`** / **`自动水平`** 旋正图像。
- **折线/曲线精确测长与一键汇总 Excel**：支持多点折线与贝塞尔曲线弧长测量（随基准图变化自动同步重算），支持一键将工程内**所有图片的测量长度汇总导出至单个原生 Excel（`.xlsx`）工作簿**（含「图片名称」列及按图均值/标准差统计表）。

### 3. Photoshop 风格多图层智能抠图、选区填色与仿制图章
- **3 大专用分割模型**：内置 **结肠/灰白盘精细物理模型**、**材料表征/通用多目标模型** 与 **通用彩色垫板/器官模型**，同时支持外接本地 AI 分割接口。
- **PS 级非破坏性修图与精准选框**：支持带**四边中点拉长宽手柄**与**右键加删锚点**的统一选框、**选区填色新图层**、**吸管取色**、多图层显隐/不透明度/重排、60fps 局部刷新**仿制图章**与可点击跳回的**历史记录时间轴**；支持 2000% 放大流畅拖锚点、框选批量删点、滑动路径切边/补边及两步独立撤销。

### 4. 独立图内 / 图外自动编号与纯矢量 LaTeX / Markdown 公式
- **双轨独立自动编号**：图内编号与图外编号完全解耦、支持单格排除自动连续重排及图外文字垂直对齐，支持 `A/B/C`、`a/b/c`、`(a)/(b)`、`1/2/3`、`i/ii/iii` 等格式。
- **零依赖纯矢量公式与行内排版**：自由文本框（支持 PPT 式双击就地编辑）、图内/图外标注与表格文本全部原生支持 **`^上标^` / `~下标~` / `**加粗**` / `*斜体*`** 及 Markdown LaTeX 数学公式（如 `$E=mc^2$`、`$\Delta G = \Delta H - T\Delta S$`），内置 7 大类科研公式实时预览示例库与中英双字体独立设置。

### 5. 出版级科研标注、16 种图案纹理、PPT 渐变与高清局部放大框
- **PPT 风格矢量图形与布尔运算**：支持直线、双端独立大小箭头、逐锚点局部平滑曲线、多边形、块状填充箭头、3D 圆柱、**联合/组合/拆分/相交/剪除布尔运算**、**PPT 四大类多色标渐变（12 套 SCI 配色预设）**、**16 种科研图案/纹理填充**、`Ctrl+G` 组合与智能磁吸对齐。
- **科研专用标注**：像素标定比例尺、自由刻度直尺与云图色阶 Colorbar、矩形/圆形/椭圆**原图高清局部放大框（本体框/连接线/放大框独立样式设置）**。

### 6. 5 层无损瘦身工程、自定义尺寸 6 格式导出与本地 MCP AI 服务
- **`.fcproj` 5 层严格无损压缩与多核极速加载**：单文件打包无损原图与矢量数据，体积直降 **70%+**（完全兼容旧工程），支持多核并行快速加载与定时自动保存。
- **6 种出版级自定义尺寸导出**：**PNG / TIFF (LZW 无损) / JPEG / BMP / SVG (可编辑纯矢量) / PDF (原生矢量)**，支持实际尺寸、百分比与锁定宽高比自定义输出尺寸。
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
