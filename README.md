# NGSL 2809 高频词 · 15 篇主题短文

手机端背单词网页（纯静态，无需后端）。

## 目录结构

```
翻译/
├── index.html        首页：15 篇目录
├── passage.html      阅读页：一篇短文
├── style.css         样式
├── .nojekyll         关闭 GitHub Pages Jekyll（必须保留）
├── README.md
└── js/
    ├── data.js       全部短文与词表数据（约 320KB）
    └── main.js       渲染、朗读、音标开关
```

## 功能

- 15 篇按场景分类的主题短文：早晨与一天、家与家人、食物与做饭、购物与金钱、工作与办公室、学习与学校、城市与交通、自然与天气、健康与身体、旅行与假期、朋友与情感、科技与网络、社会与新闻、艺术与娱乐、梦想与未来。
- NGSL 2809 词全部出现在句子中（已校验：0 遗漏）。
- 一句一张卡片，每个词下面显示中文；长句自动一整行，短句按屏幕宽度自动并排。
- 点任意英文单词 → 朗读该词；每句结尾 🔊 → 朗读整句。
- 右上角「音标：开/关」切换音标（默认关闭）。

## 部署到 GitHub Pages

1. 新建仓库，把本文件夹里的文件传上去。网页上传不能直接拖文件夹：
   - 先点 **Add file → Upload files**，进入 `js` 目录（或新建 `/js/` 后进入），上传 `data.js`、`main.js`；
   - 回到仓库根目录，再上传 `index.html`、`passage.html`、`style.css`、`.nojekyll`、`README.md`。
2. 仓库 **Settings → Pages** → Branch 选 `main`，目录选 `/ (root)`，保存。
3. 1~2 分钟后访问 `https://用户名.github.io/仓库名/`。

> 注意：`.nojekyll` 文件必须上传（Linux/Mac 可用 `touch .nojekyll` 生成），否则带下划线开头的文件可能 404。

## 本地预览

直接双击 `index.html` 即可（数据已内联在 js/data.js，不需要服务器）。

## 修改内容

- 改句子：编辑 `js/data.js` 里 `passages[].story[].t`；`x:1` 表示该句属于「补充练习句」区。
- 改中文：编辑 `js/data.js` 里 `dict`，格式 `"单词": ["中文","音标"]`。
