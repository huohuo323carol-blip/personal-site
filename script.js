document.addEventListener('DOMContentLoaded', () => {
    // 平滑滚动与快速上滑切换
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                // Quick Scroll Effect
                // 1. Temporarily speed up the scroll behavior
                target.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Optional: Add a flash or slight fade if needed, but smooth scroll is usually "quick" enough natively
                // If native smooth scroll is too slow, we can use JS animation to control duration
            }
        });
    });

    // WeChat Modal Logic
    const modal = document.getElementById("wechat-modal");
    const wechatLink = document.getElementById("wechat-link");
    const span = document.getElementsByClassName("close-modal")[0];

    if (wechatLink && modal) {
        wechatLink.onclick = function(e) {
            e.preventDefault();
            modal.style.display = "block";
        }

        span.onclick = function() {
            modal.style.display = "none";
        }

        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }

    // 聚光灯与鼠标跟随
    const spotlight = document.getElementById('cursor-spotlight');
    
    document.addEventListener('mousemove', (e) => {
        // 更新聚光灯位置
        if (spotlight) {
            spotlight.style.left = e.clientX + 'px';
            spotlight.style.top = e.clientY + 'px';
        }
    });

    // 文字遮罩动画（可选）
    const glitchTexts = document.querySelectorAll('.glitch-text');
    const heroTextWrapper = document.querySelector('.hero-text-wrapper');

    if (heroTextWrapper) {
        heroTextWrapper.addEventListener('mouseover', () => {
            glitchTexts.forEach(text => {
                text.style.transform = 'skewX(-10deg)';
            });
        });
        
        heroTextWrapper.addEventListener('mouseout', () => {
            glitchTexts.forEach(text => {
                text.style.transform = 'skewX(0deg)';
            });
        });
    }
});