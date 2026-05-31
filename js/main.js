/* ============================================
   主初始化脚本 - 加载数据并渲染页面
   ============================================ */

document.addEventListener('DOMContentLoaded', async () => {
    await loadGallery();
    await loadProducts();
    await loadContact();
    updateFooterYear();
});

/* ---- 渲染图集 ---- */
async function loadGallery() {
    const container = document.getElementById('gallery');
    if (!container) return;

    // 显示骨架屏
    container.innerHTML = Array(6).fill(0).map(() =>
        '<div class="skeleton" style="aspect-ratio:3/4;border-radius:2px;"></div>'
    ).join('');

    const images = await DATA_LOADER.getGalleryImages();
    initLightbox(images.map(img => img.url));

    if (images.length === 0) {
        container.innerHTML = '<p class="col-span-full text-center text-gray-600 py-12">暂无产品图片，敬请期待</p>';
        return;
    }

    container.innerHTML = images.map((img, i) => `
        <div class="gallery-item" onclick="openLightbox(${i})">
            <img src="${img.url}" alt="${img.title || '产品图' + (i + 1)}" loading="lazy" style="aspect-ratio:3/4;object-fit:cover;width:100%;">
        </div>
    `).join('');
}

/* ---- 渲染产品卡片 ---- */
async function loadProducts() {
    const container = document.getElementById('products-grid');
    if (!container) return;

    const products = await DATA_LOADER.getProducts();

    if (products.length === 0) {
        container.innerHTML = '<p class="col-span-full text-center text-gray-600 py-12">暂无产品信息</p>';
        return;
    }

    container.innerHTML = products.map((p, i) => `
        <div class="card-hover bg-dark border border-white/5 p-8 rounded-sm transition-all duration-300">
            <div class="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-6">
                <svg class="w-7 h-7 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    ${getProductIconSVG(p.icon_svg || 'diamond')}
                </svg>
            </div>
            <h3 class="text-white text-lg font-serif font-semibold mb-3">${escapeHtml(p.name)}</h3>
            <p class="text-gray-500 text-sm leading-relaxed">${escapeHtml(p.description)}</p>
        </div>
    `).join('');
}

/* ---- 渲染联系方式 ---- */
async function loadContact() {
    const container = document.getElementById('contact-dynamic');
    if (!container) return;

    const info = await DATA_LOADER.getContactInfo();

    container.innerHTML = `
        <div class="space-y-8">
            <div class="flex items-start gap-5">
                <div class="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg class="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                </div>
                <div>
                    <p class="text-gray-500 text-xs tracking-wider mb-1">工厂地址</p>
                    <p class="text-white text-lg">${escapeHtml(info.address || '')}</p>
                    <p class="text-gray-600 text-sm">${escapeHtml(info.address_detail || '')}</p>
                </div>
            </div>
            <div class="flex items-start gap-5">
                <div class="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg class="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                    </svg>
                </div>
                <div>
                    <p class="text-gray-500 text-xs tracking-wider mb-1">联系电话</p>
                    <p class="text-white text-lg">${escapeHtml(info.phone || '')}</p>
                    <p class="text-gray-600 text-sm">（${escapeHtml(info.contact_person || '')}）</p>
                </div>
            </div>
            <div class="flex items-start gap-5">
                <div class="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg class="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
                    </svg>
                </div>
                <div>
                    <p class="text-gray-500 text-xs tracking-wider mb-1">微信咨询</p>
                    <p class="text-white text-lg">${escapeHtml(info.wechat || '')}</p>
                    <p class="text-gray-600 text-sm">扫码或搜索添加微信</p>
                </div>
            </div>
        </div>
    `;

    // 更新致电按钮
    const telBtn = document.getElementById('contact-tel-btn');
    if (telBtn && info.backup_phone) {
        telBtn.href = 'tel:' + info.backup_phone;
        telBtn.textContent = '致电咨询: ' + info.backup_phone;
    }
}

/* ---- 动态年份 ---- */
function updateFooterYear() {
    const el = document.getElementById('footer-year');
    if (el) el.textContent = new Date().getFullYear();
}

/* ---- HTML 转义 ---- */
function escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
