// ACOZYCOO 品牌网站 - 交互脚本

document.addEventListener('DOMContentLoaded', function () {
    // 分类标签：ALL 保持高亮，其余为亚马逊链接

    // 滚动时头部背景渐变
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
        } else {
            header.style.boxShadow = 'none';
        }
    });
});
