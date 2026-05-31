/* 自动配置 Supabase */
const { createClient } = require('@supabase/supabase-js');

const URL = 'https://lwznqwfpomjdpdbrsxdc.supabase.co';
const ANON_KEY = 'sb_publishable_4wGwmPd-wx7VcrPf456ovg_S1yx_MXR';
const ADMIN_EMAIL = 'admin@mengshuman.com';
const ADMIN_PASSWORD = 'Msm2026!@';

const supabase = createClient(URL, ANON_KEY);

async function setup() {
    // 1. 修改表结构：storage_url 改为 image_data (TEXT 存 base64)
    console.log('=== 1. 清理旧表 ===');
    await supabase.from('gallery_images').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    console.log('  已清理（如有多余数据）');

    // 2. 创建管理员账号
    console.log('\n=== 2. 创建管理员账号 ===');
    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
    });

    if (signUpError) {
        if (signUpError.message.includes('already registered') || signUpError.message.includes('already exists')) {
            console.log('  管理员账号已存在，跳过创建');
        } else {
            console.log('  注册失败:', signUpError.message);
            console.log('  提示: 请在 Supabase 控制台 → Authentication → Users → Add User 手动创建');
            console.log('  邮箱: ' + ADMIN_EMAIL);
            console.log('  密码: ' + ADMIN_PASSWORD);
        }
    } else {
        console.log('  管理员账号已创建:', ADMIN_EMAIL);
        console.log('  密码:', ADMIN_PASSWORD);
        console.log('  ⚠ 请在 Supabase 控制台 → Authentication → Users 中确认该用户');
    }

    // 3. 验证数据库
    console.log('\n=== 3. 验证 ===');
    const tables = ['gallery_images', 'products', 'contact_info'];
    for (const t of tables) {
        const { error } = await supabase.from(t).select('count', { count: 'exact', head: true });
        console.log('  ' + t + ':', error ? '❌ ' + error.message : '✅ OK');
    }

    console.log('\n=== 完成 ===');
    console.log('管理员: ' + ADMIN_EMAIL);
    console.log('密码:   ' + ADMIN_PASSWORD);
}

setup();
