{
  const $ = i => document.getElementById(i), KEY = 'saomenh-laso', now = new Date().getFullYear();
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const SANG = { M: 'M', V: 'V', D: 'Đ', B: 'B', H: 'H' };
  $('gio').append(...LaSo.CHI.flatMap((c, i) => i ? [[i * 2 - 1, `${c} (${i * 2 - 1}h đến ${i * 2 + 1}h)`]] : [[0, 'Tý (0h đến 1h)']]).concat([[23, 'Tý (23h đến 24h)']]).map(([v, t]) => { const o = el('option', '', t); o.value = v; return o; }));
  let ls, chon, ten = '';
  const li = (id, a) => $(id).replaceChildren(...a.map(t => el('li', '', t)));
  function ve() {
    const O = [5, 6, 7, 8, 4, null, 9, 3, 10, 2, 1, 0, 11], out = [];
    O.forEach(i => {
      if (i === null) {
        const g = el('div', 'giua'), l = ls.lunar; g.append(el('h2', '', ten || `${ls.amDuong} ${ls.canChi}`)); if (ten) g.append(el('div', '', `${ls.amDuong}, tuổi ${ls.canChi}`));
        [['Âm lịch', `${l.d}/${l.m}${l.leap ? ' nhuận' : ''}, giờ ${LaSo.CHI[ls.gio]}`], ['Bản mệnh', ls.napAm], ['Cục', ls.tenCuc], ['Năm ' + ls.han.nam, `${ls.han.tuoi} tuổi mụ`]].forEach(([a, b]) => { const r = el('div'); r.append(el('span', '', a + ': '), b); g.append(r); });
        return out.push(g);
      }
      const c = ls.cung[i], b = el('button', 'o'); b.type = 'button'; b.dataset.i = i;
      const t = el('span', 't'); t.append(el('span', '', c.ten + (c.than ? ' (Thân)' : '')), el('span', 'c', c.can + ' ' + c.chi)); b.append(t);
      c.sao.forEach(s => { const x = el('span', 's', s.ten + ' '); x.append(el('small', '', `(${SANG[s.sang]})`)); b.append(x); });
      [...c.sao, ...c.phu].filter(s => s.hoa).forEach(s => b.append(el('span', s.hoa === 'Hóa Kỵ' ? 'xau' : '', s.hoa)));
      const f = k => c.phu.filter(k).map(s => s.ten).join(', ');
      const cat = f(s => s.loai === 'cat'), sat = f(s => s.loai === 'sat'), kh = c.phu.filter(s => !s.loai).slice(0, 4).map(s => s.ten).join(', ');
      if (cat) b.append(el('span', 'p', cat)); if (sat) b.append(el('span', 'p xau', sat)); if (kh) b.append(el('span', 'p', kh));
      const tt = [c.tuan && 'Tuần', c.triet && 'Triệt'].filter(Boolean).join(', '); if (tt) b.append(el('span', '', tt));
      const d = el('span', 'd'); d.append(el('span', 'sinh', c.sinh), el('span', '', `${c.han} tuổi`)); b.append(d); b.onclick = () => mo(i, true); out.push(b);
    });
    $('laso').replaceChildren(...out);
    li('tq', Luan.tongQuan(ls)); li('han', Luan.han(ls)); $('hant').textContent = 'Vận hạn năm ' + ls.han.nam;
    $('cc').replaceChildren(...LaSo.CUNG.map((t, k) => { const b = el('button', '', t); b.type = 'button'; b.dataset.i = (ls.menh + k) % 12; b.onclick = () => mo(+b.dataset.i); return b; }));
    mo(ls.menh);
  }
  function mo(i, cuon) {
    chon = i; const c = ls.cung[i];
    document.querySelectorAll('.o').forEach(b => { const k = LaSo.mod(b.dataset.i - i); b.classList.toggle('chon', !k); b.classList.toggle('chieu', [4, 6, 8].includes(k)); });
    document.querySelectorAll('#cc button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i));
    $('ct').textContent = `Cung ${c.ten} ở ${c.chi}`; $('cm').textContent = `Nói về ${Luan.CHU[c.ten]}.`;
    const p = Luan.cung(ls, i).map(t => el('p', '', t)), d = el('details');
    d.append(el('summary', '', `Tất cả sao trong cung ${c.ten}`), el('p', '', [...c.sao, ...c.phu].map(s => s.ten + (s.hoa ? ` (${s.hoa})` : '')).concat(c.sinh).join(', ') + '.'));
    $('cl').replaceChildren(...p, d);
    if (cuon) { $('ct').scrollIntoView({ block: 'start' }); $('ct').focus({ preventScroll: true }); }
  }
  function doc() {
    const v = i => /^\d+$/.test($(i).value.trim()) ? +$(i).value : NaN, d = v('ngay'), m = v('thang'), y = v('nam'), namXem = v('xem');
    const t = new Date(2000, 0, 1); t.setFullYear(y, m - 1, d);
    if (!(y >= 1900 && y <= now) || t.getMonth() !== m - 1 || t.getDate() !== d || t > new Date()) return [null, `Ngày sinh chưa đúng. Hãy nhập ngày có thật, từ năm 1900 tới nay.`];
    if (!(namXem >= y && namXem <= y + 120)) return [null, 'Năm xem hạn phải từ năm sinh trở đi, tối đa 120 năm.'];
    return [{ ten: $('ten').value.trim(), d, m, y, hh: +$('gio').value, nam: $('gt').value === '1', namXem }];
  }
  function lap(x) { const thu = LaSo.lap(x); if (thu.han.tuoi < 1) { $('loi').textContent = 'Năm xem hạn đang trước năm sinh âm lịch.'; return false; } ls = thu; ten = x.ten || ''; $('tqt').textContent = ten ? 'Tổng quan của ' + ten : 'Tổng quan'; $('loi').textContent = ''; ve(); return true; }
  $('f').onsubmit = e => {
    e.preventDefault(); const [x, loi] = doc(); if (loi) { $('loi').textContent = loi; return; }
    if (!lap(x)) return; $('vd').textContent = ''; try { localStorage.setItem(KEY, JSON.stringify(x)); } catch (_) {}
    $('kq').scrollIntoView();
  };
  let x = null; try { x = JSON.parse(localStorage.getItem(KEY)); } catch (_) {}
  const dat = v => { $('ten').value = v.ten || ''; $('ngay').value = v.d; $('thang').value = v.m; $('nam').value = v.y; $('gio').value = v.hh; $('gt').value = v.nam ? 1 : 0; $('xem').value = v.namXem; };
  if (x) { dat(x); if (!doc()[0]) x = null; }
  if (!x) { x = { d: 12, m: 5, y: 1996, hh: 7, nam: false, namXem: now }; dat(x); $('vd').textContent = 'Đây là lá số ví dụ. Nhập ngày sinh của bạn ở trên để thay.'; }
  lap(x);
}
