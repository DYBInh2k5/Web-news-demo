(() => {
    const FALLBACK_DATA = window.DAILY_NEWS_DATA || { categories: [], articles: [], infoPages: {} };

    const RSS_MAP = {
        'Tất cả': 'https://vnexpress.net/rss/tin-moi-nhat.rss',
        'Thời sự': 'https://vnexpress.net/rss/thoi-su.rss',
        'Thế giới': 'https://vnexpress.net/rss/the-gioi.rss',
        'Kinh doanh': 'https://vnexpress.net/rss/kinh-doanh.rss',
        'Công nghệ': 'https://vnexpress.net/rss/so-hoa.rss',
        'Thể thao': 'https://vnexpress.net/rss/the-thao.rss',
        'Giải trí': 'https://vnexpress.net/rss/giai-tri.rss',
        'Sức khỏe': 'https://vnexpress.net/rss/suc-khoe.rss',
        'Giáo dục': 'https://vnexpress.net/rss/giao-duc.rss',
        'Pháp luật': 'https://vnexpress.net/rss/phap-luat.rss'
    };

    const STORAGE_KEYS = {
        THEME: 'dailynews_theme',
        SAVED: 'dailynews_saved_articles',
        COMMENTS: 'dailynews_comments',
        FONT_SIZE: 'dailynews_font_size',
        NEWSLETTER: 'dailynews_newsletter_email'
    };

    const FALLBACK_IMG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'%3E%3Crect width='800' height='500' fill='%231e293b'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Georgia, serif' font-size='28' fill='%2394a3b8'%3EDailyNews%3C/text%3E%3C/svg%3E";

    const state = {
        category: 'Tất cả',
        search: '',
        sort: 'newest',
        visibleCount: 8,
        breakingIndex: 0,
        articles: [...FALLBACK_DATA.articles],
        showcaseCache: {},
        activeArticle: null,
        fontSize: Number(localStorage.getItem(STORAGE_KEYS.FONT_SIZE)) || 17,
        savedArticles: loadJSON(STORAGE_KEYS.SAVED, []),
        comments: loadJSON(STORAGE_KEYS.COMMENTS, {}),
        isSpeaking: false,
        isLiveSource: false
    };

    // --- Helpers ---
    function loadJSON(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch {
            return fallback;
        }
    }

    function saveJSON(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Ignore quota errors
        }
    }

    function escapeHTML(str = '') {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatTimeAgo(isoDate) {
        const diffMs = Date.now() - new Date(isoDate).getTime();
        if (Number.isNaN(diffMs) || diffMs < 0) return 'Vừa xong';
        const mins = Math.floor(diffMs / 60000);
        if (mins < 1) return 'Vừa xong';
        if (mins < 60) return `${mins} phút trước`;
        const hours = Math.floor(mins / 60);
        if (hours < 24) return `${hours} giờ trước`;
        const days = Math.floor(hours / 24);
        return `${days} ngày trước`;
    }

    function formatClock(isoDate) {
        const d = new Date(isoDate);
        if (Number.isNaN(d.getTime())) return '--:--';
        return d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    }

    function imgTag(src, alt) {
        const safeSrc = src ? escapeHTML(src) : FALLBACK_IMG;
        return `<img src="${safeSrc}" alt="${escapeHTML(alt)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'">`;
    }

    function showToast(msg) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const el = document.createElement('div');
        el.className = 'toast';
        el.textContent = msg;
        container.appendChild(el);
        setTimeout(() => el.remove(), 3000);
    }

    // --- Live News Fetching (Vercel /api/news -> rss2json fallback -> local fallback) ---
    function normalizeRSS2JsonItem(item, category) {
        const rawDesc = item.description || '';
        const imgMatch = rawDesc.match(/<img[^>]+src=["']([^"']+)["']/i);
        const image = item.thumbnail || item.enclosure?.link || (imgMatch ? imgMatch[1] : '');
        const summary = rawDesc.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        const id = btoa(unescape(encodeURIComponent(item.link || item.title))).replace(/[^a-zA-Z0-9]/g, '').slice(0, 22);

        return {
            id,
            title: item.title,
            link: item.link,
            category: category === 'Tất cả' ? 'Tin mới' : category,
            source: 'VnExpress',
            author: item.author || 'VnExpress',
            authorRole: 'Nguồn tin chính thống',
            publishedAt: item.pubDate ? new Date(item.pubDate.replace(' ', 'T')).toISOString() : new Date().toISOString(),
            image,
            summary,
            views: Math.floor(8000 + Math.random() * 28000),
            isLive: true
        };
    }

    async function fetchCategoryFeed(category) {
        // 1. Try Vercel Serverless Function /api/news
        try {
            const res = await fetch(`/api/news?category=${encodeURIComponent(category)}`);
            if (res.ok) {
                const data = await res.json();
                if (Array.isArray(data.articles) && data.articles.length > 0) {
                    return {
                        articles: data.articles.map((a, idx) => ({
                            ...a,
                            views: a.views || Math.floor(35000 - idx * 950 + Math.random() * 1200)
                        })),
                        live: true
                    };
                }
            }
        } catch {
            // Fall through to public RSS2JSON
        }

        // 2. Fallback: Public rss2json API (works on GitHub Pages / static hosting)
        const rssUrl = RSS_MAP[category] || RSS_MAP['Tất cả'];
        try {
            const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`);
            if (res.ok) {
                const data = await res.json();
                if (data.status === 'ok' && Array.isArray(data.items) && data.items.length > 0) {
                    return {
                        articles: data.items.map(item => normalizeRSS2JsonItem(item, category)),
                        live: true
                    };
                }
            }
        } catch {
            // Fall through to local offline data
        }

        // 3. Offline fallback
        const local = FALLBACK_DATA.articles.filter(a => category === 'Tất cả' || a.category === category);
        return { articles: local.length ? local : FALLBACK_DATA.articles, live: false };
    }

    async function loadNews(category = state.category, showSpinnerToast = false) {
        const statusEl = document.getElementById('feed-source-status');
        if (statusEl) statusEl.textContent = 'Đang đồng bộ tin trực tuyến...';

        const { articles, live } = await fetchCategoryFeed(category);
        state.articles = articles;
        state.isLiveSource = live;

        const nowTime = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
        if (statusEl) {
            statusEl.textContent = live
                ? `Nguồn: VnExpress RSS • Cập nhật ${nowTime}`
                : `Chế độ ngoại tuyến • Dữ liệu lưu trữ`;
        }

        if (showSpinnerToast) {
            showToast(live ? 'Đã cập nhật tin tức mới nhất' : 'Đang dùng dữ liệu ngoại tuyến');
        }

        renderBreakingItem();
        renderBroadsheet();
        renderNewsStream();
        renderMostReadAndTags();
    }

    async function loadShowcaseSections() {
        const showcaseCats = ['Kinh doanh', 'Công nghệ', 'Thế giới'];
        const results = await Promise.all(showcaseCats.map(async cat => {
            const { articles } = await fetchCategoryFeed(cat);
            return { cat, articles: articles.slice(0, 4) };
        }));
        results.forEach(({ cat, articles }) => {
            state.showcaseCache[cat] = articles;
        });
        renderShowcase();
    }

    // --- Live Weather (Open-Meteo) ---
    function weatherCodeToText(code) {
        if (code === 0) return '☀️ Trời quang';
        if (code <= 3) return '⛅ Có mây';
        if (code <= 48) return '🌫️ Sương mù';
        if (code <= 67) return '🌧️ Có mưa';
        if (code >= 95) return '⛈️ Giông';
        return '🌤️ Mát mẻ';
    }

    async function loadLiveWeather() {
        const cities = [
            { name: 'Hà Nội', lat: 21.0285, lon: 105.8542 },
            { name: 'TP.HCM', lat: 10.8231, lon: 106.6297 },
            { name: 'Đà Nẵng', lat: 16.0544, lon: 108.2022 }
        ];
        const widget = document.getElementById('weather-widget');
        const topEl = document.getElementById('live-weather-top');

        try {
            const results = await Promise.all(cities.map(async c => {
                const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current_weather=true`);
                const data = await res.json();
                return {
                    name: c.name,
                    temp: Math.round(data.current_weather.temperature),
                    desc: weatherCodeToText(data.current_weather.weathercode)
                };
            }));

            if (topEl && results[0]) {
                topEl.textContent = `${results[0].desc.split(' ')[0]} ${results[0].name}: ${results[0].temp}°C`;
            }

            if (widget) {
                widget.innerHTML = results.map(r => `
                    <div class="weather-row">
                        <span><strong>${escapeHTML(r.name)}</strong> &bull; ${escapeHTML(r.desc)}</span>
                        <strong>${r.temp}°C</strong>
                    </div>
                `).join('');
            }
        } catch {
            if (widget) widget.innerHTML = '<div class="weather-loading">Không thể tải dữ liệu thời tiết.</div>';
        }
    }

    // --- Live Market & Forex (Open ER-API + CoinGecko) ---
    async function loadLiveMarket() {
        const widget = document.getElementById('market-widget');
        const topUsd = document.getElementById('live-usd-top');
        const rows = [];

        try {
            const fxRes = await fetch('https://open.er-api.com/v6/latest/USD');
            if (fxRes.ok) {
                const fx = await fxRes.json();
                const usdVnd = Math.round(fx.rates.VND);
                const eurVnd = Math.round(fx.rates.VND / fx.rates.EUR);
                if (topUsd) topUsd.textContent = `USD/VND: ${usdVnd.toLocaleString('vi-VN')}`;
                rows.push({ name: 'USD / VND', val: usdVnd.toLocaleString('vi-VN'), change: 'Thực tế', up: true });
                rows.push({ name: 'EUR / VND', val: eurVnd.toLocaleString('vi-VN'), change: 'Thực tế', up: true });
            }
        } catch {
            // ignore
        }

        try {
            const cgRes = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true');
            if (cgRes.ok) {
                const cg = await cgRes.json();
                if (cg.bitcoin) {
                    const ch = cg.bitcoin.usd_24h_change || 0;
                    rows.push({
                        name: 'Bitcoin (BTC)',
                        val: `$${Math.round(cg.bitcoin.usd).toLocaleString('en-US')}`,
                        change: `${ch >= 0 ? '+' : ''}${ch.toFixed(2)}%`,
                        up: ch >= 0
                    });
                }
                if (cg.ethereum) {
                    const ch = cg.ethereum.usd_24h_change || 0;
                    rows.push({
                        name: 'Ethereum (ETH)',
                        val: `$${Math.round(cg.ethereum.usd).toLocaleString('en-US')}`,
                        change: `${ch >= 0 ? '+' : ''}${ch.toFixed(2)}%`,
                        up: ch >= 0
                    });
                }
            }
        } catch {
            // ignore
        }

        if (widget) {
            if (rows.length === 0) {
                widget.innerHTML = '<div class="weather-loading">Không thể kết nối dữ liệu thị trường.</div>';
            } else {
                widget.innerHTML = rows.map(r => `
                    <div class="market-row">
                        <span><strong>${escapeHTML(r.name)}</strong></span>
                        <span class="market-val">
                            <span>${escapeHTML(r.val)}</span>
                            <span class="${r.up ? 'trend-up' : 'trend-down'}">${escapeHTML(r.change)}</span>
                        </span>
                    </div>
                `).join('');
            }
        }
    }

    // --- Theme & Date ---
    function initTheme() {
        const saved = localStorage.getItem(STORAGE_KEYS.THEME);
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.setAttribute('data-theme', saved || (prefersDark ? 'dark' : 'light'));
    }

    function toggleTheme() {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem(STORAGE_KEYS.THEME, next);
        showToast(next === 'dark' ? 'Đã bật chế độ tối' : 'Đã bật chế độ sáng');
    }

    function updateCurrentDate() {
        const now = new Date();
        const str = now.toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        const el = document.getElementById('current-date');
        if (el) el.textContent = str;
        const yr = document.getElementById('copyright-year');
        if (yr) yr.textContent = now.getFullYear();
    }

    // --- Breaking Ticker ---
    function renderBreakingItem() {
        const link = document.getElementById('breaking-link');
        if (!link || state.articles.length === 0) return;
        const top = state.articles.slice(0, 6);
        const item = top[state.breakingIndex % top.length];
        link.textContent = `${item.title}`;
        link.href = `#article/${item.id}`;
        link.onclick = (e) => {
            e.preventDefault();
            openArticle(item);
        };
    }

    function initBreakingTicker() {
        const count = 6;
        setInterval(() => {
            state.breakingIndex = (state.breakingIndex + 1) % count;
            renderBreakingItem();
        }, 7000);

        document.getElementById('breaking-prev')?.addEventListener('click', () => {
            state.breakingIndex = (state.breakingIndex - 1 + count) % count;
            renderBreakingItem();
        });
        document.getElementById('breaking-next')?.addEventListener('click', () => {
            state.breakingIndex = (state.breakingIndex + 1) % count;
            renderBreakingItem();
        });
    }

    // --- Broadsheet Front Page ---
    function renderBroadsheet() {
        const section = document.getElementById('front-page-section');
        const grid = document.getElementById('broadsheet-grid');
        if (!section || !grid) return;

        if (state.category !== 'Tất cả' || state.search.trim() !== '' || state.articles.length < 4) {
            section.classList.add('hidden');
            return;
        }
        section.classList.remove('hidden');

        const lead = state.articles[0];
        const mids = state.articles.slice(1, 5);
        const wire = state.articles.slice(5, 13);

        grid.innerHTML = `
            <article class="lead-story" data-id="${lead.id}">
                <div class="lead-story-img">${imgTag(lead.image, lead.title)}</div>
                <span class="cat-badge">${escapeHTML(lead.category)}</span>
                <h1>${escapeHTML(lead.title)}</h1>
                <p>${escapeHTML(lead.summary)}</p>
                <div class="meta-line">
                    <span>${escapeHTML(lead.source || 'DailyNews')}</span>
                    <span>&bull;</span>
                    <span>${formatTimeAgo(lead.publishedAt)}</span>
                </div>
            </article>

            <div class="mid-column">
                ${mids.map(item => `
                    <article class="mid-story" data-id="${item.id}">
                        ${imgTag(item.image, item.title)}
                        <div>
                            <span class="cat-badge">${escapeHTML(item.category)}</span>
                            <h3>${escapeHTML(item.title)}</h3>
                            <div class="meta-line"><span>${formatTimeAgo(item.publishedAt)}</span></div>
                        </div>
                    </article>
                `).join('')}
            </div>

            <aside class="wire-column">
                <div class="wire-header">
                    <h2>⚡ Tin mới nhận</h2>
                    <span class="box-badge live">LIVE</span>
                </div>
                <div class="wire-list">
                    ${wire.map(item => `
                        <div class="wire-item" data-id="${item.id}">
                            <span class="wire-time">${formatClock(item.publishedAt)}</span>
                            <h4>${escapeHTML(item.title)}</h4>
                        </div>
                    `).join('')}
                </div>
            </aside>
        `;

        grid.querySelectorAll('[data-id]').forEach(el => {
            el.addEventListener('click', () => {
                const found = state.articles.find(a => a.id === el.dataset.id);
                if (found) openArticle(found);
            });
        });
    }

    // --- News Stream ---
    function getFilteredArticles() {
        const q = state.search.trim().toLowerCase();
        let list = state.articles.filter(a => {
            if (!q) return true;
            return `${a.title} ${a.summary} ${a.category}`.toLowerCase().includes(q);
        });

        if (state.sort === 'popular') {
            list = [...list].sort((a, b) => (b.views || 0) - (a.views || 0));
        } else {
            list = [...list].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
        }
        return list;
    }

    function isSaved(id) {
        return state.savedArticles.some(a => a.id === id);
    }

    function renderNewsStream() {
        const stream = document.getElementById('news-stream');
        const empty = document.getElementById('empty-state');
        const loadMoreWrap = document.getElementById('load-more-wrap');
        const heading = document.getElementById('feed-heading');
        const subtitle = document.getElementById('feed-subtitle');
        const countEl = document.getElementById('result-count');
        if (!stream) return;

        const filtered = getFilteredArticles();
        const visible = filtered.slice(0, state.visibleCount);

        if (state.search.trim()) {
            heading.textContent = `Tìm kiếm: "${state.search.trim()}"`;
            subtitle.textContent = `Có ${filtered.length} bài viết khớp với từ khóa`;
        } else if (state.category !== 'Tất cả') {
            heading.textContent = state.category;
            subtitle.textContent = `Tin tức mới nhất chuyên mục ${state.category}`;
        } else {
            heading.textContent = 'Dòng sự kiện';
            subtitle.textContent = 'Tin tức cập nhật liên tục theo dòng thời gian';
        }

        countEl.textContent = `${filtered.length} tin`;

        if (filtered.length === 0) {
            stream.innerHTML = '';
            empty.classList.remove('hidden');
            loadMoreWrap.classList.add('hidden');
            return;
        }

        empty.classList.add('hidden');
        stream.innerHTML = visible.map(item => {
            const saved = isSaved(item.id);
            return `
                <article class="stream-row">
                    <div class="stream-thumb" data-open="${item.id}">
                        ${imgTag(item.image, item.title)}
                        <button type="button" class="bookmark-dot ${saved ? 'saved' : ''}" data-bookmark="${item.id}" title="${saved ? 'Bỏ lưu' : 'Lưu tin'}">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
                        </button>
                    </div>
                    <div class="stream-body">
                        <span class="cat-badge">${escapeHTML(item.category)}</span>
                        <h3 data-open="${item.id}">${escapeHTML(item.title)}</h3>
                        <p>${escapeHTML(item.summary)}</p>
                        <div class="meta-line">
                            <span>${escapeHTML(item.source || 'DailyNews')}</span>
                            <span>&bull;</span>
                            <span>${formatTimeAgo(item.publishedAt)}</span>
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        stream.querySelectorAll('[data-open]').forEach(el => {
            el.addEventListener('click', (e) => {
                if (e.target.closest('[data-bookmark]')) return;
                const found = state.articles.find(a => a.id === el.dataset.open);
                if (found) openArticle(found);
            });
        });

        stream.querySelectorAll('[data-bookmark]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const found = state.articles.find(a => a.id === btn.dataset.bookmark);
                if (found) toggleBookmark(found);
            });
        });

        loadMoreWrap.classList.toggle('hidden', filtered.length <= state.visibleCount);
    }

    // --- Showcase & Sidebar ---
    function renderShowcase() {
        const band = document.getElementById('category-showcase-band');
        const grid = document.getElementById('showcase-grid');
        if (!band || !grid) return;

        if (state.category !== 'Tất cả' || state.search.trim() !== '') {
            band.classList.add('hidden');
            return;
        }
        band.classList.remove('hidden');

        const cols = ['Kinh doanh', 'Công nghệ', 'Thế giới'];
        grid.innerHTML = cols.map(cat => {
            const list = state.showcaseCache[cat] || [];
            if (list.length === 0) return '';
            const lead = list[0];
            const rest = list.slice(1, 4);
            return `
                <div class="showcase-col">
                    <div class="showcase-col-title">
                        <span>${escapeHTML(cat)}</span>
                        <button type="button" data-goto-cat="${escapeHTML(cat)}">Xem tất cả &rsaquo;</button>
                    </div>
                    <div class="showcase-lead" data-showcase-cat="${escapeHTML(cat)}" data-id="${lead.id}">
                        ${imgTag(lead.image, lead.title)}
                        <h4>${escapeHTML(lead.title)}</h4>
                    </div>
                    <div class="showcase-list">
                        ${rest.map(item => `
                            <div class="showcase-item" data-showcase-cat="${escapeHTML(cat)}" data-id="${item.id}">
                                ${escapeHTML(item.title)}
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }).join('');

        grid.querySelectorAll('[data-goto-cat]').forEach(btn => {
            btn.addEventListener('click', () => {
                selectCategory(btn.dataset.gotoCat);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });

        grid.querySelectorAll('[data-id]').forEach(el => {
            el.addEventListener('click', () => {
                const cat = el.dataset.showcaseCat;
                const found = (state.showcaseCache[cat] || []).find(a => a.id === el.dataset.id);
                if (found) openArticle(found);
            });
        });
    }

    function renderMostReadAndTags() {
        const rankedEl = document.getElementById('most-read-list');
        if (rankedEl) {
            const top5 = [...state.articles].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5);
            rankedEl.innerHTML = top5.map((item, i) => `
                <li class="ranked-item" data-id="${item.id}">
                    <span class="rank-num">${i + 1}</span>
                    <div>
                        <h4>${escapeHTML(item.title)}</h4>
                        <div class="meta-line"><span>${escapeHTML(item.category)}</span> &bull; <span>${formatTimeAgo(item.publishedAt)}</span></div>
                    </div>
                </li>
            `).join('');

            rankedEl.querySelectorAll('[data-id]').forEach(el => {
                el.addEventListener('click', () => {
                    const found = state.articles.find(a => a.id === el.dataset.id);
                    if (found) openArticle(found);
                });
            });
        }

        const tagCloud = document.getElementById('tag-cloud');
        if (tagCloud) {
            const hotWords = ['Kinh tế', 'Chứng khoán', 'AI', 'Bóng đá', 'Hà Nội', 'TP.HCM', 'Giá vàng', 'Biến đổi khí hậu', 'Giáo dục', 'Công nghệ'];
            tagCloud.innerHTML = hotWords.map(w => `<button type="button" class="tag-chip" data-tag="${escapeHTML(w)}">#${escapeHTML(w)}</button>`).join('');
            tagCloud.querySelectorAll('.tag-chip').forEach(btn => {
                btn.addEventListener('click', () => {
                    state.search = btn.dataset.tag;
                    const input = document.getElementById('search-input');
                    if (input) input.value = state.search;
                    document.getElementById('clear-search-btn')?.classList.remove('hidden');
                    renderBroadsheet();
                    renderShowcase();
                    renderNewsStream();
                    document.getElementById('news-feed-section')?.scrollIntoView({ behavior: 'smooth' });
                });
            });
        }
    }

    // --- Navigation ---
    function renderNavState() {
        document.querySelectorAll('#main-nav a, .footer-cat-links a').forEach(a => {
            a.classList.toggle('active', a.dataset.category === state.category);
        });
        const mobileNav = document.getElementById('mobile-nav-links');
        if (mobileNav) {
            mobileNav.innerHTML = Object.keys(RSS_MAP).map(cat => `
                <a href="#category/${encodeURIComponent(cat)}" class="${state.category === cat ? 'active' : ''}" data-category="${escapeHTML(cat)}">
                    ${escapeHTML(cat === 'Tất cả' ? 'Trang nhất' : cat)}
                </a>
            `).join('');
            mobileNav.querySelectorAll('a').forEach(a => {
                a.addEventListener('click', (e) => {
                    e.preventDefault();
                    selectCategory(a.dataset.category);
                    closeMobileDrawer();
                });
            });
        }
    }

    async function selectCategory(category) {
        state.category = category;
        state.visibleCount = 8;
        renderNavState();
        renderShowcase();
        await loadNews(category);
    }

    // --- Article Reader Modal ---
    async function openArticle(article) {
        stopTTS();
        state.activeArticle = article;

        document.getElementById('modal-article-category').textContent = article.category || 'Tin tức';
        document.getElementById('modal-article-source').textContent = article.source || 'DailyNews';
        document.getElementById('modal-article-title').textContent = article.title;
        document.getElementById('modal-article-meta').textContent = `${article.author || 'Ban biên tập'} • ${formatTimeAgo(article.publishedAt)}`;

        const imgEl = document.getElementById('modal-article-image');
        imgEl.src = article.image || FALLBACK_IMG;
        imgEl.alt = article.title;
        imgEl.onerror = () => { imgEl.onerror = null; imgEl.src = FALLBACK_IMG; };

        document.getElementById('modal-article-caption').textContent = article.caption || '';
        document.getElementById('modal-article-summary').textContent = article.summary || '';

        const contentEl = document.getElementById('modal-article-content');
        const linkBox = document.getElementById('original-link-box');
        const origLink = document.getElementById('original-article-link');

        if (article.link) {
            linkBox.classList.remove('hidden');
            origLink.href = article.link;
        } else {
            linkBox.classList.add('hidden');
        }

        if (Array.isArray(article.content) && article.content.length > 0) {
            contentEl.innerHTML = article.content.map(p => p.startsWith('<blockquote') ? p : `<p>${p}</p>`).join('');
        } else {
            contentEl.innerHTML = '<p style="color: var(--text-light);">Đang tải toàn văn bài viết từ nguồn...</p>';
            if (article.link) {
                try {
                    const res = await fetch(`/api/article?url=${encodeURIComponent(article.link)}`);
                    if (res.ok) {
                        const data = await res.json();
                        if (Array.isArray(data.paragraphs) && data.paragraphs.length > 0) {
                            contentEl.innerHTML = data.paragraphs.map(p => `<p>${escapeHTML(p)}</p>`).join('');
                            if (data.author) {
                                document.getElementById('modal-article-meta').textContent = `${data.author} • ${formatTimeAgo(article.publishedAt)}`;
                            }
                        } else {
                            contentEl.innerHTML = `<p>${escapeHTML(article.summary)}</p>`;
                        }
                    } else {
                        contentEl.innerHTML = `<p>${escapeHTML(article.summary)}</p>`;
                    }
                } catch {
                    contentEl.innerHTML = `<p>${escapeHTML(article.summary)}</p>`;
                }
            }
        }

        updateModalBookmarkBtn(article.id);
        renderComments(article.id);

        const related = state.articles.filter(a => a.id !== article.id).slice(0, 3);
        const relGrid = document.getElementById('related-grid');
        relGrid.innerHTML = related.map(r => `
            <div class="related-card" data-id="${r.id}">
                ${imgTag(r.image, r.title)}
                <h4>${escapeHTML(r.title)}</h4>
            </div>
        `).join('');
        relGrid.querySelectorAll('[data-id]').forEach(el => {
            el.addEventListener('click', () => {
                const found = state.articles.find(a => a.id === el.dataset.id);
                if (found) openArticle(found);
            });
        });

        const body = document.getElementById('article-modal-body');
        if (body) body.scrollTop = 0;
        document.getElementById('reading-progress-bar').style.width = '0%';
        openModal('article-modal');
    }

    // --- Bookmarks ---
    function updateSavedBadge() {
        const el = document.getElementById('saved-count');
        if (el) el.textContent = state.savedArticles.length;
    }

    function toggleBookmark(article) {
        const idx = state.savedArticles.findIndex(a => a.id === article.id);
        if (idx >= 0) {
            state.savedArticles.splice(idx, 1);
            showToast('Đã bỏ lưu bài viết');
        } else {
            state.savedArticles.unshift(article);
            showToast('Đã lưu bài viết');
        }
        saveJSON(STORAGE_KEYS.SAVED, state.savedArticles);
        updateSavedBadge();
        renderNewsStream();
        if (state.activeArticle?.id === article.id) updateModalBookmarkBtn(article.id);
    }

    function updateModalBookmarkBtn(id) {
        const btn = document.getElementById('modal-bookmark-btn');
        if (!btn) return;
        const saved = isSaved(id);
        btn.classList.toggle('active', saved);
        btn.textContent = saved ? '✓ Đã lưu' : '🔖 Lưu';
    }

    function openSavedModal() {
        const listEl = document.getElementById('saved-list');
        if (!listEl) return;

        if (state.savedArticles.length === 0) {
            listEl.innerHTML = '<div class="empty-state" style="border:none;"><h3>Chưa có tin đã lưu</h3><p>Nhấn biểu tượng dấu trang trên bài viết để đọc lại sau.</p></div>';
        } else {
            listEl.innerHTML = state.savedArticles.map(item => `
                <div class="saved-item">
                    ${imgTag(item.image, item.title)}
                    <div class="saved-item-info">
                        <h4 data-open-saved="${item.id}">${escapeHTML(item.title)}</h4>
                        <div class="meta-line"><span>${escapeHTML(item.category)}</span> &bull; <span>${formatTimeAgo(item.publishedAt)}</span></div>
                    </div>
                    <button type="button" class="remove-saved-btn" data-remove="${item.id}">Xóa</button>
                </div>
            `).join('');

            listEl.querySelectorAll('[data-open-saved]').forEach(el => {
                el.addEventListener('click', () => {
                    const found = state.savedArticles.find(a => a.id === el.dataset.openSaved);
                    if (found) {
                        closeModal('saved-modal');
                        openArticle(found);
                    }
                });
            });
            listEl.querySelectorAll('[data-remove]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const found = state.savedArticles.find(a => a.id === btn.dataset.remove);
                    if (found) {
                        toggleBookmark(found);
                        openSavedModal();
                    }
                });
            });
        }
        openModal('saved-modal');
    }

    // --- Comments & TTS ---
    function renderComments(articleId) {
        const listEl = document.getElementById('comments-list');
        const countEl = document.getElementById('comments-count');
        const items = state.comments[articleId] || [];
        countEl.textContent = items.length;

        if (items.length === 0) {
            listEl.innerHTML = '<p style="color:var(--text-light);font-size:0.88rem;">Chưa có bình luận nào. Hãy chia sẻ ý kiến đầu tiên!</p>';
            return;
        }

        listEl.innerHTML = items.map((c, idx) => `
            <div class="comment-item">
                <div class="comment-header">
                    <strong>${escapeHTML(c.author)}</strong>
                    <span style="color:var(--text-light);">${escapeHTML(c.date)}</span>
                </div>
                <p class="comment-body">${escapeHTML(c.text)}</p>
                <button type="button" class="comment-like-btn ${c.liked ? 'liked' : ''}" data-like="${idx}">👍 Hữu ích (${c.likes || 0})</button>
            </div>
        `).join('');

        listEl.querySelectorAll('[data-like]').forEach(btn => {
            btn.addEventListener('click', () => {
                const c = state.comments[articleId][Number(btn.dataset.like)];
                if (!c) return;
                c.liked = !c.liked;
                c.likes = (c.likes || 0) + (c.liked ? 1 : -1);
                saveJSON(STORAGE_KEYS.COMMENTS, state.comments);
                renderComments(articleId);
            });
        });
    }

    function stopTTS() {
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        state.isSpeaking = false;
        const btn = document.getElementById('tts-toggle');
        if (btn) {
            btn.classList.remove('active');
            btn.textContent = '🔊 Nghe';
        }
    }

    function toggleTTS() {
        if (!('speechSynthesis' in window)) return showToast('Trình duyệt không hỗ trợ đọc văn bản');
        if (state.isSpeaking) return stopTTS();
        const a = state.activeArticle;
        if (!a) return;
        const u = new SpeechSynthesisUtterance(`${a.title}. ${a.summary}`);
        u.lang = 'vi-VN';
        u.onend = stopTTS;
        u.onerror = stopTTS;
        state.isSpeaking = true;
        const btn = document.getElementById('tts-toggle');
        if (btn) {
            btn.classList.add('active');
            btn.textContent = '⏹ Dừng';
        }
        window.speechSynthesis.speak(u);
    }

    // --- Modals & Drawer ---
    function openModal(id) {
        const m = document.getElementById(id);
        if (!m) return;
        m.classList.add('open');
        m.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal(id) {
        const m = document.getElementById(id);
        if (!m) return;
        m.classList.remove('open');
        m.setAttribute('aria-hidden', 'true');
        if (!document.querySelector('.modal.open')) document.body.style.overflow = '';
        if (id === 'article-modal') stopTTS();
    }

    function openMobileDrawer() {
        document.getElementById('mobile-drawer')?.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileDrawer() {
        document.getElementById('mobile-drawer')?.classList.remove('open');
        if (!document.querySelector('.modal.open')) document.body.style.overflow = '';
    }

    // --- Bind Events ---
    function bindEvents() {
        document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);
        document.getElementById('refresh-news-btn')?.addEventListener('click', () => loadNews(state.category, true));
        document.getElementById('open-saved-btn')?.addEventListener('click', openSavedModal);
        document.getElementById('mobile-menu-btn')?.addEventListener('click', openMobileDrawer);
        document.getElementById('close-mobile-menu')?.addEventListener('click', closeMobileDrawer);
        document.getElementById('mobile-drawer-backdrop')?.addEventListener('click', closeMobileDrawer);

        document.getElementById('logo-link')?.addEventListener('click', (e) => {
            e.preventDefault();
            state.search = '';
            const input = document.getElementById('search-input');
            if (input) input.value = '';
            document.getElementById('clear-search-btn')?.classList.add('hidden');
            selectCategory('Tất cả');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        document.querySelectorAll('#main-nav a, .footer-cat-links a').forEach(a => {
            a.addEventListener('click', (e) => {
                e.preventDefault();
                selectCategory(a.dataset.category);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });

        const searchInput = document.getElementById('search-input');
        const clearBtn = document.getElementById('clear-search-btn');
        searchInput?.addEventListener('input', (e) => {
            state.search = e.target.value;
            state.visibleCount = 8;
            clearBtn?.classList.toggle('hidden', !state.search);
            renderBroadsheet();
            renderShowcase();
            renderNewsStream();
        });

        clearBtn?.addEventListener('click', () => {
            state.search = '';
            if (searchInput) searchInput.value = '';
            clearBtn.classList.add('hidden');
            renderBroadsheet();
            renderShowcase();
            renderNewsStream();
        });

        document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
            state.search = '';
            if (searchInput) searchInput.value = '';
            clearBtn?.classList.add('hidden');
            selectCategory('Tất cả');
        });

        document.getElementById('sort-select')?.addEventListener('change', (e) => {
            state.sort = e.target.value;
            renderNewsStream();
        });

        document.getElementById('load-more-btn')?.addEventListener('click', () => {
            state.visibleCount += 8;
            renderNewsStream();
        });

        ['article', 'saved', 'info'].forEach(name => {
            document.getElementById(`close-${name}-modal`)?.addEventListener('click', () => closeModal(`${name}-modal`));
            document.getElementById(`${name}-modal-backdrop`)?.addEventListener('click', () => closeModal(`${name}-modal`));
        });

        document.getElementById('font-increase')?.addEventListener('click', () => {
            state.fontSize = Math.min(22, state.fontSize + 1);
            document.documentElement.style.setProperty('--article-font-size', `${state.fontSize}px`);
            localStorage.setItem(STORAGE_KEYS.FONT_SIZE, String(state.fontSize));
        });

        document.getElementById('font-decrease')?.addEventListener('click', () => {
            state.fontSize = Math.max(14, state.fontSize - 1);
            document.documentElement.style.setProperty('--article-font-size', `${state.fontSize}px`);
            localStorage.setItem(STORAGE_KEYS.FONT_SIZE, String(state.fontSize));
        });

        document.getElementById('tts-toggle')?.addEventListener('click', toggleTTS);
        document.getElementById('modal-bookmark-btn')?.addEventListener('click', () => {
            if (state.activeArticle) toggleBookmark(state.activeArticle);
        });

        document.getElementById('modal-share-btn')?.addEventListener('click', async () => {
            try {
                if (navigator.clipboard) await navigator.clipboard.writeText(state.activeArticle?.link || window.location.href);
                showToast('Đã sao chép liên kết bài viết');
            } catch {
                showToast('Không thể sao chép liên kết');
            }
        });

        document.getElementById('article-modal-body')?.addEventListener('scroll', (e) => {
            const el = e.target;
            const max = el.scrollHeight - el.clientHeight;
            const pct = max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0;
            document.getElementById('reading-progress-bar').style.width = `${pct}%`;
        });

        document.getElementById('comment-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!state.activeArticle) return;
            const author = document.getElementById('comment-author').value.trim() || 'Độc giả';
            const textEl = document.getElementById('comment-text');
            const text = textEl.value.trim();
            if (!text) return;

            const id = state.activeArticle.id;
            if (!state.comments[id]) state.comments[id] = [];
            state.comments[id].unshift({
                author,
                text,
                date: new Date().toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }),
                likes: 0,
                liked: false
            });
            saveJSON(STORAGE_KEYS.COMMENTS, state.comments);
            textEl.value = '';
            renderComments(id);
            showToast('Đã gửi bình luận');
        });

        const newsletterForm = document.getElementById('newsletter-form');
        const newsletterStatus = document.getElementById('newsletter-status');
        const savedEmail = localStorage.getItem(STORAGE_KEYS.NEWSLETTER);
        if (savedEmail && newsletterStatus) {
            newsletterStatus.textContent = `✓ Đã đăng ký bản tin sáng: ${savedEmail}`;
            newsletterStatus.classList.remove('hidden');
        }

        newsletterForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletter-email');
            const email = emailInput.value.trim();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showToast('Vui lòng nhập email hợp lệ');
                return;
            }
            localStorage.setItem(STORAGE_KEYS.NEWSLETTER, email);
            newsletterStatus.textContent = `✓ Đăng ký thành công: ${email}`;
            newsletterStatus.classList.remove('hidden');
            emailInput.value = '';
            showToast('Đăng ký nhận bản tin thành công!');
        });

        document.querySelectorAll('[data-info]').forEach(a => {
            a.addEventListener('click', (e) => {
                e.preventDefault();
                const page = FALLBACK_DATA.infoPages[a.dataset.info];
                if (!page) return;
                document.getElementById('info-modal-title').textContent = page.title;
                document.getElementById('info-modal-body').innerHTML = page.html;
                openModal('info-modal');
            });
        });

        document.getElementById('back-to-top')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeModal('article-modal');
                closeModal('saved-modal');
                closeModal('info-modal');
                closeMobileDrawer();
            } else if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
                e.preventDefault();
                searchInput?.focus();
            }
        });
    }

    // --- Init ---
    document.addEventListener('DOMContentLoaded', () => {
        initTheme();
        document.documentElement.style.setProperty('--article-font-size', `${state.fontSize}px`);
        updateCurrentDate();
        updateSavedBadge();
        renderNavState();
        initBreakingTicker();
        bindEvents();

        // Load real-time data in parallel
        loadNews('Tất cả');
        loadShowcaseSections();
        loadLiveWeather();
        loadLiveMarket();
    });
})();
