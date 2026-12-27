import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import vm from 'vm';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const contentDir = path.join(rootDir, 'src', 'content');

const baseUrl = 'https://shirokuma-tech.jp/auto';
const siteTitle = '開発・デバッグ・テスト・実機環境 コラム集（CMake・ASan・JTAG・オシロ・CI）｜シロクマTech';
const siteDesc =
  'C++・組込み・Linux現場の開発環境・デバッグ環境・実機検証ノウハウを集約した実務コラム集。CMake・GoogleTest逆引き、ASan/Valgrind、JTAG/SWD・ハイゼンバグ切り分け、オシロ・ロジアナ・Tera Term、Hex/CRLF対策、Docker・GitHub Actionsまで網羅解説。';

const ARTICLE_SPECS = [
  { path: 'appendix/googletest', mdxRel: 'appendix/googletest.mdx', categoryLabel: 'ビルド・単体テスト環境' },
  { path: 'appendix/ctest', mdxRel: 'appendix/ctest.mdx', categoryLabel: 'ビルド・単体テスト環境' },
  { path: 'chapter/9', mdxRel: 'chap9.mdx', categoryLabel: 'デバッグ・メモリ解析環境' },
  { path: 'appendix/jtag-ice-debug', mdxRel: 'appendix/jtag-ice-debug.mdx', categoryLabel: 'デバッグ・メモリ解析環境' },
  { path: 'appendix/oscilloscope-logic-analyzer', mdxRel: 'appendix/oscilloscope-logic-analyzer.mdx', categoryLabel: '実機ツール・連携検証' },
  { path: 'appendix/binary-endian-crlf-tools', mdxRel: 'appendix/binary-endian-crlf-tools.mdx', categoryLabel: '実機ツール・連携検証' },
  { path: 'chapter/10', mdxRel: 'chap10.mdx', categoryLabel: 'コンテナ・CI/CD環境' },
  { path: 'chapter/3', mdxRel: 'chap3.mdx', categoryLabel: 'ビルド・単体テスト環境' },
  { path: 'chapter/4', mdxRel: 'chap4.mdx', categoryLabel: 'ビルド・単体テスト環境' },
  { path: 'chapter/2', mdxRel: 'chap2.mdx', categoryLabel: 'コンテナ・CI/CD環境' },
  { path: 'chapter/8', mdxRel: 'chap8.mdx', categoryLabel: 'デバッグ・メモリ解析環境' },
  { path: 'chapter/5', mdxRel: 'chap5.mdx', categoryLabel: '実機ツール・連携検証' },
  { path: 'chapter/6', mdxRel: 'chap6.mdx', categoryLabel: '実機ツール・連携検証' },
  { path: 'chapter/7', mdxRel: 'chap7.mdx', categoryLabel: '実機ツール・連携検証' },
  { path: 'chapter/11', mdxRel: 'chap11.mdx', categoryLabel: '実機ツール・連携検証' },
  { path: 'chapter/1', mdxRel: 'chap1.mdx', categoryLabel: 'デバッグ・メモリ解析環境' },
  { path: 'chapter/12', mdxRel: 'chap12.mdx', categoryLabel: 'コンテナ・CI/CD環境' },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function parseMdxFile(mdxPath) {
  const raw = fs.readFileSync(mdxPath, 'utf8').replace(/\r\n/g, '\n');
  const metaMatch = raw.match(/export\s+const\s+meta\s*=\s*(\{[\s\S]*?\n\});/);
  let meta = { title: '', description: '', category: '' };
  if (metaMatch) {
    try {
      meta = vm.runInNewContext(`(${metaMatch[1]})`);
    } catch {
      // Fallback regex if meta contains unexpected expressions
      const t = metaMatch[1].match(/title:\s*['"`]([^'"`]+)['"`]/);
      const d = metaMatch[1].match(/description:\s*['"`]([^'"`]+)['"`]/);
      if (t) meta.title = t[1];
      if (d) meta.description = d[1];
    }
  }

  let body = raw
    .replace(/^import\s+.*?;\s*$/gm, '')
    .replace(/export\s+const\s+meta\s*=\s*\{[\s\S]*?\n\};\s*/, '')
    .trim();

  // Convert custom MDX JSX components cleanly into plain markdown/HTML callouts
  body = body.replace(
    /<Dialogue\s+[^>]*title="([^"]*)"[^>]*>([\s\S]*?)<\/Dialogue>/g,
    (_, title, inner) => `\n> **${title}**\n> ${inner.trim().replace(/\n+/g, '\n> ')}\n`
  );
  body = body.replace(
    /<BeforeAfter[\s\S]*?beforeText="([^"]*)"[\s\S]*?afterText="([^"]*)"[\s\S]*?\/>/g,
    (_, before, after) =>
      `\n<div style="margin:16px 0;padding:14px 16px;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1;"><p style="margin:0 0 6px;"><strong>導入前:</strong> ${escapeHtml(before)}</p><p style="margin:0;"><strong>導入後:</strong> ${escapeHtml(after)}</p></div>\n`
  );
  body = body.replace(
    /<RelatedLab[\s\S]*?title="([^"]*)"[\s\S]*?description="([^"]*)"[\s\S]*?url="([^"]*)"[\s\S]*?\/>/g,
    (_, title, desc, url) =>
      `\n<div style="margin:16px 0;padding:14px 16px;border-radius:12px;background:#f0fdf4;border:1px solid #bbf7d0;"><p style="margin:0 0 4px;"><a href="${escapeHtml(url)}" style="color:#0f766e;font-weight:bold;">${escapeHtml(title)}</a></p><p style="margin:0;font-size:14px;color:#334155;">${escapeHtml(desc)}</p></div>\n`
  );

  return { meta, bodyHtml: markdownToHtml(body) };
}

function renderInline(text) {
  let out = escapeHtml(text);
  out = out.replace(/`([^`]+)`/g, '<code style="background:#f1f5f9;padding:2px 6px;border-radius:4px;font-size:0.9em;color:#0f172a;">$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
    const href = url.startsWith('/chapter/') || url.startsWith('/appendix/') ? `/auto${url}` : url;
    return `<a href="${href}" style="color:#0369a1;text-decoration:underline;">${label}</a>`;
  });
  return out;
}

function splitTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split(/(?<!\\)\|/)
    .map((c) => c.replace(/\\\|/g, '|').trim());
}

function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const html = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed || trimmed === '---') {
      i++;
      continue;
    }

    // Preserve pre-rendered component HTML divs
    if (trimmed.startsWith('<div ')) {
      html.push(trimmed);
      i++;
      continue;
    }

    // Fenced code blocks
    if (trimmed.startsWith('```')) {
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      html.push(
        `<pre style="background:#0f172a;color:#f8fafc;padding:14px 16px;border-radius:12px;overflow-x:auto;font-size:13px;line-height:1.6;"><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`
      );
      continue;
    }

    // Markdown headings
    if (trimmed.startsWith('#### ')) {
      html.push(`<h4 style="font-size:15.5px;color:#0f172a;margin:16px 0 6px;">${renderInline(trimmed.slice(5))}</h4>`);
      i++;
      continue;
    }
    if (trimmed.startsWith('### ')) {
      html.push(`<h3 style="font-size:17px;color:#0f172a;margin:20px 0 8px;">${renderInline(trimmed.slice(4))}</h3>`);
      i++;
      continue;
    }
    if (trimmed.startsWith('## ')) {
      html.push(`<h2 style="font-size:20px;color:#0f172a;margin:26px 0 10px;border-bottom:2px solid #bae6fd;padding-bottom:6px;">${renderInline(trimmed.slice(3))}</h2>`);
      i++;
      continue;
    }
    if (trimmed.startsWith('# ')) {
      html.push(`<h2 style="font-size:22px;color:#0f172a;margin:26px 0 10px;">${renderInline(trimmed.slice(2))}</h2>`);
      i++;
      continue;
    }

    // Markdown table
    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|/.test(lines[i + 1].trim())) {
      const headers = splitTableRow(trimmed);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      html.push(
        `<div style="overflow-x:auto;margin:16px 0;"><table style="width:100%;border-collapse:collapse;font-size:14px;"><thead><tr>${headers
          .map((h) => `<th style="border:1px solid #cbd5e1;background:#f1f5f9;padding:8px 10px;text-align:left;">${renderInline(h)}</th>`)
          .join('')}</tr></thead><tbody>${rows
          .map(
            (r) =>
              `<tr>${r
                .map((c) => `<td style="border:1px solid #e2e8f0;padding:8px 10px;vertical-align:top;">${renderInline(c)}</td>`)
                .join('')}</tr>`
          )
          .join('')}</tbody></table></div>`
      );
      continue;
    }

    // Blockquotes
    if (trimmed.startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      html.push(
        `<blockquote style="margin:16px 0;padding:12px 16px;border-left:4px solid #0284c7;background:#f0f9ff;border-radius:0 10px 10px 0;">${quoteLines
          .filter(Boolean)
          .map((q) => `<p style="margin:4px 0;">${renderInline(q)}</p>`)
          .join('')}</blockquote>`
      );
      continue;
    }

    // Lists (- / * or 1.)
    if (/^([-*]|\d+\.)\s+/.test(trimmed)) {
      const isOrdered = /^\d+\.\s+/.test(trimmed);
      const tag = isOrdered ? 'ol' : 'ul';
      const items = [];
      while (i < lines.length && /^([-*]|\d+\.)\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^([-*]|\d+\.)\s+/, ''));
        i++;
      }
      html.push(
        `<${tag} style="margin:12px 0;padding-left:22px;">${items
          .map((it) => `<li style="margin:6px 0;">${renderInline(it)}</li>`)
          .join('')}</${tag}>`
      );
      continue;
    }

    // Paragraph
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^#{1,4}\s/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('<div ') &&
      !lines[i].trim().startsWith('>') &&
      !/^([-*]|\d+\.)\s+/.test(lines[i].trim()) &&
      lines[i].trim() !== '---' &&
      !(lines[i].trim().startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|/.test(lines[i + 1].trim()))
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    if (paraLines.length > 0) {
      html.push(`<p style="margin:12px 0;line-height:1.75;">${renderInline(paraLines.join(' '))}</p>`);
    } else {
      html.push(`<p style="margin:12px 0;line-height:1.75;">${renderInline(trimmed)}</p>`);
      i++;
    }
  }

  return html.join('\n');
}

const SISTER_SITES_HTML = `
  <footer style="margin-top:32px;padding-top:20px;border-top:1px solid #e2e8f0;font-size:13.5px;color:#475569;">
    <h3 style="font-size:16px;color:#0f172a;margin-bottom:10px;">シロクマTech 技術コンテンツ</h3>
    <ul style="list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:14px;">
      <li><a href="https://shirokuma-tech.jp/" style="color:#0369a1;font-weight:bold;text-decoration:none;">総合ポータル</a></li>
      <li><a href="https://shirokuma-tech.jp/column/" style="color:#0f766e;font-weight:bold;text-decoration:none;">横断技術コラム（/column/）</a></li>
      <li><a href="https://shirokuma-tech.jp/cpp/" style="color:#0369a1;text-decoration:none;">シロクマC++ラボ</a></li>
      <li><a href="https://shirokuma-tech.jp/qt/" style="color:#0f766e;text-decoration:none;">シロクマQt×C++ラボ</a></li>
      <li><a href="https://shirokuma-tech.jp/sonar/" style="color:#1d4ed8;text-decoration:none;">水中音響・ソナー技術入門</a></li>
      <li><a href="https://shirokuma-tech.jp/privacy/" style="color:#64748b;text-decoration:none;">プライバシーポリシー</a></li>
    </ul>
  </footer>
`;

async function generateSEO() {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('dist/index.html not found. Run npm run build first.');
  }

  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  const parsedArticles = ARTICLE_SPECS.map((spec) => {
    const mdxPath = path.join(contentDir, spec.mdxRel);
    const { meta, bodyHtml } = parseMdxFile(mdxPath);
    return {
      path: spec.path,
      categoryLabel: spec.categoryLabel,
      title: `${meta.title} | シロクマ開発自動化コラム`,
      heading: meta.title,
      desc: meta.description || siteDesc,
      bodyHtml,
    };
  });

  // 1. Top page prerendering
  {
    const topJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: siteTitle,
          url: `${baseUrl}/`,
          description: siteDesc,
          inLanguage: 'ja',
          publisher: { '@type': 'Organization', name: 'シロクマ技術開発室' },
        },
      ],
    };

    const topInitialContent = `
      <main style="max-width:980px;margin:32px auto;padding:28px;font-family:sans-serif;line-height:1.7;color:#0f172a;background:#ffffff;border-radius:16px;border:1px solid #e2e8f0;">
        <h1 style="font-size:28px;margin:0 0 10px;">開発・デバッグ・テスト・実機環境 コラム集</h1>
        <p style="font-size:15.5px;color:#334155;margin:0 0 22px;">${escapeHtml(siteDesc)}</p>
        <h2 style="font-size:20px;margin:20px 0 12px;border-bottom:2px solid #bae6fd;padding-bottom:6px;">全${parsedArticles.length}本 実務レシピ・コラム一覧</h2>
        <ul style="padding-left:20px;margin:0;display:flex;flex-direction:column;gap:10px;font-size:15px;">
          ${parsedArticles
            .map(
              (a) =>
                `<li><span style="font-size:12px;color:#0369a1;font-weight:bold;margin-right:6px;">[${escapeHtml(a.categoryLabel)}]</span><a href="/auto/${a.path}/" style="color:#0284c7;font-weight:bold;text-decoration:none;">${escapeHtml(a.heading)}</a> — ${escapeHtml(a.desc)}</li>`
            )
            .join('\n          ')}
        </ul>
        ${SISTER_SITES_HTML}
      </main>
    `;

    let topHtml = baseHtml
      .replace('</head>', `  <script type="application/ld+json">${JSON.stringify(topJsonLd)}</script>\n  </head>`)
      .replace(/<div id="root"[^>]*>.*?<\/div>/s, `<div id="root" style="min-height: 100vh;"></div>\n<noscript>${topInitialContent}</noscript>`);
    fs.writeFileSync(indexHtmlPath, topHtml, 'utf8');
    console.log(`Prerendered TOP page (${parsedArticles.length} columns indexed)`);
  }

  // 2. Article pages + /lab/ fallback
  const pagesToEmit = [
    ...parsedArticles,
    {
      path: 'lab',
      categoryLabel: '補助ツール',
      title: '対話コマンド演習（補助ツール） | シロクマ開発・実機環境コラム',
      heading: '対話コマンド演習（CMake・GoogleTest・pytest・Docker）',
      desc: 'ローカル環境なしでC++開発・テストコマンドの手順を確認できる補助用対話演習です。',
      bodyHtml: `<p>JavaScript 有効環境ではブラウザ上の対話演習が開きます。通常の実務設定・コード例は <a href="/auto/">開発・デバッグ・テスト・実機環境コラム一覧</a> をご覧ください。</p>`,
    },
  ];

  for (const page of pagesToEmit) {
    const pageDir = path.join(distDir, ...page.path.split('/'));
    fs.mkdirSync(pageDir, { recursive: true });
    const pageUrl = `${baseUrl}/${page.path}/`;

    const pageJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'TechArticle',
          headline: page.heading,
          description: page.desc,
          url: pageUrl,
          inLanguage: 'ja',
          author: { '@type': 'Organization', name: 'シロクマ技術開発室' },
          publisher: { '@type': 'Organization', name: 'シロクマ技術開発室' },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: '開発・デバッグ・テスト・実機環境コラム一覧', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: page.heading, item: pageUrl },
          ],
        },
      ],
    };

    const initialContent = `
      <main style="max-width:920px;margin:32px auto;padding:28px;font-family:sans-serif;line-height:1.75;color:#0f172a;background:#ffffff;border-radius:16px;border:1px solid #e2e8f0;">
        <nav style="margin-bottom:14px;font-size:13px;color:#64748b;">
          <a href="/auto/" style="color:#0284c7;text-decoration:none;font-weight:bold;">コラム一覧</a> › <span>${escapeHtml(page.categoryLabel)}</span> › <span>${escapeHtml(page.heading)}</span>
        </nav>
        <h1 style="font-size:26px;margin:0 0 12px;color:#0f172a;">${escapeHtml(page.heading)}</h1>
        <p style="font-size:15.5px;color:#334155;margin:0 0 22px;">${escapeHtml(page.desc)}</p>
        <article>${page.bodyHtml}</article>
        ${SISTER_SITES_HTML}
      </main>
    `;

    let pageHtml = baseHtml
      .replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(page.title)}</title>`)
      .replace(/<meta name="description" content=".*?" \/>/s, `<meta name="description" content="${escapeHtml(page.desc)}" />`)
      .replace(/<link rel="canonical" href=".*?" \/>/s, `<link rel="canonical" href="${pageUrl}" />`)
      .replace(/<meta property="og:title" content=".*?" \/>/s, `<meta property="og:title" content="${escapeHtml(page.title)}" />`)
      .replace(/<meta property="og:description" content=".*?" \/>/s, `<meta property="og:description" content="${escapeHtml(page.desc)}" />`)
      .replace(/<meta property="og:url" content=".*?" \/>/s, `<meta property="og:url" content="${pageUrl}" />`)
      .replace(/<meta name="twitter:title" content=".*?" \/>/s, `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`)
      .replace(/<meta name="twitter:description" content=".*?" \/>/s, `<meta name="twitter:description" content="${escapeHtml(page.desc)}" />`)
      .replace('</head>', `  <script type="application/ld+json">${JSON.stringify(pageJsonLd)}</script>\n  </head>`)
      .replace(/<div id="root"[^>]*>.*?<\/div>/s, `<div id="root" style="min-height: 100vh;"></div>\n<noscript>${initialContent}</noscript>`);

    fs.writeFileSync(path.join(pageDir, 'index.html'), pageHtml, 'utf8');
  }

  console.log(`Prerendered ${pagesToEmit.length} full static HTML pages`);

  const today = new Date().toISOString().split('T')[0];
  const sitemapUrls = [
    `  <url>\n    <loc>${baseUrl}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>`,
    ...parsedArticles.map(
      (p) =>
        `  <url>\n    <loc>${baseUrl}/${p.path}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`
    ),
  ].join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf8');
  console.log(`Generated sitemap.xml (${parsedArticles.length + 1} URLs)`);
}

generateSEO().catch((err) => {
  console.error('Error generating SEO:', err);
  process.exit(1);
});
