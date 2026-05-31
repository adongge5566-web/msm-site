/* 自动部署到 surge.sh */
const { execSync } = require('child_process');
const readline = require('readline');

const EMAIL = 'adongge5566@gmail.com';
const PASS = 'mengshuman2026';
const DOMAIN = 'mengshuman.surge.sh';
const DIR = 'public';

const { spawn } = require('child_process');
const surge = spawn('npx', ['surge', DIR, DOMAIN], {
    stdio: ['pipe', 'pipe', 'pipe'],
    shell: true,
});

let step = 0;
surge.stdout.on('data', (data) => {
    const text = data.toString();
    console.log(text);
    if (text.includes('email:')) {
        surge.stdin.write(EMAIL + '\n');
    }
    if (text.includes('password:') || text.includes('Password:')) {
        surge.stdin.write(PASS + '\n');
    }
});

surge.stderr.on('data', (data) => {
    console.log(data.toString());
});

surge.on('close', (code) => {
    console.log('\n部署完成！');
    if (code === 0) {
        console.log('网站已上线: https://' + DOMAIN);
        console.log('管理后台: https://' + DOMAIN + '/admin/');
    }
});
