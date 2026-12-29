/* An sao tử vi theo lối Việt Nam (bảng của Vân Đằng Thái Thứ Lang, Tử Vi Đẩu Số Tân Biên, 1956).
   Cung đánh số 0 = Tý, 1 = Sửu ... 11 = Hợi. */
(function (g) {
  const CAN = 'Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý'.split(' ');
  const CHI = 'Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split(' ');
  const CUNG = ['Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch', 'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách', 'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ'];
  const mod = (a, n = 12) => ((a % n) + n) % n;
  const NAP = ['Hải Trung Kim', 'Lư Trung Hỏa', 'Đại Lâm Mộc', 'Lộ Bàng Thổ', 'Kiếm Phong Kim', 'Sơn Đầu Hỏa', 'Giản Hạ Thủy', 'Thành Đầu Thổ', 'Bạch Lạp Kim', 'Dương Liễu Mộc',
    'Tuyền Trung Thủy', 'Ốc Thượng Thổ', 'Tích Lịch Hỏa', 'Tùng Bách Mộc', 'Trường Lưu Thủy', 'Sa Trung Kim', 'Sơn Hạ Hỏa', 'Bình Địa Mộc', 'Bích Thượng Thổ', 'Kim Bạch Kim',
    'Phú Đăng Hỏa', 'Thiên Hà Thủy', 'Đại Trạch Thổ', 'Thoa Xuyến Kim', 'Tang Đố Mộc', 'Đại Khê Thủy', 'Sa Trung Thổ', 'Thiên Thượng Hỏa', 'Thạch Lựu Mộc', 'Đại Hải Thủy'];
  const giapTy = (can, chi) => { for (let i = 0; i < 60; i++) if (i % 10 === can && i % 12 === chi) return i; };
  const napAm = (can, chi) => NAP[giapTy(can, chi) >> 1];
  const CUC = { Thủy: [2, 'Thủy nhị cục'], Mộc: [3, 'Mộc tam cục'], Kim: [4, 'Kim tứ cục'], Thổ: [5, 'Thổ ngũ cục'], Hỏa: [6, 'Hỏa lục cục'] };

  // Theo can năm sinh, từ Giáp tới Quý
  const LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
  const KHOI = [1, 0, 11, 11, 1, 0, 6, 6, 3, 3];
  const VIET = [7, 8, 9, 9, 7, 8, 2, 2, 5, 5];
  const THIEN_QUAN = [7, 4, 5, 2, 3, 9, 11, 9, 10, 6];
  const THIEN_PHUC = [9, 8, 0, 11, 3, 2, 6, 5, 6, 5];
  const TRIET = [[8, 9], [6, 7], [4, 5], [2, 3], [0, 1]];
  const TU_HOA = [
    ['Liêm Trinh', 'Phá Quân', 'Vũ Khúc', 'Thái Dương'], ['Thiên Cơ', 'Thiên Lương', 'Tử Vi', 'Thái Âm'],
    ['Thiên Đồng', 'Thiên Cơ', 'Văn Xương', 'Liêm Trinh'], ['Thái Âm', 'Thiên Đồng', 'Thiên Cơ', 'Cự Môn'],
    ['Tham Lang', 'Thái Âm', 'Hữu Bật', 'Thiên Cơ'], ['Vũ Khúc', 'Tham Lang', 'Thiên Lương', 'Văn Khúc'],
    ['Thái Dương', 'Vũ Khúc', 'Thái Âm', 'Thiên Đồng'], ['Cự Môn', 'Thái Dương', 'Văn Khúc', 'Văn Xương'],
    ['Thiên Lương', 'Tử Vi', 'Tả Phù', 'Vũ Khúc'], ['Phá Quân', 'Cự Môn', 'Thái Âm', 'Tham Lang']];
  const HOA = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'];
  // Miếu, vượng, đắc, bình, hãm: mỗi ký tự là một cung từ Tý tới Hợi
  const SANG = {
    'Tử Vi': 'BDMBVMMDMBVB', 'Thiên Cơ': 'DDHMMVDDVMMH', 'Thái Dương': 'HDVVVMMDHHHH', 'Vũ Khúc': 'VMVDMHVMVDMH',
    'Thiên Đồng': 'VHMDHDHHMHHD', 'Liêm Trinh': 'VDVHMHVDVHMH', 'Thiên Phủ': 'MBMBVDMDMBVD', 'Thái Âm': 'VDHHHHHDVMMM',
    'Tham Lang': 'HMDHVHHMDHVH', 'Cự Môn': 'VHVMHHVHDMHD', 'Thiên Tướng': 'VDMHVDVDMHVD', 'Thiên Lương': 'VDVVMHMDVHMH',
    'Thất Sát': 'MDMHHVMDMHHV', 'Phá Quân': 'MVHHDHMVHHDH' };

  function anSao({ d, m, y, leap = false, gio, nam, namXem }) {
    // Tháng nhuận: từ mồng 1 tới rằm tính theo tháng ấy, sau rằm tính sang tháng kế
    const thang = leap && d > 15 ? m % 12 + 1 : m;
    const can = mod(y + 6, 10), chi = mod(y + 8), h = gio;
    const cung = CHI.map((c, i) => ({ i, chi: c, sao: [], phu: [], ten: '', than: false, tuan: false, triet: false }));
    const menh = mod(2 + thang - 1 - h), than = mod(2 + thang - 1 + h);
    const canDan = (can % 5) * 2 + 2;
    cung.forEach(c => { c.can = CAN[mod(canDan + mod(c.i - 2), 10)]; c.ten = CUNG[mod(c.i - menh)]; });
    cung[than].than = true;
    const napMenh = napAm(CAN.indexOf(cung[menh].can), menh), [cuc, tenCuc] = CUC[napMenh.split(' ').pop()];

    const at = {};
    const chinh = (ten, i) => { i = mod(i); at[ten] = i; cung[i].sao.push({ ten, sang: SANG[ten][i] }); };
    const phu = (ten, i, loai = '') => { i = mod(i); at[ten] = i; cung[i].phu.push({ ten, loai }); };

    const q = Math.ceil(d / cuc), r = q * cuc - d, tv = mod(2 + q - 1 + (r % 2 ? -r : r)), tp = mod(4 - tv);
    [['Tử Vi', 0], ['Thiên Cơ', -1], ['Thái Dương', -3], ['Vũ Khúc', -4], ['Thiên Đồng', -5], ['Liêm Trinh', -8]].forEach(([s, k]) => chinh(s, tv + k));
    [['Thiên Phủ', 0], ['Thái Âm', 1], ['Tham Lang', 2], ['Cự Môn', 3], ['Thiên Tướng', 4], ['Thiên Lương', 5], ['Thất Sát', 6], ['Phá Quân', 10]].forEach(([s, k]) => chinh(s, tp + k));

    const duong = can % 2 === 0, thuan = duong === nam ? 1 : -1; // dương nam, âm nữ đi thuận
    const lt = LOC_TON[can], nhom = chi % 4; // 0 Thân Tý Thìn, 1 Tỵ Dậu Sửu, 2 Dần Ngọ Tuất, 3 Hợi Mão Mùi
    // Cát tinh
    phu('Lộc Tồn', lt, 'cat'); phu('Tả Phù', 4 + thang - 1, 'cat'); phu('Hữu Bật', 10 - (thang - 1), 'cat');
    phu('Văn Xương', 10 - h, 'cat'); phu('Văn Khúc', 4 + h, 'cat'); phu('Thiên Khôi', KHOI[can], 'cat'); phu('Thiên Việt', VIET[can], 'cat');
    phu('Thiên Mã', [2, 11, 8, 5][nhom], 'cat');
    // Sát tinh
    phu('Kình Dương', lt + 1, 'sat'); phu('Đà La', lt - 1, 'sat');
    phu('Hỏa Tinh', [2, 3, 1, 9][nhom] + thuan * h, 'sat'); phu('Linh Tinh', [10, 10, 3, 10][nhom] - thuan * h, 'sat');
    phu('Địa Kiếp', 11 + h, 'sat'); phu('Địa Không', 11 - h, 'sat');
    // Tình duyên, đài các, hung tinh nhỏ
    phu('Đào Hoa', [9, 6, 3, 0][nhom]); phu('Hồng Loan', 3 - chi); phu('Thiên Hỷ', 9 - chi);
    const mua = Math.floor(mod(chi + 1) / 3);
    phu('Cô Thần', [2, 5, 8, 11][mua]); phu('Quả Tú', [10, 1, 4, 7][mua]);
    phu('Long Trì', 4 + chi); phu('Phượng Các', 10 - chi); phu('Giải Thần', 10 - chi); phu('Hoa Cái', [4, 1, 10, 7][nhom]);
    phu('Thiên Khốc', 6 - chi); phu('Thiên Hư', 6 + chi); phu('Kiếp Sát', [5, 2, 11, 8][nhom]);
    phu('Thiên Hình', 9 + thang - 1); phu('Thiên Riêu', 1 + thang - 1); phu('Thiên Y', 1 + thang - 1);
    phu('Tam Thai', at['Tả Phù'] + d - 1); phu('Bát Tọa', at['Hữu Bật'] - d + 1);
    phu('Ân Quang', at['Văn Xương'] + d - 2); phu('Thiên Quý', at['Văn Khúc'] - d + 2);
    phu('Thai Phụ', at['Văn Khúc'] + 2); phu('Phong Cáo', at['Văn Khúc'] - 2);
    phu('Thiên Đức', 9 + chi); phu('Nguyệt Đức', 5 + chi);
    phu('Thiên Quan', THIEN_QUAN[can]); phu('Thiên Phúc', THIEN_PHUC[can]); phu('Quốc Ấn', lt + 8); phu('Đường Phù', lt + 5);
    phu('Thiên Tài', menh + chi); phu('Thiên Thọ', than + chi);
    // Ba vòng sao
    'Thái Tuế,Thiếu Dương,Tang Môn,Thiếu Âm,Quan Phù,Tử Phù,Tuế Phá,Long Đức,Bạch Hổ,Phúc Đức,Điếu Khách,Trực Phù'.split(',').forEach((s, k) => phu(s, chi + k, 'vong'));
    'Bác Sĩ,Lực Sĩ,Thanh Long,Tiểu Hao,Tướng Quân,Tấu Thư,Phi Liêm,Hỷ Thần,Bệnh Phù,Đại Hao,Phục Binh,Quan Phủ'.split(',').forEach((s, k) => phu(s, lt + thuan * k, 'vong'));
    const ts = { 2: 8, 3: 11, 4: 5, 5: 8, 6: 2 }[cuc];
    'Tràng Sinh,Mộc Dục,Quan Đới,Lâm Quan,Đế Vượng,Suy,Bệnh,Tử,Mộ,Tuyệt,Thai,Dưỡng'.split(',').forEach((s, k) => { cung[mod(ts + thuan * k)].sinh = s; });
    // Tứ hóa đi kèm sao gốc
    TU_HOA[can].forEach((s, k) => {
      const c = cung[at[s]], x = c.sao.find(v => v.ten === s) || c.phu.find(v => v.ten === s);
      x.hoa = HOA[k]; at[HOA[k]] = at[s];
    });
    const dau = mod(chi - can);
    [dau - 1, dau - 2].forEach(i => { cung[mod(i)].tuan = true; });
    TRIET[can % 5].forEach(i => { cung[i].triet = true; });
    // Vận hạn
    for (let k = 0; k < 12; k++) cung[mod(menh + thuan * k)].han = cuc + 10 * k;
    const khoiTieu = [10, 7, 4, 1][nhom];
    let han = null;
    if (namXem) {
      const tuoi = namXem - y + 1, chiXem = mod(namXem + 8);
      const dv = cung.find(c => tuoi >= c.han && tuoi < c.han + 10);
      han = { nam: namXem, ten: CAN[mod(namXem + 6, 10)] + ' ' + CHI[chiXem], tuoi, dai: dv ? dv.i : null, tieu: mod(khoiTieu + (nam ? 1 : -1) * (chiXem - chi)), tue: chiXem };
    }
    return {
      cung, at, menh, than, cuc, tenCuc, napAm: napAm(can, chi), canChi: CAN[can] + ' ' + CHI[chi], thuan,
      amDuong: (duong ? 'Dương ' : 'Âm ') + (nam ? 'nam' : 'nữ'), thuanLy: (menh % 2 === 0) === duong, lunar: { d, m, y, leap }, thang, gio, nam, han
    };
  }
  const gioChi = hh => Math.floor(((hh + 1) % 24) / 2);
  // Từ ngày giờ dương lịch. Sinh từ 23 giờ được tính sang ngày hôm sau.
  function lap({ d, m, y, hh, nam, namXem }) {
    let s = { d, m, y };
    if (hh === 23) s = g.Lich.fromJdn(g.Lich.jdn(d, m, y) + 1);
    return anSao({ ...g.Lich.solarToLunar(s.d, s.m, s.y), gio: gioChi(hh), nam, namXem });
  }
  g.LaSo = { anSao, lap, gioChi, CAN, CHI, CUNG, mod, napAm };
})(globalThis);
