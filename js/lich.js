/* Âm lịch Việt Nam, theo quy tắc Hồ Ngọc Đức công bố (điểm sóc và trung khí tính ở múi giờ UTC+7). */
(function (g) {
  const PI = Math.PI, INT = Math.floor;
  function jdn(d, m, y) {
    const a = INT((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
    return d + INT((153 * mm + 2) / 5) + 365 * yy + INT(yy / 4) - INT(yy / 100) + INT(yy / 400) - 32045;
  }
  function fromJdn(j) {
    const a = j + 32044, b = INT((4 * a + 3) / 146097), c = a - INT(b * 146097 / 4);
    const d = INT((4 * c + 3) / 1461), e = c - INT(1461 * d / 4), m = INT((5 * e + 2) / 153);
    return { d: e - INT((153 * m + 2) / 5) + 1, m: m + 3 - 12 * INT(m / 10), y: b * 100 + d - 4800 + INT(m / 10) };
  }
  // Thời điểm sóc thứ k kể từ 1/1/1900
  function newMoon(k) {
    const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180;
    let J = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    J += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    const N = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    const s = x => Math.sin(x * dr);
    let C = (0.1734 - 0.000393 * T) * s(M) + 0.0021 * s(2 * M) - 0.4068 * s(N) + 0.0161 * s(2 * N) - 0.0004 * s(3 * N)
      + 0.0104 * s(2 * F) - 0.0051 * s(M + N) - 0.0074 * s(M - N) + 0.0004 * s(2 * F + M) - 0.0004 * s(2 * F - M)
      - 0.0006 * s(2 * F + N) + 0.0010 * s(2 * F - N) + 0.0005 * s(2 * N + M);
    const dt = T < -11 ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
      : -0.000278 + 0.000265 * T + 0.000262 * T2;
    return J + C - dt;
  }
  function sunLong(j) {
    const T = (j - 2451545) / 36525, T2 = T * T, dr = PI / 180;
    const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    const D = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M)
      + (0.019993 - 0.000101 * T) * Math.sin(2 * dr * M) + 0.000290 * Math.sin(3 * dr * M);
    const L = (L0 + D) * dr;
    return L - 2 * PI * INT(L / (2 * PI));
  }
  const soc = (k, tz) => INT(newMoon(k) + 0.5 + tz / 24);
  const khi = (j, tz) => INT(sunLong(j - 0.5 - tz / 24) / PI * 6);
  function month11(y, tz) {
    const k = INT((jdn(31, 12, y) - 2415021) / 29.530588853);
    const nm = soc(k, tz);
    return khi(nm, tz) >= 9 ? soc(k - 1, tz) : nm;
  }
  function leapOffset(a11, tz) {
    const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    let i = 1, last, arc = khi(soc(k + i, tz), tz);
    do { last = arc; i++; arc = khi(soc(k + i, tz), tz); } while (arc !== last && i < 14);
    return i - 1;
  }
  function solarToLunar(d, m, y, tz = 7) {
    const day = jdn(d, m, y), k = INT((day - 2415021.076998695) / 29.530588853);
    let start = soc(k + 1, tz);
    if (start > day) start = soc(k, tz);
    let a11 = month11(y, tz), b11 = a11, ly;
    if (a11 >= start) { ly = y; a11 = month11(y - 1, tz); } else { ly = y + 1; b11 = month11(y + 1, tz); }
    const diff = INT((start - a11) / 29);
    let lm = diff + 11, leap = false;
    if (b11 - a11 > 365) {
      const off = leapOffset(a11, tz);
      if (diff >= off) { lm = diff + 10; leap = diff === off; }
    }
    if (lm > 12) lm -= 12;
    if (lm >= 11 && diff < 4) ly -= 1;
    return { d: day - start + 1, m: lm, y: ly, leap };
  }
  g.Lich = { jdn, fromJdn, solarToLunar };
})(globalThis);
