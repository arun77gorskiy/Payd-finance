import fs from 'node:fs';
const path = new URL('../public/index.html',import.meta.url);
let s=fs.readFileSync(path,'utf8');
if(s.includes('id="payd-quick-menu-css"')){console.log('DeFi navigation already installed');process.exit(0)}
const start=s.indexOf('                <div class="hidden md:flex items-center gap-8">',s.indexOf('<!-- Navbar -->'));
const end=s.indexOf('                <div class="flex items-center gap-3">',start);
if(start<0||end<0||s.indexOf('<!-- Hero Section -->',end)<0)throw Error('Navbar anchors changed; no file written');
let links=s.slice(start,end).replace('class="hidden md:flex items-center gap-8"','class="payd-menu-grid" aria-label="Основные разделы"');
const how='                    <a href="#how-it-works" class="text-sm font-medium hover:text-white transition-colors">Как это работает</a>';
if(!links.includes(how)||!links.includes('id="nav-edu-link"'))throw Error('Expected links absent; no file written');
links=links.replace(how,'');
const close=links.lastIndexOf('</div>');
if(close<0)throw Error('Navigation closing tag missing');
links=links.slice(0,close)+'    <a href="/equities.html" class="text-sm font-medium">Инвесторам</a>\n                    <a href="/defi.html" class="text-sm font-medium payd-defi-menu">DeFi</a>\n                '+links.slice(close);
s=s.slice(0,start)+s.slice(end);
const section=`<style id="payd-quick-menu-css">
.payd-quick-menu{position:relative;max-width:440px;margin:0 auto;padding:100px 16px 10px;text-align:center}
.payd-menu-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.payd-menu-grid>a{display:flex;align-items:center;justify-content:center;gap:6px;min-height:84px;aspect-ratio:1.75;max-height:115px;padding:12px;border:1px solid rgba(212,175,55,.24);border-radius:14px;background:linear-gradient(145deg,#191714,#0c0c0c);color:#e5e0d4;font-weight:600;transition:background .2s,border-color .2s,transform .2s}
.payd-menu-grid>a:hover,.payd-menu-grid>a:focus-visible{border-color:#d4af37;background:#252015;color:#fff;outline:none;transform:translateY(-2px)}
.payd-menu-grid>a.payd-defi-menu{color:#f1d078;border-color:#a88b3c;background:linear-gradient(145deg,#302615,#15120b)}
.payd-menu-secondary{display:inline-block;margin-top:12px;color:#b8ad96;font-size:13px}
.payd-quick-menu+section{padding-top:28px}
@media(max-width:480px){.payd-quick-menu{max-width:360px}.payd-menu-grid>a{min-height:72px;max-height:94px}}
</style>
<section class="payd-quick-menu" aria-label="Навигация Payd Finance">
${links}
<a class="payd-menu-secondary" href="#how-it-works">Как это работает</a>
</section>
    `;
s=s.replace('<!-- Hero Section -->',section+'<!-- Hero Section -->');
if(!s.includes('href="/defi.html"')||!s.includes('id="nav-edu-link"')||!s.includes('id="connect-metamask-header"'))throw Error('Validation failed; no file written');
fs.writeFileSync(path,s,'utf8');console.log('DeFi navigation installed');
