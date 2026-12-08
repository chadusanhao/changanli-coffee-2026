// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function () {
    initHamburger();
    initBanner();
    initFilter();
    initModal();
    initForm();
    initBackTop();
    initCart();
});

// 1. 移动端汉堡菜单
function initHamburger() {
    const hamburger = document.querySelector('.hamburger');
    const navList = document.querySelector('.nav-list');
    if (!hamburger || !navList) return;

    hamburger.addEventListener('click', function () {
        navList.classList.toggle('open');
    });

    // 点击导航链接关闭菜单
    document.querySelectorAll('.nav-list a').forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('open');
        });
    });
}

// 2. 首页轮播
function initBanner() {
    const slides = document.querySelectorAll('.banner-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.banner-prev');
    const nextBtn = document.querySelector('.banner-next');
    if (!slides.length) return;

    let current = 0;
    let timer = null;

    function showSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }

    function next() {
        current = (current + 1) % slides.length;
        showSlide(current);
    }

    function prev() {
        current = (current - 1 + slides.length) % slides.length;
        showSlide(current);
    }

    function autoPlay() {
        timer = setInterval(next, 4000);
    }

    function stopPlay() {
        clearInterval(timer);
    }

    prevBtn && prevBtn.addEventListener('click', prev);
    nextBtn && nextBtn.addEventListener('click', next);

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            current = i;
            showSlide(current);
        });
    });

    const banner = document.querySelector('.banner');
    banner.addEventListener('mouseenter', stopPlay);
    banner.addEventListener('mouseleave', autoPlay);

    autoPlay();
}

// 3. 分类筛选
function initFilter() {
    const tabs = document.querySelectorAll('.filter-tab');
    const items = document.querySelectorAll('[data-category]');
    if (!tabs.length) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const cate = this.dataset.cate;

            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            items.forEach(item => {
                if (cate === 'all' || item.dataset.category === cate) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// 4. 弹窗控制
function initModal() {
    // 关闭按钮
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', function () {
            this.closest('.modal-mask').classList.remove('show');
        });
    });

    // 点击遮罩关闭
    document.querySelectorAll('.modal-mask').forEach(mask => {
        mask.addEventListener('click', function (e) {
            if (e.target === this) {
                this.classList.remove('show');
            }
        });
    });

    // 活动报名按钮
    document.querySelectorAll('.btn-signup').forEach(btn => {
        btn.addEventListener('click', function () {
            const name = this.dataset.name || '';
            document.querySelector('#activity-name').value = name;
            document.querySelector('#signup-modal').classList.add('show');
        });
    });

    // 文创详情
    document.querySelectorAll('.goods-card').forEach(card => {
        card.addEventListener('click', function () {
            const name = this.dataset.name;
            const price = this.dataset.price;
            const desc = this.dataset.desc;
            const img = this.dataset.img;
            const tags = this.dataset.tags ? this.dataset.tags.split(',') : [];

            document.querySelector('#modal-goods-name').textContent = name;
            document.querySelector('#modal-goods-price').textContent = '¥' + price;
            document.querySelector('#modal-goods-desc').textContent = desc;
            document.querySelector('#modal-goods-img').src = img;

            const tagsBox = document.querySelector('#modal-goods-tags');
            tagsBox.innerHTML = '';
            tags.forEach(tag => {
                const span = document.createElement('span');
                span.className = 'goods-tag';
                span.textContent = tag;
                tagsBox.appendChild(span);
            });

            document.querySelector('#goods-modal').classList.add('show');
        });
    });
}

// 5. 表单验证
function initForm() {
    const form = document.querySelector('#signup-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        let valid = true;

        // 姓名
        const name = form.querySelector('#name');
        const nameTip = form.querySelector('#name-tip');
        if (!name.value.trim()) {
            nameTip.textContent = '请输入姓名';
            valid = false;
        } else {
            nameTip.textContent = '';
        }

        // 手机号
        const phone = form.querySelector('#phone');
        const phoneTip = form.querySelector('#phone-tip');
        const phoneReg = /^1[3-9]\d{9}$/;
        if (!phone.value.trim()) {
            phoneTip.textContent = '请输入手机号';
            valid = false;
        } else if (!phoneReg.test(phone.value)) {
            phoneTip.textContent = '手机号格式不正确';
            valid = false;
        } else {
            phoneTip.textContent = '';
        }

        // 人数
        const num = form.querySelector('#people');
        const numTip = form.querySelector('#people-tip');
        const count = parseInt(num.value);
        if (!count || count < 1) {
            numTip.textContent = '请输入正确人数';
            valid = false;
        } else if (count > 4) {
            numTip.textContent = '单次报名最多4人';
            valid = false;
        } else {
            numTip.textContent = '';
        }

        if (valid) {
            alert('报名成功！我们会尽快与您联系确认。');
            form.reset();
            document.querySelector('#signup-modal').classList.remove('show');
        }
    });

    // 联系表单
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = contactForm.querySelector('#cname').value.trim();
            const phone = contactForm.querySelector('#cphone').value.trim();
            if (!name || !phone) {
                alert('请填写姓名和联系方式');
                return;
            }
            alert('提交成功！我们会在1个工作日内与您联系。');
            contactForm.reset();
        });
    }
}

// 6. 回到顶部
function initBackTop() {
    const btn = document.querySelector('.back-top');
    if (!btn) return;

    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            btn.classList.add('show');
        } else {
            btn.classList.remove('show');
        }
    });

    btn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// 7. 购物车角标
function initCart() {
    const addBtns = document.querySelectorAll('.btn-add-cart');
    const badge = document.querySelector('.cart-badge');
    let count = 0;

    addBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            count++;
            if (badge) badge.textContent = count;
        });
    });
}
