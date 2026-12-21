export default {
  "issueDate": "2026-12-21",
  "source_bias_note": "自動収集・日本語要約版（成功ソース 42/43）。原則48時間以内の記事のみ掲載。各記事の要点・背景・重要性は一次資料と報道の本文をもとに編集しています。数値の最終確認は原文リンクでどうぞ。",
  "documents": [
    {
      "id": "tech-e6b31fe8b0",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "半導体",
        "開発基盤",
        "セキュリティ"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.AI",
      "grade": "A",
      "selection_mode": "interest",
      "title": "NVIDIA-Labs Open Computer Agent (NOCA): 安全でスケーラブルなコンピュータの使用",
      "claim": "コンピュータ使用エージェントは、グラフィカル インターフェイス、ブラウザ、シェルを通じてマシンを操作し、アプリケーション API が公開しないワークフローを完了できます",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.29645",
      "excerpt": "Computer-use agents operate a machine through its graphical interface, browser, and shell, which lets them complete workflows that no application API exposes. Such an agent acts with a user's authority while it reads content that anyone may have written, so the central security question is whether it can complete an authorized task while controls outside the model keep its effects within the task's scope. We present NVIDIA-Labs Open Computer Agent (NOCA), an open-source research framework for studying secure computer use. NOCA separates proposal from authority: models propose plans, actions, and completion assessments, while a task runtime outside the model decides which proposals take effect, maintains the task state, and determines when the task is complete.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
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
          "url": "https://arxiv.org/abs/2612.29645",
          "result": "support"
        }
      ],
      "background": "私たちは、安全なコンピューターの使用を研究するためのオープンソースの研究フレームワークである NVIDIA-Labs Open Computer Agent (NOCA) を紹介します → NOCA は提案を権限から分離します → モデルは計画、アクション、完了評価を提案しますが、モデル外部のタスク ランタイムはどの提案が有効になるかを決定し、タスクの状態を維持し、タスクがいつ完了するかを決定します",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        },
        {
          "term": "オープンモデル",
          "definition": "モデルの重みやコードが公開され、自社環境で検証・カスタマイズ・運用できるAIモデル。"
        }
      ],
      "watch_metrics": [],
      "original_title": "NVIDIA-Labs Open Computer Agent (NOCA): Secure, Scalable Computer Use"
    },
    {
      "id": "tech-19612d7c46",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "半導体",
        "セキュリティ",
        "ソフトウェア"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.SE",
      "grade": "A",
      "selection_mode": "interest",
      "title": "仕様に基づいた RISC-V エミュレータにおける ISA 準拠バグの検出",
      "claim": "命令セット アーキテクチャ (ISA) エミュレータは、プロトタイピングとテストのために物理 CPU のアーキテクチャ動作をシミュレートします",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.29566",
      "excerpt": "Instruction Set Architecture (ISA) emulators simulate the architectural behavior of physical CPUs for prototyping and testing. As substitutes for real hardware, deviations from ISA specifications can lead to serious downstream consequences, including security vulnerabilities from incorrectly validated firmware behavior. Existing approaches for detecting ISA conformance bugs rely primarily on white-box techniques, but their lack of specification awareness limits coverage and often requires substantial resources, such as physical hardware as an oracle. Recognizing these limitations, we propose OculusISA, a specification-guided black-box framework that leverages an agentic workflow to detect ISA conformance bugs. The framework first performs structured retrieval of architectural specifications from ISA manuals and transforms them into a formal representation that can be machine-checked and iteratively refined by agents. Based on these rules, it generates test cases via a state-guided synthesis process built on a shared test harness design. Subsequent stages further refine both the extracted specifications and generated tests to improve coverage and accuracy.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 83,
        "severity": 81,
        "urgency": 80
      },
      "evidence": [
        {
          "publisher": "arXiv cs.SE",
          "url": "https://arxiv.org/abs/2612.29566",
          "result": "support"
        }
      ],
      "background": "ISA 準拠のバグを検出するための既存のアプローチは主にホワイトボックス技術に依存していますが、仕様認識の欠如により対象範囲が制限され、多くの場合、オラクルとしての物理ハードウェアなどの相当なリソースが必要になります → これらの制限を認識して、私たちは、エージェント ワークフローを活用して ISA 準拠のバグを検出する仕様ガイド付きのブラック ボックス フレームワークである OculusISA を提案します → フレームワークはまず、ISA マニュアルからアーキテクチャ仕様の構造化された検索を実行し、",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Specification-Guided Detection of ISA Conformance Bugs in RISC-V Emulators"
    },
    {
      "id": "tech-5f5c828220",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "半導体",
        "開発基盤",
        "ソフトウェア"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.SE",
      "grade": "A",
      "selection_mode": "interest",
      "title": "小規模なコーディング エージェントは検索ではなく編集で失敗する: グレーダーに忠実なソフトウェア タスクにおける Gemma 4 のエラー バジェット",
      "claim": "単一のコンシューマー GPU で実行される小規模な言語モデルは、コードベースをナビゲートできないため、リポジトリ レベルのソフトウェア タスクで失敗することが広く予想されています",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.30224",
      "excerpt": "Small language models that run on a single consumer GPU are widely expected to fail at repository-level software tasks because they cannot navigate a codebase. I test this for the two smallest Gemma 4 models, E2B and E4B, on 100 issue-resolution tasks from 15 small and mid-sized Python libraries. Every candidate patch the models produce, about 50 per task, is graded offline against the task's held-out tests, which assigns each task to one term of an error budget. With E4B, the agent's own patch solves 23 tasks, test-time selection among the candidates adds 7, a further 7 have a correct candidate that selection fails to pick, and 63 have no correct candidate at all. For E2B the four terms are 8, 8, 15 and 69. Three findings follow. First, locating the code is not the main loss: the site where the agent edits overlaps the reference fix on 61 (E4B) and 50 (E2B) of the 100 tasks. Second, selecting by agreement with tests the model writes itself takes E4B from 23 to 30 tasks without losing any, but it is limited by those tests.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 81,
        "severity": 79,
        "urgency": 78
      },
      "evidence": [
        {
          "publisher": "arXiv cs.SE",
          "url": "https://arxiv.org/abs/2612.30224",
          "result": "support"
        }
      ],
      "background": "モデルが生成するすべての候補パッチ (タスクあたり約 50) は、タスクのホールドアウト テストに対してオフラインで採点され、各タスクがエラー バジェットの 1 項に割り当てられます → E4B では、エージェント独自のパッチが 23 のタスクを解決し、候補の中からテスト時の選択で 7 が追加され、さらに 7 に選択で選択できなかった正しい候補があり、63 には正しい候補がまったくありません → E2B の場合、4 つの期間は 8、8、15、および 69 です",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Small Coding Agents Fail at the Edit, Not the Search: An Error Budget for Gemma 4 on Grader-Faithful Software Tasks"
    },
    {
      "id": "tech-d6e6ffcc8c",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "LLM",
        "論文",
        "AI研究"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.AI",
      "grade": "B",
      "selection_mode": "interest",
      "title": "ゲートはエージェントの説明を読むべきですか? LLM アクション ゲートの相関障害の事前登録テスト",
      "claim": "AI エージェントが不適切な払い戻しやアクセス権付与などのコストのかかるミスを実行するのを防ぐために、チームは、実行前にアクションを承認またはブロックするために、エージェントの前に 2 番目の LLM の「ゲート」を配置することが増えています",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.29776",
      "excerpt": "To prevent AI agents from executing costly mistakes, such as improper refunds or access grants, teams increasingly place a second LLM \"gate\" in front of the agent to approve or block actions before execution. A design question is whether the gate should see the agent's explanation. While explanations can provide context, a plausible rationale for a wrong action could pull the gate into making the same mistake, a correlated failure. We run a pre-registered experiment across 600 synthetic operations decisions (445 correct, 155 wrong) to test two LLM gate configurations under three conditions: action only, action plus the agent's unedited explanation, and action plus explanation with a distrust warning. For the confirmatory configuration (A), showing the explanation produced no observed increase in misses (0/155 in both conditions) and no statistically supported change in false blocks (3 vs. 4 of 445). For the lower-cost, exploratory configuration (B), misses increased from 4 to 14 of 155, all unnecessary clarifying questions, though the scenario-clustered 95% confidence interval crosses zero. Both configurations blocked all 28 wrong approvals under every condition.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 76,
        "severity": 74,
        "urgency": 73
      },
      "evidence": [
        {
          "publisher": "arXiv cs.AI",
          "url": "https://arxiv.org/abs/2612.29776",
          "result": "support"
        }
      ],
      "background": "説明は背景を提供することができますが、間違った行動に対するもっともらしい理由付けは、同じ間違い、つまり相関関係のある失敗を犯す扉を引く可能性があります → 600 件の合成操作決定 (正解 445 件、不正解 155 件) に対して事前登録された実験を実行し、アクションのみ、アクションとエージェントの編集されていない説明、アクションと不信警告付きの説明の 3 つの条件下で 2 つの LLM ゲート構成をテストします → 確認用の構成 (A) について、作成された説明を表示",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Should the Gate Read the Agent's Explanation? A Pre-Registered Test of Correlated Failure in LLM Action Gates"
    },
    {
      "id": "tech-86c936aaef",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "LLM",
        "論文"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.CL",
      "grade": "B",
      "selection_mode": "interest",
      "title": "同じ質問、異なる障害: 一致したトレースでのエージェント障害の属性のテスト",
      "claim": "同じタスクの試行ごとに位置が異なる場合、大規模な言語モデルは注入されたフォールトを特定できますか?同じ質問とアクターのシーケンスを持つが異なる、Who&When Pro トレースの 339 ペアを特定しました",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.30344",
      "excerpt": "Can a large language model locate an injected fault when its position varies across attempts at the same task? We identify 339 pairs of Who&When Pro traces with the same question and actor sequence but different injection positions. Each model evaluates one trace at a time. With direct answers, Gemma, DeepSeek and GLM locate 73.8%, 70.4% and 54.8% of individual injections, respectively. They locate both injections in 56.6%, 49.3% and 29.8% of pairs. Under the same prompt, Gemma solves 66.1% of pairs with thinking enabled and a higher output limit. Pair counts in all four settings fall within the 95% reference ranges obtained by shuffling hits while preserving individual accuracy by framework and true injection position. In an exploratory analysis of Magentic-One, Gemma's gain appears only in pairs where the marked actor changes. A supervised classifier also solves many pairs by scoring each message separately. Pair success alone therefore offers limited evidence that a model reasoned across the conversation.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 74,
        "severity": 72,
        "urgency": 71
      },
      "evidence": [
        {
          "publisher": "arXiv cs.CL",
          "url": "https://arxiv.org/abs/2612.30344",
          "result": "support"
        }
      ],
      "background": "各モデルは一度に 1 つのトレースを評価します → 直接の回答では、Gemma、DeepSeek、および GLM は、それぞれ個別の注射の 73.8%、70.4%、および 54.8% を特定しました → 彼らは、ペアの 56.6%、49.3%、29.8% で両方の注射を見つけました",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Same Question, Different Fault: Testing Agent Failure Attribution on Matched Traces"
    },
    {
      "id": "tech-60603eb5b4",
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
      "grade": "B",
      "selection_mode": "explore",
      "title": "カード代替電磁的記録（属性証明機能）における大臣認定を取得した確認用プログラムを更新しました",
      "claim": "カード代替電磁的記録（属性証明機能）における大臣認定を取得した確認用プログラムを更新しました",
      "insight": "",
      "limit": "",
      "url": "https://www.digital.go.jp/policies/mynumber/mynumbercard-mdoc",
      "excerpt": "カード代替電磁的記録（属性証明機能）における大臣認定を取得した確認用プログラムを更新しました",
      "fit": [
        98,
        68,
        72
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 72,
        "severity": 70,
        "urgency": 69
      },
      "evidence": [
        {
          "publisher": "デジタル庁",
          "url": "https://www.digital.go.jp/policies/mynumber/mynumbercard-mdoc",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "tech-660d25a0ec",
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
      "selection_mode": "interest",
      "title": "古川大臣記者会見（令和8年12月18日）要旨を掲載しました",
      "claim": "古川大臣記者会見（令和8年12月18日）要旨を掲載しました",
      "insight": "",
      "limit": "",
      "url": "https://www.digital.go.jp/speech/minister-261218-01",
      "excerpt": "古川大臣記者会見（令和8年12月18日）要旨を掲載しました",
      "fit": [
        98,
        68,
        72
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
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
          "url": "https://www.digital.go.jp/speech/minister-261218-01",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "tech-4201902a9a",
      "topics": [
        "tech"
      ],
      "tags": [
        "研究",
        "科学"
      ],
      "subfield": "モデル・研究",
      "kind": "research",
      "publisher": "MIT News",
      "grade": "C",
      "selection_mode": "explore",
      "title": "研究により、より持続可能なアンモニア生産への道が開かれる",
      "claim": "窒素分子を破壊するリチウム電解質は、現在必要とされている極度の熱や圧力を必要とせずに、電気駆動の反応器でアンモニアを生成するのに役立つ可能性がある",
      "insight": "",
      "limit": "",
      "url": "https://news.mit.edu/2026/study-opens-route-toward-more-sustainable-ammonia-production-1221",
      "excerpt": "Nitrogen-molecule-busting lithium electrolytes could help produce ammonia in electricity-driven reactors, without the extreme heat and pressure needed today.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 66,
        "severity": 64,
        "urgency": 63
      },
      "evidence": [
        {
          "publisher": "MIT News",
          "url": "https://news.mit.edu/2026/study-opens-route-toward-more-sustainable-ammonia-production-1221",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Study opens a route toward more sustainable ammonia production"
    },
    {
      "id": "tech-7695353f80",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "LLM",
        "開発基盤",
        "論文"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.CL",
      "grade": "C",
      "selection_mode": "interest",
      "title": "ゼロ LLM 言語間グラフ制約付き MCP ディスパッチ: 非単射法的連鎖、分割同形棄権、および線形読み出し表現力の二分法",
      "claim": "22 のスケジュールされた言語にわたるクエリを型指定されたモデル コンテキスト プロトコル (MCP) ツールにルーティングすると、3 つの障害モードが明らかになります → 小規模な言語モデルでは、クロススクリプト スキーマ ドリフトと数秒の遅延が発生します → フラットベクトルインデックス",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.29724",
      "excerpt": "Routing queries across 22 Scheduled Languages to typed Model Context Protocol (MCP) tools exposes three failure modes: small language models incur cross-script schema drift and multi-second latency; flat vector indexes invert statutory supersession chains and sever Supreme Court precedent retrieval across the 2024 Indian Penal Code to Bharatiya Nyaya Sanhita transition; and uniform cosine thresholds fail under script-anisotropic floors. We present an embedded Rust property-graph framework (JanSetu-Graph on Samyama-Graph) unifying a Five-Mode Schema-Compiled NLQ and MCP Spectrum: direct clients, bi-encoder HNSW programs (Mode 1), fixed-head and dynamic decision models (Modes 2A--2C), generative MCP or Cypher models (Modes 3--4), and hybrid $G_{\\mathrm{esc}}$ cascades (Mode 5). From one embedding, Mode 1 probes parallel HNSW indexes over tool exemplars and entity slots, resolves $1{:}N$ splits, $M{:}1$ merges, and $1{:}0$ omissions via two-way disambiguation $\\mathcal{D}(\\mathbf{z}, s_0)$ with reverse precedent chaining, and bounds false dispatch via locally-studentized conformal calibration.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 64,
        "severity": 62,
        "urgency": 61
      },
      "evidence": [
        {
          "publisher": "arXiv cs.CL",
          "url": "https://arxiv.org/abs/2612.29724",
          "result": "support"
        }
      ],
      "background": "モード 1 は 1 つの埋め込みから、ツール エグザンプラとエンティティ スロットにわたる並列 HNSW インデックスを調査し、逆優先連鎖による双方向の曖昧さ回避 $\\mathcal{D}(\\mathbf{z}, s_0)$ によって $1{:}N$ 分割、$M{:}1$ マージ、および $1{:}0$ 省略を解決し、ローカルでスチューデント化された等角キャリブレーションによって誤ったディスパッチを制限します",
      "watch_metrics": [],
      "original_title": "Zero-LLM Cross-Lingual Graph-Constrained MCP Dispatch: Non-Bijective Statutory Chaining, Split-Conformal Abstention, and the Linear-Readout Expressivity Dichotomy"
    },
    {
      "id": "tech-add57e10b9",
      "topics": [
        "tech"
      ],
      "tags": [
        "研究",
        "科学"
      ],
      "subfield": "モデル・研究",
      "kind": "research",
      "publisher": "MIT News",
      "grade": "C",
      "selection_mode": "explore",
      "title": "研究により、脳は感覚認識がいつオフになるかを認識していることが判明",
      "claim": "研究者らは、人間の能力を聴覚の計算モデルと比較することで、脳が世界を認識する際の自身の不確実性を正確に推定できることを示した",
      "insight": "",
      "limit": "",
      "url": "https://news.mit.edu/2026/study-finds-brain-knows-when-its-sensory-perceptions-may-be-off-1221",
      "excerpt": "By comparing human performance to computational models of hearing, researchers showed that the brain can accurately estimate its own uncertainty in perceiving the world.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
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
          "url": "https://news.mit.edu/2026/study-finds-brain-knows-when-its-sensory-perceptions-may-be-off-1221",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Study finds the brain knows when its sensory perceptions may be off"
    },
    {
      "id": "economy-db2f9ecb79",
      "topics": [
        "economy"
      ],
      "tags": [
        "金融政策",
        "規制・政策",
        "欧州"
      ],
      "subfield": "金融・物価",
      "kind": "government",
      "publisher": "欧州中央銀行（ECB）",
      "grade": "A",
      "selection_mode": "explore",
      "title": "ECB、放出可能な資本バッファーの構築に重点を置いた銀行セクターのマクロプルーデンス政策戦略を更新",
      "claim": "ECB、放出可能な資本バッファーの構築に重点を置いた銀行セクターのマクロプルーデンス政策戦略を更新",
      "insight": "",
      "limit": "",
      "url": "https://www.ecb.europa.eu//press/pr/date/2026/html/ecb.pr261221_1~3342f1c4a1.en.html",
      "excerpt": "ECB updates macroprudential policy strategy for banking sector focusing on build-up of releasable capital buffers",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "欧州中央銀行（ECB）",
          "url": "https://www.ecb.europa.eu//press/pr/date/2026/html/ecb.pr261221_1~3342f1c4a1.en.html",
          "result": "support"
        }
      ],
      "background": "",
      "terms": [
        {
          "term": "ECB",
          "definition": "欧州中央銀行（European Central Bank）。ユーロ圏の金融政策と銀行監督を担う。"
        }
      ],
      "watch_metrics": [],
      "original_title": "ECB updates macroprudential policy strategy for banking sector focusing on build-up of releasable capital buffers"
    },
    {
      "id": "economy-f5a2e9e442",
      "topics": [
        "economy"
      ],
      "tags": [
        "欧州",
        "金融政策"
      ],
      "subfield": "経済・産業",
      "kind": "government",
      "publisher": "欧州中央銀行（ECB）",
      "grade": "A",
      "selection_mode": "explore",
      "title": "ユーロシステムの立場書は、今後のEU健全性の枠組みの改革に関連する具体的な提案を概説",
      "claim": "ユーロシステムの立場書は、今後のEU健全性の枠組みの改革に関連する具体的な提案を概説",
      "insight": "",
      "limit": "",
      "url": "https://www.ecb.europa.eu//press/pr/date/2026/html/ecb.pr261221~54ea4b183b.en.html",
      "excerpt": "Eurosystem position paper outlines concrete proposals related to upcoming reform of EU prudential framework",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 83,
        "severity": 81,
        "urgency": 80
      },
      "evidence": [
        {
          "publisher": "欧州中央銀行（ECB）",
          "url": "https://www.ecb.europa.eu//press/pr/date/2026/html/ecb.pr261221~54ea4b183b.en.html",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Eurosystem position paper outlines concrete proposals related to upcoming reform of EU prudential framework"
    },
    {
      "id": "economy-d5c7073fb2",
      "topics": [
        "economy"
      ],
      "tags": [
        "金融政策",
        "日本経済"
      ],
      "subfield": "金融・物価",
      "kind": "government",
      "publisher": "日本銀行",
      "grade": "A",
      "selection_mode": "interest",
      "title": "金融経済調査および統計作成事務に関する「短期リサーチスタッフ」の募集について",
      "claim": "金融経済調査および統計作成事務に関する「短期リサーチスタッフ」の募集について",
      "insight": "",
      "limit": "",
      "url": "http://www.boj.or.jp/about/recruit/rec261221a.htm",
      "excerpt": "金融経済調査および統計作成事務に関する「短期リサーチスタッフ」の募集について",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 81,
        "severity": 79,
        "urgency": 78
      },
      "evidence": [
        {
          "publisher": "日本銀行",
          "url": "http://www.boj.or.jp/about/recruit/rec261221a.htm",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "economy-61f4c7d906",
      "topics": [
        "economy"
      ],
      "tags": [
        "金融政策",
        "市場・経営",
        "財政",
        "日本経済"
      ],
      "subfield": "財政・マクロ",
      "kind": "government",
      "publisher": "財務省",
      "grade": "B",
      "selection_mode": "interest",
      "title": "国債市場特別参加者会合（第122回）議事要旨",
      "claim": "国債市場特別参加者会合（第122回）議事要旨",
      "insight": "",
      "limit": "",
      "url": "https://www.mof.go.jp/about_mof/councils/meeting_of_jgbsp/proceedings/261214.html",
      "excerpt": "国債市場特別参加者会合（第122回）議事要旨",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 76,
        "severity": 74,
        "urgency": 73
      },
      "evidence": [
        {
          "publisher": "財務省",
          "url": "https://www.mof.go.jp/about_mof/councils/meeting_of_jgbsp/proceedings/261214.html",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "economy-9ffed2451d",
      "topics": [
        "economy"
      ],
      "tags": [
        "半導体",
        "セキュリティ",
        "経済安保",
        "規制・政策"
      ],
      "subfield": "経済・産業",
      "kind": "press",
      "publisher": "CNBC",
      "grade": "B",
      "selection_mode": "interest",
      "title": "Nvidiaスキャンダルのさなか、上院がAIチップ輸出規制法案を承認、下院に送付",
      "claim": "この法案には、注目を集めているAI監視法、チップセキュリティ法、MATCH法の文言が含まれている",
      "insight": "",
      "limit": "",
      "url": "https://www.cnbc.com/2026/12/20/senate-passed-chip-export-control-bills-nvidia-scandal-china.html",
      "excerpt": "The bill includes language from the closely watched AI Overwatch Act, Chip Security Act and MATCH Act",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 74,
        "severity": 72,
        "urgency": 71
      },
      "evidence": [
        {
          "publisher": "CNBC",
          "url": "https://www.cnbc.com/2026/12/20/senate-passed-chip-export-control-bills-nvidia-scandal-china.html",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Senate approves AI chip export control bills amid Nvidia scandal, sends to House"
    },
    {
      "id": "economy-0b59faaf91",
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
      "grade": "B",
      "selection_mode": "interest",
      "title": "【記者会見】植田総裁（12月18日分）",
      "claim": "日本銀行による一次発表・公開資料：「【記者会見】植田総裁（12月18日分）」",
      "insight": "",
      "limit": "",
      "url": "http://www.boj.or.jp/about/press/kaiken_2026/kk261221a.pdf",
      "excerpt": "【記者会見】植田総裁（12月18日分）",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 72,
        "severity": 70,
        "urgency": 69
      },
      "evidence": [
        {
          "publisher": "日本銀行",
          "url": "http://www.boj.or.jp/about/press/kaiken_2026/kk261221a.pdf",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "economy-4995819190",
      "topics": [
        "economy"
      ],
      "tags": [
        "財政",
        "日本経済"
      ],
      "subfield": "財政・マクロ",
      "kind": "government",
      "publisher": "財務省",
      "grade": "C",
      "selection_mode": "explore",
      "title": "財政融資資金現在高（令和8年11月末）",
      "claim": "財務省による一次発表・公開資料：「財政融資資金現在高（令和8年11月末）」",
      "insight": "",
      "limit": "",
      "url": "https://www.mof.go.jp/policy/filp/reference/flf_balance/zaiyuu/zaiyuu0811.html",
      "excerpt": "財政融資資金現在高（令和8年11月末）",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 68,
        "severity": 66,
        "urgency": 65
      },
      "evidence": [
        {
          "publisher": "財務省",
          "url": "https://www.mof.go.jp/policy/filp/reference/flf_balance/zaiyuu/zaiyuu0811.html",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "economy-6055157d4c",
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
      "publisher": "BBC",
      "grade": "C",
      "selection_mode": "interest",
      "title": "中国、AIチップの輸出を制限する米国の法律に対する「措置」を脅す",
      "claim": "これは、エヌビディアのジェンセン・ファン氏が、チップが中国に密輸されていることを知っていたかどうかについて議会から追及されたことを受けてのことだった",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/cqp88nw0nxyyo?at_medium=RSS&at_campaign=rss",
      "excerpt": "It comes after Nvidia's Jensen Huang was grilled by Congress about whether he knew chips were being smuggled into China.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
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
          "url": "https://www.bbc.co.uk/news/articles/cqp88nw0nxyyo?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "China threatens 'measures' against US laws to restrict AI chip exports"
    },
    {
      "id": "economy-1cbdccb466",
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
      "title": "Nvidia の顧客 Megaspeed はシンガポールでさらなる訴訟に直面する可能性がある",
      "claim": "Nvidiaの顧客であるMegaspeedは、米国がチップ転用のリスクを理由に同社のインドネシア部門をブラックリストに載せてから数日後、シンガポールでさらなる措置に直面する可能性がある",
      "insight": "",
      "limit": "",
      "url": "https://www.cnbc.com/2026/12/21/nvidia-megaspeed-action-singapore.html",
      "excerpt": "Nvidia customer Megaspeed could face further action in Singapore, days after the U.S. blacklisted its Indonesian unit over chip diversion risks.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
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
          "url": "https://www.cnbc.com/2026/12/21/nvidia-megaspeed-action-singapore.html",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Nvidia customer Megaspeed could face further action in Singapore"
    },
    {
      "id": "economy-8e6f0814a4",
      "topics": [
        "economy"
      ],
      "tags": [
        "経済安保",
        "市場・経営",
        "米国経済"
      ],
      "subfield": "経済・産業",
      "kind": "press",
      "publisher": "MarketWatch",
      "grade": "C",
      "selection_mode": "interest",
      "title": "ウォーレン・バフェット氏のアドバイスを受け入れ、経済的ストレスを軽減するための贈り物を子供たちに、おそらくは一生にわたって与えるにはどうすればよいか",
      "claim": "幼い頃から子供のために投資口座を開設し、毎月寄付を行うと、大人の経済的責任への移行が容易になります",
      "insight": "",
      "limit": "",
      "url": "https://www.marketwatch.com/story/how-to-take-warren-buffetts-advice-and-provide-a-child-with-a-gift-to-lower-their-financial-stress-possibly-for-a-lifetime-f4ffcc82?mod=mw_rss_topstories",
      "excerpt": "Starting an investment account for your child at a young age, and making monthly contributions, can help ease the transition into adult financial responsibilities.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 63,
        "severity": 61,
        "urgency": 60
      },
      "evidence": [
        {
          "publisher": "MarketWatch",
          "url": "https://www.marketwatch.com/story/how-to-take-warren-buffetts-advice-and-provide-a-child-with-a-gift-to-lower-their-financial-stress-possibly-for-a-lifetime-f4ffcc82?mod=mw_rss_topstories",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "How to take Warren Buffett’s advice — and provide a child with a gift to lower their financial stress, possibly for a lifetime"
    },
    {
      "id": "world-fd8075ce18",
      "topics": [
        "world"
      ],
      "tags": [
        "半導体",
        "エネルギー・気候",
        "国際情勢",
        "欧州"
      ],
      "subfield": "通商・経済安保",
      "kind": "press",
      "publisher": "Guardian",
      "grade": "A",
      "selection_mode": "interest",
      "title": "Nvidiaへの懸念の中、米国上院が輸出規制法案を可決",
      "claim": "中国による米国の先端チップへのアクセスを取り締まる圧力が高まる中、議員らが下院に法案を提出 議員らに輸出規制法案の破棄を求める圧力が強まったことを受け、米国上院は日曜早朝に輸出管理法案を可決した",
      "insight": "",
      "limit": "",
      "url": "https://www.theguardian.com/us-news/2026/dec/20/senate-passes-chip-export-control-bill-nvidia",
      "excerpt": "Lawmakers send legislation to House as pressure mounts to clamp down on Chinese access to advanced US chips The US Senate passed export-control legislation early ⁠on Sunday after pressure mounted on ​lawmakers to crack down on Chinese access to sensitive American technology as a scandal engulfs chipmaker Nvidia and its CEO. The Senate-passed bill – which is expected to be considered by the US House of Representatives on Monday – would give ⁠Congress power over advanced chip exports, impose new requirements for businesses to track their chips to combat smuggling , and require US allies to restrict more sales of chipmaking equipment to China, including ASML’s DUV immersion chipmaking machines. Continue reading...",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "Guardian",
          "url": "https://www.theguardian.com/us-news/2026/dec/20/senate-passes-chip-export-control-bill-nvidia",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "US Senate passes export-control bill amid Nvidia concerns"
    },
    {
      "id": "world-2161014382",
      "topics": [
        "world"
      ],
      "tags": [
        "エネルギー・気候",
        "防災・気候",
        "国連"
      ],
      "subfield": "気候・防災",
      "kind": "org",
      "publisher": "国連防災機関（UNDRR）",
      "grade": "A",
      "selection_mode": "interest",
      "title": "2030 年の都市強靱化ツールを通じた地域防災戦略の策定 (MCR2030)",
      "claim": "このコースは、災害耐性評価を主導し、マルチステークホルダーの関与を強化し、災害を引き起こすための地域行動計画の実施を促進するために必要なスキルと知識を開発することを目的としています",
      "insight": "",
      "limit": "",
      "url": "https://www.undrr.org/resource/training-course/developing-local-disaster-risk-reduction-strategies-through-tools-making",
      "excerpt": "The course aims to develop the skills and knowledge needed to lead disaster resilience assessments, strengthen multi-stakeholder engagement and facilitate implementation of local action plans to build disaster resilience at the local level.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 83,
        "severity": 81,
        "urgency": 80
      },
      "evidence": [
        {
          "publisher": "国連防災機関（UNDRR）",
          "url": "https://www.undrr.org/resource/training-course/developing-local-disaster-risk-reduction-strategies-through-tools-making",
          "result": "support"
        }
      ],
      "background": "",
      "terms": [
        {
          "term": "UNDRR",
          "definition": "国連防災機関。気候変動・自然災害に対する各国のレジリエンス強化と国際枠組みを推進。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Developing Local Disaster Risk Reduction Strategies Through the Tools of Making Cities Resilient 2030 (MCR2030)"
    },
    {
      "id": "world-ec0016d939",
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
      "selection_mode": "interest",
      "title": "エイポッド: 2026 年 12 月 21 日 – NGC 1365: 大棒状渦巻銀河",
      "claim": "APOD 科学 APOD APOD: 2026 年 12 月 21 日 – NGC 今日の APOD アーカイブ 投稿インデックス 検索カレンダー RSS 教育 APOD について話し合う 天文学 今日の写真 宇宙を発見しましょう!毎日違うイメージになったり",
      "insight": "",
      "limit": "",
      "url": "https://science.nasa.gov/image-article/apod-2026-december-21-ngc-1365-the-great-barred-spiral-galaxy",
      "excerpt": "APOD Science APOD APOD: 2026 December 21 – NGC Today’s APOD Archive Submissions Index Search Calendar RSS Education About Discuss APOD Astronomy Picture of the Day Discover the cosmos! Each day a different image or photograph of our fascinating universe is featured, along with a brief explanation written by a professional astronomer. NGC 1365: []",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 81,
        "severity": 79,
        "urgency": 78
      },
      "evidence": [
        {
          "publisher": "NASA",
          "url": "https://science.nasa.gov/image-article/apod-2026-december-21-ngc-1365-the-great-barred-spiral-galaxy",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "APOD: 2026 December 21 – NGC 1365: The Great Barred Spiral Galaxy"
    },
    {
      "id": "world-64d7d5a0ae",
      "topics": [
        "world"
      ],
      "tags": [
        "国連",
        "国際情勢"
      ],
      "subfield": "国際・外交",
      "kind": "org",
      "publisher": "国連ニュース",
      "grade": "B",
      "selection_mode": "interest",
      "title": "単なるゲームではありません: バスケットボールが若者に希望、帰属意識、未来を見つけるのにどのように役立っているか",
      "claim": "ブルックリンの街路から世界中のバスケットボール コートに至るまで、このスポーツは若者たちに、帰属意識、目的意識、そして人生の課題に立ち向かう自信という、なかなか得られないものを提供しています",
      "insight": "",
      "limit": "",
      "url": "https://news.un.org/feed/view/en/story/2026/12/1169036",
      "excerpt": "From the streets of Brooklyn to basketball courts around the world, the sport is offering young people something that can be hard to find: a sense of belonging, purpose and the confidence to face life's challenges. On World Basketball Day, the United Nations and basketball’s global governing body are joining forces to take that promise further.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 76,
        "severity": 74,
        "urgency": 73
      },
      "evidence": [
        {
          "publisher": "国連ニュース",
          "url": "https://news.un.org/feed/view/en/story/2026/12/1169036",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "More than a game: How basketball is helping young people find hope, belonging and a future"
    },
    {
      "id": "world-db31967d77",
      "topics": [
        "world"
      ],
      "tags": [
        "防災・気候",
        "国連"
      ],
      "subfield": "国際・外交",
      "kind": "org",
      "publisher": "国連防災機関（UNDRR）",
      "grade": "B",
      "selection_mode": "interest",
      "title": "危機管理ジャーナル",
      "claim": "Journal of Emergency Management は、国際的に認められた第一線の実践的な EM 専門家チームによって編集、執筆、査読が行われています",
      "insight": "",
      "limit": "",
      "url": "https://www.undrr.org/organization/journal-emergency-management",
      "excerpt": "The Journal of Emergency Management is edited, written, and peer-reviewed by an internationally recognized team of the foremost, hands-on EM experts.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 74,
        "severity": 72,
        "urgency": 71
      },
      "evidence": [
        {
          "publisher": "国連防災機関（UNDRR）",
          "url": "https://www.undrr.org/organization/journal-emergency-management",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Journal of Emergency Management"
    },
    {
      "id": "world-91e565871f",
      "topics": [
        "world"
      ],
      "tags": [
        "経済安保",
        "国際情勢",
        "欧州"
      ],
      "subfield": "通商・経済安保",
      "kind": "press",
      "publisher": "Guardian",
      "grade": "B",
      "selection_mode": "interest",
      "title": "トランプ大統領、オンタリオ湖の「レイク・アメリカ」への改名を巡って憤慨して訴訟を起こした",
      "claim": "ニューヨーク州北部政府、先住民由来の名前の「つまらない、違法な」破棄に異議を唱える ニューヨーク州北部の2つの地方自治体が、トランプ政権の「つまらない」と呼ぶものに異議を唱えている",
      "insight": "",
      "limit": "",
      "url": "https://www.theguardian.com/us-news/2026/dec/20/new-york-trump-lawsuit-lake-ontario-america-rename-order",
      "excerpt": "Upstate New York governments dispute what they call ‘petty, unlawful’ discarding of Indigenous-derived name Two local governments in upstate New York are challenging what they call the Trump administration ’s “petty and unlawful” renaming of Lake Ontario to Lake America. Amid an escalating trade war with Canada that he started, Donald Trump signed an executive order in August directing the interior department to change the name of the smallest of the five Great Lakes on the US-Canadian border “within 30 days”. In the Oval Office that day, the US president signed the order at his desk, beside a map propped up on an easel that bore the slogan: “Making the Great Lakes Even Greater”. Continue reading...",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 72,
        "severity": 70,
        "urgency": 69
      },
      "evidence": [
        {
          "publisher": "Guardian",
          "url": "https://www.theguardian.com/us-news/2026/dec/20/new-york-trump-lawsuit-lake-ontario-america-rename-order",
          "result": "support"
        }
      ],
      "background": "その日、米国大統領は大統領執務室で、「五大湖をさらに偉大に」というスローガンが書かれた地図をイーゼルに立てかけ、自分の机で命令書に署名した",
      "watch_metrics": [],
      "original_title": "Trump sued over renaming Lake Ontario ‘Lake America’ in a fit of pique"
    },
    {
      "id": "world-339251766d",
      "topics": [
        "world"
      ],
      "tags": [
        "欧州",
        "国際情勢"
      ],
      "subfield": "国際・外交",
      "kind": "press",
      "publisher": "BBC",
      "grade": "C",
      "selection_mode": "explore",
      "title": "欧州捜査当局、セルビアによる致死的爆発の原因究明を支援",
      "claim": "ユーロジャストのチームは、地元検察が妨害行為の疑いと欧州各地からのドローン攻撃を比較するのを支援する",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/cvrllr2w18n0o?at_medium=RSS&at_campaign=rss",
      "excerpt": "A team from Eurojust will help local prosecutors compare suspected sabotage and drone attacks from elsewhere in Europe.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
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
          "url": "https://www.bbc.co.uk/news/articles/cvrllr2w18n0o?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "European investigators to help Serbia establish cause of deadly explosion"
    },
    {
      "id": "world-81884557d5",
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
      "selection_mode": "explore",
      "title": "フィリピン大統領、副大統領に元コメディアンのビセンテ・ソット氏を選出",
      "claim": "フィリピン大統領、副大統領に元コメディアンのビセンテ・ソット氏を選出",
      "insight": "",
      "limit": "",
      "url": "https://www.aljazeera.com/video/newsfeed/2026/12/21/philippines-president-picks-ex-comedian-vicente-sotto-as-vp?traffic_source=rss",
      "excerpt": "Philippine’s president picks ex-comedian Vicente ‌Sotto as VP",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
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
          "url": "https://www.aljazeera.com/video/newsfeed/2026/12/21/philippines-president-picks-ex-comedian-vicente-sotto-as-vp?traffic_source=rss",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Philippine’s president picks ex-comedian Vicente ‌Sotto as VP"
    },
    {
      "id": "world-cfcc46b981",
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
      "selection_mode": "explore",
      "title": "北朝鮮の増大する核・ミサイル戦力を可視化",
      "claim": "北朝鮮は6回の核実験を実施し、推定60発の弾頭を保有し、米国に届くミサイルを保有している",
      "insight": "",
      "limit": "",
      "url": "https://www.aljazeera.com/news/2026/12/21/north-koreas-growing-nuclear-and-missile-arsenal-visualised?traffic_source=rss",
      "excerpt": "Pyongyang has carried out six nuclear tests, has an estimated 60 warheads and has missiles that can reach the US.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 64,
        "severity": 62,
        "urgency": 61
      },
      "evidence": [
        {
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/12/21/north-koreas-growing-nuclear-and-missile-arsenal-visualised?traffic_source=rss",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "North Korea’s growing nuclear and missile arsenal, visualised"
    },
    {
      "id": "world-8ad5f5688b",
      "topics": [
        "world"
      ],
      "tags": [
        "国際情勢"
      ],
      "subfield": "国際・外交",
      "kind": "press",
      "publisher": "BBC",
      "grade": "C",
      "selection_mode": "interest",
      "title": "フォー・シーズンズの歌手フランキー・ヴァリさんが92歳で死去",
      "claim": "このアメリカの歌手は 60 年代から 70 年代に名声を博し、「Oh What a Night」や「Can't Take My Eyes Off You」などのヒット曲で知られていました",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/c3y00rpvzy8yo?at_medium=RSS&at_campaign=rss",
      "excerpt": "The American singer rose to fame in the 60s and 70s and was known for hits such as Oh What a Night and Can't Take My Eyes Off You.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-21",
      "eventDate": "2026-12-21",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 63,
        "severity": 61,
        "urgency": 60
      },
      "evidence": [
        {
          "publisher": "BBC",
          "url": "https://www.bbc.co.uk/news/articles/c3y00rpvzy8yo?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Four Seasons singer Frankie Valli dies aged 92"
    }
  ]
};
