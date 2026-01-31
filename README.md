# ACOZYCOO 品牌展示网站

专为亚马逊美国卖家打造的品牌展示网站，以产品展示为主，无支付功能，所有购物按钮跳转至亚马逊店铺。

## 功能特点

- **纯展示**：无购物车、无支付流程
- **亚马逊跳转**：所有“购买”按钮链接到亚马逊产品/店铺页面
- **响应式设计**：适配桌面、平板和手机
- **品牌故事**：展示品牌理念与价值观

## 快速开始

1. 用浏览器直接打开 `index.html` 即可预览
2. 或使用本地服务器运行（推荐）：
   ```bash
   npx serve .
   ```

## 配置亚马逊链接

在 `index.html` 中搜索以下占位符并替换为您的实际链接：

| 占位符 | 说明 | 替换为 |
|--------|------|--------|
| `#YOUR_AMAZON_STORE_URL` | 亚马逊品牌旗舰店首页 | 如 `https://www.amazon.com/stores/ACOZYCOO` |
| `#YOUR_AMAZON_MENS_CATEGORY_URL` | 男士分类页 | 亚马逊店铺内男士产品列表链接 |
| `#YOUR_AMAZON_WOMENS_CATEGORY_URL` | 女士分类页 | 亚马逊店铺内女士产品列表链接 |
| `#YOUR_AMAZON_KIDS_CATEGORY_URL` | 儿童分类页 | 亚马逊店铺内儿童产品列表链接 |
| `#YOUR_AMAZON_ACCESSORIES_URL` | 配饰分类页 | 亚马逊店铺内配饰产品列表链接 |
| `#YOUR_AMAZON_PRODUCT_1_URL` ~ `#YOUR_AMAZON_PRODUCT_6_URL` | 六个精选产品链接 | 具体产品的亚马逊 ASIN 链接 |
| `#YOUR_FACEBOOK_URL` | Facebook 主页 | 品牌 Facebook 链接 |
| `#YOUR_INSTAGRAM_URL` | Instagram 主页 | 品牌 Instagram 链接 |

### 亚马逊链接格式示例

- **店铺首页**：`https://www.amazon.com/stores/品牌名称`
- **产品详情**：`https://www.amazon.com/dp/ASIN编号`
- **品牌产品列表**：在亚马逊店铺后台获取对应分类的 URL

## 自定义图片

当前使用 Unsplash 占位图，建议替换为您的实际图片：

1. **Hero 区域**：`index.html` 中 `.hero-bg` 的 `background-image` URL
2. **精选产品卡片**：每个 `.card-image` 的 `style` 属性
3. **品牌故事区域**：`.story-image` 和 `.author-avatar` 的图片

将图片放入项目 `images` 文件夹，然后修改为相对路径如 `images/hero.jpg`。

## 文件结构

```
ACOZYCOO网页/
├── index.html      # 主页面
├── styles.css      # 样式文件
├── script.js       # 交互脚本
├── config.example.js  # 配置示例
└── README.md       # 说明文档
```

## 部署建议

- **GitHub Pages**：免费托管静态网站
- **Netlify / Vercel**：拖拽上传即可部署
- **自有服务器**：上传所有文件到 Web 根目录即可

## 许可证

© 2026 ACOZYCOO. All rights reserved.
