/**
 * 像素风渲染器 - 用Canvas绘制精致的像素画风格背景和角色
 */

const PixelRenderer = {
    // ===== 调色板 =====
    palette: {
        // 自然色
        grass1: '#4a8c3f',
        grass2: '#3d7a35',
        grass3: '#5a9c4f',
        tree1: '#2d5a27',
        tree2: '#1f4a1c',
        treeTrunk: '#6b4423',
        path: '#c4a882',
        pathEdge: '#9b8060',
        water: '#4a90d9',
        waterLight: '#6ab0f0',
        // 天空
        skyTop: '#1a1a3e',
        skyMid: '#2d2d5c',
        skyBot: '#3d3d7a',
        stars: '#ffeaa7',
        // 教室
        floor: '#e8d5b0',
        wall: '#f5e6d0',
        desk: '#b07840',
        deskDark: '#8b5e30',
        blackboard: '#2d5a4a',
        blackboardFrame: '#8b6914',
        // 角色
        skinLight: '#ffdbac',
        skinMid: '#f0c090',
        girlHair: '#3d2b1f',
        girlClothes: '#87ceeb',
        girlClothesD: '#5a9fc0',
        boyHair: '#1a1a2a',
        boyClothes: '#2d2d3d',
        boyClothesD: '#1a1a2a',
    },

    // ===== 绘制星空背景 =====
    drawStarryBg(canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const w = canvas.width, h = canvas.height;

        // 渐变天空
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#0a0a1a');
        grad.addColorStop(0.4, '#141428');
        grad.addColorStop(0.7, '#1e1e3c');
        grad.addColorStop(1, '#28284a');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // 星星（像素点）
        for (let i = 0; i < 120; i++) {
            const x = Math.floor(Math.random() * w);
            const y = Math.floor(Math.random() * h * 0.8);
            const size = Math.random() > 0.85 ? 2 : 1;
            const alpha = 0.3 + Math.random() * 0.7;
            ctx.fillStyle = `rgba(255, 234, 167, ${alpha})`;
            ctx.fillRect(x, y, size, size);
        }

        // 几颗亮星
        const brightStars = [[w*0.2, h*0.15], [w*0.7, h*0.1], [w*0.85, h*0.3], [w*0.1, h*0.4]];
        brightStars.forEach(([sx, sy]) => {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.fillRect(sx, sy, 2, 2);
            ctx.fillStyle = 'rgba(255, 234, 167, 0.4)';
            ctx.fillRect(sx-1, sy, 4, 2);
            ctx.fillRect(sx, sy-1, 2, 4);
        });
    },

    // ===== 绘制地图背景（升级版：星云+银河+多层远景）=====
    drawMapBg(canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const w = canvas.width, h = canvas.height;

        // 深邃夜空渐变 - 多层次从深蓝到暖紫
        const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
        skyGrad.addColorStop(0, '#050810');
        skyGrad.addColorStop(0.15, '#0a1025');
        skyGrad.addColorStop(0.35, '#0f1535');
        skyGrad.addColorStop(0.55, '#151a40');
        skyGrad.addColorStop(0.75, '#1a1f4a');
        skyGrad.addColorStop(0.9, '#1e2850');
        skyGrad.addColorStop(1, '#0f1a2a');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, w, h);

        // 星云效果 - 柔和的彩色光晕
        this.drawNebula(ctx, w * 0.2, h * 0.15, 120, 'rgba(100, 60, 180, 0.06)');
        this.drawNebula(ctx, w * 0.75, h * 0.25, 100, 'rgba(60, 100, 200, 0.05)');
        this.drawNebula(ctx, w * 0.5, h * 0.6, 150, 'rgba(80, 40, 120, 0.04)');
        this.drawNebula(ctx, w * 0.15, h * 0.7, 80, 'rgba(40, 80, 160, 0.05)');

        // 银河带 - 斜向的密集星带
        this.drawMilkyWay(ctx, w, h);

        // 背景星星（多层次）
        // 远处暗淡小星
        for (let i = 0; i < 80; i++) {
            const x = Math.floor(Math.random() * w);
            const y = Math.floor(Math.random() * h * 0.85);
            const alpha = 0.15 + Math.random() * 0.3;
            ctx.fillStyle = `rgba(200, 210, 255, ${alpha})`;
            ctx.fillRect(x, y, 1, 1);
        }
        // 中等亮度星
        for (let i = 0; i < 40; i++) {
            const x = Math.floor(Math.random() * w);
            const y = Math.floor(Math.random() * h * 0.75);
            const alpha = 0.4 + Math.random() * 0.4;
            ctx.fillStyle = `rgba(255, 250, 240, ${alpha})`;
            ctx.fillRect(x, y, 1, 1);
        }
        // 亮星（带色彩）
        for (let i = 0; i < 15; i++) {
            const x = Math.floor(Math.random() * w);
            const y = Math.floor(Math.random() * h * 0.6);
            const colors = ['255,250,220', '200,220,255', '255,200,200', '220,255,220'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            ctx.fillStyle = `rgba(${color}, 0.9)`;
            ctx.fillRect(x, y, 2, 2);
            // 十字光芒
            ctx.fillStyle = `rgba(${color}, 0.3)`;
            ctx.fillRect(x - 1, y, 4, 2);
            ctx.fillRect(x, y - 1, 2, 4);
        }

        // 月亮（带光晕和环形山纹理）
        const moonX = w * 0.82, moonY = h * 0.08;
        // 外层光晕
        const moonGlow = ctx.createRadialGradient(moonX, moonY, 15, moonX, moonY, 60);
        moonGlow.addColorStop(0, 'rgba(255, 250, 230, 0.12)');
        moonGlow.addColorStop(0.5, 'rgba(200, 210, 255, 0.05)');
        moonGlow.addColorStop(1, 'rgba(200, 210, 255, 0)');
        ctx.fillStyle = moonGlow;
        ctx.fillRect(moonX - 60, moonY - 60, 120, 120);
        // 月亮本体
        ctx.fillStyle = '#f0edd8';
        ctx.beginPath();
        ctx.arc(moonX, moonY, 18, 0, Math.PI * 2);
        ctx.fill();
        // 环形山
        ctx.fillStyle = 'rgba(180, 175, 160, 0.4)';
        ctx.beginPath(); ctx.arc(moonX - 5, moonY - 3, 4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(moonX + 6, moonY + 5, 3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(moonX + 2, moonY - 7, 2, 0, Math.PI * 2); ctx.fill();
        // 月亮高光
        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.beginPath(); ctx.arc(moonX - 6, moonY - 6, 6, 0, Math.PI * 2); ctx.fill();

        // 远景山脉（多层）
        // 最远层 - 淡蓝色
        this.drawMountainLayer(ctx, w, h, h * 0.82, '#0d1520', 0.008, 25, 15);
        // 中间层 - 深蓝绿
        this.drawMountainLayer(ctx, w, h, h * 0.86, '#0a1a15', 0.012, 20, 10);
        // 最近层 - 深绿
        this.drawMountainLayer(ctx, w, h, h * 0.9, '#0d1f12', 0.02, 15, 8);

        // 底部地面
        const groundY = h * 0.92;
        const groundGrad = ctx.createLinearGradient(0, groundY, 0, h);
        groundGrad.addColorStop(0, '#152515');
        groundGrad.addColorStop(1, '#0a150a');
        ctx.fillStyle = groundGrad;
        ctx.fillRect(0, groundY, w, h - groundY);

        // 像素树（分布在底部两侧）
        const treePositions = [
            [12, h * 0.87], [w - 35, h * 0.88],
            [45, h * 0.90], [w - 65, h * 0.86],
            [w * 0.15, h * 0.92], [w * 0.85, h * 0.91],
        ];
        treePositions.forEach(([tx, ty]) => this.drawTree(ctx, tx, ty));

        // 地面上的小花/草丛装饰
        for (let i = 0; i < 30; i++) {
            const fx = Math.random() * w;
            const fy = groundY + Math.random() * (h - groundY) * 0.6;
            const colors = ['#3a6a3a', '#4a7a4a', '#2a5a2a'];
            ctx.fillStyle = colors[Math.floor(Math.random() * 3)];
            ctx.fillRect(fx, fy, 2, 3);
            if (Math.random() > 0.7) {
                // 小花
                ctx.fillStyle = Math.random() > 0.5 ? '#ffaacc' : '#aaccff';
                ctx.fillRect(fx, fy - 1, 1, 1);
            }
        }

        // 萤火虫效果（底部区域的小光点）
        for (let i = 0; i < 8; i++) {
            const fx = Math.random() * w;
            const fy = h * 0.85 + Math.random() * h * 0.1;
            ctx.fillStyle = `rgba(180, 255, 150, ${0.3 + Math.random() * 0.4})`;
            ctx.fillRect(fx, fy, 2, 2);
            ctx.fillStyle = `rgba(180, 255, 150, 0.1)`;
            ctx.fillRect(fx - 1, fy - 1, 4, 4);
        }
    },

    // 绘制星云光晕
    drawNebula(ctx, x, y, radius, color) {
        const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
        grad.addColorStop(0, color);
        grad.addColorStop(0.5, color.replace(/[\d.]+\)$/, '0.03)'));
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
    },

    // 绘制银河带
    drawMilkyWay(ctx, w, h) {
        // 斜向的密集星点带
        const angle = -0.3;
        const centerX = w * 0.5, centerY = h * 0.4;
        for (let i = 0; i < 200; i++) {
            const t = (Math.random() - 0.5) * w * 1.2;
            const spread = (Math.random() - 0.5) * 60;
            const x = centerX + t * Math.cos(angle) - spread * Math.sin(angle);
            const y = centerY + t * Math.sin(angle) + spread * Math.cos(angle);
            if (x < 0 || x > w || y < 0 || y > h) continue;
            const alpha = 0.1 + Math.random() * 0.25;
            const size = Math.random() > 0.9 ? 2 : 1;
            ctx.fillStyle = `rgba(200, 210, 255, ${alpha})`;
            ctx.fillRect(x, y, size, size);
        }
        // 银河中心光晕
        const mwGrad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 80);
        mwGrad.addColorStop(0, 'rgba(150, 160, 220, 0.04)');
        mwGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = mwGrad;
        ctx.fillRect(0, 0, w, h);
    },

    // 绘制山脉层
    drawMountainLayer(ctx, w, h, baseY, color, freq, amp, detail) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 2) {
            const y = baseY + Math.sin(x * freq) * amp + Math.sin(x * freq * 2.5) * detail;
            ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();
    },

    // ===== 绘制像素树 =====
    drawTree(ctx, x, y) {
        // 树干
        ctx.fillStyle = this.palette.treeTrunk;
        ctx.fillRect(x + 8, y + 20, 6, 14);
        ctx.fillStyle = '#5a3a1a';
        ctx.fillRect(x + 10, y + 22, 2, 10);

        // 树冠（三层）
        ctx.fillStyle = this.palette.tree1;
        ctx.fillRect(x + 2, y + 10, 18, 12);
        ctx.fillStyle = this.palette.grass1;
        ctx.fillRect(x + 4, y + 4, 14, 10);
        ctx.fillStyle = this.palette.grass3;
        ctx.fillRect(x + 6, y, 10, 8);

        // 高光
        ctx.fillStyle = 'rgba(100, 200, 80, 0.3)';
        ctx.fillRect(x + 6, y + 4, 4, 4);
    },

    // ===== 绘制教室背景 =====
    drawClassroomBg(canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const w = canvas.width, h = canvas.height;

        // 墙壁
        ctx.fillStyle = '#f5e8d5';
        ctx.fillRect(0, 0, w, h * 0.55);

        // 墙壁纹理
        for (let i = 0; i < 200; i++) {
            ctx.fillStyle = `rgba(200, 180, 150, ${Math.random() * 0.2})`;
            ctx.fillRect(Math.random() * w, Math.random() * h * 0.55, 3, 3);
        }

        // 地板
        const floorGrad = ctx.createLinearGradient(0, h*0.55, 0, h);
        floorGrad.addColorStop(0, '#d4b896');
        floorGrad.addColorStop(1, '#c4a880');
        ctx.fillStyle = floorGrad;
        ctx.fillRect(0, h * 0.55, w, h * 0.45);

        // 地板格子
        ctx.strokeStyle = 'rgba(180, 150, 120, 0.3)';
        ctx.lineWidth = 1;
        for (let x = 0; x < w; x += 40) {
            ctx.beginPath();
            ctx.moveTo(x, h * 0.55);
            ctx.lineTo(x, h);
            ctx.stroke();
        }
        for (let y = h * 0.55; y < h; y += 30) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }

        // 黑板
        const bw = Math.min(w * 0.4, 300);
        const bx = (w - bw) / 2;
        ctx.fillStyle = this.palette.blackboardFrame;
        ctx.fillRect(bx - 6, 30, bw + 12, 130);
        ctx.fillStyle = this.palette.blackboard;
        ctx.fillRect(bx, 36, bw, 118);
        // 黑板上的粉笔字
        ctx.fillStyle = 'rgba(255,255,255,0.6)';
        ctx.font = '10px monospace';
        ctx.fillText('9月', bx + 20, 70);

        // 窗户
        this.drawWindow(ctx, 40, 40, 80, 100);
        if (w > 500) this.drawWindow(ctx, w - 130, 40, 80, 100);

        // 阳光效果
        ctx.fillStyle = 'rgba(255, 240, 200, 0.08)';
        ctx.beginPath();
        ctx.moveTo(40, 40);
        ctx.lineTo(200, h * 0.7);
        ctx.lineTo(40, h * 0.7);
        ctx.fill();
    },

    drawWindow(ctx, x, y, w, h) {
        ctx.fillStyle = '#8b7355';
        ctx.fillRect(x - 4, y - 4, w + 8, h + 8);
        ctx.fillStyle = '#b0d4f1';
        ctx.fillRect(x, y, w, h);
        // 窗格
        ctx.fillStyle = '#8b7355';
        ctx.fillRect(x + w/2 - 2, y, 4, h);
        ctx.fillRect(x, y + h/2 - 2, w, 4);
        // 光晕
        ctx.fillStyle = 'rgba(255,255,200,0.2)';
        ctx.fillRect(x + 2, y + 2, w/2 - 4, h/2 - 4);
    },

    // ===== 绘制暖色叙事背景 =====
    drawNarrativeBg(canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const w = canvas.width, h = canvas.height;

        // 暖色渐变
        const grad = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, Math.max(w,h)*0.7);
        grad.addColorStop(0, '#2a1a30');
        grad.addColorStop(0.5, '#1a1020');
        grad.addColorStop(1, '#0d0810');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // 漂浮的光粒子
        for (let i = 0; i < 60; i++) {
            const x = Math.random() * w;
            const y = Math.random() * h;
            const alpha = 0.1 + Math.random() * 0.3;
            const size = Math.random() > 0.8 ? 3 : 2;
            ctx.fillStyle = `rgba(255, 200, 150, ${alpha})`;
            ctx.fillRect(x, y, size, size);
        }
    },

    // ===== 绘制像素角色（精致版 - 11x16网格, 4px/格）=====
    drawGirl(canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const p = 4; // 每像素格4px，11*4=44 正好canvas宽

        // 女孩：浅蓝衣服、长发、可爱
        // 头发顶部
        ctx.fillStyle = this.palette.girlHair;
        ctx.fillRect(3*p, 0*p, 5*p, 1*p);   // 最顶
        ctx.fillRect(2*p, 1*p, 7*p, 2*p);   // 头发主体
        // 长发两侧（垂到身体）
        ctx.fillRect(2*p, 3*p, 1*p, 8*p);   // 左长发
        ctx.fillRect(8*p, 3*p, 1*p, 8*p);   // 右长发
        // 刘海
        ctx.fillRect(3*p, 3*p, 5*p, 1*p);

        // 脸
        ctx.fillStyle = this.palette.skinLight;
        ctx.fillRect(3*p, 4*p, 5*p, 4*p);

        // 眼睛
        ctx.fillStyle = '#2d2d2d';
        ctx.fillRect(4*p, 5*p, 1*p, 1*p);
        ctx.fillRect(6*p, 5*p, 1*p, 1*p);

        // 腮红
        ctx.fillStyle = 'rgba(255,120,120,0.5)';
        ctx.fillRect(3*p, 6*p, 1*p, 1*p);
        ctx.fillRect(7*p, 6*p, 1*p, 1*p);

        // 嘴（小微笑）
        ctx.fillStyle = '#e07a7a';
        ctx.fillRect(5*p, 7*p, 1*p, 1*p);

        // 身体（浅蓝色连衣裙）
        ctx.fillStyle = this.palette.girlClothes;
        ctx.fillRect(3*p, 8*p, 5*p, 5*p);
        // 领口
        ctx.fillStyle = this.palette.girlClothesD;
        ctx.fillRect(4*p, 8*p, 3*p, 1*p);
        // 裙摆（略宽）
        ctx.fillStyle = this.palette.girlClothes;
        ctx.fillRect(2*p, 12*p, 7*p, 1*p);

        // 腿
        ctx.fillStyle = this.palette.skinLight;
        ctx.fillRect(4*p, 13*p, 1*p, 2*p);
        ctx.fillRect(6*p, 13*p, 1*p, 2*p);

        // 鞋
        ctx.fillStyle = '#fff';
        ctx.fillRect(4*p, 15*p, 1*p, 1*p);
        ctx.fillRect(6*p, 15*p, 1*p, 1*p);
    },

    drawBoy(canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const p = 4;

        // 男孩：黑色衣服、短发、帅气、和女孩同高
        // 头发
        ctx.fillStyle = this.palette.boyHair;
        ctx.fillRect(4*p, 0*p, 3*p, 1*p);   // 顶
        ctx.fillRect(3*p, 1*p, 5*p, 2*p);   // 主体
        // 刘海
        ctx.fillRect(3*p, 3*p, 5*p, 1*p);

        // 脸
        ctx.fillStyle = this.palette.skinLight;
        ctx.fillRect(3*p, 4*p, 5*p, 4*p);

        // 眼睛
        ctx.fillStyle = '#1a1a2a';
        ctx.fillRect(4*p, 5*p, 1*p, 1*p);
        ctx.fillRect(6*p, 5*p, 1*p, 1*p);

        // 嘴（阳光笑容）
        ctx.fillStyle = '#d4756a';
        ctx.fillRect(5*p, 7*p, 1*p, 1*p);

        // 身体（黑色上衣）
        ctx.fillStyle = this.palette.boyClothes;
        ctx.fillRect(3*p, 8*p, 5*p, 5*p);
        // 领口
        ctx.fillStyle = '#4a4a5a';
        ctx.fillRect(4*p, 8*p, 3*p, 1*p);
        // 手臂
        ctx.fillStyle = this.palette.boyClothes;
        ctx.fillRect(2*p, 9*p, 1*p, 3*p);
        ctx.fillRect(8*p, 9*p, 1*p, 3*p);

        // 裤子
        ctx.fillStyle = '#3a3a4a';
        ctx.fillRect(4*p, 13*p, 1*p, 2*p);
        ctx.fillRect(6*p, 13*p, 1*p, 2*p);

        // 鞋
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(4*p, 15*p, 1*p, 1*p);
        ctx.fillRect(6*p, 15*p, 1*p, 1*p);
    },

    // ===== 绘制过场动画的角色 =====
    drawCutsceneChars(canvas, boyX) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const p = 3; // pixel size

        // 课桌
        ctx.fillStyle = this.palette.desk;
        ctx.fillRect(80, 130, 80, 50);
        ctx.fillStyle = this.palette.deskDark;
        ctx.fillRect(80, 130, 80, 6);
        // 桌腿
        ctx.fillRect(84, 160, 6, 20);
        ctx.fillRect(150, 160, 6, 20);

        // 女孩坐着（固定位置）
        const gx = 105, gy = 95;
        // 头发
        ctx.fillStyle = this.palette.girlHair;
        ctx.fillRect(gx, gy, 24, 12);
        ctx.fillRect(gx-3, gy+8, 6, 22);
        ctx.fillRect(gx+21, gy+8, 6, 22);
        // 脸
        ctx.fillStyle = this.palette.skinLight;
        ctx.fillRect(gx+4, gy+10, 16, 14);
        // 眼睛
        ctx.fillStyle = '#2d2d2d';
        ctx.fillRect(gx+7, gy+15, 3, 3);
        ctx.fillRect(gx+14, gy+15, 3, 3);
        // 身体
        ctx.fillStyle = this.palette.girlClothes;
        ctx.fillRect(gx+2, gy+26, 20, 24);
        ctx.fillStyle = this.palette.girlClothesD;
        ctx.fillRect(gx+2, gy+26, 20, 4);

        // 男孩走过来（位置可变）
        const bx = boyX, by = 90;
        // 头发
        ctx.fillStyle = this.palette.boyHair;
        ctx.fillRect(bx, by, 22, 10);
        // 脸
        ctx.fillStyle = this.palette.skinLight;
        ctx.fillRect(bx+3, by+8, 16, 14);
        // 眼睛 + 笑容
        ctx.fillStyle = '#2d2d2d';
        ctx.fillRect(bx+6, by+13, 3, 3);
        ctx.fillRect(bx+13, by+13, 3, 3);
        ctx.fillStyle = '#d4756a';
        ctx.fillRect(bx+8, by+18, 6, 2);
        // 身体
        ctx.fillStyle = this.palette.boyClothes;
        ctx.fillRect(bx+1, by+24, 20, 26);
        ctx.fillStyle = this.palette.boyClothesD;
        ctx.fillRect(bx+1, by+24, 20, 4);
        // 腿
        ctx.fillStyle = '#3a3a4a';
        ctx.fillRect(bx+3, by+50, 7, 16);
        ctx.fillRect(bx+12, by+50, 7, 16);
    },

    // ===== 绘制叙事画面小角色 =====
    drawNarrativeChars(canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 简化版两人并排坐着的剪影
        const p = 2;
        // 女孩
        ctx.fillStyle = this.palette.girlClothes;
        ctx.fillRect(20, 40, 20, 30);
        ctx.fillStyle = this.palette.skinLight;
        ctx.fillRect(24, 28, 12, 12);
        ctx.fillStyle = this.palette.girlHair;
        ctx.fillRect(22, 24, 16, 8);
        ctx.fillRect(20, 28, 4, 16);
        ctx.fillRect(36, 28, 4, 16);

        // 男孩
        ctx.fillStyle = this.palette.boyClothes;
        ctx.fillRect(70, 38, 20, 32);
        ctx.fillStyle = this.palette.skinLight;
        ctx.fillRect(74, 26, 12, 12);
        ctx.fillStyle = this.palette.boyHair;
        ctx.fillRect(72, 22, 16, 8);
    },

    // ===== 绘制走廊背景 =====
    drawCorridorBg(canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const w = canvas.width, h = canvas.height;

        // 走廊墙壁渐变
        const wallGrad = ctx.createLinearGradient(0, 0, 0, h);
        wallGrad.addColorStop(0, '#2a2035');
        wallGrad.addColorStop(0.4, '#1f1828');
        wallGrad.addColorStop(1, '#15101e');
        ctx.fillStyle = wallGrad;
        ctx.fillRect(0, 0, w, h);

        // 走廊地板
        const floorY = h * 0.65;
        ctx.fillStyle = '#1a1520';
        ctx.fillRect(0, floorY, w, h - floorY);
        
        // 地板格子线
        ctx.strokeStyle = 'rgba(100, 80, 120, 0.2)';
        ctx.lineWidth = 1;
        for (let x = 0; x < w; x += 50) {
            ctx.beginPath();
            ctx.moveTo(x, floorY);
            ctx.lineTo(x, h);
            ctx.stroke();
        }

        // 走廊窗户（透出暖光）
        const windowCount = 3;
        const windowW = 60;
        const windowH = 80;
        const startX = (w - windowCount * 120) / 2;
        for (let i = 0; i < windowCount; i++) {
            const wx = startX + i * 120;
            const wy = h * 0.2;
            // 窗框
            ctx.fillStyle = '#3a2a40';
            ctx.fillRect(wx - 4, wy - 4, windowW + 8, windowH + 8);
            // 窗户玻璃（暖色光）
            const winGrad = ctx.createLinearGradient(wx, wy, wx, wy + windowH);
            winGrad.addColorStop(0, '#ffd89b');
            winGrad.addColorStop(1, '#f0c070');
            ctx.fillStyle = winGrad;
            ctx.fillRect(wx, wy, windowW, windowH);
            // 窗格
            ctx.fillStyle = '#3a2a40';
            ctx.fillRect(wx + windowW/2 - 2, wy, 4, windowH);
            ctx.fillRect(wx, wy + windowH/2 - 2, windowW, 4);
            // 光线投射
            ctx.fillStyle = 'rgba(255, 216, 155, 0.04)';
            ctx.beginPath();
            ctx.moveTo(wx, wy + windowH);
            ctx.lineTo(wx - 30, floorY);
            ctx.lineTo(wx + windowW + 30, floorY);
            ctx.lineTo(wx + windowW, wy + windowH);
            ctx.fill();
        }

        // 走廊尽头的教室门
        const doorW = 50;
        const doorH = 100;
        const doorX = (w - doorW) / 2;
        const doorY = floorY - doorH;
        ctx.fillStyle = '#4a3520';
        ctx.fillRect(doorX, doorY, doorW, doorH);
        ctx.fillStyle = '#3a2a18';
        ctx.fillRect(doorX + 2, doorY + 2, doorW - 4, doorH - 4);
        // 门上的班级牌
        ctx.fillStyle = '#f0e0c0';
        ctx.fillRect(doorX + 12, doorY + 10, 26, 14);
        ctx.fillStyle = '#2a2a2a';
        ctx.font = '8px monospace';
        ctx.fillText('教室', doorX + 14, doorY + 21);
        // 门把手
        ctx.fillStyle = '#c0a040';
        ctx.fillRect(doorX + doorW - 12, doorY + doorH/2, 4, 6);

        // 墙壁上的公告栏
        ctx.fillStyle = '#3a3040';
        ctx.fillRect(w * 0.1, h * 0.25, 50, 60);
        ctx.fillStyle = '#f5f0e0';
        ctx.fillRect(w * 0.1 + 4, h * 0.25 + 4, 42, 52);
        // 小纸条
        ctx.fillStyle = '#ffcccc';
        ctx.fillRect(w * 0.1 + 8, h * 0.25 + 10, 15, 12);
        ctx.fillStyle = '#ccffcc';
        ctx.fillRect(w * 0.1 + 26, h * 0.25 + 8, 15, 14);
    },

    // ===== 绘制过场：两张课桌场景 =====
    drawCutsceneDesks(canvas, state, boyX) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const cw = canvas.width, ch = canvas.height;
        const p = 3; // pixel size

        // 教室背景色
        ctx.fillStyle = '#f5e8d5';
        ctx.fillRect(0, 0, cw, ch);
        
        // 窗户（左侧）
        ctx.fillStyle = '#8b7355';
        ctx.fillRect(5, 20, 40, 60);
        ctx.fillStyle = '#b0d4f1';
        ctx.fillRect(9, 24, 32, 52);
        ctx.fillStyle = '#8b7355';
        ctx.fillRect(24, 24, 3, 52);
        ctx.fillRect(9, 48, 32, 3);
        // 阳光
        ctx.fillStyle = 'rgba(255, 240, 180, 0.15)';
        ctx.beginPath();
        ctx.moveTo(45, 20);
        ctx.lineTo(120, ch * 0.8);
        ctx.lineTo(45, ch * 0.8);
        ctx.fill();

        // 两张课桌
        const deskY = 150;
        const deskW = 80;
        const deskH = 40;
        const desk1X = 60;  // 左桌（女孩的）
        const desk2X = 160; // 右桌（男孩的）
        
        // 左桌
        ctx.fillStyle = this.palette.desk;
        ctx.fillRect(desk1X, deskY, deskW, deskH);
        ctx.fillStyle = this.palette.deskDark;
        ctx.fillRect(desk1X, deskY, deskW, 5);
        ctx.fillRect(desk1X + 5, deskY + deskH, 5, 20);
        ctx.fillRect(desk1X + deskW - 10, deskY + deskH, 5, 20);
        
        // 右桌
        ctx.fillStyle = this.palette.desk;
        ctx.fillRect(desk2X, deskY, deskW, deskH);
        ctx.fillStyle = this.palette.deskDark;
        ctx.fillRect(desk2X, deskY, deskW, 5);
        ctx.fillRect(desk2X + 5, deskY + deskH, 5, 20);
        ctx.fillRect(desk2X + deskW - 10, deskY + deskH, 5, 20);

        // 桌上的书本
        ctx.fillStyle = '#e8e0d0';
        ctx.fillRect(desk1X + 15, deskY + 8, 25, 18);
        ctx.fillStyle = '#d0c8b8';
        ctx.fillRect(desk1X + 15, deskY + 8, 25, 3);

        // 女孩（始终坐在左桌前）
        const gx = desk1X + 25;
        const gy = deskY - 55;
        this.drawSeatedGirl(ctx, gx, gy, state === 'girlBlush');

        // 男孩（根据状态决定位置和姿态）
        if (state === 'boyWalking') {
            // 男孩走动中
            const by = deskY - 55;
            this.drawWalkingBoy(ctx, boyX, by);
        } else if (state === 'boyArrived') {
            // 男孩站在右桌旁
            const bx = desk2X + 20;
            const by = deskY - 55;
            this.drawStandingBoy(ctx, bx, by);
        } else if (state === 'bothSeated' || state === 'boyTurn') {
            // 男孩坐下了
            const bx = desk2X + 20;
            const by = deskY - 50;
            this.drawSeatedBoy(ctx, bx, by, state === 'boyTurn');
            // 如果是boyTurn，桌上多一本打开的资料
            if (state === 'boyTurn') {
                ctx.fillStyle = '#f0e8d8';
                ctx.fillRect(desk2X + 20, deskY + 10, 20, 15);
                ctx.fillStyle = '#ccc';
                ctx.fillRect(desk2X + 22, deskY + 13, 16, 1);
                ctx.fillRect(desk2X + 22, deskY + 16, 12, 1);
                ctx.fillRect(desk2X + 22, deskY + 19, 14, 1);
            }
        } else if (state === 'girlBlush') {
            // 男孩坐着看资料，女孩脸红
            const bx = desk2X + 20;
            const by = deskY - 50;
            this.drawSeatedBoy(ctx, bx, by, false);
            // 资料已经在男孩桌上
            ctx.fillStyle = '#e8e0d0';
            ctx.fillRect(desk2X + 15, deskY + 8, 25, 18);
            ctx.fillStyle = '#d0c8b8';
            ctx.fillRect(desk2X + 15, deskY + 8, 25, 3);
        }
    },

    // 坐着的女孩
    drawSeatedGirl(ctx, x, y, blushing) {
        const p = 3;
        // 头发
        ctx.fillStyle = this.palette.girlHair;
        ctx.fillRect(x, y, 7*p, 3*p);
        ctx.fillRect(x - p, y + 2*p, 2*p, 7*p); // 左长发
        ctx.fillRect(x + 6*p, y + 2*p, 2*p, 7*p); // 右长发
        ctx.fillRect(x + p, y + 3*p, 5*p, p); // 刘海
        // 脸
        ctx.fillStyle = this.palette.skinLight;
        ctx.fillRect(x + p, y + 4*p, 5*p, 4*p);
        // 眼睛
        ctx.fillStyle = '#2d2d2d';
        ctx.fillRect(x + 2*p, y + 5*p, p, p);
        ctx.fillRect(x + 4*p, y + 5*p, p, p);
        // 腮红（脸红时更明显）
        const blushAlpha = blushing ? 0.8 : 0.4;
        ctx.fillStyle = `rgba(255, 100, 100, ${blushAlpha})`;
        ctx.fillRect(x + p, y + 6*p, p, p);
        ctx.fillRect(x + 5*p, y + 6*p, p, p);
        // 嘴
        ctx.fillStyle = '#e07a7a';
        ctx.fillRect(x + 3*p, y + 7*p, p, p);
        // 身体
        ctx.fillStyle = this.palette.girlClothes;
        ctx.fillRect(x + p, y + 8*p, 5*p, 6*p);
        ctx.fillStyle = this.palette.girlClothesD;
        ctx.fillRect(x + 2*p, y + 8*p, 3*p, p);
        // 手臂（放在桌上）
        ctx.fillStyle = this.palette.skinLight;
        ctx.fillRect(x - p, y + 10*p, p, 4*p);
        ctx.fillRect(x + 6*p, y + 10*p, p, 4*p);
    },

    // 走路中的男孩
    drawWalkingBoy(ctx, x, y) {
        const p = 3;
        // 头发
        ctx.fillStyle = this.palette.boyHair;
        ctx.fillRect(x + p, y, 5*p, 2*p);
        ctx.fillRect(x, y + 2*p, 7*p, p);
        // 脸
        ctx.fillStyle = this.palette.skinLight;
        ctx.fillRect(x + p, y + 3*p, 5*p, 4*p);
        // 眼睛 + 笑容
        ctx.fillStyle = '#1a1a2a';
        ctx.fillRect(x + 2*p, y + 4*p, p, p);
        ctx.fillRect(x + 4*p, y + 4*p, p, p);
        ctx.fillStyle = '#d4756a';
        ctx.fillRect(x + 3*p, y + 6*p, p, p);
        // 身体
        ctx.fillStyle = this.palette.boyClothes;
        ctx.fillRect(x + p, y + 7*p, 5*p, 5*p);
        ctx.fillStyle = '#4a4a5a';
        ctx.fillRect(x + 2*p, y + 7*p, 3*p, p);
        // 腿（走路姿态）
        ctx.fillStyle = '#3a3a4a';
        ctx.fillRect(x + 2*p, y + 12*p, 2*p, 4*p);
        ctx.fillRect(x + 4*p, y + 12*p, 2*p, 3*p);
        // 鞋
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(x + 2*p, y + 16*p, 2*p, p);
        ctx.fillRect(x + 4*p, y + 15*p, 2*p, p);
    },

    // 站着的男孩
    drawStandingBoy(ctx, x, y) {
        const p = 3;
        // 头发
        ctx.fillStyle = this.palette.boyHair;
        ctx.fillRect(x + p, y, 5*p, 2*p);
        ctx.fillRect(x, y + 2*p, 7*p, p);
        // 脸
        ctx.fillStyle = this.palette.skinLight;
        ctx.fillRect(x + p, y + 3*p, 5*p, 4*p);
        // 眼睛 + 阳光笑容
        ctx.fillStyle = '#1a1a2a';
        ctx.fillRect(x + 2*p, y + 4*p, p, p);
        ctx.fillRect(x + 4*p, y + 4*p, p, p);
        ctx.fillStyle = '#d4756a';
        ctx.fillRect(x + 2*p, y + 6*p, 3*p, p);
        // 身体
        ctx.fillStyle = this.palette.boyClothes;
        ctx.fillRect(x + p, y + 7*p, 5*p, 6*p);
        ctx.fillStyle = '#4a4a5a';
        ctx.fillRect(x + 2*p, y + 7*p, 3*p, p);
        // 手臂
        ctx.fillStyle = this.palette.boyClothes;
        ctx.fillRect(x - p, y + 8*p, p, 4*p);
        ctx.fillRect(x + 6*p, y + 8*p, p, 4*p);
        // 腿
        ctx.fillStyle = '#3a3a4a';
        ctx.fillRect(x + 2*p, y + 13*p, 2*p, 4*p);
        ctx.fillRect(x + 4*p, y + 13*p, 2*p, 4*p);
        // 鞋
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(x + 2*p, y + 17*p, 2*p, p);
        ctx.fillRect(x + 4*p, y + 17*p, 2*p, p);
    },

    // 坐着的男孩
    drawSeatedBoy(ctx, x, y, turning) {
        const p = 3;
        // 头发
        ctx.fillStyle = this.palette.boyHair;
        ctx.fillRect(x + p, y, 5*p, 2*p);
        ctx.fillRect(x, y + 2*p, 7*p, p);
        // 脸
        ctx.fillStyle = this.palette.skinLight;
        ctx.fillRect(x + p, y + 3*p, 5*p, 4*p);
        // 眼睛（转头时看向左边）
        ctx.fillStyle = '#1a1a2a';
        if (turning) {
            ctx.fillRect(x + p, y + 4*p, p, p);
            ctx.fillRect(x + 3*p, y + 4*p, p, p);
        } else {
            ctx.fillRect(x + 2*p, y + 4*p, p, p);
            ctx.fillRect(x + 4*p, y + 4*p, p, p);
        }
        // 笑容
        ctx.fillStyle = '#d4756a';
        ctx.fillRect(x + 3*p, y + 6*p, p, p);
        // 身体
        ctx.fillStyle = this.palette.boyClothes;
        ctx.fillRect(x + p, y + 7*p, 5*p, 6*p);
        ctx.fillStyle = '#4a4a5a';
        ctx.fillRect(x + 2*p, y + 7*p, 3*p, p);
        // 手臂（放在桌上）
        ctx.fillStyle = this.palette.skinLight;
        ctx.fillRect(x - p, y + 9*p, p, 4*p);
        ctx.fillRect(x + 6*p, y + 9*p, p, 4*p);
    },

    // ===== 初始化所有画布 =====
    init() {
        // 开场画面
        const introCanvas = document.getElementById('intro-canvas');
        if (introCanvas) this.drawStarryBg(introCanvas);

        // 开场角色
        const introGirl = document.getElementById('intro-girl');
        if (introGirl) this.drawGirl(introGirl);
        const introBoy = document.getElementById('intro-boy');
        if (introBoy) this.drawBoy(introBoy);

        // 响应窗口变化
        window.addEventListener('resize', () => {
            if (introCanvas) this.drawStarryBg(introCanvas);
            const mapCanvas = document.getElementById('map-canvas');
            if (mapCanvas && document.getElementById('map-screen').classList.contains('active')) {
                this.drawMapBg(mapCanvas);
            }
        });
    }
};

// ===== 地图动态动画系统（升级版）=====
const MapAnimation = {
    canvas: null,
    ctx: null,
    stars: [],
    shootingStars: [],
    particles: [],
    fireflies: [],
    nebulaPulse: 0,
    animFrameId: null,
    running: false,

    init(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        this.createElements();
        window.addEventListener('resize', () => this.resize());
    },

    resize() {
        if (!this.canvas) return;
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    },

    createElements() {
        const w = window.innerWidth, h = window.innerHeight;

        // 闪烁星星（多层次）
        this.stars = [];
        for (let i = 0; i < 80; i++) {
            this.stars.push({
                x: Math.random() * w,
                y: Math.random() * h * 0.85,
                size: Math.random() > 0.85 ? 2 : 1,
                alpha: 0.3 + Math.random() * 0.7,
                speed: 0.3 + Math.random() * 1.5,
                phase: Math.random() * Math.PI * 2,
                color: Math.random() > 0.7 ? '200,220,255' : '255,250,220',
            });
        }

        // 漂浮粒子（缓慢上升的光点）
        this.particles = [];
        for (let i = 0; i < 25; i++) {
            this.particles.push({
                x: Math.random() * w,
                y: Math.random() * h,
                size: 0.8 + Math.random() * 1.5,
                alpha: 0.15 + Math.random() * 0.35,
                speedY: -(0.15 + Math.random() * 0.3),
                speedX: (Math.random() - 0.5) * 0.2,
                hue: ['255,220,150', '180,200,255', '220,180,255'][Math.floor(Math.random() * 3)],
            });
        }

        // 萤火虫（底部区域）
        this.fireflies = [];
        for (let i = 0; i < 12; i++) {
            this.fireflies.push({
                x: Math.random() * w,
                y: h * 0.8 + Math.random() * h * 0.15,
                baseX: Math.random() * w,
                baseY: h * 0.8 + Math.random() * h * 0.15,
                size: 1.5 + Math.random() * 1.5,
                phase: Math.random() * Math.PI * 2,
                speed: 0.3 + Math.random() * 0.5,
                range: 20 + Math.random() * 40,
            });
        }

        // 流星
        this.shootingStars = [];
    },

    start() {
        if (this.running) return;
        this.running = true;
        this.animate();
    },

    stop() {
        this.running = false;
        if (this.animFrameId) {
            cancelAnimationFrame(this.animFrameId);
            this.animFrameId = null;
        }
    },

    animate() {
        if (!this.running) return;
        const ctx = this.ctx;
        const w = this.canvas.width, h = this.canvas.height;
        ctx.clearRect(0, 0, w, h);

        const now = Date.now() * 0.001;
        this.nebulaPulse = (Math.sin(now * 0.2) + 1) / 2;

        // 呼吸式星云光晕
        const nebulaAlpha = 0.02 + this.nebulaPulse * 0.02;
        const grad1 = ctx.createRadialGradient(w * 0.3, h * 0.2, 0, w * 0.3, h * 0.2, 100);
        grad1.addColorStop(0, `rgba(100, 80, 200, ${nebulaAlpha})`);
        grad1.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad1;
        ctx.fillRect(0, 0, w, h);

        const grad2 = ctx.createRadialGradient(w * 0.7, h * 0.5, 0, w * 0.7, h * 0.5, 80);
        grad2.addColorStop(0, `rgba(60, 100, 180, ${nebulaAlpha * 0.8})`);
        grad2.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad2;
        ctx.fillRect(0, 0, w, h);

        // 绘制闪烁星星
        this.stars.forEach(star => {
            const twinkle = (Math.sin(now * star.speed + star.phase) + 1) / 2;
            const alpha = star.alpha * (0.2 + twinkle * 0.8);
            ctx.fillStyle = `rgba(${star.color}, ${alpha})`;
            ctx.fillRect(star.x, star.y, star.size, star.size);
            // 十字光芒（大星星高亮时）
            if (star.size >= 2 && twinkle > 0.75) {
                ctx.fillStyle = `rgba(${star.color}, ${alpha * 0.35})`;
                ctx.fillRect(star.x - 1, star.y, star.size + 2, star.size);
                ctx.fillRect(star.x, star.y - 1, star.size, star.size + 2);
            }
        });

        // 绘制漂浮粒子
        this.particles.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX + Math.sin(now + p.y * 0.01) * 0.1;
            if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
            if (p.x < 0) p.x = w;
            if (p.x > w) p.x = 0;

            const pAlpha = p.alpha * (0.5 + Math.sin(now * 2 + p.x) * 0.5);
            ctx.fillStyle = `rgba(${p.hue}, ${pAlpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        });

        // 萤火虫（底部飘动的暖色光点）
        this.fireflies.forEach(f => {
            f.x = f.baseX + Math.sin(now * f.speed + f.phase) * f.range;
            f.y = f.baseY + Math.cos(now * f.speed * 0.7 + f.phase) * f.range * 0.5;
            const fAlpha = 0.3 + Math.sin(now * 2 + f.phase) * 0.3;

            // 光晕
            const fGrad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.size * 4);
            fGrad.addColorStop(0, `rgba(180, 255, 120, ${fAlpha * 0.6})`);
            fGrad.addColorStop(1, 'rgba(180, 255, 120, 0)');
            ctx.fillStyle = fGrad;
            ctx.fillRect(f.x - f.size * 4, f.y - f.size * 4, f.size * 8, f.size * 8);

            // 核心亮点
            ctx.fillStyle = `rgba(220, 255, 180, ${fAlpha})`;
            ctx.fillRect(Math.floor(f.x), Math.floor(f.y), 2, 2);
        });

        // 流星（随机生成，更优雅）
        if (Math.random() < 0.004 && this.shootingStars.length < 2) {
            this.shootingStars.push({
                x: Math.random() * w * 0.7 + w * 0.1,
                y: Math.random() * h * 0.25,
                len: 40 + Math.random() * 60,
                speed: 4 + Math.random() * 5,
                angle: Math.PI / 4 + (Math.random() - 0.5) * 0.4,
                life: 1,
                width: 1 + Math.random(),
            });
        }

        this.shootingStars = this.shootingStars.filter(s => {
            s.x += Math.cos(s.angle) * s.speed;
            s.y += Math.sin(s.angle) * s.speed;
            s.life -= 0.012;

            if (s.life <= 0) return false;

            const tailX = s.x - Math.cos(s.angle) * s.len * s.life;
            const tailY = s.y - Math.sin(s.angle) * s.len * s.life;

            const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
            grad.addColorStop(0, 'rgba(255,255,255,0)');
            grad.addColorStop(0.7, `rgba(200,220,255,${s.life * 0.5})`);
            grad.addColorStop(1, `rgba(255,255,255,${s.life})`);

            ctx.strokeStyle = grad;
            ctx.lineWidth = s.width;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(tailX, tailY);
            ctx.lineTo(s.x, s.y);
            ctx.stroke();

            // 头部发光
            ctx.fillStyle = `rgba(255,255,255,${s.life})`;
            ctx.beginPath();
            ctx.arc(s.x, s.y, 1.5, 0, Math.PI * 2);
            ctx.fill();

            return true;
        });

        this.animFrameId = requestAnimationFrame(() => this.animate());
    }
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    PixelRenderer.init();
    MapAnimation.init('map-anim-canvas');
});
