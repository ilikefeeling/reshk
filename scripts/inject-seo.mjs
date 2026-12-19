import fs from 'node:fs';
import path from 'node:path';

const indexPath = path.resolve('public', 'index.html');
if (!fs.existsSync(indexPath)) {
  console.error('public/index.html not found');
  process.exit(1);
}

const seoHead = `  <meta name="google-adsense-account" content="ca-pub-5225442926231030" />
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5225442926231030" crossorigin="anonymous"></script>
  <meta name="description" content="Looking은 실종 반려견 제보와 분실물 습득 정보를 위치 기반으로 빠르게 공유하고 찾아주는 생활 밀착형 커뮤니티 웹 서비스입니다." />
  <link rel="canonical" href="https://www.lookingall.com/" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://www.lookingall.com/" />
  <meta property="og:title" content="Looking — 반려견 찾기 &amp; 분실물 찾아주기 플랫폼" />
  <meta property="og:description" content="Looking은 실종 반려견 제보와 분실물 습득 정보를 위치 기반으로 빠르게 공유하고 찾아주는 생활 밀착형 커뮤니티 웹 서비스입니다." />
  <meta property="og:image" content="https://www.lookingall.com/og-image.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content="https://www.lookingall.com/" />
  <meta name="twitter:title" content="Looking — 반려견 찾기 &amp; 분실물 찾아주기 플랫폼" />
  <meta name="twitter:description" content="Looking은 실종 반려견 제보와 분실물 습득 정보를 위치 기반으로 빠르게 공유하고 찾아주는 생활 밀착형 커뮤니티 웹 서비스입니다." />
  <meta name="twitter:image" content="https://www.lookingall.com/og-image.png" />
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Looking — 반려견 찾기 & 분실물 찾아주기 플랫폼",
    "url": "https://www.lookingall.com/",
    "description": "Looking은 실종 반려견 제보와 분실물 습득 정보를 위치 기반으로 빠르게 공유하고 찾아주는 생활 밀착형 커뮤니티 웹 서비스입니다.",
    "applicationCategory": "Media",
    "operatingSystem": "Web",
    "image": "https://www.lookingall.com/og-image.png"
  }
  </script>`;

let html = fs.readFileSync(indexPath, 'utf8');
html = html.replace(/<title>[^<]*<\/title>/i, '<title>Looking — 반려견 찾기 &amp; 분실물 찾아주기 플랫폼</title>');
if (!html.includes('rel="canonical"')) {
  html = html.replace('</head>', `${seoHead}\n</head>`);
}
if (html.includes('<div id="root"></div>')) {
  html = html.replace(
    '<div id="root"></div>',
    '<div id="root"><main class="ssr-fallback"><h1>Looking — 반려견 찾기 &amp; 분실물 찾아주기 플랫폼</h1><p>Looking은 실종 반려견 제보와 분실물 습득 정보를 위치 기반으로 빠르게 공유하고 찾아주는 생활 밀착형 커뮤니티 웹 서비스입니다.</p></main></div>'
  );
}
fs.writeFileSync(indexPath, html, 'utf8');
console.log('Looking SEO injected into public/index.html');
