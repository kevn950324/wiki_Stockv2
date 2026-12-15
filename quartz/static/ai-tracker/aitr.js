(function () {
  const SERIES = { '實際': 0, 'Cons': 1, '公司指引': 2, '公司財測': 3, '媒體報導': 4, '內插': 0, '隨選中位數': 0, '市集與現貨': 1, '超大型雲牌價': 2 };
  const colorOf = (k) => k === '單一預估' ? 'var(--cds-chart-muted)' : dash.colors[(SERIES[k] ?? 5) % dash.colors.length];
  window.aitrColor = colorOf;

  document.querySelectorAll('.aitr-sw[data-k]').forEach((el) => {
    const c = colorOf(el.dataset.k);
    if (el.classList.contains('aitr-sw-ring') || el.classList.contains('aitr-sw-dash')) el.style.borderColor = c;
    else el.style.backgroundColor = c;
  });

  dash.calc('kpis', {
    title: '總覽重點數字',
    description: '從圖表點位挑出總覽卡片的數字，並算出與前一期的變化',
    inputs: ['points'],
    fn: (points) => {
      const get = (panel, x, kind) => points.find((r) => r.panel === panel && r.x === x && r.kind === kind);
      const last = (panel, kinds, before) => points
        .filter((r) => r.panel === panel && kinds.includes(r.kind) && (!before || r.x < before))
        .sort((a, b) => (a.x < b.x ? -1 : 1)).pop();
      const out = [];
      const add = (key, cur, prev) => {
        if (!cur) return;
        out.push({
          key, value: cur.value, unit: cur.unit, label: cur.label, n: cur.n, asof: cur.asof,
          prev: prev ? prev.value : null, prev_label: prev ? prev.label : null,
          chg_pct: prev && prev.value ? Math.round((cur.value / prev.value - 1) * 100) : null,
          ratio: prev && prev.value ? Math.round((cur.value / prev.value) * 10) / 10 : null,
        });
      };
      add('top5-2027', get('top5-capex', '2027', 'Cons'), get('top5-capex', '2026', 'Cons'));
      add('ant-rev-2027', get('ant-rev', '2027', 'Cons'), get('ant-rev', '2026', 'Cons'));
      for (const [key, panel] of [['ant-arr', 'ant-arr'], ['oai-arr', 'oai-arr'], ['crwv-rpo', 'crwv-rpo']]) {
        const cur = last(panel, ['實際']);
        add(key, cur, cur && last(panel, ['實際', '媒體報導'], cur.x));
      }
      add('aidc-2030', get('g-aidc', '2030', 'Cons'), get('g-aidc', '2025', 'Cons'));
      const ercot = points.find((r) => r.panel === 'facts' && r.label === 'ERCOT 大負載併網申請');
      add('ercot', ercot && { ...ercot, label: ercot.x }, null);
      return out;
    },
  });

  const fmt = (v) => {
    if (v == null || isNaN(v)) return '—';
    const a = Math.abs(v);
    return a >= 100 ? d3.format(',.0f')(v) : a >= 10 ? d3.format('.1~f')(v) : a >= 1 ? d3.format('.2~f')(v) : d3.format('.2~r')(v);
  };
  window.aitrFmt = fmt;

  dash.draw('kpi', (el) => {
    const d = dash.data('kpis');
    const r = d.status === 'ok' && d.data ? d.data.find((x) => x.key === el.dataset.k) : null;
    const v = r ? r[el.dataset.f] : null;
    const f = el.dataset.f;
    if (v == null) { el.textContent = '—'; return; }
    el.textContent = f === 'chg_pct' ? (v >= 0 ? '+' : '') + v + '%' : f === 'ratio' ? d3.format('.1f')(v)
      : (f === 'label' || f === 'prev_label') ? String(v) : f === 'n' ? String(v) : fmt(v);
  });

  dash.draw('asof', (el) => {
    const d = dash.data('points');
    el.textContent = d.status === 'ok' && d.data.length ? d3.max(d.data, (r) => r.asof) : '—';
  });

  // ---------- 圖表 ----------
  const titleOf = (el) => { const h = el.closest('.aitr-card')?.querySelector('.aitr-h3'); return h ? h.firstChild.textContent.trim() : ''; };
  const unitOf = (el) => el.closest('.aitr-card')?.querySelector('.aitr-unit')?.textContent || '';
  const msg = (text) => { const p = document.createElement('p'); p.className = 'aitr-msg'; p.textContent = text; return p; };

  function tipBox(el) {
    const tip = document.createElement('div');
    tip.className = 'aitr-tip';
    tip.hidden = true;
    el.append(tip);
    return {
      show(px, py, title, items) {
        tip.replaceChildren();
        const h = document.createElement('div'); h.className = 'aitr-tip-h'; h.textContent = title; tip.append(h);
        for (const it of items) {
          const row = document.createElement('div'); row.className = 'aitr-tip-r';
          const sw = document.createElement('i'); sw.className = 'aitr-sw aitr-sw-dot'; sw.style.backgroundColor = colorOf(it.kind);
          const t = document.createElement('span'); t.textContent = it.kind + ' ' + fmt(it.value);
          row.append(sw, t); tip.append(row);
          const extra = [];
          if (it.n) extra.push(it.n + ' 家' + (it.low != null ? '，區間 ' + fmt(it.low) + '–' + fmt(it.high) : ''));
          if (it.label && it.label !== title) extra.push(it.label);
          extra.push('資料日期 ' + it.asof);
          const m = document.createElement('div'); m.className = 'aitr-tip-m'; m.textContent = extra.join('；'); tip.append(m);
        }
        tip.hidden = false;
        const w = el.clientWidth, tw = tip.offsetWidth, th = tip.offsetHeight;
        tip.style.left = Math.max(0, Math.min(w - tw, px + 12 > w - tw ? px - tw - 12 : px + 12)) + 'px';
        tip.style.top = Math.max(0, py - th / 2) + 'px';
      },
      note(text) { const m = document.createElement('div'); m.className = 'aitr-tip-m'; m.textContent = text; tip.append(m); },
      hide() { tip.hidden = true; },
    };
  }

  function yAxis(svg, y, W, m) {
    const g = svg.append('g').attr('class', 'aitr-y');
    const ticks = y.ticks(4);
    g.selectAll('text').data(ticks).join('text').attr('x', 0).attr('y', (t) => y(t)).attr('dy', '0.32em').text((t) => d3.format(',~r')(t));
    let wmax = 0;
    g.selectAll('text').each(function () { wmax = Math.max(wmax, this.getComputedTextLength()); });
    m.l = Math.ceil(wmax) + 8;
    g.selectAll('text').attr('x', m.l - 6).attr('text-anchor', 'end');
    svg.insert('g', ':first-child').selectAll('line').data(ticks).join('line')
      .attr('x1', m.l).attr('x2', W - m.r).attr('y1', (t) => y(t)).attr('y2', (t) => y(t))
      .style('stroke', (t) => (t === 0 ? 'var(--cds-chart-reference)' : 'var(--cds-chart-grid)')).style('stroke-width', 1);
  }

  function hover(svg, el, slots, W, H, title) {
    const tip = tipBox(el);
    const guide = svg.append('line').attr('y1', 14).attr('y2', H - 22).style('stroke', 'var(--cds-chart-reference)').style('opacity', 0);
    const pick = (ev) => {
      const [px] = d3.pointer(ev, svg.node());
      const s = d3.least(slots, (s) => Math.abs(s.px - px));
      if (!s) return;
      guide.attr('x1', s.px).attr('x2', s.px).style('opacity', 1);
      const [, py] = d3.pointer(ev, el);
      tip.show(s.px, py, title(s), s.items);
    };
    svg.append('rect').attr('x', 0).attr('y', 0).attr('width', W).attr('height', H).style('fill', 'transparent')
      .on('pointermove pointerdown', pick).on('pointerleave', () => { tip.hide(); guide.style('opacity', 0); });
  }

  const ORDER = ['實際', '公司指引', '公司財測', 'Cons', '單一預估', '媒體報導'];
  const LABEL_PRI = ['Cons', '實際', '公司指引', '單一預估', '媒體報導', '公司財測'];

  function marks(svg, pts, x, y) {
    for (const r of pts) {
      const cx = x(r) , cy = y(r.value), c = colorOf(r.kind);
      if (r.kind === '公司指引') {
        svg.append('path').attr('d', d3.symbol(d3.symbolDiamond, 64)()).attr('transform', `translate(${cx - 6},${cy})`).style('fill', c);
      } else if (r.kind === '公司財測' || r.kind === '單一預估') {
        svg.append('circle').attr('cx', cx).attr('cy', cy).attr('r', 3.8).style('fill', 'var(--color-panel)').style('stroke', c).style('stroke-width', 2);
      } else {
        svg.append('circle').attr('cx', cx).attr('cy', cy).attr('r', r.kind === '媒體報導' ? 3 : 4).style('fill', c);
      }
    }
  }

  function labels(svg, slots, minGap, y) {
    let lastPx = Infinity;
    for (const s of [...slots].sort((a, b) => b.px - a.px)) {
      if (lastPx - s.px < minGap) continue;
      const r = LABEL_PRI.map((k) => s.items.find((it) => it.kind === k)).find(Boolean);
      if (!r) continue;
      const top = d3.max(s.items, (it) => it.high ?? it.value);
      svg.append('text').attr('class', 'aitr-vl').attr('x', s.px).attr('y', y(Math.max(r.value, top)) - 8).attr('text-anchor', 'middle').text(fmt(r.value));
      lastPx = s.px;
    }
  }

  function lineOf(svg, pts, x, y, kind, dash_) {
    if (pts.length < 2) return;
    svg.append('path').datum(pts).attr('d', d3.line().x(x).y((r) => y(r.value)))
      .style('fill', 'none').style('stroke', colorOf(kind)).style('stroke-width', 2).style('stroke-dasharray', dash_ || null);
  }

  function drawYear(el, rows) {
    const W = el.clientWidth || 320, H = 230, m = { t: 22, r: 10, b: 24, l: 40 };
    const fy = el.dataset.fy === '1';
    const years = [...new Set(rows.map((r) => r.x))].sort();
    const vals = rows.flatMap((r) => [r.value, r.low, r.high]).filter((v) => v != null);
    const y = d3.scaleLinear().domain([Math.min(0, d3.min(vals)), d3.max(vals) * 1.15 || 1]).nice().range([H - m.b, m.t]);
    const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('height', H)
      .attr('role', 'img').attr('aria-label', titleOf(el) + '：實際、公司指引與 Cons，單位 ' + unitOf(el));
    yAxis(svg, y, W, m);
    const xs = d3.scalePoint().domain(years).range([m.l, W - m.r]).padding(0.5);
    const X = (r) => xs(r.x);
    const step = xs.step();
    const tickEvery = step < 30 ? 2 : 1;
    svg.append('g').selectAll('text').data(years).join('text')
      .attr('x', (d) => xs(d)).attr('y', H - 6).attr('text-anchor', 'middle')
      .text((d, i) => (i % tickEvery ? '' : fy ? 'FY' + d.slice(2) : d));
    const cons = rows.filter((r) => r.kind === 'Cons' && r.low != null);
    svg.append('g').selectAll('rect').data(cons).join('rect')
      .attr('x', (r) => X(r) - 5).attr('width', 10).attr('y', (r) => y(r.high)).attr('height', (r) => Math.max(1, y(r.low) - y(r.high)))
      .attr('rx', 3).style('fill', colorOf('Cons')).style('opacity', 0.18);
    const byKind = (k) => rows.filter((r) => r.kind === k).sort((a, b) => (a.x < b.x ? -1 : 1));
    const act = byKind('實際'), con = byKind('Cons');
    lineOf(svg, act, X, y, '實際');
    const lastAct = act[act.length - 1];
    lineOf(svg, lastAct && con.length && con[0].x > lastAct.x ? [lastAct, ...con] : con, X, y, 'Cons', '5 4');
    lineOf(svg, byKind('公司財測'), X, y, '公司財測', '2 3');
    marks(svg, [...rows].sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind)), X, y);
    const slots = years.map((yr) => ({ px: xs(yr), x: yr, items: rows.filter((r) => r.x === yr).sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind)) }));
    labels(svg, slots, 30, y);
    hover(svg, el, slots, W, H, (s) => (fy ? 'FY' + s.x : s.x + ' 年'));
  }

  function drawDate(el, rows) {
    const W = el.clientWidth || 320, H = 230, m = { t: 22, r: 16, b: 24, l: 40 };
    const P = d3.utcParse('%Y-%m-%d');
    const dates = [...new Set(rows.map((r) => r.x))].sort();
    const vals = rows.flatMap((r) => [r.value, r.low, r.high]).filter((v) => v != null);
    const y = d3.scaleLinear().domain([Math.min(0, d3.min(vals)), d3.max(vals) * 1.15 || 1]).nice().range([H - m.b, m.t]);
    const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('height', H)
      .attr('role', 'img').attr('aria-label', titleOf(el) + '：時序，單位 ' + unitOf(el));
    yAxis(svg, y, W, m);
    let [d0, d1] = d3.extent(dates, P);
    const pad = Math.max(20, (d1 - d0) / 864e5 * 0.06) * 864e5;
    const xs = d3.scaleUtc().domain([new Date(+d0 - pad), new Date(+d1 + pad)]).range([m.l + 6, W - m.r - 6]);
    const X = (r) => xs(P(r.x));
    const nt = Math.max(2, Math.min(5, Math.floor((W - m.l) / 80)));
    const span = (d1 - d0) / 864e5;
    const xt0 = xs.ticks(nt), every = Math.ceil(xt0.length / nt), xt = xt0.filter((_, i) => i % every === 0);
    let xf = d3.utcFormat('%Y');
    if (span <= 400 || new Set(xt.map(xf)).size < xt.length) xf = d3.utcFormat('%Y/%m');
    svg.append('g').selectAll('text').data(xt).join('text')
      .attr('x', (d) => xs(d)).attr('y', H - 6).attr('text-anchor', 'middle').text(xf);
    const est = rows.filter((r) => r.low != null);
    svg.append('g').selectAll('rect').data(est).join('rect')
      .attr('x', (r) => X(r) - 5).attr('width', 10).attr('y', (r) => y(r.high)).attr('height', (r) => Math.max(1, y(r.low) - y(r.high)))
      .attr('rx', 3).style('fill', colorOf('Cons')).style('opacity', 0.18);
    const hist = rows.filter((r) => r.kind === '實際' || r.kind === '媒體報導').sort((a, b) => (a.x < b.x ? -1 : 1));
    lineOf(svg, hist, X, y, '實際');
    marks(svg, [...rows].sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind)), X, y);
    const slots = dates.map((d) => ({ px: xs(P(d)), x: d, items: rows.filter((r) => r.x === d).sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind)) }));
    labels(svg, slots, 34, y);
    hover(svg, el, slots, W, H, (s) => s.x);
  }

  function drawBars(el, rows) {
    const W = el.clientWidth || 320;
    const gpus = [...new Set(rows.map((r) => r.x))];
    const tiers = ['隨選中位數', '市集與現貨', '超大型雲牌價'].filter((t) => rows.some((r) => r.series === t));
    const bandH = 16 * tiers.length + 10, H = gpus.length * bandH + 22, m = { t: 4, r: 40, b: 18, l: 52 };
    const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('height', H)
      .attr('role', 'img').attr('aria-label', titleOf(el) + '：各型號 GPU 每小時租價，依價格層級分列');
    const yb = d3.scaleBand().domain(gpus).range([m.t, H - m.b]).paddingInner(0.15);
    const yi = d3.scaleBand().domain(tiers).range([0, yb.bandwidth()]).padding(0.1);
    const x = d3.scaleLinear().domain([0, d3.max(rows, (r) => r.value) * 1.05]).range([m.l, W - m.r]);
    svg.append('g').selectAll('text').data(gpus).join('text').attr('x', m.l - 8).attr('y', (g) => yb(g) + yb.bandwidth() / 2)
      .attr('dy', '0.32em').attr('text-anchor', 'end').text((g) => g);
    svg.append('g').selectAll('line').data(x.ticks(4)).join('line').attr('x1', (t) => x(t)).attr('x2', (t) => x(t))
      .attr('y1', m.t).attr('y2', H - m.b).style('stroke', (t) => (t === 0 ? 'var(--cds-chart-axis)' : 'var(--cds-chart-grid)'));
    svg.append('g').selectAll('text').data(x.ticks(4)).join('text').attr('x', (t) => x(t)).attr('y', H - 4).attr('text-anchor', 'middle').text((t) => d3.format(',~r')(t));
    const tip = tipBox(el);
    const g = svg.append('g').selectAll('g').data(rows).join('g');
    g.append('rect').attr('x', x(0)).attr('y', (r) => yb(r.x) + yi(r.series)).attr('height', yi.bandwidth())
      .attr('width', (r) => Math.max(1, x(r.value) - x(0))).attr('rx', 2).style('fill', (r) => colorOf(r.series))
      .on('pointerenter pointerdown', (ev, r) => {
        const [px, py] = d3.pointer(ev, el);
        tip.show(px, py, r.x + '（' + r.label + '）', [{ kind: r.series, value: r.value, n: r.n, asof: r.asof, label: r.label }]);
      })
      .on('pointerleave', () => tip.hide());
    g.append('text').attr('class', 'aitr-vl').attr('x', (r) => x(r.value) + 4).attr('y', (r) => yb(r.x) + yi(r.series) + yi.bandwidth() / 2)
      .attr('dy', '0.32em').text((r) => fmt(r.value));
  }

  const ym = (s) => { const [a, b] = s.split('-').map(Number); return a * 12 + b - 1; };
  const ymStr = (n) => Math.floor(n / 12) + '-' + String(n % 12 + 1).padStart(2, '0');
  const ymZh = (s) => s.slice(0, 4) + ' 年 ' + Number(s.slice(5, 7)) + ' 月';
  const momOf = (rows) => {
    const by = new Map(rows.map((r) => [r.x, r]));
    return (r) => { const p = by.get(ymStr(ym(r.x) - 1)); return p && p.value ? (r.value / p.value - 1) * 100 : null; };
  };
  const pct = (v) => (v == null ? '' : (v >= 0 ? '+' : '') + d3.format('.0f')(v) + '%');

  function drawMonthly(el, rows) {
    const W = el.clientWidth || 320, H = 230, m = { t: 22, r: 8, b: 24, l: 40 };
    rows = [...rows].sort((a, b) => (a.x < b.x ? -1 : 1));
    const a = ym(rows[0].x), b = ym(rows[rows.length - 1].x);
    const months = d3.range(a, b + 1).map(ymStr);
    const y = d3.scaleLinear().domain([0, d3.max(rows, (r) => r.value) * 1.15 || 1]).nice().range([H - m.b, m.t]);
    const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('height', H)
      .attr('role', 'img').attr('aria-label', titleOf(el) + '：逐月長條，單位 ' + unitOf(el));
    yAxis(svg, y, W, m);
    const xb = d3.scaleBand().domain(months).range([m.l, W - m.r]).paddingInner(0.25).paddingOuter(0.1);
    const bw = xb.bandwidth(), mid = (x) => xb(x) + bw / 2;
    const every = Math.max(1, Math.ceil(44 / xb.step()));
    svg.append('g').selectAll('text').data(months).join('text')
      .attr('x', mid).attr('y', H - 6).attr('text-anchor', 'middle')
      .text((d, i) => (i % every && i !== months.length - 1 ? '' : (i === 0 || d.endsWith('-01') ? d.slice(2, 4) + '/' : '') + Number(d.slice(5))));
    const by = new Map(rows.map((r) => [r.x, r]));
    for (const mo of months) {
      const r = by.get(mo);
      if (!r) {
        svg.append('text').attr('class', 'aitr-vl').attr('x', mid(mo)).attr('y', y(0) - 4).attr('text-anchor', 'middle')
          .style('fill', 'var(--color-fg-muted)').text('–');
        continue;
      }
      const c = colorOf(r.kind), hollow = r.kind === '單一預估' || r.kind === '內插';
      svg.append('rect').attr('x', xb(mo) + (hollow ? 1 : 0)).attr('width', Math.max(1, bw - (hollow ? 2 : 0)))
        .attr('y', y(r.value)).attr('height', Math.max(1, y(0) - y(r.value) - (hollow ? 1 : 0))).attr('rx', 2)
        .style('fill', hollow ? 'var(--color-panel)' : c).style('stroke', hollow ? c : null).style('stroke-width', hollow ? 1.5 : null)
        .style('stroke-dasharray', hollow ? '3 2' : null);
    }
    const minGap = 30;
    let lastPx = Infinity;
    for (const r of [...rows].reverse()) {
      const px = mid(r.x);
      if (lastPx - px < minGap) continue;
      svg.append('text').attr('class', 'aitr-vl').attr('x', px).attr('y', y(r.value) - 6).attr('text-anchor', 'middle').text(fmt(r.value));
      lastPx = px;
    }
    const mom = momOf(rows);
    const slots = months.map((mo) => {
      const r = by.get(mo);
      const g = r && mom(r);
      const parts = r ? [r.label !== mo ? '期間 ' + r.label : null, g != null ? '較上月 ' + pct(g) : null].filter(Boolean) : [];
      return { px: mid(mo), x: mo, items: r ? [{ kind: r.kind, value: r.value, asof: r.asof, label: parts.join('；') }] : [] };
    });
    const tip = tipBox(el);
    svg.append('rect').attr('x', 0).attr('y', 0).attr('width', W).attr('height', H).style('fill', 'transparent')
      .on('pointermove pointerdown', (ev) => {
        const [px] = d3.pointer(ev, svg.node());
        const s = d3.least(slots, (s) => Math.abs(s.px - px));
        const [, py] = d3.pointer(ev, el);
        if (!s.items.length) { tip.show(s.px, py, ymZh(s.x), []); tip.note('這個月沒有資料'); return; }
        tip.show(s.px, py, ymZh(s.x), s.items);
      })
      .on('pointerleave', () => tip.hide());
  }

  dash.draw('chart', (el) => {
    const d = dash.data('points');
    if (d.status === 'loading') return;
    el.classList.remove('dash-skeleton');
    el.replaceChildren();
    if (d.status !== 'ok') { el.append(msg(d.status === 'error' ? '圖表資料讀取失敗' : '—')); return; }
    const rows = d.data.filter((r) => r.panel === el.dataset.panel);
    if (!rows.length) { el.append(msg('尚無資料')); return; }
    const mode = el.dataset.mode || 'year';
    if (mode === 'bars') drawBars(el, rows); else if (mode === 'monthly') drawMonthly(el, rows); else if (mode === 'date') drawDate(el, rows); else drawYear(el, rows);
  });

  // ---------- 表格 ----------
  function td(text, cls) { const c = document.createElement('td'); c.textContent = text ?? ''; if (cls) c.className = cls; return c; }
  function link(url) {
    const c = document.createElement('td');
    if (/^https?:\/\//.test(url || '')) { const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = '開啟'; c.append(a); }
    return c;
  }
  function table(el, id, cols, build, empty) {
    const d = dash.data(id);
    el.replaceChildren();
    if (d.status === 'loading') return;
    const n = el.closest('table').querySelectorAll('th').length;
    const one = (text) => { const tr = document.createElement('tr'); const c = td(text); c.colSpan = n; tr.append(c); el.append(tr); };
    if (d.status !== 'ok') { one(d.status === 'error' ? '資料讀取失敗' : '—'); return; }
    const rows = build(d.data);
    if (!rows.length) { one(empty); return; }
    for (const r of rows) { const tr = document.createElement('tr'); tr.dataset.key = encodeURIComponent(r[cols]); tr.append(...build.cells(r)); el.append(tr); }
  }

  const factsB = (data) => data.filter((r) => r.panel === 'facts');
  factsB.cells = (r) => [td(r.label), td(r.x, 'nowrap'), td(fmt(r.value), 'num'), td(r.unit, 'nowrap'), td(r.kind, 'nowrap'), td(r.basis), td(r.asof, 'nowrap')];
  dash.draw('facts', (el) => table(el, 'points', 'key', factsB, '尚無資料'));

  const arrmB = (data) => {
    const out = [];
    for (const panel of ['arr-m-ant', 'arr-m-oai']) {
      const rows = data.filter((r) => r.panel === panel);
      const mom = momOf(rows);
      out.push(...rows.map((r) => ({ ...r, mom: mom(r) })));
    }
    return out.sort((a, b) => (a.x === b.x ? (a.series < b.series ? -1 : 1) : a.x < b.x ? 1 : -1));
  };
  arrmB.cells = (r) => [td(r.x, 'nowrap'), td(r.series, 'nowrap'), td(fmt(r.value), 'num'), td(pct(r.mom), 'num'), td(r.kind, 'nowrap'), td(r.label, 'nowrap'), td(r.asof, 'nowrap')];
  dash.draw('arrm', (el) => table(el, 'points', 'key', arrmB, '尚無資料'));

  const filB = (data) => data;
  filB.cells = (r) => [td(r.date, 'nowrap'), td(r.entity, 'nowrap'), td(r.layer, 'nowrap'), td(r.form, 'nowrap'), td(r.items), link(r.url)];
  dash.draw('filings', (el) => table(el, 'filings', 'acc', filB, '尚無新申報'));

  const newsB = (data) => data;
  newsB.cells = (r) => [td(r.date, 'nowrap'), td(r.topic, 'nowrap'), td(r.entity, 'nowrap'), td(r.headline), td(r.summary), td(r.source, 'nowrap'), link(r.url)];
  dash.draw('news', (el) => table(el, 'news', 'key', newsB, '尚無新聞：每日排程會從下一次執行開始累積。'));

  // ---------- 分頁 ----------
  const secs = () => [...document.querySelectorAll('.aitr-sec')];
  let current = 'overview';
  function show(id, link) {
    if (!secs().some((s) => s.id === id)) id = 'overview';
    current = id;
    for (const s of secs()) s.hidden = s.id !== id;
    for (const b of document.querySelectorAll('.aitr-tab')) b.setAttribute('aria-selected', String(b.dataset.tab === id));
    if (link) dash.setLink(id);
  }
  for (const b of document.querySelectorAll('.aitr-tab')) b.addEventListener('click', () => show(b.dataset.tab, true));
  const h = decodeURIComponent(location.hash.slice(1));
  const target = h && document.getElementById(h);
  show(target ? (target.closest('.aitr-sec')?.id || 'overview') : 'overview', false);
  window.addEventListener('beforeprint', () => { for (const s of secs()) s.hidden = false; });
  window.addEventListener('afterprint', () => show(current, false));
})();
