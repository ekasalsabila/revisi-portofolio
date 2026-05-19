document.querySelector('.btn').addEventListener('click', function(e) {
    e.preventDefault();
    const target = this.getAttribute('href');
    document.body.style.transition = "opacity 0.6s ease";
    document.body.style.opacity = "0";
    setTimeout(() => {
        window.location.href = target;
    }, 600);
});