        // --- Visual FX System (Moved Up) ---
        class Particle {
            constructor(x, y, color, speed, life) {
                this.x = x; this.y = y; this.color = color;
                this.angle = Math.random() * Math.PI * 2;
                this.speed = Math.random() * speed;
                this.life = life; this.maxLife = life; this.size = Math.random() * 4 + 2;
            }
            update(dt) {
                this.x += Math.cos(this.angle) * this.speed;
                this.y += Math.sin(this.angle) * this.speed;
                this.life -= dt; this.size *= 0.95;
            }
            draw(ctx) {
                ctx.fillStyle = this.color; ctx.globalAlpha = this.life / this.maxLife;
                ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI*2); ctx.fill(); ctx.globalAlpha = 1;
            }
        }

        class FloatingText {
            constructor(x, y, text, color) {
                this.x = x; this.y = y; this.text = text; this.color = color; this.life = 1000; this.yVel = -0.5;
            }
            update(dt) { this.y += this.yVel * (dt/16); this.life -= dt; }
            draw(ctx) {
                ctx.fillStyle = this.color; ctx.font = "bold 16px Inter"; ctx.textAlign = "center";
                ctx.shadowColor = "black"; ctx.shadowBlur = 2; ctx.globalAlpha = Math.min(1, this.life / 500);
                ctx.fillText(this.text, this.x, this.y); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
            }
        }

        function spawnParticles(x, y, count, color) {
            for(let i=0; i<count; i++) game.particles.push(new Particle(x, y, color, 3, 500 + Math.random()*300));
        }
        function spawnText(x, y, text, color="#fff") {
            game.floatingTexts.push(new FloatingText(x, y, text, color));
        }
        function shakeScreen(amount) { game.shake = amount; }

        function updateParticles(dt) {
            for (let i = game.particles.length - 1; i >= 0; i--) {
                let p = game.particles[i];
                p.update(dt);
                if (p.life <= 0) game.particles.splice(i, 1);
            }
            for (let i = game.floatingTexts.length - 1; i >= 0; i--) {
                let t = game.floatingTexts[i];
                t.update(dt);
                if (t.life <= 0) game.floatingTexts.splice(i, 1);
            }
        }

