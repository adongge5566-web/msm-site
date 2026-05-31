/* 数据加载器 - REST API 方式 */

var DATA_LOADER = {
    getGalleryImages: function () {
        return supabaseAPI('gallery_images?is_visible=eq.true&order=sort_order.desc')
            .then(function (data) {
                if (data && data.length > 0) {
                    return data.map(function (img) {
                        return { url: img.image_data || img.storage_url || '', title: img.title || '', id: img.id };
                    });
                }
                return DATA_LOADER._fallbackGallery();
            })
            .catch(function (err) {
                console.warn('图集加载失败:', err.message);
                return DATA_LOADER._fallbackGallery();
            });
    },

    getProducts: function () {
        return supabaseAPI('products?is_visible=eq.true&order=sort_order.desc')
            .then(function (data) {
                if (data && data.length > 0) return data;
                return DATA_LOADER._fallbackProducts();
            })
            .catch(function (err) {
                console.warn('产品加载失败:', err.message);
                return DATA_LOADER._fallbackProducts();
            });
    },

    getContactInfo: function () {
        return supabaseAPI('contact_info')
            .then(function (data) {
                if (data && data.length > 0) {
                    var info = {};
                    data.forEach(function (row) { info[row.field_key] = row.field_value; });
                    return info;
                }
                return DATA_LOADER._fallbackContact();
            })
            .catch(function (err) {
                console.warn('联系方式加载失败:', err.message);
                return DATA_LOADER._fallbackContact();
            });
    },

    _fallbackGallery: function () {
        return [
            { url: 'https://placehold.co/600x800/1c1c2a/c9a96e?text=产品图1', title: '双面羊绒大衣', id: 'fb-1' },
            { url: 'https://placehold.co/600x800/1c1c2a/c9a96e?text=产品图2', title: '高端定制款', id: 'fb-2' },
            { url: 'https://placehold.co/600x800/1c1c2a/c9a96e?text=产品图3', title: '轻奢设计款', id: 'fb-3' },
        ];
    },

    _fallbackProducts: function () {
        return [
            { name: '经典双面羊绒大衣', description: '手工双面缝制，版型挺括，手感柔软细腻，是秋冬女装的王牌品类。', icon_svg: 'diamond', id: 'fp-1' },
            { name: '轻奢设计款', description: '联合资深设计师开发，紧跟国际流行趋势，满足品牌差异化需求。', icon_svg: 'check', id: 'fp-2' },
            { name: '快时尚翻单款', description: '快速响应市场变化，稳定供应链支持，极速翻单不掉队。', icon_svg: 'bolt', id: 'fp-3' },
            { name: '国潮新中式', description: '融合传统东方美学与现代剪裁，打造有文化底蕴的女装大衣。', icon_svg: 'sparkle', id: 'fp-4' },
        ];
    },

    _fallbackContact: function () {
        return {
            phone: '153 4275 6613', wechat: '15342756613',
            address: '湖北省武汉市', address_detail: '（盘龙城佳海安格科技）',
            work_hours: '周一至周日 8:00 - 18:00', contact_person: '王女士',
            backup_phone: '186 2787 5053',
        };
    },
};

function getProductIconSVG(name) {
    var icons = {
        'diamond': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>',
        'check': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>',
        'bolt': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/>',
        'sparkle': '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>',
    };
    return icons[name] || icons['diamond'];
}
