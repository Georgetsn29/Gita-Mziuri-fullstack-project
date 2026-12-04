const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

function animationNum(el, start, end, duration = 1800) {
    if (prefersReducedMotion || start === end) {
        el.textContent = end;
        return;
    }

    const startTime = performance.now();

    function update(now) {
        const elapsed = now - startTime;
        const linearProgress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutCubic(linearProgress);
        const current = Math.round(start + (end - start) * easedProgress);

        el.textContent = current;

        if (linearProgress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

const section = document.querySelector('.counter-section');

if (section) {
    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                entry.target.querySelectorAll('.counter').forEach((el) => {
                    const target = Number(el.dataset.target);
                    animationNum(el, 0, target, 1800);
                });

                obs.unobserve(entry.target);
            });
        },
        {
            threshold: 0.25,
        }
    );

    observer.observe(section);
}