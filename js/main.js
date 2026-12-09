// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function () {
    initHamburger();
    initBanner();
    initFilter();
    initModal();
    initForm();
    initBackTop();
    initCart();
    initContactForm();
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

    // 联系表单（预约 / 会员申请）由 DOMContentLoaded 统一初始化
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

// 7. 购物车：本地存储 + 抽屉面板
const CART_KEY = 'changanli_cart';

function readCart() {
    try {
        const raw = localStorage.getItem(CART_KEY);
        const data = raw ? JSON.parse(raw) : null;
        if (!data) return [];
        if (Array.isArray(data.items)) {
            return data.items.filter(item => item && item.name && item.qty > 0);
        }
        // 兼容旧格式（只存了数量）
        if (typeof data.count === 'number' && data.count > 0) {
            return [{ name: '已选商品', price: 0, qty: data.count }];
        }
    } catch (err) { /* 隐私模式下读取失败按空车处理 */ }
    return [];
}

function writeCart(items) {
    try { localStorage.setItem(CART_KEY, JSON.stringify({ items: items })); } catch (err) { /* 忽略 */ }
    renderCartBadge(items);
    renderCartPanel(items);
}

function cartQty(items) {
    return items.reduce((sum, item) => sum + item.qty, 0);
}

function cartSum(items) {
    return items.reduce((sum, item) => sum + item.qty * item.price, 0);
}

function renderCartBadge(items) {
    const total = cartQty(items);
    document.querySelectorAll('.cart-badge').forEach(badge => {
        badge.textContent = total > 99 ? '99+' : total;
        badge.classList.toggle('is-empty', total === 0);
    });
    document.querySelectorAll('.cart-fab-badge').forEach(badge => {
        badge.textContent = total > 99 ? '99+' : total;
        badge.classList.toggle('is-empty', total === 0);
    });
}

function showToast(text) {
    let toast = document.querySelector('.cart-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'cart-toast';
        document.body.appendChild(toast);
    }
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 1800);
}

function addToCart(name, price) {
    const items = readCart();
    const hit = items.find(item => item.name === name);
    if (hit) {
        hit.qty += 1;
    } else {
        items.push({ name: name, price: price, qty: 1 });
    }
    writeCart(items);
    showToast('已加入购物车 · ' + name + (price ? ' ¥' + price : ''));
}

let cartEls = null;

function ensureCartPanel() {
    if (cartEls) return cartEls;

    const mask = document.createElement('div');
    mask.className = 'cart-mask';
    mask.innerHTML = [
        '<aside class="cart-panel" role="dialog" aria-modal="true" aria-label="购物车">',
        '  <header class="cart-head">',
        '    <h3>购物车</h3>',
        '    <button type="button" class="cart-close" aria-label="关闭购物车">×</button>',
        '  </header>',
        '  <div class="cart-body"></div>',
        '  <footer class="cart-foot">',
        '    <div class="cart-sum">合计 <strong>¥0</strong></div>',
        '    <div class="cart-btns">',
        '      <button type="button" class="btn cart-clear">清空</button>',
        '      <button type="button" class="btn cart-checkout">去结算</button>',
        '    </div>',
        '  </footer>',
        '</aside>'
    ].join('\n');
    document.body.appendChild(mask);

    const panel = mask.querySelector('.cart-panel');
    cartEls = {
        mask: mask,
        panel: panel,
        body: mask.querySelector('.cart-body'),
        sum: mask.querySelector('.cart-sum strong'),
        clear: mask.querySelector('.cart-clear'),
        checkout: mask.querySelector('.cart-checkout'),
        close: mask.querySelector('.cart-close')
    };

    mask.addEventListener('click', function (e) {
        if (e.target === mask) closeCart();
    });
    mask.addEventListener('wheel', function (e) {
        if (!e.target.closest('.cart-panel')) e.preventDefault();
    }, { passive: false });
    mask.addEventListener('touchmove', function (e) {
        if (!e.target.closest('.cart-panel')) e.preventDefault();
    }, { passive: false });
    cartEls.close.addEventListener('click', closeCart);
    cartEls.clear.addEventListener('click', function () {
        writeCart([]);
        showToast('购物车已清空');
    });
    cartEls.checkout.addEventListener('click', function () {
        const items = readCart();
        if (!items.length) { showToast('购物车还是空的'); return; }
        showToast('演示站点：共 ' + cartQty(items) + ' 件，合计 ¥' + cartSum(items) + '（暂未接入支付）');
    });
    cartEls.body.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-act]');
        if (!btn) return;
        const name = btn.closest('.cart-item').dataset.name;
        const items = readCart();
        const hit = items.find(item => item.name === name);
        if (!hit) return;
        const act = btn.dataset.act;
        if (act === 'plus') hit.qty += 1;
        if (act === 'minus') hit.qty -= 1;
        if (act === 'del') hit.qty = 0;
        writeCart(items.filter(item => item.qty > 0));
    });

    return cartEls;
}

function renderCartPanel(items) {
    const els = ensureCartPanel();
    const body = els.body;
    body.innerHTML = '';

    if (!items.length) {
        const empty = document.createElement('div');
        empty.className = 'cart-empty';
        empty.innerHTML = '<span class="cart-empty-icon">🛒</span><p>购物车还是空的</p><a href="menu.html" class="btn">去逛逛菜单</a>';
        body.appendChild(empty);
        els.sum.textContent = '¥0';
        return;
    }

    items.forEach(item => {
        const row = document.createElement('div');
        row.className = 'cart-item';
        row.dataset.name = item.name;

        const main = document.createElement('div');
        main.className = 'cart-item-main';
        const nm = document.createElement('span');
        nm.className = 'cart-item-name';
        nm.textContent = item.name;
        const pr = document.createElement('span');
        pr.className = 'cart-item-price';
        pr.textContent = '¥' + item.price;
        main.appendChild(nm);
        main.appendChild(pr);

        const side = document.createElement('div');
        side.className = 'cart-item-side';
        side.innerHTML = '<button type="button" class="qty-btn" data-act="minus" aria-label="减少">−</button>'
            + '<span class="qty-num">' + item.qty + '</span>'
            + '<button type="button" class="qty-btn" data-act="plus" aria-label="增加">+</button>'
            + '<button type="button" class="cart-del" data-act="del">删除</button>';

        row.appendChild(main);
        row.appendChild(side);
        body.appendChild(row);
    });

    els.sum.textContent = '¥' + cartSum(items);
}

function openCart() {
    const els = ensureCartPanel();
    renderCartPanel(readCart());
    els.mask.classList.add('open');
    document.documentElement.classList.add('overlay-open');
}

function closeCart() {
    if (!cartEls) return;
    cartEls.mask.classList.remove('open');
    document.documentElement.classList.remove('overlay-open');
}

// 8. 快捷入口弹层：会员权益 / 天天抽免单 / 新人专享 / 咖啡配送
const INFO_CONTENT = {
    member: {
        title: '会员权益',
        html: '<p class="info-lead">加入长安里会员，把每一杯都喝得更值。</p>'
            + '<div class="info-rows">'
            + '<div class="info-row"><b>里人卡</b><span>免费注册 · 消费 1 元积 1 分</span></div>'
            + '<div class="info-row"><b>长安卡</b><span>累计 500 分升卡 · 生日双倍积分</span></div>'
            + '<div class="info-row"><b>城主卡</b><span>累计 2000 分 · 新品优先试饮</span></div>'
            + '<div class="info-row"><b>专属券</b><span>每月 3.25 元 × 3 张，周周可领</span></div>'
            + '<div class="info-row"><b>活动优先</b><span>手冲课、杯测会提前 24 小时报名</span></div>'
            + '</div>'
            + '<p class="info-note">到店报手机号即可积分，无需实体卡。</p>'
            + '<a class="btn info-cta" href="contact.html#contact-form">立即注册会员</a>'
    },
    lottery: {
        title: '天天抽免单',
        html: '<p class="info-lead">每天一次机会，抽中当场免单（单杯，30 元以内）。</p>'
            + '<div class="lottery-stage" id="lottery-stage">🎁</div>'
            + '<button type="button" class="btn info-cta" id="lottery-btn">开始抽奖</button>'
            + '<p class="info-note" id="lottery-tip">每天 00:00 重置，一位会员一日一次。</p>'
    },
    newcomer: {
        title: '新人专享',
        html: '<p class="info-lead">首次到店 / 首单线上，专享三重礼。</p>'
            + '<div class="info-rows">'
            + '<div class="info-row"><b>首单立减</b><span>任意饮品立减 5 元</span></div>'
            + '<div class="info-row"><b>券包</b><span>3.25 元 × 3 张，7 天内有效</span></div>'
            + '<div class="info-row"><b>赠品</b><span>长安纹样杯套一个（送完即止）</span></div>'
            + '</div>'
            + '<button type="button" class="btn info-cta" id="newcomer-btn">立即领取</button>'
            + '<p class="info-note" id="newcomer-tip">领取后到店出示手机号核销。</p>'
    },
    delivery: {
        title: '咖啡配送',
        html: '<p class="info-lead">三店 3 公里内配送，现磨现送。</p>'
            + '<div class="info-rows">'
            + '<div class="info-row"><b>起送</b><span>满 20 元起送</span></div>'
            + '<div class="info-row"><b>配送费</b><span>3 公里内 5 元，满 50 元免配送</span></div>'
            + '<div class="info-row"><b>时长</b><span>下单后约 25–35 分钟送达</span></div>'
            + '<div class="info-row"><b>范围</b><span>钟楼 / 大雁塔 / 大学城 各店周边</span></div>'
            + '</div>'
            + '<p class="info-note">配送请直接致电门店：029-8888 0001 / 0002 / 0003。</p>'
            + '<a class="btn info-cta" href="contact.html">查看门店电话</a>'
    }
};

let infoEls = null;

function ensureInfoModal() {
    if (infoEls) return infoEls;
    const mask = document.createElement('div');
    mask.className = 'info-mask';
    mask.innerHTML = [
        '<section class="info-box" role="dialog" aria-modal="true">',
        '  <button type="button" class="info-close" aria-label="关闭">×</button>',
        '  <h3 class="info-title"></h3>',
        '  <div class="info-content"></div>',
        '</section>'
    ].join('\n');
    document.body.appendChild(mask);
    infoEls = {
        mask: mask,
        title: mask.querySelector('.info-title'),
        content: mask.querySelector('.info-content'),
        close: mask.querySelector('.info-close')
    };
    mask.addEventListener('click', function (e) {
        if (e.target === mask) closeInfo();
    });
    mask.addEventListener('wheel', function (e) {
        if (!e.target.closest('.info-box')) e.preventDefault();
    }, { passive: false });
    mask.addEventListener('touchmove', function (e) {
        if (!e.target.closest('.info-box')) e.preventDefault();
    }, { passive: false });
    infoEls.close.addEventListener('click', closeInfo);
    return infoEls;
}

function closeInfo() {
    if (!infoEls) return;
    infoEls.mask.classList.remove('open');
    document.documentElement.classList.remove('overlay-open');
}

function openInfo(key) {
    const data = INFO_CONTENT[key];
    if (!data) return;
    const els = ensureInfoModal();
    els.title.textContent = data.title;
    els.content.innerHTML = data.html;
    els.mask.classList.add('open');
    document.documentElement.classList.add('overlay-open');

    if (key === 'lottery') bindLottery(els.content);
    if (key === 'newcomer') bindNewcomer(els.content);
}

// 会话级标记：站内跳转保留状态，刷新 / 重新打开网页时重置
const SESSION_KEYS = ['changanli_lottery_session', 'changanli_newcomer_session'];
let sessionResetDone = false;

function isPageReload() {
    try {
        const entries = performance.getEntriesByType('navigation');
        if (entries && entries.length) return entries[0].type === 'reload';
        if (performance.navigation) return performance.navigation.type === 1;
    } catch (err) { /* 忽略 */ }
    return false;
}

// 页面加载时调用一次：如果是刷新，清掉上一轮留下的会话标记
function resetSessionOnReload() {
    if (sessionResetDone) return;
    sessionResetDone = true;
    if (!isPageReload()) return;
    try {
        SESSION_KEYS.forEach(key => sessionStorage.removeItem(key));
    } catch (err) { /* 忽略 */ }
}

function readSessionFlag(key) {
    try { return sessionStorage.getItem(key) === '1'; } catch (err) { return false; }
}

function writeSessionFlag(key) {
    try { sessionStorage.setItem(key, '1'); } catch (err) { /* 忽略 */ }
}

// 按本地时区生成日期键（YYYY-MM-DD），保证 0 点翻篇而不是 UTC 8 点
function todayKey() {
    const d = new Date();
    const pad = function (n) { return n < 10 ? '0' + n : '' + n; };
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}

function bindLottery(scope) {
    const btn = scope.querySelector('#lottery-btn');
    const stage = scope.querySelector('#lottery-stage');
    const tip = scope.querySelector('#lottery-tip');
    const LOTTERY_KEY = 'changanli_lottery_session';

    // 正式规则：localStorage 按自然日记录（0 点翻篇）
    // 演示规则：界面交互按页面会话放行，刷新网页即可再抽一次
    let todayRecord = null;
    try { todayRecord = localStorage.getItem('changanli_lottery'); } catch (err) { /* 忽略 */ }
    if (todayRecord && todayRecord !== todayKey()) {
        try { localStorage.removeItem('changanli_lottery'); } catch (err) { /* 忽略 */ }
    }

    if (readSessionFlag(LOTTERY_KEY)) {
        btn.disabled = true;
        btn.textContent = '今日已抽过';
        tip.textContent = '明天再来，每天 00:00 重置。';
    }

    const prizes = ['免单券 🎉', '买一赠一 ☕', '9 折券 🎫', '长安冰箱贴 🧲', '谢谢参与 😅'];
    const weights = [1, 2, 3, 2, 2];

    btn.addEventListener('click', function () {
        if (btn.disabled) return;
        btn.disabled = true;
        btn.textContent = '抽取中…';
        let ticks = 0;
        const timer = setInterval(function () {
            stage.textContent = prizes[Math.floor(Math.random() * prizes.length)];
            if (++ticks > 12) {
                clearInterval(timer);
                const pool = [];
                prizes.forEach(function (p, i) { for (let k = 0; k < weights[i]; k++) pool.push(p); });
                const win = pool[Math.floor(Math.random() * pool.length)];
                stage.textContent = win;
                btn.textContent = win === '谢谢参与 😅' ? '再试一次' : '抽到了！';
                tip.textContent = win === '谢谢参与 😅'
                    ? '差一点！明天还有一次机会。'
                    : '凭此结果到店找店员核销，今日有效。';
                writeSessionFlag(LOTTERY_KEY);
                try { localStorage.setItem('changanli_lottery', todayKey()); } catch (err) { /* 忽略 */ }
                showToast('抽奖结果：' + win);
            }
        }, 70);
    });
}

function bindNewcomer(scope) {
    const btn = scope.querySelector('#newcomer-btn');
    const tip = scope.querySelector('#newcomer-tip');
    const NEWCOMER_KEY = 'changanli_newcomer_session';

    if (readSessionFlag(NEWCOMER_KEY)) {
        btn.disabled = true;
        btn.textContent = '已领取';
        tip.textContent = '新人礼包已发放，到店出示手机号即可使用。';
    }

    btn.addEventListener('click', function () {
        if (btn.disabled) return;
        writeSessionFlag(NEWCOMER_KEY);
        btn.disabled = true;
        btn.textContent = '已领取';
        tip.textContent = '已存入你的账户，7 天内到店消费有效。';
        showToast('新人礼包领取成功');
    });
}

function initCart() {
    resetSessionOnReload();
    initCartFab();
    renderCartBadge(readCart());
    initCoupon();

    document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            const card = btn.closest('.goods-card');
            const name = btn.dataset.name || (card && card.dataset.name) || '商品';
            const price = parseFloat(btn.dataset.price || (card && card.dataset.price)) || 0;
            addToCart(name, price);
        });
    });

    document.querySelectorAll('.cart-icon').forEach(icon => {
        icon.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            openCart();
        });
    });

    // 快捷入口
    document.querySelectorAll('[data-modal]').forEach(el => {
        el.addEventListener('click', function () { openInfo(el.dataset.modal); });
        el.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openInfo(el.dataset.modal);
            }
        });
    });

    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        closeCart();
        closeInfo();
    });
}

// 9. 会员状态与优惠券
const MEMBER_KEY = 'changanli_member';
const COUPON_KEY = 'changanli_coupon';

function isMember() {
    try { return !!localStorage.getItem(MEMBER_KEY); } catch (err) { return false; }
}

function setMember(info) {
    try { localStorage.setItem(MEMBER_KEY, JSON.stringify(info)); } catch (err) { /* 忽略 */ }
}

function hasCoupon() {
    try { return !!localStorage.getItem(COUPON_KEY); } catch (err) { return false; }
}

function setCoupon() {
    try { localStorage.setItem(COUPON_KEY, JSON.stringify({ at: Date.now() })); } catch (err) { /* 忽略 */ }
}

function refreshCouponBtn() {
    const btn = document.querySelector('#coupon-btn');
    if (!btn) return;
    btn.textContent = hasCoupon() ? '已领取' : '立即领取';
    btn.classList.toggle('is-claimed', hasCoupon());
}

function openInfoShell(title) {
    const els = ensureInfoModal();
    els.title.textContent = title;
    els.mask.classList.add('open');
    document.documentElement.classList.add('overlay-open');
    return els;
}

function initCoupon() {
    const btn = document.querySelector('#coupon-btn');
    if (!btn) return;
    refreshCouponBtn();

    btn.addEventListener('click', function () {
        if (hasCoupon()) {
            showToast('本周券已领取，可在会员卡包查看');
            return;
        }
        if (!isMember()) {
            const els = openInfoShell('会员专属');
            els.content.innerHTML = '<p class="info-lead">「周周领券」是会员专属权益，需要先申请成为会员。</p>'
                + '<div class="info-rows">'
                + '<div class="info-row"><b>会员申请</b><span>填写姓名与手机号即可</span></div>'
                + '<div class="info-row"><b>申请通过</b><span>立刻可领 3.25 元 × 3 张周券</span></div>'
                + '</div>'
                + '<p class="info-note">会员申请在「联系我们」页面提交，几秒就能完成。</p>'
                + '<a class="btn info-cta" href="contact.html#contact-form">去申请会员</a>';
            return;
        }

        setCoupon();
        refreshCouponBtn();
        const els = openInfoShell('领取成功');
        els.content.innerHTML = '<p class="info-lead">3.25 元 × 3 张周券已存入你的卡包。</p>'
            + '<div class="info-rows">'
            + '<div class="info-row"><b>面额</b><span>3.25 元 / 张</span></div>'
            + '<div class="info-row"><b>数量</b><span>3 张</span></div>'
            + '<div class="info-row"><b>有效期</b><span>领取后 7 天内</span></div>'
            + '</div>'
            + '<p class="info-note">到店消费出示手机号即可抵扣，单笔限用一张。</p>'
            + '<a class="btn info-cta" href="menu.html">去菜单看看</a>';
        showToast('领取成功：3.25 元 × 3 张');
    });
}

// 10. 手机端常驻购物车（可拖动，松手吸附到较近一侧）
const FAB_MARGIN = 16;

function initCartFab() {
    if (document.querySelector('.cart-fab')) return;
    const fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'cart-fab';
    fab.setAttribute('aria-label', '打开购物车');
    fab.innerHTML = '<span class="cart-fab-icon">🛒</span><span class="cart-fab-badge">0</span>';
    document.body.appendChild(fab);

    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let originLeft = 0;
    let originTop = 0;

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    function moveTo(clientX, clientY) {
        const w = fab.offsetWidth;
        const h = fab.offsetHeight;
        const left = clamp(clientX - startX + originLeft, FAB_MARGIN, window.innerWidth - w - FAB_MARGIN);
        const top = clamp(clientY - startY + originTop, 76, window.innerHeight - h - FAB_MARGIN);
        fab.style.left = left + 'px';
        fab.style.top = top + 'px';
        fab.style.right = 'auto';
        fab.style.bottom = 'auto';
    }

    fab.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        const rect = fab.getBoundingClientRect();
        dragging = true;
        moved = false;
        startX = e.clientX;
        startY = e.clientY;
        originLeft = rect.left;
        originTop = rect.top;
        fab.classList.add('dragging');
        if (fab.setPointerCapture) {
            try { fab.setPointerCapture(e.pointerId); } catch (err) { /* 忽略 */ }
        }
    });

    fab.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        if (Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY) > 4) moved = true;
        moveTo(e.clientX, e.clientY);
    });

    function endDrag() {
        if (!dragging) return;
        dragging = false;
        fab.classList.remove('dragging');
        if (!moved) return;

        const rect = fab.getBoundingClientRect();
        const goLeft = rect.left + rect.width / 2 < window.innerWidth / 2;
        const targetLeft = goLeft ? FAB_MARGIN : window.innerWidth - rect.width - FAB_MARGIN;

        fab.style.transition = 'left 0.28s cubic-bezier(0.22, 0.61, 0.36, 1)';
        fab.style.left = targetLeft + 'px';
        setTimeout(function () { fab.style.transition = ''; }, 320);
    }

    fab.addEventListener('pointerup', endDrag);
    fab.addEventListener('pointercancel', endDrag);

    fab.addEventListener('click', function (e) {
        if (moved) {
            e.preventDefault();
            e.stopPropagation();
            moved = false;
            return;
        }
        openCart();
    });

    window.addEventListener('resize', function () {
        if (!fab.style.left) return;
        const rect = fab.getBoundingClientRect();
        const maxTop = window.innerHeight - rect.height - FAB_MARGIN;
        fab.style.left = clamp(rect.left, FAB_MARGIN, window.innerWidth - rect.width - FAB_MARGIN) + 'px';
        fab.style.top = clamp(rect.top, 76, maxTop) + 'px';
    });
}

// 11. 联系表单：预约 / 会员申请成功界面
function initContactForm() {
    const form = document.querySelector('#contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = form.querySelector('#cname');
        const phone = form.querySelector('#cphone');
        const tip = form.querySelector('#cphone-tip');
        const type = form.querySelector('#ctype');
        const msg = form.querySelector('#cmsg');
        const phoneReg = /^1\d{10}$/;

        if (!name.value.trim()) {
            showToast('请填写姓名');
            name.focus();
            return;
        }
        if (!phoneReg.test(phone.value.trim())) {
            if (tip) tip.textContent = '请输入 1 开头的 11 位手机号';
            phone.focus();
            return;
        }
        if (tip) tip.textContent = '';

        const kind = type ? type.value : '到店预约';
        const data = {
            name: name.value.trim(),
            phone: phone.value.trim().replace(/^(\d{3})\d{4}(\d{4})$/, '$1****$2'),
            kind: kind,
            msg: msg ? msg.value.trim() : ''
        };

        if (kind === '会员申请') setMember({ name: data.name, phone: data.phone, at: Date.now() });

        showContactSuccess(form, data);
    });
}

function showContactSuccess(form, data) {
    const box = form.parentNode;
    const isMemberApply = data.kind === '会员申请';

    const card = document.createElement('div');
    card.className = 'form-success';
    card.innerHTML = '<div class="form-success-icon">✓</div>'
        + '<h3>' + (isMemberApply ? '会员申请已提交' : '预约提交成功') + '</h3>'
        + '<p class="form-success-lead">' + (isMemberApply
            ? '你的会员权益已开通，现在可以回首页领取周券。'
            : '我们已收到你的到店预约，1 个工作日内会电话与你确认。') + '</p>'
        + '<div class="form-success-rows">'
        + '<div class="form-success-row"><span>姓名</span><b>' + data.name + '</b></div>'
        + '<div class="form-success-row"><span>联系方式</span><b>' + data.phone + '</b></div>'
        + '<div class="form-success-row"><span>类型</span><b>' + data.kind + '</b></div>'
        + (data.msg ? '<div class="form-success-row"><span>留言</span><b>' + data.msg + '</b></div>' : '')
        + '</div>'
        + '<p class="form-success-note">' + (isMemberApply
            ? '会员卡与周券已绑定手机号，到店报号码即可使用。'
            : '如需改期，请直接致电门店：029-8888 0001。') + '</p>'
        + '<div class="form-success-actions">'
        + '<a class="btn" href="index.html">返回首页</a>'
        + '<button type="button" class="btn form-again">再提交一单</button>'
        + '</div>';

    form.style.display = 'none';
    box.appendChild(card);

    card.querySelector('.form-again').addEventListener('click', function () {
        card.remove();
        form.style.display = '';
        form.reset();
    });

    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast(isMemberApply ? '会员申请成功' : '预约提交成功');
}
