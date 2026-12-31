// Match genre tags in several languages. A generic "classic" also describes oldies stations.
const core =
  /\b(?:classical|klassik|klassische musik|klassiek|klassisk|klassikradio|klassika|classica|clasica|musica classica|musica clasica|musique classique|classique|oper|opera|operatic|baroque|barock|barok|barroco|orchestra|orchestral|symphon(?:y|ic)|chamber music|chamber|symphonie|early music|choral|concerto|sonata|sinfonia|filharmonia|philharmonic)\b|클래식|교향|오페라|실내악|바로크|古典音[乐樂]|クラシック|классическ|классика|симфони/i;
const known =
  /\b(?:bbc radio 3|br.klassik|radio swiss classic|wqxr|kusc|kdfc|king fm|yourclassical|abc classic|abc classic 2|rondo classic|radio 4 nederland|npo klassiek|npo radio 4|kbs classic fm|yle klassinen|radio slovenija ars|musique 3|musiq3|rai radio 3|radio tre|rte lyric|rnz concert|wfmt|weta|wcrb|wcpe|wclv|wdav|wqed|wsmr|wrti|kuat|kbaq|capradio music|radio orpheus|orfeo|klassikaraadio|radio stephansdom|bartok|radio svizzera classica|radio suisse classique|klara|deutschlandfunk kultur|srf 2 kultur|swiss classic|radio neoclassica|radio concert|radio filarmonija|radio nacional clasica|radioclassica|klassik radio|radio mozart|radio caprice classical|france musique|classicalking|classic fm|radio classique|concertzender|mozart|beethoven|chopin|vivaldi|brahms|tchaikovsky|bach)\b/i;
const otherStyle =
  /\b(?:classi(?:c|cal) (?:rock|hits|pop|soul|dance|metal|rap|country)|rock classi(?:c|cs)|oldies|top ?40|disco|heavy metal|talk radio|soap opera|space opera|opera rock|hip.hop|k.pop|bollywood|cinema hits|operating|cooperative|rock n roll|operacion|indian classical|hindustani|carnatic|persian classical|turkish classical|pakistani classical|arabic classical|sufi|ghazal|folk rock|quran|koran|islamic|sports?|sportive|futbol|football|cricket|basketball|football news|hindusthani|symphonic metal|symphonic rock|symphonic pop|reggaeton|hits classicos|rock clasico)\b/i;
const otherTag =
  /^(?:rock|pop|tango|news|politics|country|christian|gospel|jazz|blues|dance|religious|talk|edm|techno|rap|hip hop|world|hits|80s|90s|sports)$/i;
const specific =
  /\b(?:opera|operatic|baroque|barok|barock|barroco|chamber music|kammermusik|symphony|orchestral|orchestra|sinfonia|concerto|sonata|philharmonic|piano|harpsichord|organ music|early music|choral music|violin|cello|choral|mozart|bach|beethoven|brahms|chopin|vivaldi|rachmaninov|tchaikovsky|haydn|schubert|mahler|debussy|ravel)\b|실내악|교향곡|바로크|오페라/i;
const terms = [
  [/baroque|barok|barroco|barock|바로크/, '바로크 baroque'],
  [/\bopera\b|operatic|오페라/, '오페라 opera'],
  [/chamber|kammermusik|실내악/, '실내악 chamber'],
  [/symphon|sinfon|orchestr|philharmon|교향/, '교향곡 교향악 관현악 오케스트라 symphony orchestra'],
  [/piano|klavier|피아노/, '피아노 piano'],
  [/choral|choir|합창/, '합창 choral'],
  [/early music|alte musik|renaissance/, '고음악 early music'],
  [/\bbach\b/, '바흐'],
  [/mozart/, '모차르트'],
  [/beethoven/, '베토벤'],
  [/chopin/, '쇼팽'],
  [/vivaldi/, '비발디'],
  [/klassik|klassiek|classique|classical|classic\b|classica|clasica/, '클래식 classical'],
];
function classicAliases(s) {
  const key = fold(s.name + ' ' + s.genre);
  return terms
    .filter(([test]) => test.test(key))
    .map(([, value]) => value)
    .join(' ');
}
function selectClassic(name, tags) {
  const title = fold(clean(name)),
    key = title + ' ' + tags.map(fold).join(' ');
  const positive = tags.filter((t) => core.test(fold(t)));
  const direct = core.test(title) || known.test(title) || specific.test(title);
  // Broad directory tags alone are often applied to talk, pop and sports stations.
  const corroborated = tags.some((t) => specific.test(fold(t))) || new Set(positive.map(fold)).size >= 2;
  if (!direct && !corroborated) return null;
  if (otherStyle.test(key) || (!direct && !positive.length)) return null;
  if (!positive.length && !tags.some((t) => specific.test(fold(t)))) return null;
  const noise = tags.filter((t) => otherTag.test(t)).length;
  if (noise >= 2 || (!direct && (noise > 0 || (tags.length > 7 && positive.length * 3 < tags.length))))
    return null;
  if (
    /\b(?:metal|jazz|rock|pop|country|oldies|salsa|gospel|reggae|house music)\b/.test(title) &&
    !known.test(title)
  )
    return null;

  return [...new Set([...positive.filter((t) => t !== 'classical'), ...positive, ...tags])].slice(0, 9);
}
function selectJazz(name, tags) {
  const jazz = tags.filter((t) => /jazz|bebop|bossa nova|big band|swing/i.test(t));
  const named = /jazz|재즈|ジャズ|джаз|爵士/i.test(clean(name));
  if (
    !named &&
    (!jazz.length ||
      (tags.length > 9 && jazz.length * 3 < tags.length) ||
      (tags.some((t) =>
        /^(?:news|top 40|talk|sports|hits|pop|rock|christian|religious|christmas)$/.test(t),
      ) &&
        jazz.length < 2))
  )
    return null;
  return [...new Set([...jazz.filter((t) => t !== 'jazz'), ...tags])].slice(0, 8);
}
function jazzAliases(s) {
  const key = fold(s.name + ' ' + s.genre);
  return [
    [/smooth/, '스무스 스무드'],
    [/swing/, '스윙'],
    [/bebop|be-bop/, '비밥'],
    [/bossa/, '보사노바 보사'],
    [/big band/, '빅밴드'],
    [/piano/, '피아노'],
    [/vocal/, '보컬'],
    [/jazz/, '재즈'],
    [/blues/, '블루스'],
    [/latin/, '라틴'],
  ]
    .filter(([re]) => re.test(key))
    .map(([, label]) => label)
    .join(' ');
}
