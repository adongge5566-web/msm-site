-- 萌舒蔓服饰 - Supabase 建表脚本
-- 启用扩展
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 图集图片表
CREATE TABLE IF NOT EXISTS gallery_images (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    storage_url TEXT NOT NULL,
    title TEXT DEFAULT '',
    sort_order INT DEFAULT 0,
    is_visible BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 产品表
CREATE TABLE IF NOT EXISTS products (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT DEFAULT '',
    icon_svg TEXT DEFAULT 'diamond',
    sort_order INT DEFAULT 0,
    is_visible BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 联系方式表
CREATE TABLE IF NOT EXISTS contact_info (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    field_key TEXT UNIQUE NOT NULL,
    field_value TEXT NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 网站内容表
CREATE TABLE IF NOT EXISTS site_content (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    section TEXT NOT NULL,
    field_key TEXT NOT NULL,
    field_value TEXT NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE(section, field_key)
);

-- 初始产品数据
INSERT INTO products (name, description, icon_svg, sort_order) VALUES
    ('经典双面羊绒大衣', '手工双面缝制，版型挺括，手感柔软细腻，是秋冬女装的王牌品类。', 'diamond', 4),
    ('轻奢设计款', '联合资深设计师开发，紧跟国际流行趋势，满足品牌差异化需求。', 'check', 3),
    ('快时尚翻单款', '快速响应市场变化，稳定供应链支持，极速翻单不掉队。', 'bolt', 2),
    ('国潮新中式', '融合传统东方美学与现代剪裁，打造有文化底蕴的女装大衣。', 'sparkle', 1);

-- 初始联系方式
INSERT INTO contact_info (field_key, field_value) VALUES
    ('phone', '153 4275 6613'),
    ('wechat', '15342756613'),
    ('address', '湖北省武汉市'),
    ('address_detail', '（盘龙城佳海安格科技）'),
    ('work_hours', '周一至周日 8:00 - 18:00'),
    ('contact_person', '王女士'),
    ('backup_phone', '186 2787 5053');

-- 开启行级安全
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

-- 公开读策略
CREATE POLICY "public_read_gallery" ON gallery_images FOR SELECT USING (true);
CREATE POLICY "public_read_products" ON products FOR SELECT USING (true);
CREATE POLICY "public_read_contact" ON contact_info FOR SELECT USING (true);
CREATE POLICY "public_read_site" ON site_content FOR SELECT USING (true);

-- 管理员写策略
CREATE POLICY "admin_write_gallery" ON gallery_images FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "admin_update_gallery" ON gallery_images FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "admin_delete_gallery" ON gallery_images FOR DELETE USING (auth.role() = 'authenticated');

CREATE POLICY "admin_write_products" ON products FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "admin_update_products" ON products FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "admin_delete_products" ON products FOR DELETE USING (auth.role() = 'authenticated');

CREATE POLICY "admin_all_contact" ON contact_info FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "admin_all_site" ON site_content FOR ALL USING (auth.role() = 'authenticated');
