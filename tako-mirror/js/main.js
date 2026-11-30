// わたしの4つの窓（Firebase Realtime Database 版）
// index.html で、Firebase と config.js を先に読み込んでいる

/* ===== 1. データ ===== */

// 就活で使いやすい30語：[id, 言葉, どんな人か, 面接・ESでの言い方]
const WORDS = [
  ['leader', 'まとめ役', 'バラバラな意見や人をひとつの方向にまとめる人。', '「意見が割れたとき、全員の考えを聞いて方向をそろえました」のように、まとめた場面を具体的に。'],
  ['moodmaker', '盛り上げ役', 'その場の空気を明るくして、みんなを乗せる人。', '盛り上げたことで、チームの何が変わったか（参加率、雰囲気）まで話すと強みになります。'],
  ['listener', '聞き上手', '相手の話を最後まで聞いて、本音を引き出せる人。', '「相手が話しやすいように〜した」という工夫と、その結果を添えて。'],
  ['caring', '気配り上手', '人の変化や困りごとに気づいて、さりげなく動ける人。', '誰も気づいていなかったことに気づいて動いたエピソードが一番伝わります。'],
  ['mentor', '面倒見がいい', '後輩や困っている人を放っておけず、支えられる人。', '教えた・支えた相手がどう成長したかまで話すと説得力が出ます。'],
  ['mediator', '調整役', '立場の違う人のあいだに立って、落としどころを見つける人。', '対立していた2者の間で何をしたか、順番に説明できるようにしておきましょう。'],
  ['involver', '人を巻き込む', '自分のやりたいことに、まわりの人を自然に引き込める人。', '何人をどうやって巻き込んだか、数字を入れると伝わりやすいです。'],
  ['calming', '場を和ませる', '緊張した空気をやわらげて、話しやすくする人。', 'グループディスカッションで発揮しやすい強みです。'],
  ['explainer', '説明がうまい', '難しいことを、相手に合わせてわかりやすく伝えられる人。', '面接そのものが証明の場になります。結論から話すことを意識して。'],
  ['assertive', '意見をはっきり言う', '言いにくいことでも、必要なら自分の考えを伝えられる人。', '「相手への配慮もしながら伝えた」ことを添えると、角が立たない印象になります。'],
  ['idea', 'アイデアを出す', '新しい案や、ほかの人が思いつかない視点を出せる人。', '出したアイデアが実際に採用された・形になった話を選びましょう。'],
  ['analyst', '分析好き', '物事の原因やしくみを、データや根拠から考える人。', '「なぜそうなったか」を考えて改善した経験と相性がいい強みです。'],
  ['calm', '冷静', 'トラブルのときも慌てず、状況を整理できる人。', 'トラブルが起きた場面で、最初に何をしたかを話せるようにしておきましょう。'],
  ['careful', '慎重', 'リスクを考えて、確認しながら進められる人。', '「慎重さでミスや失敗を防いだ」場面を選ぶと、強みとして伝わります。'],
  ['flexible', '柔軟', '予定外のことが起きても、やり方を変えて対応できる人。', '計画が崩れたときに、どう切り替えたかを具体的に。'],
  ['curious', '好奇心旺盛', '知らないことに興味を持って、自分から調べにいく人。', '興味を持ったことを、どこまで深掘りしたかを話すと伝わります。'],
  ['planner', '計画的', 'ゴールから逆算して、段取りを組める人。', '立てた計画と、その通りに進めるための工夫をセットで。'],
  ['detail', '細かいところに気づく', 'ほかの人が見落とす小さな違いやミスに気づける人。', '気づいたことで防げたこと・良くなったことを添えて。'],
  ['particular', 'こだわりが強い', '納得できるまで質を高めようとする人。', '「品質へのこだわり」と言い換えて、仕上がりの差を話しましょう。'],
  ['competitive', '負けず嫌い', '目標や相手に対して、最後まで本気で取り組む人。', '人に勝つより「昨日の自分に勝つ」形で話すと好印象です。'],
  ['quick', '行動が早い', '考えすぎずに、まず動き出せる人。', '早く動いたことで得られたチャンスや結果を話しましょう。'],
  ['tenacious', '粘り強い', 'うまくいかなくても、あきらめずに続けられる人。', 'どれくらいの期間・回数続けたかを数字で。'],
  ['responsible', '責任感が強い', '任されたことを、最後まで自分ごととしてやりきる人。', '大変だったのに投げ出さなかった場面を選ぶと伝わります。'],
  ['reliable', '頼れる', '困ったときに「この人なら」と思われる人。', 'まわりから頼まれた経験そのものが根拠になります。'],
  ['support', '縁の下の力持ち', '目立たないところで、チームを支える仕事をする人。', '自分がいなかったら回らなかったこと、を具体的に。'],
  ['challenger', '挑戦好き', '新しいことや難しいことに、自分から飛び込む人。', '挑戦して失敗したことと、そこから学んだことをセットで。'],
  ['finisher', '最後までやりきる', '途中で投げ出さず、形になるまで仕上げる人。', '完成させたものと、途中の壁をどう越えたかを話しましょう。'],
  ['focused', '一人で集中できる', '一人の作業でも、黙々と質の高い仕事ができる人。', '集中して成果を出したこと（作品、成績、資格）と結びつけて。'],
  ['mypace', 'マイペース', 'まわりに流されず、自分のやり方とペースを守れる人。', '「周囲に流されず、自分で考えて判断できる」と言い換えると強みになります。'],
  ['open', '素直に取り入れる', 'アドバイスや指摘を受け止めて、すぐ改善できる人。', '指摘を受けてから、何をどう変えたかを話しましょう。'],
].map(([id, label, desc, tip]) => ({ id, label, desc, tip }));

// 4つの窓（ジョハリの窓）
const WINDOWS = {
  open:    { name: '自分も他人も知っている自分', desc: '自信を持ってアピールできる強み。', ask: '「{w}」が発揮された経験を書いておこう。' },
  blind:   { name: '他人から見た意外な自分', desc: '自分では気づいていない強み。', ask: '友達はあなたを「{w}」と見ています。そう見えたのは、どんな場面だと思う？' },
  hidden:  { name: '自分しか知らない自分', desc: 'まだまわりに伝わっていない一面。', ask: '自分を「{w}」だと思う理由になった経験は？' },
  unknown: { name: 'まだ誰も知らない自分', desc: 'これから見つかるかもしれない一面。', ask: '「{w}」を発揮できた経験はある？' },
};

const MAX = 5; // 選べる言葉の数
const MIN = 2; // 結果を見せる人数（1人だと誰の答えかわかってしまうため）

/* ===== 2. 準備 ===== */

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const wordOf = (id) => WORDS.find((w) => w.id === id);

// config.js がない・databaseURL がないときは、ここで止めて知らせる
if (typeof firebaseConfig === 'undefined' || !firebaseConfig.databaseURL) {
  document.body.innerHTML = '<p class="warn">js/config.js に Firebase の設定を貼ってください（databaseURL も必要です）。</p>';
  throw new Error('Firebase の設定がありません');
}
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// ログインの代わりに、ブラウザごとのIDで人を見分ける
let myId = localStorage.getItem('myId');
if (!myId) {
  myId = 'u' + Date.now() + Math.random().toString(36).slice(2, 6);
  localStorage.setItem('myId', myId);
}

// 5秒たっても Firebase につながらなければ知らせる
let connected = false;
db.ref('.info/connected').on('value', (s) => { connected = s.val(); if (connected) $('offline').hidden = true; });
setTimeout(() => { if (!connected) $('offline').hidden = false; }, 5000);

/* ===== 3. 分析するクラス：自分の答えと友達の答えのズレから4つの窓をつくる ===== */

class Analysis {
  constructor(myWords, answers) {
    this.myWords = myWords; // 自分が選んだ言葉のid
    this.answers = answers; // 友達の回答 [{ words, msg }]
  }

  // その言葉を選んだ友達の人数
  count(id) {
    return this.answers.filter((a) => (a.words || []).includes(id)).length;
  }

  // その言葉がどの窓に入るか
  windowOf(id) {
    const me = this.myWords.includes(id);
    const others = this.count(id) > 0;
    if (me && others) return 'open';
    if (others) return 'blind';
    if (me) return 'hidden';
    return 'unknown';
  }

  // 4つの窓に言葉を分ける（選ばれた人数が多い順）
  windows() {
    const result = { open: [], blind: [], hidden: [], unknown: [] };
    WORDS.forEach((w) => result[this.windowOf(w.id)].push(w));
    Object.values(result).forEach((list) => list.sort((a, b) => this.count(b.id) - this.count(a.id)));
    return result;
  }
}

/* ===== 4. 画面の切り替え：#/a/場面のID なら友達の画面、それ以外は自分の画面 ===== */

function route() {
  const m = location.hash.match(/^#\/a\/(.+)$/);
  if (m) showFriend(m[1]);
  else showOwner();
}
window.addEventListener('hashchange', route);

/* ===== 5. 自分の画面 ===== */

let me = {};          // 自分のデータ { words, name, exp }
let scenes = {};      // 自分が作った場面 { 場面のID: { name, owner, ownerName, answers } }
let picked = new Set(); // 今チェックしている言葉
let editing = false;  // 自分の言葉を選び直しているか
let tab = 'all';      // 結果で見ている場面
let current = null;   // 今表示している Analysis
let openId = null;    // ダイアログで開いている言葉
let started = false;

function showOwner() {
  $('owner').hidden = false;
  $('friend').hidden = true;
  if (started) return;
  started = true;
  // 自分のデータと、自分の場面を見張る（変わるたびに描き直す）
  db.ref('users/' + myId).on('value', (s) => { me = s.val() || {}; render(); });
  db.ref('scenes').orderByChild('owner').equalTo(myId).on('value', (s) => { scenes = s.val() || {}; render(); });
}

function render() {
  renderSelf();
  renderScenes();
  renderResult();
  if ($('dialog').open && openId) openWord(openId); // 経験メモが増えたら、開いているダイアログも更新
}

// 1. 自分から見た自分
function renderSelf() {
  const words = me.words || [];
  if (words.length && !editing) {
    $('self').innerHTML = words.map((id) => `<button class="chip on">${wordOf(id).label}</button>`).join('')
      + ' <button onclick="startEdit()">選び直す</button>';
    return;
  }
  if (!editing) { editing = true; picked = new Set(words); }
  $('self').innerHTML = `<div id="selfPicker">${pickerHTML('selfPicker')}</div>
    <button class="primary" onclick="saveSelf()">これで決定</button>`;
}

function startEdit() {
  editing = true;
  picked = new Set(me.words || []);
  renderSelf();
}

function saveSelf() {
  if (!picked.size) return alert('言葉を1つ以上選んでください');
  editing = false;
  db.ref('users/' + myId).update({ words: [...picked] });
}

// 言葉をチェックして選ぶ部品（自分の画面と友達の画面で共通）
function pickerHTML(box) {
  return `<p class="note">${picked.size} / ${MAX} 選択中</p>` + WORDS.map((w) =>
    `<button class="chip ${picked.has(w.id) ? 'on' : ''}" onclick="toggle('${w.id}', '${box}')">${picked.has(w.id) ? '✓ ' : ''}${w.label}</button>`).join('');
}

function toggle(id, box) {
  if (picked.has(id)) picked.delete(id);
  else if (picked.size < MAX) picked.add(id);
  $(box).innerHTML = pickerHTML(box);
}

// 2. 場面とリンク
const linkOf = (id) => location.href.split('#')[0] + '#/a/' + id;
const answersOf = (id) => Object.values(scenes[id]?.answers || {});

function addScene() {
  const name = $('sceneName').value.trim();
  const ownerName = $('ownerName').value.trim();
  if (!name || !ownerName) return alert('場面の名前と、友達に見えるあなたの名前を入れてください');
  db.ref('scenes').push({ name, owner: myId, ownerName, at: Date.now() });
  db.ref('users/' + myId).update({ name: ownerName });
  $('sceneName').value = '';
}

function renderScenes() {
  if (!$('ownerName').value && me.name) $('ownerName').value = me.name;
  $('sceneList').innerHTML = Object.keys(scenes).map((id) => {
    const n = answersOf(id).length;
    return `<li><b>${esc(scenes[id].name)}</b>　${n}人が回答${n < MIN ? `（あと${MIN - n}人で結果が見られます）` : ''}<br>
      <input readonly value="${linkOf(id)}" onclick="this.select()">
      <button onclick="navigator.clipboard.writeText('${linkOf(id)}').then(() => alert('コピーしました'))">コピー</button>
      <a href="${linkOf(id)}" target="_blank">テスト：友達として答える</a></li>`;
  }).join('');
}

// 3. 4つの窓
function renderResult() {
  const ids = Object.keys(scenes);
  if (!(me.words || []).length || !ids.length) {
    $('result').innerHTML = '<p class="note">自分の言葉を選んで、場面のリンクを友達に送ると、ここに結果が出ます。</p>';
    return;
  }
  if (tab !== 'all' && !scenes[tab]) tab = 'all';
  const tabs = ['all', ...ids].map((id) =>
    `<button class="tab ${tab === id ? 'on' : ''}" onclick="tab = '${id}'; renderResult()">${id === 'all' ? 'すべての場面' : esc(scenes[id].name)}</button>`).join('');

  // 2人以上答えた場面の回答だけを使う
  const answers = (tab === 'all' ? ids : [tab]).filter((id) => answersOf(id).length >= MIN).flatMap(answersOf);
  if (answers.length < MIN) {
    $('result').innerHTML = tabs + `<p class="note">🔒 ${MIN}人以上答えると結果が見られます。</p>`;
    return;
  }

  current = new Analysis(me.words, answers);
  const w = current.windows();
  const box = (k) => `<div class="window ${k}"><h3>${WINDOWS[k].name}</h3>${w[k].map((x) => {
    const n = current.count(x.id);
    const exp = Object.keys(me.exp?.[x.id] || {}).length;
    return `<button class="chip" onclick="openWord('${x.id}')">${x.label}${n ? `<span class="num">${n}</span>` : ''}${exp ? ' ✏️' : ''}</button>`;
  }).join('') || '<span class="note">なし</span>'}</div>`;

  $('result').innerHTML = tabs + `
    <p class="note">${answers.length}人の回答と比べています。数字は選んだ人数です。言葉をタップすると、説明と経験メモが開きます。</p>
    <div class="johari">
      <div></div><div class="axis">まわりは気づいている</div><div class="axis">まわりは気づいていない</div>
      <div class="axis">自分は気づいている</div>${box('open')}${box('hidden')}
      <div class="axis">自分は気づいていない</div>${box('blind')}${box('unknown')}
    </div>
    <h3 style="margin-top:16px">届いたひとこと</h3>
    ${answers.filter((a) => a.msg).map((a) => `<p class="msg">💬 ${esc(a.msg)}</p>`).join('') || '<p class="note">まだありません</p>'}`;
}

// 言葉の詳しい説明と経験メモ
function openWord(id) {
  openId = id;
  const w = wordOf(id);
  const win = WINDOWS[current.windowOf(id)];
  const msgs = current.answers.filter((a) => (a.words || []).includes(id) && a.msg);
  const exps = Object.values(me.exp?.[id] || {});
  $('dialogBody').innerHTML = `
    <h2>${w.label}</h2>
    <p><b>${win.name}</b>：${win.desc}</p>
    <p>${w.desc}</p>
    <p>あなた：${me.words.includes(id) ? '選んだ' : '選ばなかった'}　／　友達：${current.answers.length}人中${current.count(id)}人が選んだ</p>
    ${msgs.map((a) => `<p class="msg">💬 ${esc(a.msg)}</p>`).join('')}
    <h3>✏️ ${win.ask.replace('{w}', w.label)}</h3>
    ${exps.map((e) => `<p class="exp">${esc(e.text)}<br><small class="note">${e.date}に記録</small></p>`).join('')}
    <textarea id="expText" placeholder="いつ・どこで・何をしたか"></textarea>
    <button class="primary" onclick="saveExp()">経験を記録する</button>
    <p class="tip"><b>面接・ESで使うなら：</b>${w.tip}</p>`;
  if (!$('dialog').open) $('dialog').showModal();
}

function saveExp() {
  const text = $('expText').value.trim();
  if (!text) return;
  db.ref(`users/${myId}/exp/${openId}`).push({ text, date: new Date().toLocaleDateString('ja-JP') });
}

/* ===== 6. 友達が答える画面 ===== */

let testMode = false; // 自分のリンクを、友達のつもりで試しているか

async function showFriend(sceneId) {
  $('owner').hidden = true;
  $('friend').hidden = false;
  const s = (await db.ref('scenes/' + sceneId).once('value')).val();
  if (!s) {
    $('friend').innerHTML = '<p>リンクが見つかりません。</p>';
    return;
  }
  // 自分のリンクを開いたとき
  if (s.owner === myId && !testMode) {
    $('friend').innerHTML = `<p>これは、あなたが作ったリンクです。「${esc(s.name)}」の友達に送ってください。</p>
      <button onclick="startTest('${sceneId}')">テスト：友達のつもりで答える</button>`;
    return;
  }
  picked = new Set(s.answers?.[myId]?.words || []);
  $('friend').innerHTML = `
    <h2>${esc(s.ownerName)}さんは、${esc(s.name)}では、どんな人？</h2>
    <p class="note">当てはまる言葉を${MAX}つまで選んでください。回答は匿名です。</p>
    <div id="friendPicker">${pickerHTML('friendPicker')}</div>
    <textarea id="msg" placeholder="ひとことメッセージ（任意）"></textarea>
    <button class="primary" onclick="sendAnswer('${sceneId}')">送る</button>`;
}

// このタブだけ、別の人として答える
function startTest(sceneId) {
  testMode = true;
  myId = 'test' + Date.now();
  showFriend(sceneId);
}

function sendAnswer(sceneId) {
  if (!picked.size) return alert('言葉を1つ以上選んでください');
  db.ref(`scenes/${sceneId}/answers/${myId}`)
    .set({ words: [...picked], msg: $('msg').value.trim(), at: Date.now() })
    .then(() => {
      $('friend').innerHTML = testMode
        ? '<h2>✓ 送りました（テスト）</h2><p>このタブを閉じて、自分の画面を見てください。</p>'
        : '<h2>✓ 送りました！ありがとう</h2><p><a href="#/">あなたも自分の他己分析を始める</a></p>';
    });
}

route();
