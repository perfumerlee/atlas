const jazzPresets = [
  {
    id: 'p0',
    name: 'FIP Jazz',
    iso: 'fr',
    city: '파리',
    en: 'Paris',
    tz: 'Europe/Paris',
    genre: 'Jazz éclectique',
    stream: 'https://icecast.radiofrance.fr/fipjazz-midfi.mp3?id=openapi',
    home: 'https://www.radiofrance.fr/fip/radio-jazz',
    color: ['#ea7947', '#292724', '#ffda9c'],
  },
  {
    id: 'p1',
    name: 'Jazz24',
    iso: 'us',
    city: '시애틀',
    en: 'Seattle',
    tz: 'America/Los_Angeles',
    genre: 'Classic & modern',
    stream: 'https://knkx-live-a.edge.audiocdn.com/6285_128k',
    home: 'https://www.jazz24.org/',
    color: ['#486fbe', '#171e31', '#c2e0e6'],
  },
  {
    id: 'p2',
    name: 'Radio Swiss Jazz',
    iso: 'ch',
    city: '바젤',
    en: 'Basel',
    tz: 'Europe/Zurich',
    genre: 'Jazz & blues',
    stream: 'https://stream.srg-ssr.ch/srgssr/rsj/mp3/128',
    home: 'https://www.radioswissjazz.ch/',
    color: ['#e8d4aa', '#161f21', '#cb4236'],
  },
  {
    id: 'p3',
    name: 'Shonan Beach FM',
    iso: 'jp',
    city: '즈시',
    en: 'Zushi',
    tz: 'Asia/Tokyo',
    genre: 'Jazz & easy listening',
    stream: 'https://shonanbeachfm.out.airtime.pro/shonanbeachfm_c',
    home: 'https://www.beachfm.co.jp/',
    color: ['#72b6b0', '#193339', '#ffe1a5'],
  },
  {
    id: 'p4',
    name: 'Bossa Jazz Brasil',
    iso: 'br',
    city: '산투스',
    en: 'Santos',
    tz: 'America/Sao_Paulo',
    genre: 'Bossa nova & jazz',
    stream: 'https://centova5.transmissaodigital.com:20104/live',
    home: 'https://bossajazzbrasil.com/',
    color: ['#e7b555', '#273c2e', '#fcf0c5'],
  },
  {
    id: 'p5',
    name: 'WBGO',
    iso: 'us',
    city: '뉴어크',
    en: 'Newark',
    tz: 'America/New_York',
    genre: 'Jazz 88.3 FM',
    stream: 'https://ais-sa8.cdnstream1.com/3629_128.mp3',
    home: 'https://www.wbgo.org/',
    color: ['#c194bc', '#312138', '#f4e8cc'],
  },
  {
    id: 'p6',
    name: 'WWOZ',
    iso: 'us',
    city: '뉴올리언스',
    en: 'New Orleans',
    tz: 'America/Chicago',
    genre: 'Jazz, roots & blues',
    stream: 'https://wwoz-sc.streamguys1.com/wwoz-hi.mp3',
    home: 'https://www.wwoz.org/',
    color: ['#ecaa84', '#37272b', '#cc4b33'],
  },
];
function jazzArt(preset, i) {
  const [a, b, c] = preset[i].color;
  const motif = [
    '<circle cx="44" cy="44" r="34" fill="' +
      b +
      '"/><circle cx="44" cy="44" r="22" fill="' +
      a +
      '"/><path d="M44 10v68a34 34 0 0 0 0-68" fill="' +
      c +
      '"/><path d="M0 82h100v7H0z" fill="' +
      b +
      '"/>',
    '<path d="M0 0h55v55H0zM55 55h45v45H55z" fill="' +
      b +
      '"/><circle cx="55" cy="55" r="35" fill="' +
      c +
      '"/><path d="M20 55h70a35 35 0 0 1-70 0Z" fill="' +
      a +
      '"/>',
    '<path d="M10 10h8v80h-8zm14 0h8v80h-8zm14 0h8v80h-8zm14 0h8v80h-8zm14 0h8v80h-8zm14 0h8v80h-8z" fill="' +
      b +
      '"/><circle cx="51" cy="53" r="24" fill="' +
      c +
      '"/>',
    '<circle cx="63" cy="34" r="24" fill="' +
      c +
      '"/><path d="M0 34Q50 75 100 45V100H0Z" fill="' +
      b +
      '"/><path d="M0 50Q50 91 100 61M0 63Q50 104 100 74M0 76Q50 117 100 87" stroke="' +
      a +
      '" stroke-width="4" fill="none"/>',
    '<path d="M0 0a50 50 0 0 1 50 50A50 50 0 0 1 0 0m50 50a50 50 0 0 1 50 50A50 50 0 0 1 50 50" fill="' +
      b +
      '"/><path d="M50 50A50 50 0 0 1 100 0a50 50 0 0 1-50 50M0 100a50 50 0 0 1 50-50 50 50 0 0 1-50 50" fill="' +
      c +
      '"/><circle cx="50" cy="50" r="12" fill="' +
      b +
      '"/>',
    '<path d="M1 100 37 0h22L23 100zm42 0L79 0h22L65 100z" fill="' +
      b +
      '"/><circle cx="53" cy="48" r="19" fill="' +
      c +
      '"/>',
    '<circle cx="20" cy="60" r="26" fill="' +
      b +
      '"/><circle cx="56" cy="38" r="32" fill="' +
      c +
      '"/><circle cx="84" cy="68" r="23" fill="' +
      b +
      '"/><path d="M28 7v85m32-85v85" stroke="' +
      a +
      '" stroke-width="4"/>',
  ][i];
  return (
    '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="' +
    a +
    '"/>' +
    motif +
    '</svg>'
  );
}

const classicPresets = [
  {
    id: 'kbs-1fm',
    name: 'KBS Classic FM',
    iso: 'kr',
    city: '서울',
    en: 'Seoul Korea KBS 클래식FM 클래식 FM 1FM 93.1MHz',
    tz: 'Asia/Seoul',
    genre: 'FM 93.1 MHz',
    stream: 'https://cfpwwwapi.kbs.co.kr/api/v1/landing/live/channel_code/24',
    home: 'https://radio.kbs.co.kr/',
    color: ['#943941', '#341e28', '#f3d49a'],
  },
  {
    id: 'p0',
    name: 'Radio Swiss Classic',
    iso: 'ch',
    city: '바젤',
    en: 'Basel',
    tz: 'Europe/Zurich',
    genre: 'Classical',
    stream: 'https://stream.srg-ssr.ch/srgssr/rsc_de/mp3/128',
    home: 'https://www.radioswissclassic.ch/',
    color: ['#487276', '#19333d', '#f7dfb1'],
  },
  {
    id: 'p1',
    name: 'France Musique',
    iso: 'fr',
    city: '파리',
    en: 'Paris',
    tz: 'Europe/Paris',
    genre: 'Classique',
    stream: 'https://icecast.radiofrance.fr/francemusique-midfi.mp3?id=openapi',
    home: 'https://www.radiofrance.fr/francemusique',
    color: ['#3c5971', '#172c40', '#e9cda0'],
  },
  {
    id: 'p2',
    name: 'BR-KLASSIK',
    iso: 'de',
    city: '뮌헨',
    en: 'Munich München',
    tz: 'Europe/Berlin',
    genre: 'Klassik',
    stream: 'https://dispatcher.rndfnk.com/br/brklassik/live/mp3/high',
    home: 'https://www.br-klassik.de/',
    color: ['#d2b17b', '#2f2b29', '#ffefd2'],
  },
  {
    id: 'p3',
    name: 'Concertzender Barok',
    iso: 'nl',
    city: '위트레흐트',
    en: 'Utrecht',
    tz: 'Europe/Amsterdam',
    genre: 'Baroque',
    stream: 'https://streams.greenhost.nl:8006/barok',
    home: 'https://www.concertzender.nl/',
    color: ['#34554c', '#152e2c', '#f0d297'],
  },
  {
    id: 'p4',
    name: 'YourClassical Chamber',
    iso: 'us',
    city: '세인트폴',
    en: 'Saint Paul Minnesota',
    tz: 'America/Chicago',
    genre: 'Chamber music',
    stream: 'https://chambermusic.stream.publicradio.org/chambermusic.mp3',
    home: 'https://www.yourclassical.org/',
    color: ['#aa7b76', '#542d38', '#fbe7c8'],
  },
  {
    id: 'p5',
    name: 'All Classical Radio',
    iso: 'us',
    city: '포틀랜드',
    en: 'Portland',
    tz: 'America/Los_Angeles',
    genre: 'Classical',
    stream: 'https://allclassical.streamguys1.com/ac96kmp3',
    home: 'https://www.allclassical.org/',
    color: ['#725976', '#36273f', '#f1d3b4'],
  },
  {
    id: 'p6',
    name: 'Concertzender Opera',
    iso: 'nl',
    city: '위트레흐트',
    en: 'Utrecht',
    tz: 'Europe/Amsterdam',
    genre: 'Opera',
    stream: 'https://streams.greenhost.nl:8006/opera',
    home: 'https://www.concertzender.nl/',
    color: ['#c47646', '#532b25', '#ffe0a1'],
  },
];
function classicArt(preset, i) {
  const [a, b, c] = preset[i].color;
  const repeat = (n, draw) => Array.from({ length: n }, (_, j) => draw(j)).join('');
  const lines = (body, w = 1, tint = c) =>
    '<g stroke="' + tint + '" stroke-width="' + w + '" fill="none">' + body + '</g>';
  const arch = (x, y, w, h, fill) =>
    '<path fill="' +
    fill +
    '" d="M' +
    x +
    ' ' +
    (y + h) +
    'V' +
    (y + w / 2) +
    'a' +
    w / 2 +
    ' ' +
    w / 2 +
    ' 0 0 1 ' +
    w +
    ' 0V' +
    (y + h) +
    'Z"/>';
  const motif = [
    // Concert hall facade with organ pipes.
    arch(11, 11, 78, 89, b) +
      arch(19, 19, 62, 81, a) +
      arch(26, 26, 48, 74, b) +
      lines(
        repeat(
          4,
          (k) =>
            '<path d="M' +
            (11 + 2 * k) +
            ' 92V50a' +
            (39 - 2 * k) +
            ' ' +
            (39 - 2 * k) +
            ' 0 0 1 ' +
            (78 - 4 * k) +
            ' 0V92"/>',
        ),
        0.62,
      ) +
      repeat(11, (k) => {
        const y = 34 + Math.abs(k - 5) * 4.5;
        return '<path fill="' + c + '" d="M' + (30 + 3.7 * k) + ' ' + y + 'l2.8 1.5V77h-2.8Z"/>';
      }) +
      '<path fill="' +
      b +
      '" d="M15 80h70v20H15z"/>' +
      lines('<path d="M15 80h70M10 84h80M5 88h90"/>', 1.1),
    // Radio Swiss Classic: the Alps and their reflection.
    '<circle cx="66" cy="31" r="16" fill="' +
      c +
      '"/><path fill="' +
      b +
      '" d="M0 70L21 39L31 48L48 19L78 58L89 44L100 56V100H0Z"/>' +
      '<path fill="' +
      c +
      '" d="M48 19L36 39L46 32L49 36L52 33L63 39Z"/>' +
      lines(
        repeat(8, (k) => '<path d="M' + (5 + k * 4) + ' ' + (65 + k * 4) + 'h' + (90 - k * 8) + '"/>'),
        0.87,
      ),
    // Airy rising arcs.
    '<circle cx="68" cy="31" r="16" fill="' +
      c +
      '"/><path d="M0 95Q52 22 100 52v48H0" fill="' +
      b +
      '"/>' +
      lines(
        repeat(
          10,
          (k) => '<path d="M-5 ' + (28 + k * 5) + 'Q34 ' + (112 + k * 2) + ' 106 ' + (25 + 4 * k) + '"/>',
        ),
        0.9,
      ),
    // Piano keyboard.
    '<path fill="' +
      b +
      '" d="M0 0h65q-26 55 35 80v20H0z"/>' +
      '<g transform="rotate(-22 50 50)">' +
      repeat(
        11,
        (k) => '<rect x="' + (-5 + k * 10) + '" y="41" width="9.2" height="41" fill="' + c + '"/>',
      ) +
      repeat(10, (k) =>
        [2, 6, 9].includes(k)
          ? ''
          : '<rect x="' + (2 + 10 * k) + '" y="40" width="5.5" height="26" fill="' + b + '"/>',
      ) +
      '</g>',
    // Baroque rosette.
    '<circle cx="50" cy="50" r="37" fill="' +
      b +
      '"/>' +
      lines(
        repeat(
          16,
          (k) => '<ellipse cx="50" cy="33" rx="8" ry="17" transform="rotate(' + 22.5 * k + ' 50 50)"/>',
        ) + '<circle cx="50" cy="50" r="39"/><circle cx="50" cy="50" r="42"/>',
        0.82,
      ) +
      '<circle cx="50" cy="50" r="6" fill="' +
      c +
      '"/>',
    // Strings and bridge.
    '<path fill="' +
      b +
      '" d="M13 100C-9 63 38 57 27 43S22 10 50 10s34 20 23 33 36 20 14 57Z"/><path fill="' +
      c +
      '" d="M30 67Q50 56 70 67l-2 7q-18-11-36 0Z"/>' +
      lines(
        repeat(4, (k) => '<path d="M' + (45.5 + k * 3) + ' 0L' + (40.25 + k * 6.5) + ' 102"/>'),
        1,
      ),
    // Orchestral fan.
    '<circle cx="50" cy="51" r="34" fill="' +
      b +
      '"/>' +
      lines(
        repeat(
          19,
          (k) =>
            '<path d="M50 86L' +
            (50 + 74 * Math.sin((k - 9) * 0.14)).toFixed(2) +
            ' ' +
            (86 - 74 * Math.cos((k - 9) * 0.14)).toFixed(2) +
            '"/>',
        ),
        1.5,
      ) +
      '<circle cx="50" cy="85" r="9" fill="' +
      c +
      '"/>',
    // Stage drapes and spotlight.
    '<rect width="100" height="100" fill="' +
      b +
      '"/><circle cx="50" cy="57" r="21" fill="' +
      c +
      '"/>' +
      [1, -1]
        .map(
          (d) =>
            '<g transform="translate(' +
            (d === 1 ? 0 : 100) +
            ' 0) scale(' +
            d +
            ' 1)"><path d="M0 0h55Q41 46 14 57L27 100H0Z" fill="' +
            a +
            '"/>' +
            lines(
              repeat(
                4,
                (k) =>
                  '<path d="M' +
                  (13 + 10 * k) +
                  ' 0Q' +
                  (13 + k * 6) +
                  ' 37 ' +
                  (4 + 3 * k) +
                  ' 57L' +
                  (5 + 5 * k) +
                  ' 99"/>',
              ),
              0.85,
            ) +
            '</g>',
        )
        .join(''),
  ][i];
  return (
    '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="' +
    a +
    '"/>' +
    motif +
    '</svg>'
  );
}
