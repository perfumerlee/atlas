// Each directory owns its filters, clock, timer, bookmarks and connection state.
// A shared transport guard releases the previous session before opening a new one.
function createRoom(kind) {
  const classic = kind === 'classic',
    label = classic ? '클래식' : '재즈';
  const preset = classic ? classicPresets : jazzPresets,
    art = classic ? classicArt : jazzArt;
  const selectGenre = classic ? selectClassic : selectJazz,
    aliases = classic ? classicAliases : jazzAliases;
  const key = kind + '-atlas-personal',
    cacheKey = kind + '-atlas-directory-v' + (classic ? '2' : '1');
  const root = document.getElementById('room-template').content.firstElementChild.cloneNode(true);
  const card = document.getElementById(kind + '-card');
  const ids = new Map([...root.querySelectorAll('[id]')].map((el) => [el.id, el]));
  const $ = (id) => ids.get(id) || document.getElementById(id);
  let started = false,
    scroll = 0;
  paintIcons(root);
  $('band').textContent = classic ? 'CLASSICAL RADIO' : 'JAZZ RADIO';
  title($('refresh'), '세계 ' + label + ' 방송국 새로고침');
  function finish(s) {
    s.search = fold(
      [
        s.name,
        s.genre,
        s.city,
        s.iso,
        country(s.iso),
        s.iso ? english?.of(s.iso.toUpperCase()) : '',
        s.en,
        aliases(s),
      ]
        .filter(Boolean)
        .join(' '),
    );
    return s;
  }
  // Preserve the IDs of all previously saved presets even when their positions change.
  const originals = preset.map((s, i) => finish({ ...s, art: i, builtin: true, codec: '', rate: 0 }));
  $('presetTotal').textContent = originals.length;
  const isKBS = (s) =>
    classic &&
    s?.iso === 'kr' &&
    /^kbs(?:radio)?(?:classicfm|1fm|클래식fm)(?:931(?:mhz)?|aac|hls|hd)?$/i.test(
      fold(s.name).replace(/[^a-z0-9가-힣]/g, ''),
    );
  function normalize(row) {
    if (!row || typeof row !== 'object') return null;
    const name = clean(row.name, 100),
      id = clean(row.id, 55),
      stream = publicURL(row.stream),
      iso = validIso(row.iso);
    if (
      !/^rb:[a-f0-9-]{30,44}$/i.test(id) ||
      !name ||
      !stream ||
      (/\.m3u8(?:[?#]|$)/i.test(stream) && !hasHls)
    )
      return null;
    const codec = clean(row.codec, 12),
      rate = Number(row.rate);
    return finish({
      name,
      id,
      iso,
      city: clean(row.city, 54),
      genre: clean(row.genre, 155),
      home: publicURL(row.home),
      stream,
      codec,
      rate: Number.isInteger(rate) && rate > 0 && rate <= 3000 ? rate : 0,
      art: hash(id) % preset.length,
    });
  }
  function fromRadio(r) {
    if (!r || Number(r.lastcheckok) !== 1 || (!hasHls && Number(r.hls) === 1)) return null;
    const stream = [r.url_resolved, r.url]
      .map(publicURL)
      .find((u) => u && !/\.(?:pls|m3u|xspf|asx)(?:[?#]|$)/i.test(u));
    if (!stream) return null;
    const tags = clean(r.tags, 500)
      .toLowerCase()
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const first = selectGenre(r.name, tags);
    if (!first) return null;
    const c = clean(r.codec, 12).toUpperCase();
    if (/^(?:WMA|WMV|ASF|REAL|UNKNOWN VIDEO)$/.test(c) || /\.wma(?:[?#]|$)/i.test(stream)) return null;
    if ((c === 'OGG' || c === 'VORBIS') && !probe.canPlayType('audio/ogg; codecs="vorbis"')) return null;
    if (c === 'OPUS' && !probe.canPlayType('audio/ogg; codecs="opus"')) return null;

    return normalize({
      name: r.name,
      id: 'rb:' + clean(r.stationuuid, 46).toLowerCase(),
      iso: r.countrycode,
      city: r.countrycode === 'KR' && /^seoul/i.test(r.state) ? '서울' : r.state,
      genre: first.join(', '),
      stream,
      home: r.homepage,
      codec: c === 'UNKNOWN' ? '' : c,
      rate: r.bitrate,
    });
  }
  function unique(list, initial = originals) {
    const ids = new Set(initial.map((s) => s.id)),
      links = new Set(initial.map((s) => s.stream)),
      names = new Set(initial.map(aliasKey)),
      out = [];
    for (const s of list) {
      if (!s || isKBS(s) || ids.has(s.id) || links.has(s.stream) || names.has(aliasKey(s))) continue;
      ids.add(s.id);
      links.add(s.stream);
      names.add(aliasKey(s));
      out.push(s);
    }
    return out;
  }
  const brief = ({ id, name, stream, city, iso, genre, home, codec, rate }) => ({
    id,
    name,
    stream,
    city,
    iso,
    genre,
    home,
    codec,
    rate,
  });
  const prefs = read(key),
    cache = read(cacheKey);
  let directory = unique(array(cache.rows).map(normalize));
  let fetched =
    directory.length && Number.isFinite(cache.time) && cache.time <= Date.now() ? cache.time : 0;
  let list = [],
    byID = new Map(),
    filtered = [],
    shown = 0,
    mode = 'all',
    loading = false,
    nextSync = 0;
  let volume = Number.isFinite(prefs.volume) ? Math.max(0, Math.min(100, prefs.volume)) : 55,
    muted = false;
  let auto = prefs.auto !== false,
    deadline = 0,
    latest = null,
    selected = null;
  const saved = new Map(),
    bad = new Map(),
    ok = new Set();
  const originalFor = (val) => originals.find((s) => s.id === val || s.name === val);
  function deserialize(v) {
    if (typeof v === 'string') return originalFor(v);
    // Older Radio Browser bookmarks may contain an expired HLS address.
    if (v && typeof v.name === 'string' && isKBS(v)) return originalFor('kbs-1fm');
    return normalize(v);
  }
  for (const v of array(prefs.saved)) {
    const x = deserialize(v);
    if (x) saved.set(x.id, x);
  }
  for (const pair of array(prefs.failed)) {
    if (
      Array.isArray(pair) &&
      typeof pair[0] === 'string' &&
      Number.isFinite(pair[1]) &&
      pair[1] > Date.now() &&
      pair[1] <= Date.now() + COOLDOWN
    )
      bad.set(...pair.slice(0, 2));
  }
  latest = deserialize(prefs.last) || null;
  let listenedHere = !classic || prefs.kbsEdition === true;
  selected = (listenedHere && latest) || originals[0];
  function persist() {
    const asPref = (s) => (!s ? null : s.builtin ? s.id : brief(s));
    const value = {
      kbsEdition: listenedHere,
      saved: [...saved.values()].map(asPref),
      volume,
      auto,
      last: asPref(latest),
      failed: [...bad].filter((x) => x[1] > Date.now()).slice(-100),
    };
    if (!store(key, value)) {
      try {
        localStorage.removeItem(cacheKey);
      } catch {}
      if (!store(key, value)) $('storageMsg').hidden = false;
    }
  }
  function updateCatalog() {
    list = [...originals, ...directory];
    byID = new Map(list.map((s) => [s.id, s]));
    for (const [id, s] of saved) if (byID.has(id)) saved.set(id, byID.get(id));
    const extras = [...saved.values(), selected, latest].filter(Boolean);
    for (const s of extras)
      if (!byID.has(s.id)) {
        list.push(s);
        byID.set(s.id, s);
      }
    if (latest && byID.has(latest.id)) latest = byID.get(latest.id);
    if (!session) selected = byID.get(selected.id) || selected;
    const iso = [...new Set(list.map((s) => s.iso).filter(Boolean))].sort((a, b) =>
      country(a).localeCompare(country(b), 'ko'),
    );
    const before = $('region').value;
    $('region').replaceChildren(new Option('모든 국가', ''), ...iso.map((c) => new Option(country(c), c)));
    if (iso.includes(before)) $('region').value = before;
    if (list.some((s) => !s.iso)) $('region').add(new Option('국가 미상', '?'));
    if (before === '?' && list.some((s) => !s.iso)) $('region').value = '?';
    $('summary').textContent = number(iso.length) + '개국 · ' + number(list.length) + '개 방송국';
    $('allcount').textContent = number(list.length);
    rebuild(true);
    renderStation();
  }
  function syncHeart(el, s) {
    const checked = saved.has(s.id);
    el.setAttribute('aria-pressed', String(checked));
    title(el, s.name + ' 즐겨찾기 ' + (checked ? '해제' : '추가'));
  }
  function favorite(s) {
    if (saved.has(s.id)) saved.delete(s.id);
    else saved.set(s.id, s);
    persist();
    syncHeart($('save'), selected);
    if (mode === 'starred') rebuild(true);
    else {
      setCount();
      paintRows();
    }
  }
  function setCount() {
    $('count').textContent = number(saved.size);
    $('result').textContent =
      (mode === 'starred' ? '즐겨찾기 ' : mode === 'original' ? '기본 채널 ' : '방송국 ') +
      number(filtered.length) +
      '개';
  }
  const isBad = (s) => bad.get(s.id) > Date.now();
  function stationLine(s) {
    const loc = [country(s.iso), s.city].filter(Boolean).join(' · ');
    return s.builtin ? loc : loc + (s.genre ? ' · ' + s.genre.split(',')[0] : '');
  }
  function formatAudio(s) {
    return [s.codec, s.rate ? s.rate + ' kbps' : ''].filter(Boolean).join(' · ');
  }
  function rowState(row, s) {
    const chosen = s.id === selected.id,
      playing = chosen && !!session && session.phase === 'playing';
    row.classList.toggle('selected', chosen);
    row.firstChild.setAttribute('aria-current', String(chosen));
    const tag = row.children[1];
    tag.className = 'badge';
    tag.removeAttribute('title');
    if (playing) {
      tag.textContent = 'ON AIR';
      tag.classList.add('live');
    } else if (chosen && session) {
      tag.textContent = session.phase === 'offline' ? '대기 중' : '연결 중';
      tag.classList.add('live');
    } else if (isBad(s)) {
      tag.textContent = '연결 실패';
      tag.classList.add('fail');
      tag.title = '일시적으로 자동 전환에서 제외 · 눌러서 재시도';
    } else if (ok.has(s.id)) {
      tag.textContent = '연결 확인';
      tag.title = '이 기기에서 재생한 방송국';
    } else {
      tag.textContent = s.rate ? s.rate + ' kbps' : s.codec;
    }
    syncHeart(row.lastChild, s);
  }
  function paintRows() {
    for (const row of $('stations').querySelectorAll('.entry')) {
      const s = byID.get(row.dataset.id);
      if (s) rowState(row, s);
    }
  }
  const covers = preset.map((_, i) => art(preset, i));
  function stationRow(s) {
    const row = elem('div', 'entry'),
      tune = elem('button', 'tune'),
      cover = elem('span', 'art'),
      text = elem('span', 'rowtxt');
    row.dataset.id = s.id;
    cover.innerHTML = covers[s.art];
    const b = elem('b', '', s.name),
      sm = elem('small');
    b.dir = 'auto';
    sm.append(flag(s), elem('span', '', stationLine(s)));
    text.append(b, sm);
    tune.append(cover, text);
    title(tune, s.name + ' · ' + stationLine(s) + ' 듣기');
    tune.onclick = () => choose(s);
    const star = elem('button', 'icon save');
    star.innerHTML = icon('heart', 18);
    star.onclick = () => favorite(s);
    row.append(tune, elem('span', 'badge'), star);
    rowState(row, s);
    return row;
  }
  function more(until = shown + 40) {
    const fragment = document.createDocumentFragment();
    for (; shown < Math.min(until, filtered.length); shown++) fragment.append(stationRow(filtered[shown]));
    $('stations').append(fragment);
  }
  function rebuild(retain = false) {
    const area = $('stations'),
      scroll = retain ? area.scrollTop : 0,
      prevCount = shown;
    const region = $('region').value,
      terms = fold($('query').value).trim().split(' ');
    filtered = list.filter(
      (s) =>
        (mode === 'all' || (mode === 'starred' && saved.has(s.id)) || (mode === 'original' && s.builtin)) &&
        (!region || (s.iso || '?') === region) &&
        terms.every((q) => s.search.includes(q)),
    );
    for (const m of ['all', 'starred', 'original']) $(m).setAttribute('aria-pressed', String(mode === m));
    setCount();
    area.replaceChildren();
    shown = 0;
    if (!filtered.length) {
      const empty = elem(
        'div',
        'empty',
        mode === 'starred' && !saved.size
          ? '방송국 옆의 하트를 눌러 저장하세요.'
          : '조건에 맞는 방송국이 없어요.',
      );
      const clear = elem('button', '', '전체 방송국 보기');
      clear.onclick = resetList;
      empty.append(clear);
      area.append(empty);
    } else more(retain ? Math.max(40, prevCount) : 40);
    area.scrollTop = scroll;
    $('prev').disabled = $('next').disabled = filtered.length === 0;
  }
  function resetList() {
    mode = 'all';
    $('query').value = '';
    $('region').value = '';
    rebuild();
  }
  function reveal(reset = false) {
    let idx = filtered.findIndex((s) => s.id === selected.id);
    if (idx < 0 && reset) {
      resetList();
      idx = filtered.findIndex((s) => s.id === selected.id);
    }
    if (idx < 0) return;
    if (shown <= idx) more(idx + 20);
    const box = $('stations'),
      row = box.children[idx];
    const view = box.getBoundingClientRect(),
      b = row.getBoundingClientRect();
    if (b.top < view.top || b.bottom > view.bottom)
      box.scrollTop += b.top - view.top - (box.clientHeight - b.height) / 2;
    if (reset && innerWidth < 861) box.scrollIntoView({ block: 'nearest' });
  }
  $('stations').onscroll = () => {
    const box = $('stations');
    if (shown < filtered.length && box.scrollTop + box.clientHeight > box.scrollHeight - 200) more();
  };
  $('find').onclick = () => reveal(true);
  for (const m of ['all', 'starred', 'original'])
    $(m).onclick = () => {
      mode = m;
      rebuild();
    };
  $('query').oninput = () => rebuild();
  $('region').onchange = () => rebuild();
  $('save').onclick = () => favorite(selected);

  const times = new Map(originals.map((s) => [s.tz, clock(s.tz)]));
  function setClock() {
    const d = new Date();
    $('clock').textContent = selected.tz
      ? times.get(selected.tz).format(d) + ' 현지 시각'
      : (selected.iso || '').toUpperCase();
  }
  function renderStation() {
    const s = selected;
    renderCard();
    $('station').textContent = s.name;
    $('station').title = s.name;
    $('station').classList.toggle('long', s.name.length > 22);
    $('cover').style.setProperty('--hue', preset[s.art].color[0]);
    $('cover').innerHTML = $('label').innerHTML = covers[s.art];
    const index = list.findIndex((x) => x.id === s.id) + 1;
    $('channel').textContent = 'CH ' + String(index).padStart(2, '0');
    $('edition').textContent =
      (s.iso ? s.iso.toUpperCase() : 'FM') + ' / ' + String(index).padStart(2, '0');
    $('sound').textContent = s.builtin ? s.genre : formatAudio(s) || 'Internet radio';
    $('detail').replaceChildren(flag(s), elem('span', '', stationLine(s)));
    if (s.home) {
      $('website').href = s.home;
      title($('website'), s.name + ' 공식 사이트 열기');
    } else {
      $('website').removeAttribute('href');
      $('website').removeAttribute('aria-label');
      $('website').removeAttribute('title');
    }
    $('out').hidden = !s.home;
    syncHeart($('save'), s);
    setClock();
  }
  // Station directory. No audio requests are made by discovery or refresh.
  async function requestJSON(url, delay) {
    const controller = new AbortController(),
      timer = setTimeout(() => controller.abort(), delay);
    try {
      const r = await fetch(url, {
        mode: 'cors',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        cache: 'no-store',
        signal: controller.signal,
      });
      if (!r.ok) throw Error('HTTP ' + r.status);
      const body = await r.json();
      if (!Array.isArray(body)) throw Error('Invalid directory');
      return body;
    } finally {
      clearTimeout(timer);
    }
  }
  async function mirrors() {
    let opts = [];
    try {
      const found = await requestJSON('https://all.api.radio-browser.info/json/servers', 3200);
      opts = found
        .map((r) =>
          String(r.name || '')
            .toLowerCase()
            .replace(/\.$/, ''),
        )
        .filter((n) => /^[a-z0-9-]+\.api\.radio-browser\.info$/.test(n));
    } catch {}
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    return [
      ...new Set([
        ...opts.slice(0, 3),
        'de1.api.radio-browser.info',
        'fi1.api.radio-browser.info',
        'all.api.radio-browser.info',
      ]),
    ].slice(0, 5);
  }
  function summary(message) {
    $('source').textContent =
      message ||
      'Radio Browser · ' +
        new Date(fetched).toLocaleString('ko-KR', {
          month: 'numeric',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hourCycle: 'h23',
        }) +
        ' 갱신';
  }
  const genres = classic
    ? ['classical', 'klassik', 'opera', 'baroque', 'symphony', 'chamber music']
    : ['jazz'];
  async function refresh() {
    if (loading) return;
    if (isOffline()) {
      summary('오프라인 · ' + (directory.length ? '저장된 목록' : '기본 방송국') + ' 사용 중');
      return;
    }
    loading = true;
    $('refresh').disabled = true;
    summary('전 세계 ' + label + ' 방송국을 불러오는 중…');
    try {
      const servers = await mirrors(),
        results = new Array(genres.length),
        missing = new Set();
      let task = 0;
      // Limit concurrency and spread requests across available directory mirrors.
      async function worker() {
        while (task < genres.length) {
          const n = task++,
            tag = genres[n];
          const path =
            '/json/stations/search?tag=' +
            encodeURIComponent(tag) +
            '&hidebroken=true&order=clickcount&reverse=true&limit=' +
            (classic ? (n === 0 ? 5000 : 800) : 6000);
          for (let j = 0; j < Math.min(classic ? 3 : 5, servers.length) && !isOffline(); j++) {
            const host = servers[(n + j) % servers.length];
            try {
              const items = await requestJSON('https://' + host + path, 8500);
              const rows = items.map(fromRadio).filter(Boolean);
              if (!rows.length && n === 0) continue;
              results[n] = rows;
              break;
            } catch {}
          }
          if (!results[n]) missing.add(tag);
        }
      }
      await Promise.all([worker(), worker(), worker()]);
      const fresh = unique(results.flat());
      if (fresh.length) {
        const partial = missing.size > 0;
        directory = partial ? unique([...fresh, ...directory]) : fresh;
        fetched = Date.now();
        nextSync = fetched + (partial ? 15 * 60000 : INTERVAL);
        const cached = store(cacheKey, { time: fetched, partial, rows: directory.map(brief) });
        if (!cached)
          store(cacheKey, { time: fetched, partial: true, rows: directory.slice(0, 600).map(brief) });
        updateCatalog();
        persist();
        summary(
          partial
            ? '일부 목록 갱신 · 15분 후 재시도'
            : cached
              ? ''
              : '갱신 완료 · 이 브라우저에서는 목록 저장이 제한돼요',
        );
        return;
      }
      nextSync = Date.now() + 15 * 60000;
      summary(
        '갱신 실패 · ' +
          (directory.length ? '저장된 목록 사용 중' : '기본 채널 사용 중') +
          ' · 15분 후 재시도',
      );
    } finally {
      loading = false;
      $('refresh').disabled = false;
    }
  }
  $('refresh').onclick = refresh;
  // One active listening session. Every timer and media callback is bound to its attempt.
  let session = null,
    audio = null,
    retryTimer = 0,
    attempt = null;
  function status(phase, text) {
    if (session) session.phase = phase;
    $('state').textContent = text;
    $('play').innerHTML = icon(session ? 'stop' : 'play');
    title($('play'), session ? '정지' : '재생');
    const live = phase === 'playing';
    root.classList.toggle('on', live);
    renderCard();
    updateTitle();
    paintRows();
  }
  function message(t = '') {
    $('reason').textContent = t;
    $('reason').hidden = !t;
  }
  function release() {
    clearTimeout(retryTimer);
    retryTimer = 0;
    const oldAttempt = attempt;
    attempt = null;
    oldAttempt?.lookup?.abort();
    oldAttempt?.hls?.destroy();
    const old = audio;
    audio = null;
    if (old) {
      old.pause();
      old.removeAttribute('src');
      old.load();
    }
  }
  function stop(text = '정지됨', why = '') {
    session = null;
    release();
    status('idle', text);
    message(why);
  }
  function syncAuto() {
    $('auto').setAttribute('aria-checked', String(auto));
    $('rule').textContent = auto ? '1회 재연결 후 다음 채널' : '1회 재연결 후 정지';
  }
  $('auto').onclick = () => {
    auto = !auto;
    syncAuto();
    persist();
  };
  function setVolume() {
    if (audio) {
      audio.volume = volume / 100;
      audio.muted = muted || volume === 0;
    }
    const value = muted ? 0 : volume;
    $('volume').value = value;
    $('volume').style.setProperty('--percent', value + '%');
    $('volval').textContent = value;
    $('mute').innerHTML = icon(value ? 'volume' : 'mute');
    title($('mute'), value ? '음소거' : '음소거 해제');
  }
  $('mute').onclick = () => {
    if (volume === 0) {
      volume = 55;
      muted = false;
    } else muted = !muted;
    setVolume();
    persist();
  };
  $('volume').oninput = (e) => {
    volume = Number(e.target.value);
    muted = false;
    setVolume();
    persist();
  };
  function neighboring(dir, automatic) {
    if (!filtered.length) return null;
    const pos = filtered.findIndex((s) => s.id === selected.id);
    for (let n = 1; n <= filtered.length; n++) {
      const start = pos >= 0 ? pos : dir > 0 ? -1 : 0;
      const s = filtered[(start + dir * n + filtered.length) % filtered.length];
      if (!automatic || (!session.tried.has(s.id) && !isBad(s) && s.stream !== selected.stream)) return s;
    }
    return null;
  }
  function choose(s) {
    if (!s) return;
    claim(kind);
    release();
    session = { tried: new Set([s.id]), moves: 0, retried: false, phase: 'start' };
    selected = s;
    message();
    renderStation();
    reveal();
    connect();
  }
  function toggle() {
    if (session) stop();
    else choose(byID.get(selected.id) || selected);
  }
  function step(d) {
    choose(neighboring(d, false));
  }
  $('play').onclick = toggle;
  $('prev').onclick = () => step(-1);
  $('next').onclick = () => step(1);
  function timerExpired() {
    if (!deadline || deadline > Date.now()) return false;
    deadline = 0;
    $('timer').value = '0';
    $('timerlabel').classList.remove('set');
    $('remaining').textContent = '타이머';
    stop('타이머 종료');
    return true;
  }
  function networkLost() {
    if (!session || timerExpired()) return;
    release();
    status('offline', '오프라인 · 인터넷 연결 대기 중');
    message('인터넷이 복구되면 이 방송국에 다시 연결해요.');
  }
  function recovered() {
    if (isOffline()) return;
    if (session?.phase === 'offline') {
      session.retried = false;
      message();
      connect();
    }
    if (!fetched || Date.now() >= nextSync) refresh();
    else if (!loading) summary();
  }
  window.addEventListener('offline', () => {
    networkLost();
    summary('오프라인 · 현재 목록 유지 중');
  });
  window.addEventListener('online', () => {
    if (started) recovered();
  });
  function fail(a) {
    if (!session || attempt !== a || timerExpired()) return;
    if (isOffline()) return networkLost();
    release();
    if (!session.retried) {
      session.retried = true;
      status('retry', '연결 지연 · 같은 방송국에 재연결 중…');
      const current = session;
      retryTimer = setTimeout(() => {
        if (session === current) connect();
      }, 1200);
      return;
    }
    bad.set(selected.id, Date.now() + COOLDOWN);
    ok.delete(selected.id);
    persist();
    if (!auto) return stop('연결 실패', '자동 전환이 꺼져 있어요. 재생을 눌러 다시 시도할 수 있어요.');
    if (session.moves >= MAX_MOVES)
      return stop(
        '자동 전환 일시 정지',
        '여러 방송에 연결할 수 없어요. 인터넷 연결을 확인한 뒤 다시 재생해 주세요.',
      );
    const next = neighboring(1, true);
    if (!next)
      return stop(
        '다음 채널 없음',
        '현재 목록에서 연결할 다른 방송국이 없어요. 검색 범위를 넓히거나 다시 재생해 주세요.',
      );
    const previous = selected.name;
    session.moves++;
    session.tried.add(next.id);
    session.retried = false;
    selected = next;
    message(previous + ' 연결 실패로 자동 전환했어요.');
    renderStation();
    reveal();
    connect();
  }
  function progress(a) {
    if (a !== attempt || !session) return;
    const t = audio.currentTime;
    if (!Number.isFinite(t) || audio.paused || t <= a.pos + 0.01) return;
    const now = Date.now();
    a.pos = t;
    a.last = now;
    if (!a.since) a.since = now;
    if (session.phase !== 'playing') {
      const changed = !listenedHere || latest?.id !== selected.id || bad.has(selected.id);
      listenedHere = true;
      latest = selected;
      bad.delete(selected.id);
      ok.add(selected.id);
      if (changed) persist();
      status('playing', '실시간 재생 중');
    }
    if (!a.stable && now - a.since >= STABLE) {
      a.stable = true;
      session.moves = 0;
      session.tried = new Set([selected.id]);
      session.retried = false;
      message();
    }
  }
  // Resolve the official live radio entry on every KBS connection. Never persist a temporary URL.
  async function kbsRadio(endpoint, signal) {
    const res = await fetch(endpoint, {
      signal,
      mode: 'cors',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      cache: 'no-store',
    });
    if (!res.ok) throw Error('Station metadata unavailable');
    const info = await res.json();
    const radio = array(info?.channel_item ?? info?.channel?.item).find(
      (r) => r?.media_type === 'radio' && r.channel_id === '1fm',
    );
    const url = publicURL(radio?.service_url);
    if (!url || !new URL(url).hostname.endsWith('.kbs.co.kr')) throw Error('KBS radio unavailable');
    return url;
  }
  function startKBS(a, el, rejected) {
    a.lookup = new AbortController();
    const source = kbsRadio(selected.stream, a.lookup.signal);
    if (!hasHls && window.Hls?.isSupported()) {
      // Attach during the user gesture, before waiting for the station's directory response.
      const player = (a.hls = new Hls({ enableWorker: false, backBufferLength: 15, maxBufferLength: 25 }));
      player.on(Hls.Events.ERROR, (_, data) => {
        if (data.fatal && a === attempt) fail(a);
      });
      player.attachMedia(el);
      source
        .then((url) => {
          if (a === attempt) player.loadSource(url);
        })
        .catch(rejected);
      el.play()?.catch(rejected);
    } else {
      source
        .then((url) => {
          if (a !== attempt) return;
          el.src = url;
          return el.play();
        })
        .catch(rejected);
    }
  }
  function connect() {
    if (!session || timerExpired()) return;
    if (isOffline()) return networkLost();
    release();
    const el = new Audio();
    audio = el;
    el.preload = 'none';
    const a = { pos: 0, last: Date.now(), since: 0, stable: false };
    attempt = a;
    setVolume();
    const on = (event, fn) =>
      el.addEventListener(event, () => {
        if (attempt === a && session) fn();
      });
    const rejected = (e) => {
      if (a !== attempt) return;
      if (e?.name === 'NotAllowedError')
        stop('재생을 눌러 시작하세요', '브라우저가 자동 재생을 제한했어요.');
      else fail(a);
    };
    status(
      'connecting',
      session.retried
        ? '같은 방송국에 재연결 중…'
        : session.moves
          ? '다음 방송국 연결 중…'
          : '방송국 연결 중…',
    );
    on('playing', () => progress(a));
    on('timeupdate', () => progress(a));
    on('waiting', () => {
      a.since = 0;
      a.stable = false;
      if (session.phase === 'playing') status('buffering', '방송 수신 대기 중…');
    });
    on('error', () => fail(a));
    on('ended', () => fail(a));
    on('pause', () => {
      if (el.ended || el.error) fail(a);
      else if (isOffline()) networkLost();
      else stop();
    });
    if (selected.id === 'kbs-1fm') {
      try {
        startKBS(a, el, rejected);
      } catch (err) {
        rejected(err);
      }
      return;
    }
    el.src = selected.stream;
    try {
      const p = el.play();
      if (p) p.catch(rejected);
    } catch (e) {
      rejected(e);
    }
  }
  function tick() {
    if (timerExpired()) return;
    if (deadline) $('remaining').textContent = Math.ceil((deadline - Date.now()) / 60000) + '분';
    if (session) {
      if (isOffline()) {
        if (session.phase !== 'offline') networkLost();
        return;
      }
      if (session.phase === 'offline') return recovered();
      const a = attempt;
      if (a) {
        progress(a);
        const gap = Date.now() - a.last;
        if (gap >= WAIT) fail(a);
        else if (gap >= 2500 && session?.phase === 'playing') {
          a.since = 0;
          a.stable = false;
          status('buffering', '방송 수신 대기 중…');
        }
      }
    }
  }
  function maintenance() {
    setClock();
    let changed = false;
    for (const [id, until] of bad)
      if (until <= Date.now()) {
        bad.delete(id);
        changed = true;
      }
    if (changed) {
      persist();
      paintRows();
    }
    if (started && !isOffline() && !loading && Date.now() >= nextSync) refresh();
  }
  $('timer').onchange = (e) => {
    const n = Number(e.target.value);
    deadline = n ? Date.now() + n * 60000 : 0;
    $('timerlabel').classList.toggle('set', !!n);
    $('remaining').textContent = n ? n + '분' : '타이머';
  };

  const quick = card.querySelector('.quick'),
    state = card.querySelector('.q-state');
  const emblem = card.querySelector('.hd-art'),
    center = card.querySelector('.label');
  emblem.innerHTML = center.innerHTML = covers[0];
  function renderCard() {
    const s = selected,
      playing = session?.phase === 'playing';
    const label = session
      ? $('state').textContent
      : ['연결 실패', '자동 전환 일시 정지', '다음 채널 없음', '재생을 눌러 시작하세요'].includes($('state').textContent)
        ? '다시 듣기'
        : '바로 듣기';
    card.classList.toggle('on', playing);
    card.classList.toggle('active', !!session);
    card.querySelector('.q-name').textContent = s.name;
    card
      .querySelector('.q-loc')
      .replaceChildren(flag(s), elem('span', '', [country(s.iso), s.city].filter(Boolean).join(' · ')));
    card.querySelector('.quick-btn').innerHTML = icon(session ? 'stop' : 'play', 21);
    state.textContent = playing
      ? '재생 중'
      : session?.phase === 'offline'
        ? '오프라인'
        : session?.phase === 'retry'
          ? '재연결 중'
          : session?.phase === 'connecting'
            ? '연결 중'
            : label;
    quick.setAttribute('aria-label', s.name + (session ? ' 정지' : ' 바로 듣기'));
  }
  function start() {
    started = true;
    maintenance();
  }
  function leave() {
    if (session) stop();
    if (deadline) {
      $('timer').value = '0';
      $('timer').onchange({ target: $('timer') });
    }
  }
  function shortcuts(e) {
    if (e.key === '/') {
      e.preventDefault();
      $('query').focus();
      return;
    }
    if (e.code === 'Space' && (!e.target.closest('button,a') || e.target.closest('.tune, .rooms a'))) {
      e.preventDefault();
      if (!e.repeat) toggle();
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      if (!e.repeat) step(e.key === 'ArrowLeft' ? -1 : 1);
    }
  }
  quick.onclick = () => {
    start();
    toggle();
  };
  updateCatalog();
  syncAuto();
  setVolume();
  status('idle', '재생 대기');
  if (fetched) summary(cache.partial ? '일부 목록 사용 중 · 자동 갱신 예정' : '');
  else summary('기본 방송국 ' + originals.length + '개');
  nextSync = fetched + (cache.partial ? 15 * 60000 : INTERVAL);
  if (isOffline()) summary('오프라인 · 저장된 목록 사용 중');
  return {
    kind,
    root,
    leave,
    tick,
    maintenance,
    shortcuts,
    beforeHide() {
      scroll = $('stations').scrollTop;
    },
    open() {
      start();
      $('stations').scrollTop = scroll;
    },
    get live() {
      return session?.phase === 'playing' ? selected.name : '';
    },
    get playing() {
      return !!session;
    },
  };
}
