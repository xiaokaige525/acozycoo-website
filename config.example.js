/**
 * 亚马逊链接配置示例
 * 
 * 使用方式：
 * 1. 复制此文件并重命名为 config.js
 * 2. 将所有 #YOUR_XXX_URL 替换为您的实际亚马逊链接
 * 3. 在 index.html 中引用 config.js
 * 
 * 或者直接在 index.html 中搜索并替换以下占位符：
 */

const AMAZON_CONFIG = {
    // 亚马逊品牌旗舰店首页
    storeUrl: 'https://www.amazon.com/stores/您的店铺名称/page/您的店铺ID',

    // 产品分类页面（可选）
    mensCategory: 'https://www.amazon.com/s?me=您的卖家ID&rh=p_6:您的品牌ASIN',
    womensCategory: 'https://www.amazon.com/s?me=您的卖家ID&rh=p_6:您的品牌ASIN',
    kidsCategory: 'https://www.amazon.com/s?me=您的卖家ID&rh=p_6:您的品牌ASIN',
    accessories: 'https://www.amazon.com/s?me=您的卖家ID&rh=p_6:您的品牌ASIN',

    // 具体产品链接（每个精选系列卡片对应一个）
    product1: 'https://www.amazon.com/dp/产品ASIN',
    product2: 'https://www.amazon.com/dp/产品ASIN',
    product3: 'https://www.amazon.com/dp/产品ASIN',
    product4: 'https://www.amazon.com/dp/产品ASIN',

    // 亚马逊店铺支持页面
    faqs: 'https://www.amazon.com/gp/help/customer/display.html',
    shipping: 'https://www.amazon.com/gp/help/customer/display.html?nodeId=202102020',

    // 社交媒体
    facebook: 'https://www.facebook.com/您的品牌',
    instagram: 'https://www.instagram.com/您的品牌',
};
