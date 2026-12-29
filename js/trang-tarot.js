{
  const $ = i => document.getElementById(i), el = (t, c, s) => { const e = document.createElement(t); if (c) e.className = c; if (s != null) e.textContent = s; return e; };
  const KEY = 'saomenh-laso', KT = 'saomenh-tarot', doc = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (_) { return null; } };
  const cu = doc(KT) || (a => a && { ten: a.ten, ns: a.y })(doc(KEY)); if (cu) { $('ten').value = cu.ten || ''; $('ns').value = cu.ns || ''; }
  function ai() { // tên và tuổi mụ người xem, để trống cũng được
    const ten = $('ten').value.trim(), y = +$('ns').value, now = new Date().getFullYear(), tuoi = y >= 1900 && y <= now ? now - y + 1 : 0;
    return [ten, tuoi && `${tuoi} tuổi mụ`].filter(Boolean).join(', ');
  }
  const ghi = () => { try { localStorage.setItem(KT, JSON.stringify({ ten: $('ten').value.trim(), ns: $('ns').value.trim() })); } catch (_) {} if (rut.length) $('kh').textContent = loi(); };
  const loi = () => (ai() ? `Người xem: ${ai()}. ` : '') + 'Đọc nghĩa lá bài cùng với vị trí của nó.';
  $('ten').oninput = $('ns').oninput = ghi;
  const CHU = { chung: 'Tất cả', tinh: 'Tình cảm', viec: 'Công việc, tiền bạc' }; let chu = 'chung';
  let kieu = 'ba', bo = [], rut = [];
  const trai = () => Bai.TRAI[kieu];
  $('kieu').append(...Object.entries(Bai.TRAI).map(([k, t]) => { const b = el('button'); b.type = 'button'; b.dataset.k = k; b.append(el('b', '', t.ten), el('span', '', t.mo)); b.onclick = () => { kieu = k; xao(); }; return b; }));
  $('chu').append(...Object.entries(CHU).map(([k, t]) => { const b = el('button', '', t); b.type = 'button'; b.dataset.k = k; b.onclick = () => { chu = k; veChu(); }; return b; }));
  function veChu() { document.querySelectorAll('#chu button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === chu)); document.querySelectorAll('[data-chu]').forEach(e => { e.hidden = chu !== 'chung' && e.dataset.chu !== chu; }); }
  const muc = (t, s, c) => { const d = el('div', 'muc'); if (c) d.dataset.chu = c; d.append(el('h4', '', t), el('p', '', s)); return d; };
  function con() {
    const n = trai().vi.length - rut.length;
    $('con').textContent = n ? `Còn ${n} lá. Lá kế tiếp: ${trai().vi[rut.length][0]}, ${trai().vi[rut.length][1]}.` : 'Đã đủ bài. Phần giải ở ngay dưới.';
    $('ho').disabled = !n; document.querySelectorAll('.up').forEach(b => { b.disabled = !n; });
  }
  function xao() {
    bo = Bai.xao(); rut = [];
    document.querySelectorAll('#kieu button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === kieu));
    $('bo').replaceChildren(...bo.map((_, i) => { const b = el('button', 'up'); b.type = 'button'; b.style.left = `calc((100% - 92px) * ${i / 77})`; b.setAttribute('aria-label', `Lá úp số ${i + 1}`); b.onclick = () => lay(i); return b; }));
    $('rut').replaceChildren(); $('tong').replaceChildren(); $('kt').textContent = 'Bài của bạn sẽ hiện ở đây'; $('kh').textContent = 'Hãy lấy lá đầu tiên ở phía trên.'; con();
  }
  function lay(i, im) {
    const nut = $('bo').children[i], vi = trai().vi[rut.length]; if (!vi || nut.classList.contains('da')) return;
    nut.classList.add('da'); const r = bo[i]; rut.push(r);
    const a = el('article'), im_ = el('img', r.nguoc ? 'nguoc' : ''), d = el('div');
    im_.src = `cards/${r.la.id}.webp`; im_.width = 400; im_.height = 689; im_.alt = `Lá ${r.la.ten}${r.nguoc ? ', ngược' : ''}`;
    d.append(el('p', 'vi', `${vi[0]}: ${vi[1]}`), el('h3', '', r.la.ten + (r.nguoc ? ' (ngược)' : '')), el('p', 'nho', r.la.en));
    const n = r.nguoc ? r.la.nguoc : r.la.xuoi, y = Nghia[Bai.BAI.indexOf(r.la)], k = r.nguoc ? 'N' : 'X';
    d.append(el('p', 'khoa', n[0].toUpperCase() + n.slice(1) + '.'), muc('Hình trên lá bài', y.hinh), muc(r.nguoc ? 'Ý nghĩa khi lá ngược' : 'Ý nghĩa', r.nguoc ? y.nguoc : y.xuoi), muc('Ở vị trí ' + vi[0].toLowerCase(), Nghia.VI[vi[0]]),
      muc('Về tình cảm', y['tinh' + k], 'tinh'), muc('Về công việc và tiền bạc', y['viec' + k], 'viec'), muc('Lời khuyên', r.la.khuyen)); a.append(im_, d); $('rut').append(a);
    const q = $('hoi').value.trim(); $('kt').textContent = q || `Trải bài ${trai().ten.toLowerCase().replace('celtic cross', 'Celtic Cross')}`; $('kh').textContent = loi(); con(); veChu();
    if (rut.length === trai().vi.length) {
      const t = Bai.tongKet(rut, trai().vi); if (t.length) $('tong').replaceChildren(el('h2', '', 'Nhìn chung cả trải bài'), ...t.map(s => el('p', '', s)));
      if (!im) $('kq').scrollIntoView();
    }
  }
  $('ho').onclick = () => { while (rut.length < trai().vi.length) { const c = [...$('bo').children].map((b, i) => [b, i]).filter(([b]) => !b.classList.contains('da')); lay(c[0][1], true); } $('kq').scrollIntoView(); };
  $('lai').onclick = xao; xao(); veChu();
}
