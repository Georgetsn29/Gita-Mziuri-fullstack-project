function animationNum(el, start, end, duration = 5000) {
    const startTime = performance.now()

    function update(now) {
        const elapsed = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        const current = Math.round(start + (end - start) * progress)

        el.textContent = current

        if (progress < 1) {
            requestAnimationFrame(update)
        }
    }

    requestAnimationFrame(update)
}
document.querySelectorAll('.counter-item').forEach((el) => {
    const target = Number(el.dataset.target)
    animationNum(el, 0, target, 5000)
})