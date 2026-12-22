// Vercel Serverless Function: Extract clean article body from an official news URL
function stripTags(html = '') {
    return html
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<style[\s\S]*?<\/style>/gi, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/\s+/g, ' ')
        .trim();
}

export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 's-maxage=1800, stale-while-revalidate=3600');

    const url = req.query.url;
    if (!url || !/^https:\/\/([a-z0-9-]+\.)?vnexpress\.net\//i.test(url)) {
        return res.status(400).json({ error: 'Invalid or unsupported article URL' });
    }

    try {
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,*/*'
            }
        });
        if (!response.ok) {
            return res.status(502).json({ error: 'Failed to fetch article' });
        }
        const html = await response.text();

        const descMatch = html.match(/<p[^>]*class=["'][^"']*description[^"']*["'][^>]*>([\s\S]*?)<\/p>/i);
        const description = descMatch ? stripTags(descMatch[1]) : '';

        const paragraphs = [];
        const pRegex = /<p[^>]*class=["'][^"']*Normal[^"']*["'][^>]*>([\s\S]*?)<\/p>/gi;
        let m;
        while ((m = pRegex.exec(html)) !== null) {
            const text = stripTags(m[1]);
            if (text.length > 20) paragraphs.push(text);
        }

        const authorMatch = html.match(/<p[^>]*class=["'][^"']*author_mail[^"']*["'][^>]*>([\s\S]*?)<\/p>/i)
            || html.match(/<strong[^>]*>([^<]{3,40})<\/strong>\s*<\/p>\s*<\/article>/i);
        const author = authorMatch ? stripTags(authorMatch[1]) : 'VnExpress';

        return res.status(200).json({
            url,
            description,
            author,
            paragraphs: paragraphs.slice(0, 25)
        });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
}
