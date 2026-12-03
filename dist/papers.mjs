const google="https://research.google/pubs/";
const arxiv="https://arxiv.org/abs/";
export const classics=[
 ["Time, Clocks, and the Ordering of Events in a Distributed System","Lamport · 1978","分散システム","同時刻の比較ができない環境で、イベントの因果順序をどう定義するか。","https://lamport.azurewebsites.net/pubs/time-clocks.pdf"],
 ["Attention Is All You Need","Vaswani ほか · 2017","深層学習","自己注意が系列内の関係をどう表すか。式と図を対応させて読む。",arxiv+"1706.03762"],
 ["The Google File System","Ghemawat ほか · 2003","ストレージ","故障を前提に、複製と追記をどう設計するか。",google+"the-google-file-system/"],
 ["MapReduce: Simplified Data Processing on Large Clusters","Dean・Ghemawat · 2004","分散処理","mapとreduceの境界を決めると、並列化と再試行をどこまで実行系に任せられるか。",google+"mapreduce-simplified-data-processing-on-large-clusters/"],
 ["In Search of an Understandable Consensus Algorithm","Ongaro・Ousterhout · 2014","合意形成","Raftのリーダー選出とログ複製を追い、故障時にも何を保証できるか考える。","https://raft.github.io/raft.pdf"],
 ["Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks","Lewis ほか · 2020","検索・生成","検索器と生成器をどう結合したか。Folioの出典付き回答を設計する際の出発点。",arxiv+"2005.11401"],
 ["Bigtable: A Distributed Storage System for Structured Data","Chang ほか · 2006","データベース","行キーの決め方が、分割・走査・アクセスの偏りをどう変えるか。",google+"bigtable-a-distributed-storage-system-for-structured-data/"],
 ["Deep Residual Learning for Image Recognition","He ほか · 2015","深層学習","層に残差を学ばせる考え方を、同じ深さのネットワークの比較から読む。",arxiv+"1512.03385"],
 ["Spanner: Google’s Globally-Distributed Database","Corbett ほか · 2012","トランザクション","時計の不確実性を扱いながら、地域をまたぐ読み書きに順序を付ける方法を読む。",google+"spanner-googles-globally-distributed-database/"],
 ["FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness","Dao ほか · 2022","GPU・アルゴリズム","演算回数だけでは見えないGPUの転送コストを、タイル分割でどう削るか。",arxiv+"2205.14135"],
 ["Datasheets for Datasets","Gebru ほか · 2018","データ品質","データの収集条件と利用限界を記録し、評価結果の読み違いを防ぐための問いを抽出する。",arxiv+"1803.09010"],
 ["The Dataflow Model","Akidau ほか · 2015","ストリーム処理","イベント時刻と処理時刻を分け、遅着したデータをどう集計に反映するか。",google+"the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cost-in-massive-scale-unbounded-out-of-order-data-processing/"],
 ["BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding","Devlin ほか · 2018","言語モデル","双方向文脈を使う事前学習と、個別タスクの微調整を分けて捉える。",arxiv+"1810.04805"],
 ["LoRA: Low-Rank Adaptation of Large Language Models","Hu ほか · 2021","モデル適応","更新行列を低ランクに限定すると、学習・保存コストはどこで減るか。",arxiv+"2106.09685"],
 ["Generative Adversarial Nets","Goodfellow ほか · 2014","生成モデル","生成器と識別器の目的関数を見比べ、学習が安定しにくい理由を考える。",arxiv+"1406.2661"],
];
const thinking = [
 ["As We May Think","Vannevar Bush · 1945","思想","Memexの連想による検索は、記憶と思考をどう補うか。（MIT公開PDF）","https://web.mit.edu/STS.035/www/PDFs/think.pdf"],
 ["Man-Computer Symbiosis","J.C.R. Licklider · 1960","思想","目標や仮説を決める人間と探索・処理を担う機械の役割を考える。","https://groups.csail.mit.edu/medg/people/psz/Licklider.html"],
 ["Augmenting Human Intellect: A Conceptual Framework","Douglas C. Engelbart · 1962","思想","人の知性を拡張するために、道具と仕事の手順をどう設計するか。","https://www.dougengelbart.org/pubs/augment-3906.html"],
 ["Personal Dynamic Media","Alan Kay & Adele Goldberg · 1977","思想","Dynabookは、文章・絵・音を扱うメタメディアとして何を可能にするか。","https://www.vpri.org/pdf/m1977001_dynabook.pdf"],
 ["The Computer for the 21st Century","Mark Weiser · 1991","思想","計算機が日常の環境に溶け込むと、操作や注意はどう変わるか。","https://www.ics.uci.edu/~corps/phaseii/Weiser-Computer21stCentury-SciAm.pdf"],
 ["On Computable Numbers, with an Application to the Entscheidungsproblem","Alan M. Turing · 1936","原理","万能機械を通して「計算できる」とは何かを考える。","https://www.cs.virginia.edu/~robins/Turing_Paper_1936.pdf"],
 ["First Draft of a Report on the EDVAC","John von Neumann · 1945","原理","記憶装置に置いた命令を物理機械が実行する過程を追う。","https://web.mit.edu/STS.035/www/PDFs/edvac.pdf"],
 ["A Mathematical Theory of Communication","Claude E. Shannon · 1948","原理","情報源の不確かさと通信路の雑音をどう定量化するか。","https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf"],
 ["No Silver Bullet — Essence and Accidents of Software Engineering","Frederick P. Brooks Jr. · 1986","原理","ソフトウェアの本質的な複雑さと、実装手段が生む複雑さを区別する。","https://worrydream.com/refs/Brooks_1986_-_No_Silver_Bullet.pdf"],
 ["The Architecture of Complexity","Herbert A. Simon · 1962","システム思考","階層構造と緩やかな結合が複雑なシステムの成り立ちをどう説明するか。","https://www2.econ.iastate.edu/tesfatsi/ArchitectureOfComplexity.HSimon1962.pdf"],
 ["Leverage Points: Places to Intervene in a System","Donella H. Meadows · 1999","システム思考","12の介入点を比較し、全体の挙動を変える場所を見つける。","https://donellameadows.org/archives/leverage-points-places-to-intervene-in-a-system/"],
 ["How Do Committees Invent?","Melvin E. Conway · 1968","システム思考","組織のコミュニケーション構造が設計にどう現れるか。","https://www.melconway.com/Home/Committees_Paper.html"],
 ["End-to-End Arguments in System Design","J.H. Saltzer, D.P. Reed & D.D. Clark · 1984","システム思考","分散システムで機能を置く層を、端点でしか確認できない性質から選ぶ。","https://web.mit.edu/Saltzer/www/publications/endtoend/endtoend.pdf"],
 ["The TRON Project","Ken Sakamura · 1987","社会実装","オープンアーキテクチャと人間中心の標準化を社会に実装する過程を考える。（※IEEE Xploreは要閲覧権の場合あり・URL編集可）","https://ieeexplore.ieee.org/document/4075498"],
 ["Architectural Styles and the Design of Network-based Software Architectures","Roy T. Fielding · 2000","社会実装","RESTの各制約が、Webのスケーラビリティにどう結び付くか。","https://ics.uci.edu/~fielding/pubs/dissertation/top.htm"],
 ["Jim Gray on eScience: A Transformed Scientific Method","Jim Gray · 2009","社会実装","センサーと大規模データによって科学の方法がどう変わるか。","https://www.microsoft.com/en-us/research/publication/fourth-paradigm-data-intensive-scientific-discovery/"],
];
export const courses = {
  thinking: {label:"思考の仕方コース", papers:thinking},
  systems: {label:"AI・分散基盤コース", papers:classics},
};
export function readingProgress(course, read) {
  const papers = courses[course].papers;
  const index = papers.findIndex(paper => !read.includes(paper[4]));
  return {paper:papers[index], position:index < 0 ? papers.length : index+1, total:papers.length};
}
export const paperUrlKey = originalUrl => "folio:paper-url:" + originalUrl;
function safeHttpUrl(input) {
  const url = new URL(input.trim());
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) {
    throw Error("http または https のURLを入力してください。");
  }
  return url.href;
}
export function resolvePaperUrl(originalUrl, storage = typeof localStorage !== "undefined" ? localStorage : null) {
  if (!storage) return originalUrl;
  try {
    const saved = storage.getItem(paperUrlKey(originalUrl));
    if (saved) return safeHttpUrl(saved);
  } catch {}
  return originalUrl;
}
export function setPaperUrlOverride(originalUrl, nextUrl, storage = typeof localStorage !== "undefined" ? localStorage : null) {
  const trimmed = String(nextUrl ?? "").trim();
  if (!trimmed) {
    storage?.removeItem(paperUrlKey(originalUrl));
    return originalUrl;
  }
  const validated = safeHttpUrl(trimmed);
  storage?.setItem(paperUrlKey(originalUrl), validated);
  return validated;
}
