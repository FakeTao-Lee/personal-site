# 个人摄影网站入门指南

这是一个零依赖的摄影作品网站。你可以先用它练习：放照片、改分类、改文字、预览网页。熟悉以后，再把它发布到 GitHub Pages、Cloudflare Pages，或者升级成带后台的版本。

## 第 1 步：打开网站

在这个文件夹里双击 `index.html` 即可预览。

如果你已经会用命令行，也可以在当前文件夹运行：

```powershell
python -m http.server 8000
```

然后在浏览器打开：

```text
http://localhost:8000
```

## 第 2 步：换成你自己的照片

1. 把照片放进 `assets/photos/` 文件夹。
2. 建议文件名使用英文、数字和短横线，例如 `dali-morning.jpg`。
3. 打开 `photos.js`。
4. 复制里面任意一整段作品资料。
5. 修改 `title`、`category`、`date`、`location`、`camera`、`lens`、`tags`、`image` 和 `story`。

如果希望作品区按照片方向交错排版，可以同时加上：

```js
orientation: "portrait", // portrait、landscape 或 square
width: 1280,
height: 1707
```

填写 `orientation` 会直接决定排版；没有填写时，页面会优先根据 `width` 和 `height` 自动判断方向。

本地照片路径这样写：

```js
image: "assets/photos/dali-morning.jpg",
```

## 第 3 步：理解分类和标签

`category` 是大分类，适合放：

```text
风景、城市、人像、纪实、黑白、旅行
```

`tags` 是细节标签，适合放：

```text
雨天、夜景、海边、胶片感、自然光、街头
```

分类用于整理作品，`tags` 会出现在“作品”筛选项中。

## 第 4 步：新增一张照片

在 `photos.js` 的数组里新增一段：

```js
{
  id: "my-new-photo",
  title: "我的新作品",
  category: "风景",
  date: "2026-08-22",
  location: "中国，某地",
  camera: "你的相机",
  lens: "你的镜头",
  tags: ["日落", "旅行"],
  orientation: "landscape",
  width: 2280,
  height: 1280,
  image: "assets/photos/my-new-photo.jpg",
  story: "这里写这张照片背后的故事。"
}
```

注意：每段之间要有英文逗号。

## 第 5 步：以后上线

等你确认本地网站满意后，下一阶段可以做三件事：

1. 用 GitHub 保存代码。
2. 用 Cloudflare Pages 免费部署。
3. 如果你想像公众号后台一样上传照片，再升级到 Sanity CMS。
