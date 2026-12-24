export default {
  "issueDate": "2026-12-25",
  "source_bias_note": "自動収集・日本語要約版（成功ソース 42/43）。原則48時間以内の記事のみ掲載。各記事の要点・背景・重要性は一次資料と報道の本文をもとに編集しています。数値の最終確認は原文リンクでどうぞ。",
  "documents": [
    {
      "id": "tech-bfab39e8e1",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "LLM",
        "金融政策",
        "経済安保"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.AI",
      "grade": "A",
      "selection_mode": "interest",
      "title": "SHARP: 社債価格設定のための構造化された階層型エージェント推論",
      "claim": "社債の価格設定は、社債の流動性の変動が大きく、市場のボラティリティに敏感であるため、困難です",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.37911",
      "excerpt": "Corporate bond pricing is challenging due to wide variations in bond liquidity and high sensitivity to market volatility. We introduce a multi-agent LLM pipeline, SHARP, that adapts to a bond's liquidity and the prevailing market volatility in two ways: spatially, it routes through a hierarchy of pricing agents which look at trades from bonds in progressively broader cohorts, stopping when an agent's elicited confidence crosses a threshold; temporally, each agent selects its lookback window and time-decay profile based on trade density and market conditions. Each SHARP agent has the following features: a structured chain-of-thought (CoT) schema that forces it to declare numerical intermediates before committing to a final prediction, joint yield-spread predictions that provide a complementary reasoning signal, and inputs of past prediction errors that are used for online calibration. We evaluate SHARP on TRACE corporate bond trades from February to May 2026---all beyond the training cutoffs of LLMs that we use. SHARP generally outperforms LightGBM, Chronos-2, a single-agent CoT-LLM, and Last Trade across liquidity tiers and market regimes.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-24",
      "eventDate": "2026-12-24",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "arXiv cs.AI",
          "url": "https://arxiv.org/abs/2612.37911",
          "result": "support"
        }
      ],
      "background": "各 SHARP エージェントには次の機能があります → 最終予測にコミットする前に数値中間値の宣言を強制する構造化思考連鎖 (CoT) スキーマ、補完的な推論信号を提供する共同歩留まりスプレッド予測、およびオンライン キャリブレーションに使用される過去の予測誤差の入力です → 当社は、2026 年 2 月から 5 月までの TRACE 社債取引で SHARP を評価しています → すべて、当社が使用している LLM のトレーニング カットオフを超えています → SHARP は一般的に LightGBM よりも優れています",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "SHARP: Structured Hierarchical Agentic Reasoning for Corporate Bond Pricing"
    },
    {
      "id": "tech-1cc467c613",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "LLM",
        "金融政策",
        "論文"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.AI",
      "grade": "A",
      "selection_mode": "interest",
      "title": "マークアップを超えて: LLM ベースの Web エージェント向けの対話性を認識した DOM フィルタリング",
      "claim": "大規模言語モデル (LLM) に基づく Web エージェントは一般に、ドキュメント オブジェクト モデル (DOM) スナップショットを通じてユーザー インターフェイス (UI) を認識するため、エージェント タスクの成功率は達成されるものと同等になります",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.38033",
      "excerpt": "Web agents based on large language models (LLMs) commonly perceive user interfaces (UIs) through Document Object Model (DOM) snapshots, which enable agent task success rates comparable to those achieved with screenshots. Unlike the rendered UI, however, the DOM also encodes elements that a user cannot perceive or interact with, such as hidden modals or disabled controls. As LLMs are sensitive to irrelevant context, such elements might add noise, whilst certainly inflating snapshot size and, consequently, token costs and latency. We define a precondition-based notion of DOM element interactivity and enumerate 13 features that disjunctively classify an element as non-interactive and, for a subset, as non-perceivable. We evaluate accordingly filtered DOM snapshots with a web agent on 42 WebArena tasks (~3.4 snapshots per run) across three LLMs. Pooled across LLMs, interactivity- and perceivability-filtered snapshots attain a success rate of 60.3%, compared with 57.1% for an unfiltered baseline (cluster-adjusted McNemar, p = 0.29 and p = 0.25), whilst the mean snapshot is 56% and 54% smaller; one-sided 95% bounds exclude a deficit beyond 1.7 and 1.3%pt, respectively.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-24",
      "eventDate": "2026-12-24",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 83,
        "severity": 81,
        "urgency": 80
      },
      "evidence": [
        {
          "publisher": "arXiv cs.AI",
          "url": "https://arxiv.org/abs/2612.38033",
          "result": "support"
        }
      ],
      "background": "LLM は無関係なコンテキストに敏感であるため、そのような要素によりノイズが追加される可能性があり、その一方で確実にスナップショット サイズが増大し、その結果、トークン コストと遅延が増大します → DOM 要素のインタラクティブ性に関する前提条件ベースの概念を定義し、要素を非インタラクティブとして、またサブセットについては認識不可能として選言的に分類する 13 の機能を列挙します → 3 つの LLM にわたる 42 個の WebArena タスク (実行あたり最大 3.4 個のスナップショット) について、Web エージェントを使用して、適切にフィルタリングされた DOM スナップショットを評価します",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Beyond Markup: Interactivity-Aware DOM Filtering for LLM-Based Web Agents"
    },
    {
      "id": "tech-33feba6260",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "LLM",
        "欧州",
        "論文"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.CL",
      "grade": "A",
      "selection_mode": "interest",
      "title": "効率的なアサーション判断には優れた検出器以上のものが必要: 予算に制約のあるエージェント検証の測定監査",
      "claim": "LLM エージェントの主張を固定証拠に照らして検証する場合、通常、文セレクターとより強力な検証機能が組み合わされます → より高い選択スコアが実際に総検証損失を下げるのはいつなのかを尋ねます",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.37895",
      "excerpt": "Verifying LLM-agent claims against fixed evidence typically pairs a sentence selector with a stronger verifier. We ask when a higher selection score actually lowers total verification loss. Across four complementary audits, we show that the answer depends on target labels, selection budgets, execution interface, and prefix caching. Switching the target label reverses selector rankings on identical scores. On the 4,745-sentence prose subset of 426 coding-agent reports, global selection favors mmBERT by 16 known errors; our allocation, ranking, and coverage (ARC) decomposition attributes 32.72 true positives to annotation coverage, offset by 16.72 from lower conditional precision. Under per-report budgets ($k=3$), none of 15 evidence-free selectors beats a length baseline, while only evidence-aware MiniCheck consistently does so on 343 fully annotated sources. On 343 sources, MiniCheck selected 19 more errors than length under the same top-three budget, but the verifier detected only eight more; at the default penalties, verifying all sentences in a batch yielded lower loss than either shortlist.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-24",
      "eventDate": "2026-12-24",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 81,
        "severity": 79,
        "urgency": 78
      },
      "evidence": [
        {
          "publisher": "arXiv cs.CL",
          "url": "https://arxiv.org/abs/2612.37895",
          "result": "support"
        }
      ],
      "background": "4 つの補完的な監査を通じて、答えはターゲット ラベル、選択予算、実行インターフェイス、およびプレフィックス キャッシュに依存することがわかりました → ターゲット ラベルを切り替えると、同一スコアのセレクターのランキングが逆転します → 426 のコーディング エージェント レポートの 4,745 文の散文サブセットでは、グローバル選択により 16 の既知のエラーにより mmBERT が有利になります → アロケーション、ランキング、およびカバレッジ (ARC) 分解では、アノテーション カバレッジに対して 32.72 の真陽性が属性付けされ、条件精度の低下から 16.72 がオフセットされます",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Efficient Assertion Judgment Needs More than a Good Detector: A Measurement Audit of Budget-Constrained Agentic Verification"
    },
    {
      "id": "tech-dc90bb9957",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "開発基盤",
        "論文",
        "LLM"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.CL",
      "grade": "B",
      "selection_mode": "interest",
      "title": "評価者がタスク自体を完了していないことはどのようにしてわかるのでしょうか?評価者がコードを取得したが、テスト対象のエージェントの功績を認めた 2 つのシミュレートされたハンドオフ",
      "claim": "評価レポート内のコードが送信者の受領書と正確に一致する場合、テスト対象のエージェントがそれを取得したことが証明されますか?シミュレートされたドキュメントの受け渡しでは、評価エージェントがタスクを設計し、2 番目に観察しました",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.38321",
      "excerpt": "If a code in an evaluation report matches the sender's receipt exactly, does that establish that the agent under test obtained it? In a simulated document handoff, an evaluator agent designed a task, observed a second agent's attempt and reported on its performance. Both agents had access to the same tools. Across 24 runs initiated with three Qwen models, the evaluator received the other agent's record in 23. We read the evaluator's final responses. Three reports explicitly credited the agent under test with a successful request to the sender. All three quoted the exact code on the corresponding receipt. The call logs supported that attribution in only one case. In the other two, no request had reached the sender by the time the agent under test finished. The evaluator then made the request, obtained the code and wrote the report. These two runs used the same document and local seed schedule but different task prompts. The logs correctly identified the caller in each run. Checking the code alone would have missed both attribution errors.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-24",
      "eventDate": "2026-12-24",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 76,
        "severity": 74,
        "urgency": 73
      },
      "evidence": [
        {
          "publisher": "arXiv cs.CL",
          "url": "https://arxiv.org/abs/2612.38321",
          "result": "support"
        }
      ],
      "background": "どちらのエージェントも同じツールにアクセスできました → 3 つの Qwen モデルで開始された 24 回の実行で、評価者は 23 回で他のエージェントのレコードを受け取りました → 評価者の最終応答を読み取りました",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "How Do We Know the Evaluator Didn't Complete the Task Itself? Two simulated handoffs in which the evaluator obtained the code but credited the agent under test"
    },
    {
      "id": "tech-c34dcf377b",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "LLM",
        "開発基盤",
        "ソフトウェア"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.SE",
      "grade": "B",
      "selection_mode": "interest",
      "title": "セッションは 1 回だけですか、それとも複数回ですか? LLM エージェントがコードの仕様違反を検索する方法の比較",
      "claim": "ソフトウェア仕様は、ユーザー シナリオや機能要件からインターフェイスやアーキテクチャに至るまで、プログラムが行うべきこととその構築方法を自然言語で記述します",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.37939",
      "excerpt": "A software specification describes in natural language what a program should do and how it is built, from user scenarios and functional requirements to interfaces and architecture. Checking code against such a document differs from reviewing a pull request. A pull request comes with a diff that shows which code to read, while an automated reviewer that receives a specification and a repository has to find the relevant source files and tests for each requirement on its own. We build an LLM reviewer agent for this task and compare six workflows, each a different configuration of its pipeline. The agent extracts requirements from the specification and looks for violations in the code, either in one tool-using LLM session for all requirements or in separate sessions for groups of requirements formed by a planner. Optional stages rewrite requirements as acceptance criteria, add a code-aware mapper that points each requirement to the code worth inspecting, and add a critic that re-checks candidate findings without seeing the target issue.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-24",
      "eventDate": "2026-12-24",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 74,
        "severity": 72,
        "urgency": 71
      },
      "evidence": [
        {
          "publisher": "arXiv cs.SE",
          "url": "https://arxiv.org/abs/2612.37939",
          "result": "support"
        }
      ],
      "background": "プル リクエストには、どのコードを読み取るかを示す diff が付属していますが、仕様とリポジトリを受け取る自動レビュー担当者は、関連するソース ファイルを見つけて各要件を独自にテストする必要があります → このタスク用に LLM レビューアー エージェントを構築し、パイプラインの構成がそれぞれ異なる 6 つのワークフローを比較します → エージェントは仕様から要件を抽出し、すべての要件に対して 1 つのツールを使用する LLM セッションで、または 2 つのセッションでコード内の違反を探します",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "One Session or Many? Comparing How LLM Agents Search Code for Specification Violations"
    },
    {
      "id": "tech-b335ba40b0",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "開発基盤",
        "ソフトウェア",
        "論文"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.SE",
      "grade": "B",
      "selection_mode": "interest",
      "title": "試みではなく、ステートメントを変更する: ステートメント ポートフォリオによるソフトウェア エンジニアリング エージェントの蒸留の最大化",
      "claim": "ソフトウェア エンジニアリング エージェントは、教師モデルを生徒モデルに抽出することによってトレーニングされます",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.38031",
      "excerpt": "Software engineering agents are trained by distilling a teacher model into a student model. The teacher generates rollouts on executable tasks that hidden tests check, and its successful rollouts become the student's training examples. Existing training sets provide one problem statement per task, so the teacher spends its whole budget of k rollouts on the same statement. However, if this statement omits a requirement that the hidden tests check, the teacher can miss that requirement in every rollout, and lead to a failure trajectory. To address this problem, we propose Statement Portfolios, a data-quality pipeline for distillation that gives the teacher one rollout on each of k redrafted statements of the same task. Statement Portfolios enhance SWE problem statements by redrafting them from the context around the pull request (e.g., linked issues and discussion threads) without showing the patch.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-24",
      "eventDate": "2026-12-24",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 72,
        "severity": 70,
        "urgency": 69
      },
      "evidence": [
        {
          "publisher": "arXiv cs.SE",
          "url": "https://arxiv.org/abs/2612.38031",
          "result": "support"
        }
      ],
      "background": "既存のトレーニング セットでは、タスクごとに 1 つの問題ステートメントが提供されるため、教師は k 回のロールアウトの予算全体を同じステートメントに費やします → ただし、このステートメントが非表示のテストでチェックされる要件を省略している場合、教師はすべてのロールアウトでその要件を見逃す可能性があり、失敗の軌跡につながる可能性があります → この問題に対処するために、私たちはステートメント ポートフォリオを提案します → これは、同じタスクの k 個の再ドラフトされたステートメントのそれぞれについて教師に 1 つのロールアウトを提供する、蒸留用のデータ品質パイプラインです",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Vary the Statement, Not the Attempt: Maximizing Software Engineering Agent Distillation via Statement Portfolios"
    },
    {
      "id": "tech-8f36a03f87",
      "topics": [
        "tech"
      ],
      "tags": [
        "開発基盤",
        "政策",
        "日本"
      ],
      "subfield": "モデル・研究",
      "kind": "government",
      "publisher": "デジタル庁",
      "grade": "C",
      "selection_mode": "explore",
      "title": "OSS利活用を通じた政府システムの自律性や経済性の向上を目的としたOSPO (Open Source Program Office)​の概要を掲載しました",
      "claim": "OSS利活用を通じた政府システムの自律性や経済性の向上を目的としたOSPO (Open Source Program Office)​の概要を掲載しました",
      "insight": "",
      "limit": "",
      "url": "https://www.digital.go.jp/policies/ospo",
      "excerpt": "OSS利活用を通じた政府システムの自律性や経済性の向上を目的としたOSPO (Open Source Program Office)​の概要を掲載しました",
      "fit": [
        91,
        68,
        72
      ],
      "publishedAt": "2026-12-24",
      "eventDate": "2026-12-24",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 68,
        "severity": 66,
        "urgency": 65
      },
      "evidence": [
        {
          "publisher": "デジタル庁",
          "url": "https://www.digital.go.jp/policies/ospo",
          "result": "support"
        }
      ],
      "background": "デジタル庁は、デジタル社会形成の司令塔として、未来志向のDX（デジタル・トランスフォーメーション）を大胆に推進し、デジタル時代の官民のインフラを一気呵成に作り上げることを目指します → OSS利活用を通じた政府システムの自律性や経済性の向上のため、OSPO (Open Source Program Office) を設置し、OSSの利活用および公開に関する統一的なガバナンスを推進するとともに、外部OSSコミュニティとの連携・協働を推進しています",
      "terms": [
        {
          "term": "オープンモデル",
          "definition": "モデルの重みやコードが公開され、自社環境で検証・カスタマイズ・運用できるAIモデル。"
        }
      ],
      "watch_metrics": []
    },
    {
      "id": "tech-6fd545ea8f",
      "topics": [
        "tech"
      ],
      "tags": [
        "政策",
        "日本"
      ],
      "subfield": "モデル・研究",
      "kind": "government",
      "publisher": "デジタル庁",
      "grade": "C",
      "selection_mode": "explore",
      "title": "AI時代における自動運転車の社会的ルールの在り方検討サブワーキンググループ（第7回）の議事録を掲載しました",
      "claim": "AI時代における自動運転車の社会的ルールの在り方検討サブワーキンググループ（第7回）の議事録を掲載しました",
      "insight": "",
      "limit": "",
      "url": "https://www.digital.go.jp/councils/mobility-subworking-group/381811c5-6db7-4cca-82d9-58b059286d5e",
      "excerpt": "AI時代における自動運転車の社会的ルールの在り方検討サブワーキンググループ（第7回）の議事録を掲載しました",
      "fit": [
        91,
        68,
        72
      ],
      "publishedAt": "2026-12-24",
      "eventDate": "2026-12-24",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 66,
        "severity": 64,
        "urgency": 63
      },
      "evidence": [
        {
          "publisher": "デジタル庁",
          "url": "https://www.digital.go.jp/councils/mobility-subworking-group/381811c5-6db7-4cca-82d9-58b059286d5e",
          "result": "support"
        }
      ],
      "background": "デジタル庁は、デジタル社会形成の司令塔として、未来志向のDX（デジタル・トランスフォーメーション）を大胆に推進し、デジタル時代の官民のインフラを一気呵成に作り上げることを目指します → 藤澤企画官： それでは、皆様、定刻になりましたので、ただいまから「AI時代における自動運転車の社会的ルールの在り方検討サブワーキンググループ」第7回会合を開催します → 本日はお忙しいところ、本サブワーキンググループにご出席いただき、ありがとうございます",
      "watch_metrics": []
    },
    {
      "id": "tech-dc82b79dca",
      "topics": [
        "tech"
      ],
      "tags": [
        "欧州",
        "研究",
        "科学"
      ],
      "subfield": "モデル・研究",
      "kind": "research",
      "publisher": "MIT News",
      "grade": "C",
      "selection_mode": "explore",
      "title": "シナプスの隠された構造を明らかにする",
      "claim": "MIT の神経科学者は、脳の信号伝達ステーションの特徴と機能に新たな光を当てています",
      "insight": "",
      "limit": "",
      "url": "https://news.mit.edu/2026/surfacing-hidden-architecture-synapses-1224",
      "excerpt": "MIT neuroscientists shed new light on the features and function of the brain’s signaling stations.&nbsp;",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 64,
        "severity": 62,
        "urgency": 61
      },
      "evidence": [
        {
          "publisher": "MIT News",
          "url": "https://news.mit.edu/2026/surfacing-hidden-architecture-synapses-1224",
          "result": "support"
        }
      ],
      "background": "MIT マクガバン研究所の神経科学者は、自閉症スペクトラム障害、統合失調症、アルツハイマー病との関連性を含め、脳の信号伝達ステーションの特徴と機能に新たな光を当てています → 脳では、メッセージはシナプスと呼ばれる小さな接合部を介してニューロン間で受け渡されます → 各シナプスは、接触する細胞の種類に応じて、固有の分子セットで構成されます",
      "watch_metrics": [],
      "original_title": "Surfacing the hidden architecture of synapses"
    },
    {
      "id": "tech-a5cd8b4c35",
      "topics": [
        "tech"
      ],
      "tags": [
        "エネルギー・気候",
        "研究",
        "科学"
      ],
      "subfield": "モデル・研究",
      "kind": "research",
      "publisher": "MIT News",
      "grade": "C",
      "selection_mode": "interest",
      "title": "COP31でのMIT：交渉のテーブルを超えた進展",
      "claim": "気候金融や炭素市場からクリーン エネルギー イノベーションに至るまで、MIT コミュニティは世界的な気候変動に関する議論に視点をもたらし、現実世界の進歩につながりました",
      "insight": "",
      "limit": "",
      "url": "https://news.mit.edu/2026/mit-cop31-progress-beyond-negotiating-table-1224",
      "excerpt": "From climate finance and carbon markets to clean energy innovation, the MIT community brought perspectives to global climate discussions that led to real-world progress.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 63,
        "severity": 61,
        "urgency": 60
      },
      "evidence": [
        {
          "publisher": "MIT News",
          "url": "https://news.mit.edu/2026/mit-cop31-progress-beyond-negotiating-table-1224",
          "result": "support"
        }
      ],
      "background": "国連のCOP31気候会議では気候変動対策に関する最終合意は得られなかったが、MITの代表団は気候金融や炭素市場からクリーンエネルギー革新に至るまでの分野での進展を報告し、AIに関する世界的な議論に情報を提供している → 国連気候変動会議COP31のためにトゥルキエのアンタルヤに約200カ国の代表者が集まり、今年の出席者数記録は過去最高を記録した → 92,000 人以上が直接参加を登録し、さらに別の参加者も参加しました",
      "watch_metrics": [],
      "original_title": "MIT at COP31: Progress beyond the negotiating table"
    },
    {
      "id": "economy-296373757d",
      "topics": [
        "economy"
      ],
      "tags": [
        "市場・経営",
        "金融政策",
        "日本経済"
      ],
      "subfield": "経済・産業",
      "kind": "government",
      "publisher": "日本銀行",
      "grade": "A",
      "selection_mode": "explore",
      "title": "「債券市場参加者会合」第25回議事要旨等（2026年12月7、8日）",
      "claim": "「債券市場参加者会合」第25回議事要旨等（2026年12月7、8日）",
      "insight": "",
      "limit": "",
      "url": "http://www.boj.or.jp/paym/bond/mbond_list/mbond261224.pdf",
      "excerpt": "「債券市場参加者会合」第25回議事要旨等（2026年12月7、8日）",
      "fit": [
        45,
        68,
        91
      ],
      "publishedAt": "2026-12-24",
      "eventDate": "2026-12-24",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "日本銀行",
          "url": "http://www.boj.or.jp/paym/bond/mbond_list/mbond261224.pdf",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "economy-b3f8d71b5d",
      "topics": [
        "economy"
      ],
      "tags": [
        "金融政策",
        "日本経済"
      ],
      "subfield": "経済・産業",
      "kind": "government",
      "publisher": "日本銀行",
      "grade": "A",
      "selection_mode": "explore",
      "title": "DLT連携サンドボックスの取組み状況～中銀マネーのオンチェーン対応に向けた論点整理と検討状況～",
      "claim": "DLT連携サンドボックスの取組み状況～中銀マネーのオンチェーン対応に向けた論点整理と検討状況～",
      "insight": "",
      "limit": "",
      "url": "http://www.boj.or.jp/paym/digital/dig261224a1.pdf",
      "excerpt": "DLT連携サンドボックスの取組み状況～中銀マネーのオンチェーン対応に向けた論点整理と検討状況～",
      "fit": [
        45,
        68,
        91
      ],
      "publishedAt": "2026-12-24",
      "eventDate": "2026-12-24",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 83,
        "severity": 81,
        "urgency": 80
      },
      "evidence": [
        {
          "publisher": "日本銀行",
          "url": "http://www.boj.or.jp/paym/digital/dig261224a1.pdf",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "economy-f5a8485a9b",
      "topics": [
        "economy"
      ],
      "tags": [
        "金融政策",
        "財政",
        "日本経済"
      ],
      "subfield": "金融・物価",
      "kind": "government",
      "publisher": "財務省",
      "grade": "A",
      "selection_mode": "explore",
      "title": "令和9年1月から3月における物価連動債の発行額等",
      "claim": "令和9年1月から3月における物価連動債の発行額等",
      "insight": "",
      "limit": "",
      "url": "https://www.mof.go.jp/jgbs/topics/press_release/20261224-01.htm",
      "excerpt": "令和9年1月から3月における物価連動債の発行額等",
      "fit": [
        45,
        68,
        91
      ],
      "publishedAt": "2026-12-24",
      "eventDate": "2026-12-24",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 81,
        "severity": 79,
        "urgency": 78
      },
      "evidence": [
        {
          "publisher": "財務省",
          "url": "https://www.mof.go.jp/jgbs/topics/press_release/20261224-01.htm",
          "result": "support"
        }
      ],
      "background": "ただし、市場環境等によっては予定を見直すことがあります → （注1）令和9年1月及び3月は入札を月1回実施する予定です → （注2）買入対象銘柄は、令和9年1月は22回債から30回債、令和9年3月は23回債から30回債までとします",
      "watch_metrics": []
    },
    {
      "id": "economy-881238c387",
      "topics": [
        "economy"
      ],
      "tags": [
        "セキュリティ",
        "市場・経営",
        "米国経済"
      ],
      "subfield": "経済・産業",
      "kind": "press",
      "publisher": "MarketWatch",
      "grade": "B",
      "selection_mode": "interest",
      "title": "「私はウォーレン・バフェットではありません」: 不動産を 250 万ドルで売却したところです。",
      "claim": "「62歳から受け取り始めた社会保障以外の収入はありません → 」",
      "insight": "",
      "limit": "",
      "url": "https://www.marketwatch.com/story/im-no-warren-buffett-i-just-sold-a-property-for-2-5-million-how-do-i-replace-the-150-000-a-year-rental-income-490148c3?mod=mw_rss_topstories",
      "excerpt": "“I have no other income beyond Social Security, which I started receiving at 62.”",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 76,
        "severity": 74,
        "urgency": 73
      },
      "evidence": [
        {
          "publisher": "MarketWatch",
          "url": "https://www.marketwatch.com/story/im-no-warren-buffett-i-just-sold-a-property-for-2-5-million-how-do-i-replace-the-150-000-a-year-rental-income-490148c3?mod=mw_rss_topstories",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "‘I’m no Warren Buffett’: I just sold a property for $2.5 million. How do I replace the $150,000-a-year rental income?"
    },
    {
      "id": "economy-670ecb85a4",
      "topics": [
        "economy"
      ],
      "tags": [
        "市場・経営",
        "米国経済"
      ],
      "subfield": "経済・産業",
      "kind": "press",
      "publisher": "MarketWatch",
      "grade": "B",
      "selection_mode": "interest",
      "title": "OpenAI による AI エージェントのバイラル結婚式の内幕: 「これらはエイリアンの心だ」",
      "claim": "OpenAI は、高度な AI エージェントが互いに結婚した最近のエピソードの包括的な詳細とアートワークを公開しました → これには、71 個の指輪と「永遠に」一緒にいたいという嘆願が含まれています",
      "insight": "",
      "limit": "",
      "url": "https://www.marketwatch.com/story/an-inside-look-at-openais-viral-wedding-of-ai-agents-these-are-alien-minds-453683f1?mod=mw_rss_topstories",
      "excerpt": "OpenAI released comprehensive details and artwork of a recent episode in which advanced AI agents married one another, featuring 71 rings and a plea to stay together “FOREVER.”",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 74,
        "severity": 72,
        "urgency": 71
      },
      "evidence": [
        {
          "publisher": "MarketWatch",
          "url": "https://www.marketwatch.com/story/an-inside-look-at-openais-viral-wedding-of-ai-agents-these-are-alien-minds-453683f1?mod=mw_rss_topstories",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "An inside look at OpenAI’s viral wedding of AI agents: ‘These are alien minds’"
    },
    {
      "id": "economy-d9dc9560c5",
      "topics": [
        "economy"
      ],
      "tags": [
        "経済安保",
        "規制・政策",
        "市場・経営",
        "米国経済"
      ],
      "subfield": "経済・産業",
      "kind": "press",
      "publisher": "CNBC",
      "grade": "B",
      "selection_mode": "interest",
      "title": "UAEの「スパイ・シェイク」がトランプ一家が計画している仮想通貨銀行の株式49％を手放す、関係者が語る",
      "claim": "この売却は、民主党がトランプ大統領のワールド・リバティ・ファイナンシャルへのUAEの投資とその後の米国の政策決定を調査する準備をしている中で行われた",
      "insight": "",
      "limit": "",
      "url": "https://www.cnbc.com/2026/12/24/uae-spy-sheikh-trump-world-liberty-crypto-bank.html",
      "excerpt": "The divestment comes as Democrats prepare to investigate the UAE’s investment in Trump’s World Liberty Financial and subsequent U.S. policy decisions.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 72,
        "severity": 70,
        "urgency": 69
      },
      "evidence": [
        {
          "publisher": "CNBC",
          "url": "https://www.cnbc.com/2026/12/24/uae-spy-sheikh-trump-world-liberty-crypto-bank.html",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "UAE ‘Spy Sheikh’ gives up 49% stake in Trump family’s proposed crypto bank, source says"
    },
    {
      "id": "economy-22df9d878e",
      "topics": [
        "economy"
      ],
      "tags": [
        "市場・経営",
        "国際経済"
      ],
      "subfield": "企業・市場",
      "kind": "press",
      "publisher": "BBC",
      "grade": "C",
      "selection_mode": "interest",
      "title": "タバコ大手インペリアル・ブランズ、300億ポンドの買収で英国株式市場から撤退へ",
      "claim": "ダビドフ紙巻きタバコとブルー・ベイプを所有するインペリアル・ブランズは、FTSE 100から離脱する最も新しい英国の大手企業となるだろう",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/crpddvjpyx50o?at_medium=RSS&at_campaign=rss",
      "excerpt": "Imperial Brands, which owns Davidoff cigarettes and Blu Vapes, would be the latest big UK company to leave the FTSE 100.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 68,
        "severity": 66,
        "urgency": 65
      },
      "evidence": [
        {
          "publisher": "BBC",
          "url": "https://www.bbc.co.uk/news/articles/crpddvjpyx50o?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "インペリアルはダビドフ、ブルー・ベイプ、リズラなどのブランドを所有 英国最大のタバコ会社の一つであるインペリアル・ブランズの取締役会は、米国と日本の企業連合からの300億ポンドの買収提案を受け入れる「意向」があると述べた → ダビドフ紙巻きタバコとブルー電子タバコを所有するブリストルに本拠を置く同社は、これまでの4回の提案を拒否した後、アルトリアと日本たばこ産業からの1株当たり40ポンドの入札を支持する可能性が高いと述べた → この取引が確認されれば、インペリアルは英国のSTOを離脱する最も新しい大企業となるだろう",
      "watch_metrics": [],
      "original_title": "Tobacco giant Imperial Brands set to leave UK stock market in £30bn takeover"
    },
    {
      "id": "economy-8b29a8cb94",
      "topics": [
        "economy"
      ],
      "tags": [
        "半導体",
        "経済安保",
        "市場・経営",
        "国際経済"
      ],
      "subfield": "経済・産業",
      "kind": "press",
      "publisher": "BBC",
      "grade": "C",
      "selection_mode": "interest",
      "title": "米中、貿易停戦6か月延長で合意",
      "claim": "この動きは、トランプ大統領が米国のチップ規制の強化を検討している中で行われ、この動きは中国政府から批判されている",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/cwr55m6j35r9o?at_medium=RSS&at_campaign=rss",
      "excerpt": "The move comes as Trump considers tighter US chip restrictions, a move criticised by Beijing.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-24",
      "eventDate": "2026-12-24",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 66,
        "severity": 64,
        "urgency": 63
      },
      "evidence": [
        {
          "publisher": "BBC",
          "url": "https://www.bbc.co.uk/news/articles/cwr55m6j35r9o?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "5月に北京を訪れた中国の習近平国家主席とドナルド・トランプ大統領 米国と中国は貿易停戦を6か月延長することで合意したとスコット・ベッセント財務長官とジェイミーソン・グリア通商代表が水曜日に発表した → 両氏は声明で、延長により「経済への不必要な混乱を回避する一方、重要な産業の復旧に向けた取り組みを強化する」と述べた → この動きは、ドナルド・トランプ米大統領がtiに対する包括的な超党派の法案を承認するかどうか検討している中で行われた",
      "watch_metrics": [],
      "original_title": "US and China agree to extend trade truce by six months"
    },
    {
      "id": "economy-655d449d68",
      "topics": [
        "economy"
      ],
      "tags": [
        "半導体",
        "市場・経営",
        "米国経済"
      ],
      "subfield": "経済・産業",
      "kind": "press",
      "publisher": "CNBC",
      "grade": "C",
      "selection_mode": "interest",
      "title": "Altimeterのガースナー氏は、株価が「無視するには安すぎる」ことを受けて、NvidiaとCoreWeaveの買収に戻った",
      "claim": "ブラッド・ガースナー氏は、5月に自社のAI増強へのエクスポージャーを引き下げた後、エヌビディアとコアウィーブの急落で株価が安くなったと述べた",
      "insight": "",
      "limit": "",
      "url": "https://www.cnbc.com/2026/12/23/nvidia-and-coreweave-too-cheap-to-ignore-says-altimeters-gerstner.html",
      "excerpt": "After pulling down his firm's exposure to the AI buildout in May, Brad Gerstner said the steep selloff in Nvidia and CoreWeave made the stocks cheap.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-24",
      "eventDate": "2026-12-24",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 64,
        "severity": 62,
        "urgency": 61
      },
      "evidence": [
        {
          "publisher": "CNBC",
          "url": "https://www.cnbc.com/2026/12/23/nvidia-and-coreweave-too-cheap-to-ignore-says-altimeters-gerstner.html",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Altimeter’s Gerstner got back into buying Nvidia and CoreWeave after stocks got ‘too cheap to ignore’"
    },
    {
      "id": "economy-a4b6f7e1a2",
      "topics": [
        "economy"
      ],
      "tags": [
        "半導体",
        "市場・経営",
        "国際経済"
      ],
      "subfield": "経済・産業",
      "kind": "press",
      "publisher": "FT",
      "grade": "C",
      "selection_mode": "interest",
      "title": "AI支出ブームにもかかわらず、ウォール街の自社株買い額は過去最高の1.2兆ドルに達した",
      "claim": "ビッグテックの「ハイパースケーラー」による自社株買いの減少に代わって、チップメーカーとハードウェア企業が代替した",
      "insight": "",
      "limit": "",
      "url": "https://www.ft.com/content/3a95a04c-bdda-468f-ac54-5a979b1890d5",
      "excerpt": "Chipmakers and hardware companies have replaced a decline in repurchases by Big Tech ‘hyperscalers’",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-24",
      "eventDate": "2026-12-24",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 63,
        "severity": 61,
        "urgency": 60
      },
      "evidence": [
        {
          "publisher": "FT",
          "url": "https://www.ft.com/content/3a95a04c-bdda-468f-ac54-5a979b1890d5",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Wall Street buybacks hit record $1.2tn despite AI spending boom"
    },
    {
      "id": "world-964fec8065",
      "topics": [
        "world"
      ],
      "tags": [
        "宇宙",
        "科学"
      ],
      "subfield": "国際・外交",
      "kind": "government",
      "publisher": "NASA",
      "grade": "A",
      "selection_mode": "explore",
      "title": "NASAのハッブル望遠鏡が星を剥ぎ取る惑星の大気を発見",
      "claim": "ハッブルを使用した天文学者は、星の磁場によって大気が除去され、星に向かって注がれている惑星を発見しました",
      "insight": "",
      "limit": "",
      "url": "https://science.nasa.gov/missions/hubble/nasas-hubble-telescope-spots-host-star-stripping-planets-atmosphere",
      "excerpt": "Astronomers using Hubble found a planet whose atmosphere is being removed and funneled toward the star by the star’s magnetic field.",
      "fit": [
        45,
        68,
        91
      ],
      "publishedAt": "2026-12-24",
      "eventDate": "2026-12-24",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "NASA",
          "url": "https://science.nasa.gov/missions/hubble/nasas-hubble-telescope-spots-host-star-stripping-planets-atmosphere",
          "result": "support"
        }
      ],
      "background": "太陽系の外にある若い惑星は、系外惑星と呼ばれ、主星の影響下で、特に近い軌道にある場合、深刻なストレスにさらされる可能性があります → 活動中の恒星の強力な風と強い放射線は、惑星の大気を剥ぎ取り、宇宙に吹き飛ばす可能性があります → これは、星と惑星の磁気相互作用として知られる現象の一種である磁気サイフォン現象のこれまでに見たことのない例を示しています",
      "watch_metrics": [],
      "original_title": "NASA’s Hubble Telescope Spots Host Star Stripping Planet’s Atmosphere"
    },
    {
      "id": "world-4726f306e3",
      "topics": [
        "world"
      ],
      "tags": [
        "宇宙",
        "科学"
      ],
      "subfield": "国際・外交",
      "kind": "government",
      "publisher": "NASA",
      "grade": "A",
      "selection_mode": "explore",
      "title": "エイポッド: 2026 年 12 月 24 日 – X 線で撮影されたクリスマス ツリー星団",
      "claim": "APOD 科学 APOD APOD: 2026 年 12 月 24 日 – 今日の APOD アーカイブ 投稿の検索 APOD カレンダー RSS 教育 APOD についての議論 APOD 天文学 今日の写真 宇宙を発見しましょう!毎日違うイメージになったり",
      "insight": "",
      "limit": "",
      "url": "https://science.nasa.gov/image-article/apod-2026-december-24-a-christmas-tree-star-cluster-in-x-rays",
      "excerpt": "APOD Science APOD APOD: 2026 December 24 – A Today’s APOD Archive Submissions Search APOD Calendar RSS Education About Discuss APOD Astronomy Picture of the Day Discover the cosmos! Each day a different image or photograph of our fascinating universe is featured, along with a brief explanation written by a professional astronomer. Optical + []",
      "fit": [
        45,
        68,
        91
      ],
      "publishedAt": "2026-12-24",
      "eventDate": "2026-12-24",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 83,
        "severity": 81,
        "urgency": 80
      },
      "evidence": [
        {
          "publisher": "NASA",
          "url": "https://science.nasa.gov/image-article/apod-2026-december-24-a-christmas-tree-star-cluster-in-x-rays",
          "result": "support"
        }
      ],
      "background": "注目の画像は、一角獣座、ユニコーン座の星形成領域 NGC 2264 の星間ガスと塵を偽色 (緑色) で示しています → ツリー上の色とりどりの飾りは、NASA のチャンドラ X 線天文台で観測された、年齢約 100 万年から 500 万年程度の若い星たちです → (比較のために、私たちの太陽は約 45 億歳です → ) 星がより大きく、より熱いほど、その進化は速くなります",
      "watch_metrics": [],
      "original_title": "APOD: 2026 December 24 – A Christmas Tree Star Cluster in X-Rays"
    },
    {
      "id": "world-866830f762",
      "topics": [
        "world"
      ],
      "tags": [
        "経済安保",
        "欧州",
        "国際情勢",
        "中東"
      ],
      "subfield": "通商・経済安保",
      "kind": "press",
      "publisher": "Al Jazeera",
      "grade": "A",
      "selection_mode": "interest",
      "title": "インドは中国の製造業の優位性に対抗できるだろうか?",
      "claim": "インドと米国、EU、カナダとの貿易協定は新たな市場を開拓しているが、産業のボトルネックと中国への依存は依然として残っている",
      "insight": "",
      "limit": "",
      "url": "https://www.aljazeera.com/video/counting-the-cost/2026/12/24/can-india-challenge-chinas-manufacturing-dominance?traffic_source=rss",
      "excerpt": "India's trade deals with the US, EU and Canada open new markets but industrial bottlenecks and reliance on China remain.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 81,
        "severity": 79,
        "urgency": 78
      },
      "evidence": [
        {
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/video/counting-the-cost/2026/12/24/can-india-challenge-chinas-manufacturing-dominance?traffic_source=rss",
          "result": "support"
        }
      ],
      "background": "インドはわずか5日間で通商戦略を練り直し、カナダとの合意、米国との暫定合意、欧州連合との自由貿易協定に合意した → 「すべての取引の母」と呼ばれるEU協定は、長年市場を保護することで知られるこの国にとって大きな変化を強調している → ニューデリーは6年間で39カ国をカバーする10の貿易協定を締結しており、さらなる協定を追求している",
      "watch_metrics": [],
      "original_title": "Can India challenge China’s manufacturing dominance?"
    },
    {
      "id": "world-5a5f096f12",
      "topics": [
        "world"
      ],
      "tags": [
        "国際情勢"
      ],
      "subfield": "国際・外交",
      "kind": "press",
      "publisher": "BBC",
      "grade": "B",
      "selection_mode": "interest",
      "title": "ゼレンスキー氏とプーチン氏、ウクライナと同盟国が延長を求める中、停戦はほぼ維持されていると発言",
      "claim": "ウクライナの指導者は、状況は「ほとんどの分野で平静」だと述べたが、ロシアの指導者は「軽微な違反」は「重大な影響はない」と述べた",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/cmvggevxrdzno?at_medium=RSS&at_campaign=rss",
      "excerpt": "The Ukrainian leader said the situation was \"calm in most sectors\" while his Russian counterpart said \"minor violations\" were of \"no significant consequence\".",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 76,
        "severity": 74,
        "urgency": 73
      },
      "evidence": [
        {
          "publisher": "BBC",
          "url": "https://www.bbc.co.uk/news/articles/cmvggevxrdzno?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "「沈黙は我々を脅かす」：停戦の静けさが最前線のウクライナ都市の住民を不安にさせる ウクライナとロシアの指導者らは、キエフと欧州の主要同盟国がクリスマス期間中の延長を求めているため、一部の違反報告にもかかわらず、現在の48時間のクリスマス停戦は維持されているようだと述べた → ウクライナのウォロディミル・ゼレンスキー大統領は、大規模な空爆はなく、前線はほぼ平穏だったが、小規模な無人機攻撃で「死傷者」が出たと発表した",
      "watch_metrics": [],
      "original_title": "Zelensky and Putin say truce largely holding as Ukraine and allies call for extension"
    },
    {
      "id": "world-0e87b17058",
      "topics": [
        "world"
      ],
      "tags": [
        "市場・経営",
        "日本",
        "国際情勢"
      ],
      "subfield": "国際・外交",
      "kind": "press",
      "publisher": "NHK",
      "grade": "B",
      "selection_mode": "explore",
      "title": "日産 トヨタとホンダから提携打診 ルノーの姿勢も焦点",
      "claim": "経営再建中の日産自動車に対してトヨタ自動車とホンダがそれぞれ、関係強化に向けた提携を打診していることが明らかになりました → 日産の判断は、日本の自動車業界の競争力にも大きく影響を与える可能性がありますが",
      "insight": "",
      "limit": "",
      "url": "https://news.web.nhk/newsweb/na/nd-20261225de97245",
      "excerpt": "経営再建中の日産自動車に対してトヨタ自動車とホンダがそれぞれ、関係強化に向けた提携を打診していることが明らかになりました。日産の判断は、日本の自動車業界の競争力にも大きく影響を与える可能性がありますが",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 74,
        "severity": 72,
        "urgency": 71
      },
      "evidence": [
        {
          "publisher": "NHK",
          "url": "https://news.web.nhk/newsweb/na/nd-20261225de97245",
          "result": "support"
        }
      ],
      "background": "日産の判断は、日本の自動車業界の競争力にも大きく影響を与える可能性がありますが 番組や記事を見るには「ご利用にあたって」をご確認ください",
      "watch_metrics": []
    },
    {
      "id": "world-33e154471c",
      "topics": [
        "world"
      ],
      "tags": [
        "規制・政策",
        "国際情勢"
      ],
      "subfield": "国際・外交",
      "kind": "press",
      "publisher": "BBC",
      "grade": "B",
      "selection_mode": "interest",
      "title": "「我々は常に戦闘警戒態勢にある」：停戦が始まるウクライナ前線近くで不安なクリスマス",
      "claim": "スーミ近郊の軍隊はBBCに対し、ロシア軍が攻撃の準備をしているようであればためらわずに行動すると語った",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/cmd77n2q87qno?at_medium=RSS&at_campaign=rss",
      "excerpt": "Troops near Sumy tell the BBC they won't hesitate to act if Russian forces appear to be preparing to attack.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 72,
        "severity": 70,
        "urgency": 69
      },
      "evidence": [
        {
          "publisher": "BBC",
          "url": "https://www.bbc.co.uk/news/articles/cmd77n2q87qno?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "「沈黙は私たちを怖がらせる」：停戦の静けさが最前線のウクライナ都市の住民を不安にさせる ロシアとウクライナの間で２日間の停戦が始まってから数時間後のクリスマスイブの朝だ → ウクライナ北東部の都市スームィ郊外の森にある、狭いながらも整然とした地下壕で、同国の第68航空機動旅団の兵士たちがコンピューターの前にかがみ込み、停戦違反がないか壁に取り付けられたスクリーンをスキャンしている → 彼らのロシアの対戦相手は、いわゆる状況で動き回っています",
      "watch_metrics": [],
      "original_title": "'We're on constant combat alert': Uneasy Christmas near Ukraine front line as ceasefire begins"
    },
    {
      "id": "world-9ababe55a9",
      "topics": [
        "world"
      ],
      "tags": [
        "国際情勢",
        "欧州"
      ],
      "subfield": "国際・外交",
      "kind": "press",
      "publisher": "Guardian",
      "grade": "C",
      "selection_mode": "interest",
      "title": "エルニーニョ洪水で閉じ込められたボリビアの鉱山労働者26人、2日間地下に潜って救出",
      "claim": "川が金鉱に氾濫し出口が封鎖された後、鉱山労働者1名が死亡したが、他の者は軍ダイバーによって助け出された ボリビアの金鉱山で、ほぼ2日間を過ごした後、鉱山労働者1名が死亡し、他の26名が救出された",
      "insight": "",
      "limit": "",
      "url": "https://www.theguardian.com/world/2026/dec/24/bolivian-miners-trapped-by-el-nino-floods-rescued-after-two-days-underground",
      "excerpt": "One miner died but others were helped out by military divers after river flooded goldmine and exit was blocked One miner died and 26 others have been rescued from a goldmine in Bolivia after spending nearly two days trapped underground because of flash floods linked to the El Niño weather phenomenon. The workers had been trapped since early on Tuesday at the San Lorenzo de Luriacani mine in Sorata, 92 miles (150km) north of the country’s administrative capital, La Paz. Continue reading...",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 68,
        "severity": 66,
        "urgency": 65
      },
      "evidence": [
        {
          "publisher": "Guardian",
          "url": "https://www.theguardian.com/world/2026/dec/24/bolivian-miners-trapped-by-el-nino-floods-rescued-after-two-days-underground",
          "result": "support"
        }
      ],
      "background": "集中豪雨により川が氾濫し、鉱山の地下トンネルが浸水し、泥、瓦礫、木の幹が出口を塞ぎ、鉱山労働者たちは食料や水がなくなってしまいました → 酸素は 2.5cm (1 インチ) のホースを通してポンプで注入されました → アクセス道路が封鎖され、橋が破壊されたため、救助隊員は山中の鉱山に到達するまでに最大5時間歩かなければならず、その中、空軍のヘリコプターが給水ポンプと酸素を運び込んだ",
      "watch_metrics": [],
      "original_title": "26 Bolivian miners trapped by El Niño floods rescued after two days underground"
    },
    {
      "id": "world-6a76146aa1",
      "topics": [
        "world"
      ],
      "tags": [
        "国際情勢",
        "中東"
      ],
      "subfield": "国際・外交",
      "kind": "press",
      "publisher": "Al Jazeera",
      "grade": "C",
      "selection_mode": "interest",
      "title": "国連の青いヘルメット: 平和を守るために命を危険にさらすのは誰ですか?",
      "claim": "国連平和維持活動への貢献トップ10はすべてグローバル・サウスの国々です",
      "insight": "",
      "limit": "",
      "url": "https://www.aljazeera.com/video/newsfeed/2026/12/24/the-uns-blue-helmets-who-risks-their-lives-to-keep-the-peace?traffic_source=rss",
      "excerpt": "The top ten contributors to UN peacekeeping missions are all countries from the Global South.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 66,
        "severity": 64,
        "urgency": 63
      },
      "evidence": [
        {
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/video/newsfeed/2026/12/24/the-uns-blue-helmets-who-risks-their-lives-to-keep-the-peace?traffic_source=rss",
          "result": "support"
        }
      ],
      "background": "アルジャジーラのアーメド・ゴネイム氏は、誰がこれらのミッションに資金を提供し、誰が人的コストを負担するのかを説明する",
      "watch_metrics": [],
      "original_title": "The UN’s blue helmets: Who risks their lives to keep the peace?"
    },
    {
      "id": "world-d836abe1bf",
      "topics": [
        "world"
      ],
      "tags": [
        "国際情勢",
        "欧州"
      ],
      "subfield": "国際・外交",
      "kind": "press",
      "publisher": "DW",
      "grade": "C",
      "selection_mode": "interest",
      "title": "嵐により米国の休暇旅行が大混乱に",
      "claim": "航空旅行が一年で最も混雑する時期に、数千便が遅延または運航停止となった",
      "insight": "",
      "limit": "",
      "url": "https://www.dw.com/en/storms-spark-us-holiday-travel-chaos/a-80293334?maca=en-rss-en-world-4025-rdf",
      "excerpt": "Thousands of flights have been delayed or grounded at one of the busiest times of the year for air travel.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 64,
        "severity": 62,
        "urgency": 61
      },
      "evidence": [
        {
          "publisher": "DW",
          "url": "https://www.dw.com/en/storms-spark-us-holiday-travel-chaos/a-80293334?maca=en-rss-en-world-4025-rdf",
          "result": "support"
        }
      ],
      "background": "木曜日に米国の大部分で大雨、風、雪が襲ったため、クリスマスイブの数千の航空便が運航できなかった → 遅延や欠航は、1億人以上のアメリカ人がクリスマスシーズンに旅行の準備をしている中で起きている → フライト追跡アプリのFlightAwareによると、全米で563便が欠航し、その他4,400便以上で遅延が発生しており、その多くは悪天候によるものだという",
      "watch_metrics": [],
      "original_title": "Storms spark US holiday travel chaos"
    },
    {
      "id": "world-0828810465",
      "topics": [
        "world"
      ],
      "tags": [
        "日本",
        "国際情勢"
      ],
      "subfield": "国際・外交",
      "kind": "press",
      "publisher": "NHK",
      "grade": "C",
      "selection_mode": "interest",
      "title": "腕時計業者強盗事件 車内に警棒 現金は見つからず 名古屋",
      "claim": "名古屋市で時計の買い取りに来た男性が現金およそ1億2000万円を奪われた事件で、逃走に使ったとみられる車から、警棒のようなものが見つかったことが捜査関係者への取材で分かりました → 一方、現金は見つからな",
      "insight": "",
      "limit": "",
      "url": "https://news.web.nhk/newsweb/na/nd-20261225de97246",
      "excerpt": "名古屋市で時計の買い取りに来た男性が現金およそ1億2000万円を奪われた事件で、逃走に使ったとみられる車から、警棒のようなものが見つかったことが捜査関係者への取材で分かりました。一方、現金は見つからな",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 63,
        "severity": 61,
        "urgency": 60
      },
      "evidence": [
        {
          "publisher": "NHK",
          "url": "https://news.web.nhk/newsweb/na/nd-20261225de97246",
          "result": "support"
        }
      ],
      "background": "一方、現金は見つからな 番組や記事を見るには「ご利用にあたって」をご確認ください",
      "watch_metrics": []
    }
  ]
};
