var articleInfo = {},
    lines, // for index.html to list
    MULTI_SEP = '▄';

function w() { for (var i in arguments) document.write(arguments[i]) }

function endOfArticle(id, moreLnks, buf) {
  var info = articleInfo[id], invalidID = !info || info.invalidID;
  if (!info) throw `endOfArticle(id:'${id}'): invalid id.`;
  var returnLnk;
  if (info.returnToGoodTeachings) returnLnk = '<a href="善知識.html">返回《善知識》目錄</a>';
  else                            returnLnk =  '<a href="index.html">返回《個人文集》目錄</a>';
  if (!returnLnk) returnLnk = '<a href="../index.html">返回主頁</a>';
  else returnLnk += '　　<a href="../index.html">返回主頁</a>';
  if (moreLnks) returnLnk = moreLnks + '　　' + returnLnk;
  var c = `
<div class="noprint">
<p>${returnLnk}</p><hr>
<div align=center class="copyright"></div>
</div>
<div class="forprint" style="text-align:center"><hr>
https://metaprgmr.github.io/BuddhismStudy/a.html?id=${id}${invalidID?' *':''}
</div>`;
  buf ? buf.w(c) : w(c);
}

function listArticles() {
  var artIDs = Object.keys(articleInfo);
  artIDs.sort();
  var buf = new Buffer();
  buf.w('<center><table>');
  for (var i in artIDs) {
    var ainfo = articleInfo[artIDs[i]], id = ainfo.id;
    if ((id.indexOf('0921') == 2) ||
        (id.indexOf('1106') == 2))
      if (id[1] == 6 && !SEMOY) continue;
    if (id.length == 6) id = id.substr(0,2) + '-' + id.substr(2,2) + '-' + id.substr(4);
    buf.w(`<tr><td>${id}</td><td width="20px"></td><td><a href="${ainfo.uri}">${ainfo.title}</a></td></tr>`);
  }
  return buf.w('</table></center>');
}

(() => {
  var jklb = 'JK-Learn-Buddhism-';
  lines = `
240530|${jklb}認識佛教筆記.html|《認識佛教》筆記${MULTI_SEP}240608|${jklb}Review-Qs.html|等
250328|WLSJs_various.html|《無量壽經》諸版對照
260220|彌陀要解精要.html|《彌陀要解》精要
261221|淨修捷要報恩談精要.html|《淨修捷要報恩談》精要
261219|淨業三福講記精要.html|《淨業三福講記》精要
260205|YG333-synopsis.html|《印光文鈔菁華錄》梗概
250828|地藏菩薩大智開示
260527|一實境界
250801|《宗鏡錄》摘要
251007|圓音講義
251013|大慧總問
260123|DZJ-synopsis.html|《地藏菩薩本願經》梗概
250509|CAUSE-AND-EFFECT.html|《因果》
261117|三細六粗
261229|一心二門三大
#######
260519|勸學佛
260107|百過歌
260111|佛子根
251107|念佛节奏.html|念佛节奏計算器
250515|廿字加卅字
250917|發露懺悔
260210|念佛訣竅
260526|海賢老和尚語錄
261125|定弘法師淨修開示
261128|二十五位菩薩
261212|修行的原理與操作
261228|無題_兀騰寂蕩.html|無題
#######
260730|觀音娘娘頌
240531|《無量壽經》三聖之考究
250821|經或會集本.html|夏蓮居會集本是佛經嗎？
260813|陳曉旭事件解讀
260914|淨空法師永遠活在人間
261118|聽懂淨空法師的說話
250321|與時俱進的提婆達多
230516|略言不言而喻之事
250802|圍棋與人生.html|棋道•人道•佛道
261119|誠實是最佳策略
261108|問師
261230|謝謝你.html|謝謝你！
#######
240210|對自己好一點
260209|Vimalakirti-Tang-Poems.html|維摩詰唐詩選
230517|論飯桶，兼論素食.html|論素食
241113|浪費時間
241114|人之將死
250527|一即一切
240605|毛虫
250630|凡夫苦
260525|托福進修學校
260629|小乘大乘
xxxxxxxxxxxxxxxx
250530|淨界法師.html|【善知識】淨界法師
250629|北川致遠書社.html|【善知識】北川致遠書社
260609|甘台榮居士.html|【善知識】甘台榮居士
260625|南懷瑾老師.html|【善知識】南懷瑾老師
260713|智慧的密码.html|【善知識】智慧的密码
xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
231111|DuBist.html|Du Bist Was Du Isst
231222|養生乎.html|養生，乎？
250603|素質
250625|淨空法師是對的
250916|十句
260221|一念相應一念佛.html|【善知識】「一念相應一念佛」
260524|有感
260613|構思
260628|打坐歌
260719|拜佛與三觀
260921|世界佛教教皇.html|世界佛教教皇&nbsp;◃
261106|著境即魔分別無定.html|著境即魔，分別無定&nbsp;◃
szs|善知識
`.trim().split('\n');

  var hidden = false;
  for (var i=0; i<lines.length; ++i) {
    var ln = lines[i].trim();
    if (ln.startsWith('xxxx')) hidden = true;
    if (ln[0] != '2' && !ln.startsWith('szs')) continue;
    var row = ln.split(MULTI_SEP);
    for (var j=0; j<row.length; ++j) {
      ln = row[j].split('|');
      var id = ln[0], obj = articleInfo[id];
      if (obj) throw `Duplicate article ID: ${id}`;
      if (ln.length > 2)
        articleInfo[id] = obj = { id, hidden, uri:ln[1], title:ln[2] };
      else
        articleInfo[id] = obj = { id, hidden, uri:ln[1]+'.html', title:ln[1] };
      obj.returnToGoodTeachings = obj.title && obj.title.startsWith('【善知識】');
    }
  }
})();
