// 紙吹雪（紙ふぶき）アニメーションエンジン
class ConfettiShower {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.numberOfParticles = 120;
        this.colors = [
            '#ffd700', '#ff007f', '#00e5ff', '#76ff03', 
            '#ffffff', '#ff9100', '#e040fb', '#f50057'
        ];

        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.width = this.canvas.width = window.innerWidth;
        this.height = this.canvas.height = window.innerHeight;
    }

    createParticle() {
        return {
            x: Math.random() * this.width,
            y: Math.random() * -this.height,
            size: Math.random() * 8 + 6,
            color: this.colors[Math.floor(Math.random() * this.colors.length)],
            vx: Math.random() * 2 - 1,
            vy: Math.random() * 3 + 2,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5,
            oscillationSpeed: Math.random() * 0.05 + 0.02,
            step: 0,
            shape: Math.random() > 0.3 ? 'rect' : 'circle'
        };
    }

    init() {
        this.particles = [];
        for (let i = 0; i < this.numberOfParticles; i++) {
            const p = this.createParticle();
            p.y = Math.random() * this.height; // 初期配置
            this.particles.push(p);
        }
    }

    update() {
        this.ctx.clearRect(0, 0, this.width, this.height);

        this.particles.forEach((p) => {
            p.step += p.oscillationSpeed;
            p.x += p.vx + Math.sin(p.step) * 1.5;
            p.y += p.vy;
            p.rotation += p.rotationSpeed;

            // 画面下部に到達したら上から再降下
            if (p.y > this.height + 20) {
                p.y = -20;
                p.x = Math.random() * this.width;
            }

            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate((p.rotation * Math.PI) / 180);

            this.ctx.fillStyle = p.color;
            if (p.shape === 'rect') {
                this.ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
            } else {
                this.ctx.beginPath();
                this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                this.ctx.fill();
            }

            this.ctx.restore();
        });

        requestAnimationFrame(() => this.update());
    }

    burst() {
        // ボタン押下時の祝福紙吹雪の追加
        for (let i = 0; i < 50; i++) {
            const p = this.createParticle();
            p.x = this.width / 2;
            p.y = this.height / 2;
            p.vx = (Math.random() - 0.5) * 12;
            p.vy = (Math.random() - 0.5) * 12 - 4;
            this.particles.push(p);
        }
    }
}

// 読み込み時に紙吹雪スタート
let confetti;
window.addEventListener('DOMContentLoaded', () => {
    confetti = new ConfettiShower('confetti-canvas');
    confetti.init();
    confetti.update();
});

// ボタンアクション
function triggerCelebration() {
    if (confetti) {
        confetti.burst();
    }
    alert('🎉 ご当選おめでとうございます！\n旅行の手続きおよび日程の詳細は、登録されたメールアドレス宛にお送りいたしました。');
}