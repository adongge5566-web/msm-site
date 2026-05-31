/* ============================================
   灯箱组件 - 图片浏览
   支持键盘操作：Esc关闭、←→翻页
   ============================================ */

let currentIndex = 0;
let galleryImageUrls = [];

function initLightbox(images) {
    galleryImageUrls = images;
}

function openLightbox(index) {
    if (galleryImageUrls.length === 0) return;
    currentIndex = index;
    updateLightbox();
    document.getElementById('lightbox').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = '';
}

function prevImage() {
    if (galleryImageUrls.length === 0) return;
    currentIndex = (currentIndex - 1 + galleryImageUrls.length) % galleryImageUrls.length;
    updateLightbox();
}

function nextImage() {
    if (galleryImageUrls.length === 0) return;
    currentIndex = (currentIndex + 1) % galleryImageUrls.length;
    updateLightbox();
}

function updateLightbox() {
    const img = document.getElementById('lightbox-img');
    const counter = document.getElementById('lightbox-counter');
    if (img && galleryImageUrls[currentIndex]) {
        img.src = galleryImageUrls[currentIndex];
    }
    if (counter) {
        counter.textContent = (currentIndex + 1) + ' / ' + galleryImageUrls.length;
    }
}

document.addEventListener('keydown', function(e) {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
});
