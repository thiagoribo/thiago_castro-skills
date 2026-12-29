(() => {
  const S = e => getComputedStyle(e), px = v => parseFloat(v) || 0;
  const E = [...document.querySelectorAll('body *')].filter(e => e.getClientRects().length && !/^(SCRIPT|STYLE|BR)$/.test(e.tagName));
  const own = e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
  const txt = (e, n = 28) => e.textContent.trim().replace(/\s+/g, ' ').slice(0, n);
  const top = (a, n = 5) => { const m = {}; a.forEach(v => v && (m[v] = (m[v] || 0) + 1)); return Object.entries(m).sort((x, y) => y[1] - x[1]).slice(0, n).map(([k, v]) => k + '×' + v).join(', ') || 'none'; };
  const ex = (a, n = 3) => a.length + (a.length ? ' ex: ' + [...new Set(a.map(e => '"' + txt(e, 22) + '"'))].slice(0, n).join(' | ') : '');
  const T = E.filter(own), H = E.filter(e => /^H[1-3]$/.test(e.tagName)), H12 = H.filter(e => e.tagName !== 'H3');
  const rgb = c => { const m = (c.match(/[\d.]+/g) || []).map(Number); return /^rgb/.test(c) && m.length >= 3 ? [m[0], m[1], m[2], m[3] ?? 1] : null; };
  const lum = c => { const f = c.slice(0, 3).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
  const bg = e => { for (; e; e = e.parentElement) { const s = S(e); if (s.backgroundImage !== 'none') return null; const c = rgb(s.backgroundColor); if (!c) return null; if (c[3] === 1) return c; if (c[3] > 0) return null; } return [255, 255, 255, 1]; };
  const low = T.filter(e => { const f = rgb(S(e).color), b = bg(e); if (!f || !b || f[3] < 1) return false; const [x, y] = [lum(f), lum(b)].sort((p, q) => q - p); const big = px(S(e).fontSize) >= 24; return (x + .05) / (y + .05) < (big ? 3 : 4.5); });
  const sides = e => { const s = S(e); return ['Top', 'Right', 'Bottom', 'Left'].map(k => s['border' + k + 'Style'] === 'none' ? 0 : px(s['border' + k + 'Width'])); };
  const box = e => sides(e).every(w => w > 0) || S(e).boxShadow !== 'none';
  const cards = E.filter(e => e.offsetWidth > 140 && e.offsetHeight > 80 && box(e) && !/^(INPUT|TEXTAREA|SELECT|IMG|BUTTON)$/.test(e.tagName));
  const cta = E.filter(e => (e.matches('button,[role=button],input[type=submit]') || e.tagName === 'A' && px(S(e).paddingLeft) >= 8 && px(S(e).paddingTop) >= 4));
  const filled = cta.filter(e => { const s = S(e), c = rgb(s.backgroundColor); return s.backgroundImage !== 'none' || (c ? c[3] > .5 : !/transparent/.test(s.backgroundColor)); });
  const grad = E.filter(e => (S(e).backgroundImage.match(/gradient\((?:[^()]|\([^()]*\))*\)/g) || []).some(g => new Set(g.match(/(?:rgba?|oklch|oklab|lab|color)\([^)]+\)/g) || []).size > 1));
  const pills = E.filter(e => !e.closest('nav,header,button') && !cta.includes(e) && txt(e) && txt(e, 40).length < 30 && e.offsetHeight < 50 && px(S(e).borderTopLeftRadius) >= Math.min(20, e.offsetHeight / 2) && (sides(e)[0] || S(e).backgroundColor !== 'rgba(0, 0, 0, 0)'));
  const brow = H12.map(h => h.previousElementSibling).filter(p => p && txt(p) && txt(p, 60).length < 40 && (S(p).textTransform === 'uppercase' || /^[^a-zà-ú]{4,}$/.test(txt(p, 60))));
  const em = t => top(H.filter(h => h.tagName === t).map(h => ((px(S(h).letterSpacing)) / px(S(h).fontSize)).toFixed(3)), 2);
  const fam = T.map(e => S(e).fontFamily.split(',')[0].replace(/"/g, ''));
  const sizes = [...new Set(T.map(e => Math.round(px(S(e).fontSize))))].sort((a, b) => a - b);
  const pad = E.flatMap(e => ['paddingTop', 'paddingLeft', 'marginTop', 'rowGap'].map(k => px(S(e)[k]))).filter(v => v >= 6);
  const mono = T.filter(e => /mono/i.test(S(e).fontFamily)), up = T.filter(e => S(e).textTransform === 'uppercase');
  const P = T.filter(e => e.tagName === 'P' && e.textContent.length > 80);
  const vis = e => { const r = e.getBoundingClientRect(); return r.top + scrollY < innerHeight && r.bottom + scrollY > 0; };
  const body = document.body.innerText;
  const hit = r => [...new Set(body.match(r) || [])].slice(0, 5).join(' | ') || 'none';
  window.__slop = {
    p1: ['TYPOGRAPHY', 'fonts: ' + top(fam), 'sizes (' + sizes.length + '): ' + sizes.join(' ').slice(0, 90),
      'italic in h1-h3: ' + H.filter(h => S(h).fontStyle === 'italic' || [...h.querySelectorAll('*')].some(c => S(c).fontStyle === 'italic')).length + '/' + H.length,
      'letter-spacing(em) h1 ' + em('H1') + ' | h2 ' + em('H2') + ' | h3 ' + em('H3'),
      'final period h1/h2: ' + H12.filter(h => /[^.]\.$/.test(h.textContent.trim())).length + '/' + H12.length,
      'uppercase: ' + up.length + ', with >4 words: ' + up.filter(e => txt(e, 99).split(' ').length > 4).length,
      'eyebrows: ' + ex(brow), 'mono: ' + mono.length + ' in ' + top(mono.map(e => e.tagName), 4),
      'body <16px: ' + P.filter(e => px(S(e).fontSize) < 16).length + '/' + P.length + ' | text <12px: ' + T.filter(e => px(S(e).fontSize) < 12).length].join('\n'),
    p2: ['SURFACES', 'text colors: ' + new Set(T.map(e => S(e).color)).size + ' > ' + top(T.map(e => S(e).color), 4),
      'backgrounds: ' + top(E.map(e => S(e).backgroundColor).filter(c => !/, 0\)$/.test(c)), 4), 'low contrast: ' + ex(low),
      'radii: ' + top(E.map(e => S(e).borderTopLeftRadius).filter(r => r !== '0px'), 6),
      'gradients: ' + grad.length + ' | gradient text: ' + ex(E.filter(e => /text/.test(S(e).webkitBackgroundClip) && S(e).backgroundImage !== 'none'), 2),
      'glass: ' + E.filter(e => (S(e).backdropFilter || 'none') !== 'none').length + ' | blurred blobs: ' + E.filter(e => /blur/.test(S(e).filter)).length,
      'border + wide shadow: ' + cards.filter(e => sides(e).every(w => w > 0) && /\b(1[6-9]|[2-9]\d)px/.test(S(e).boxShadow)).length].join('\n'),
    p3: ['LAYOUT', 'cards: ' + cards.length + ' | card inside card: ' + cards.filter(c => cards.some(p => p !== c && p.contains(c))).length,
      'colored side stripe: ' + E.filter(e => { const b = sides(e); return e.offsetHeight > 40 && [0, 3].some(i => b[i] >= 2 && b.every((w, j) => j === i || w < b[i])); }).length,
      'top/bottom lines: ' + E.filter(e => { const b = sides(e); return (b[0] > 0) !== (b[2] > 0); }).length + ' | hr: ' + document.querySelectorAll('hr').length,
      'pills: ' + ex(pills, 5), 'solid buttons on 1st screen: ' + ex(filled.filter(vis), 4),
      'centered text: ' + P.filter(e => S(e).textAlign === 'center').length + '/' + P.length + ' paragraphs',
      'spacing off the 4px scale: ' + (pad.length ? Math.round(100 * pad.filter(v => v % 4).length / pad.length) : 0) + '%',
      '0X numbering: ' + T.filter(e => /^0\d\b/.test(txt(e))).length + ' | emoji in title/button: ' + ex([...H, ...cta].filter(e => /\p{Extended_Pictographic}/u.test(e.textContent)), 2),
      'infinite animation: ' + E.filter(e => S(e).animationIterationCount.includes('infinite') && S(e).animationName !== 'none').length,
      'svg ' + document.querySelectorAll('svg').length + ' | img ' + document.images.length + ' | canvas ' + document.querySelectorAll('canvas').length + ' | pre ' + document.querySelectorAll('pre').length].join('\n'),
    p4: ['CONTENT AND TECHNICAL', 'numbers to verify: ' + hit(/\b\d[\d.,]*\s?(?:[kKM]\+?|%|\+|x\b)/g), 'proof to verify: ' + hit(/(?:trusted by|loved by|SOC ?2|HIPAA|ISO ?\d+)[^\n]{0,30}/gi),
      'leftovers: ' + hit(/lorem ipsum|built with \w+|\[(?:insert|your)[^\]]*\]|\{\{[^}]*\}\}/gi), 'broken images: ' + [...document.images].filter(i => i.complete && !i.naturalWidth && i.src).length + ' | missing alt: ' + [...document.images].filter(i => !i.hasAttribute('alt')).length + ' | favicon: ' + (document.querySelector('link[rel*=icon]') ? 'yes' : 'not declared'),
      'h1: ' + H.filter(h => h.tagName === 'H1').length + ' | horizontal overflow: ' + (document.documentElement.scrollWidth > innerWidth ? 'YES' : 'no') + ' | targets <44px: ' + cta.filter(e => e.offsetHeight < 44).length + '/' + cta.length,
      'tel/WhatsApp: ' + document.querySelectorAll('a[href^="tel:"],a[href*="wa.me"],a[href*="whatsapp"]').length + ' | height ' + document.documentElement.scrollHeight + ' | viewport ' + innerWidth + 'x' + innerHeight,
      'titles: ' + H12.map(h => txt(h, 38)).join(' / ').slice(0, 420)].join('\n')
  };
  return window.__slop.p1;
})()
