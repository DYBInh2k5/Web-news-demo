// Vercel Serverless Function: Fetch & parse real Vietnamese RSS feeds (VnExpress)
const RSS_FEEDS = {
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

function decodeEntities(str = '') {
    return str
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, ' ')
        .trim();
}

function extractTag(xml, tag) {
    const match = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
    return match ? decodeEntities(match[1]) : '';
}

function parseRSS(xml, category) {
    const items = [];
    const itemRegex = /<item>([\s\S]*?)<\/item>/gi;
    let match;

    while ((match = itemRegex.exec(xml)) !== null) {
        const block = match[1];
        const title = extractTag(block, 'title');
        const link = extractTag(block, 'link');
        const pubDateRaw = extractTag(block, 'pubDate');
        const rawDesc = extractTag(block, 'description');

        const imgMatch = rawDesc.match(/<img[^>]+src=["']([^"']+)["']/i);
        const image = imgMatch ? imgMatch[1] : '';
        const summary = rawDesc.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

        if (!title || !link) continue;

        const id = Buffer.from(link).toString('base64url').slice(0, 24);
        items.push({
            id,
            title,
            link,
            category: category === 'Tất cả' ? 'Tin mới' : category,
            source: 'VnExpress',
            author: 'VnExpress',
            authorRole: 'Nguồn tin chính thống',
            publishedAt: pubDateRaw ? new Date(pubDateRaw).toISOString() : new Date().toISOString(),
            image,
            summary,
            isLive: true
        });
    }
    return items;
}

export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');

    const category = req.query.category || 'Tất cả';
    const feedUrl = RSS_FEEDS[category] || RSS_FEEDS['Tất cả'];

    try {
        const response = await fetch(feedUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
                'Accept': 'application/rss+xml, application/xml, text/xml, */*'
            }
        });
        if (!response.ok) {
            return res.status(502).json({ error: 'Upstream RSS error', status: response.status });
        }
        const xml = await response.text();
        const articles = parseRSS(xml, category);

        return res.status(200).json({
            category,
            source: 'VnExpress RSS',
            fetchedAt: new Date().toISOString(),
            count: articles.length,
            articles
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
}
