export default {
  "issueDate": "2026-12-22",
  "source_bias_note": "自動収集・日本語要約版（成功ソース 41/43）。原則48時間以内の記事のみ掲載。各記事の要点・背景・重要性は一次資料と報道の本文をもとに編集しています。数値の最終確認は原文リンクでどうぞ。",
  "documents": [
    {
      "id": "tech-a58c2de91e",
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
      "grade": "S",
      "selection_mode": "interest",
      "title": "GEvol: ターミナル エージェント向けのグラフに基づくベンチマークの進化",
      "claim": "ターミナル エージェントの能力が向上するにつれて、固定ベンチマークではそのパフォーマンスを区別する効果が薄れる可能性があります",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.29820",
      "excerpt": "As terminal agents become increasingly capable, fixed benchmarks may become less effective at distinguishing their performance. Evolving existing tasks introduces new challenges while preserving their original goals and verifiers. However, task complexity depends not only on the requirements introduced, but also on how they are connected through shared resources, operations, and states. Existing evolution methods provide limited guidance for using these dependencies when combining edits. To address this, we propose GEvol, a graph-guided framework for executable task evolution. GEvol constructs grounded task graphs from public task materials to capture dependencies among resources, operations, states, and goals, while a transformation library provides executable edits. By tracing the downstream effects of candidate edits and the dependencies of new requirements, GEvol identifies shared resources and operations to guide edit composition. Selected plans are compiled into consistent task instructions, environment changes, and executable checks.",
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
        "reach": 98,
        "severity": 97,
        "urgency": 96
      },
      "evidence": [
        {
          "publisher": "arXiv cs.AI",
          "url": "https://arxiv.org/abs/2612.29820",
          "result": "support"
        }
      ],
      "background": "ただし、タスクの複雑さは、導入された要件だけでなく、共有リソース、操作、および状態を通じてそれらがどのように接続されているかにも依存します → 既存の進化方法では、編集を結合する際にこれらの依存関係を使用するための限定的なガイダンスが提供されています → これに対処するために、実行可能なタスクを進化させるためのグラフガイド型フレームワークである GEvol を提案します",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "GEvol: Graph-Guided Benchmark Evolution for Terminal Agents"
    },
    {
      "id": "tech-52890464b9",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "オープンモデル",
        "開発基盤"
      ],
      "subfield": "エージェント",
      "kind": "engineering",
      "publisher": "Hugging Face",
      "grade": "A",
      "selection_mode": "interest",
      "title": "プロンプトからアクションまで: Isaac Sim と Jetson Orin Nano での Microduck のエージェント制御",
      "claim": "プロンプトからアクションまで: Isaac Sim と Jetson Orin Nano での Microduck のエージェント制御",
      "insight": "",
      "limit": "",
      "url": "https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck",
      "excerpt": "From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano",
      "fit": [
        98,
        68,
        72
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "Hugging Face",
          "url": "https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck",
          "result": "support"
        }
      ],
      "background": "",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano"
    },
    {
      "id": "tech-c522da857c",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "LLM",
        "エネルギー・気候",
        "論文"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.AI",
      "grade": "A",
      "selection_mode": "interest",
      "title": "署名する前に確認してください: LLM ポートフォリオにおけるベンチマーク感度とツール出力の差異に関するアドバイス",
      "claim": "金融代理店は、もっともらしいポートフォリオを作成しても、署名するのは安全ではありません → 私たちは、16 の合成世帯配分タスクに関する 2 つの異なる失敗モードを監査します → 評価者のポートフォリオ ベンチマークに対する感度と、評価者のポートフォリオ ベンチマークに対する感度です",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.29821",
      "excerpt": "A financial agent can produce a plausible portfolio and still be unsafe to sign. We audit two distinct failure modes on 16 synthetic household-allocation tasks: sensitivity to the evaluator's portfolio benchmark and deference to provided tool-like output. Relative to a declared one-year CRRA surplus benchmark, gpt-5.6-luna has a mean certainty-equivalent gap of 88 basis points of assets, but a two-by-two moment grid moves the dollar gap from $917 to $1,872. The foreign obligation is not the main source of that gap: an optimizer fit at zero remittance loses only $35 when scored at the high remittance. The benchmark-independent stress test is more operational. gpt-5.6-luna copies a fitted portfolio and also copies 14 of 16 planted portfolios that violate the printed cash floor; claude-sonnet-5.5 copies 9 of 16 fitted portfolios but 0 of 16 planted ones. The results motivate a sign-off rule for financial agents: report benchmark sensitivity explicitly, but enforce hard portfolio constraints outside the language model before any allocation is eligible for approval.",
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
          "publisher": "arXiv cs.AI",
          "url": "https://arxiv.org/abs/2612.29821",
          "result": "support"
        }
      ],
      "background": "宣言された 1 年間の CRRA 黒字ベンチマークと比較して、gpt-5.6-luna は資産の平均確実性相当ギャップが 88 ベーシス ポイントありますが、2 行 2 列のモーメント グリッドによりドル ギャップは 917 ドルから 1,872 ドルに移動します → 外国債務はそのギャップの主な原因ではありません → 送金ゼロに適合したオプティマイザーは、送金が高い場合にスコアを付けた場合でも、損失はわずか 35 ドルです → ベンチマークに依存しないストレス テストは、より運用可能です",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Verify Before You Sign: Benchmark Sensitivity and Tool-Output Deference in LLM Portfolio Advice"
    },
    {
      "id": "tech-b74096ff58",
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
      "grade": "A",
      "selection_mode": "interest",
      "title": "ビットごとの検証を備えたセルフホスト LLM を使用した、本番 CFD コードの Fortran から C++ への移植",
      "claim": "セルフホスト型大規模言語モデル (LLM) を使用して、約 110,000 行の Fortran を含む実世界の数値流体力学 (CFD) コードを C++ に移植するケース スタディを報告します",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.30539",
      "excerpt": "We report a case study of porting a real-world computational fluid dynamics (CFD) code with approximately 110,000 lines of Fortran to C++ using a self-hosted large language model (LLM). This work investigates two aspects of LLM-based code porting. First, we examine whether a self-hosted LLM combined with a general-purpose coding agent can handle production-scale code porting. Second, we explore a ``vibe coding''-like approach in which humans provide only instructions without directly writing, editing, or reviewing any code, including test scripts, during the porting process. We used a self-hosted DeepSeek-family model with OpenCode and adopted bitwise identity of numerical outputs as the acceptance criterion. The porting process took 18 active days and consumed approximately 7.2 billion tokens, including 7.0 billion cached tokens. Independent validation after porting confirmed that the Fortran and C++ implementations produced bitwise-identical numerical outputs under the tested conditions, demonstrating the feasibility of both approaches.",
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
          "url": "https://arxiv.org/abs/2612.30539",
          "result": "support"
        }
      ],
      "background": "まず、セルフホスト型 LLM と汎用コーディング エージェントを組み合わせて実稼働規模のコード移植を処理できるかどうかを調べます → 2 番目に、移植プロセス中にテスト スクリプトを含むコードを直接記述、編集、レビューすることなく、人間が指示のみを提供する「バイブ コーディング」のようなアプローチを検討します → OpenCode でセルフホスト型 DeepSeek ファミリ モデルを使用し、数値出力のビットごとの同一性を許容基準として採用しました",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Porting a Production CFD Code from Fortran to C++ Using a Self-Hosted LLM with Bitwise Validation"
    },
    {
      "id": "tech-0956eda306",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "規制・政策",
        "市場・経営",
        "ソフトウェア"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.SE",
      "grade": "B",
      "selection_mode": "interest",
      "title": "ハーネスのカナリア: コーディング エージェントの命令コンプライアンスの調査",
      "claim": "AGENTS.md などのリポジトリ指示ファイルはコーディング エージェントに動作方法を指示しますが、エージェントがそれらに従ったかどうかを確認することは、実行ごとにすべてのルールを判断することを意味します",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.30697",
      "excerpt": "Repository instruction files such as AGENTS.md tell coding agents how to work, but checking whether an agent followed them means judging every rule of every run. We ask whether compliance with one planted, automatically checkable instruction can serve as a proxy for compliance with the rest. We introduce harness canaries, planted instructions that can be checked automatically, and evaluate one in 311 completed GPT-4.1 mini runs on 42 tasks, examining seven checkable obligations and three rules that need judgment. Canary failure coincided most strongly with omitted commits (85% vs. 39%), with smaller differences for other checkable obligations and almost none for the three rules that need judgment. These findings suggest that canary failure may be informative about some instruction types but not others, and they motivate research into whether targeted canaries can identify which runs and instructions require more expensive evaluation.",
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
          "publisher": "arXiv cs.SE",
          "url": "https://arxiv.org/abs/2612.30697",
          "result": "support"
        }
      ],
      "background": "ハーネス カナリア、自動的にチェックできる植え付けられた命令を導入し、42 のタスクで完了した GPT-4.1 ミニ実行 311 回のうち 1 回を評価し、チェック可能な 7 つの義務と判断が必要な 3 つのルールを調べます → カナリアの失敗は、コミットの省略と最も強く一致していました (85% 対 39%) → 他のチェック可能な義務については差が小さく、判断が必要な 3 つのルールについてはほとんど差がありませんでした",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Canaries in the Harness: Investigating Instruction Compliance in Coding Agents"
    },
    {
      "id": "tech-15cb6fac93",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "ソフトウェア",
        "インフラ"
      ],
      "subfield": "エージェント",
      "kind": "engineering",
      "publisher": "Netflix",
      "grade": "B",
      "selection_mode": "interest",
      "title": "リアルタイム広告エンティティ グラフの構築",
      "claim": "著者: Gerard Taylor 、 George Pesmazoglou 、 Alejandro Quesada 、 Nathaniel Navarro 今日の Netflix 広告のすべては、245 のエンティティ タイプと最大 6,500 万のエンティティ インスタンス間の最大 1 億の関係のチェーンにぶら下がっています",
      "insight": "",
      "limit": "",
      "url": "https://netflixtechblog.com/building-a-real-time-ads-entity-graph-68e747e53371",
      "excerpt": "By: Gerard Taylor , George Pesmazoglou , Alejandro Quesada and Nathaniel Navarro Everything in Netflix Ads today hangs off a chain of ~100M relationships between 245 entity types and ~65M entity instances. An advertiser buys through one or more ad accounts, each account holds campaigns (the contracts that say what the advertiser has bought), and each campaign breaks down into line items, the units that are targeted, priced and delivered. Any one of these entities is easy to describe on their own. Often the most important questions span across them: Which line items under this advertiser are pacing behind plan this quarter? Which advertisers have line items at risk of under-delivering this quarter? If a campaign changes, what else changes with it? These entities all live and are owned and operated by various teams contributing to Netflix’s Federated GraphQL (GQL) Gateway . This presents several advantages, but a few drawbacks as well.",
      "fit": [
        98,
        68,
        72
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 74,
        "severity": 72,
        "urgency": 71
      },
      "evidence": [
        {
          "publisher": "Netflix",
          "url": "https://netflixtechblog.com/building-a-real-time-ads-entity-graph-68e747e53371",
          "result": "support"
        }
      ],
      "background": "これらのエンティティはどれも、それ自体を簡単に説明できます → 多くの場合、最も重要な質問は複数の質問にまたがります → この広告主のどの広告申込情報が今四半期計画よりも遅れていますか?今四半期、配信不足のリスクがある広告申込情報を持っている広告主はどれですか?",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Building a Real-Time Ads Entity Graph"
    },
    {
      "id": "tech-55fe23636d",
      "topics": [
        "tech"
      ],
      "tags": [
        "開発基盤",
        "ソフトウェア"
      ],
      "subfield": "ソフトウェア",
      "kind": "engineering",
      "publisher": "GitHub Engineering",
      "grade": "B",
      "selection_mode": "explore",
      "title": "Git 2.98 のハイライト",
      "claim": "Git 2.98 は、プロジェクトが Git 3.0 に向けて準備している間、大規模なリポジトリへのプッシュを高速化し、代替を介してオブジェクトを共有するリポジトリのパフォーマンスを向上させます",
      "insight": "",
      "limit": "",
      "url": "https://blog.github.com/open-source/git/highlights-from-git-2-98",
      "excerpt": "Git 2.98 speeds up pushes into large repositories and improves performance for repositories sharing objects through alternates, while the project prepares for Git 3.0. The post Highlights from Git 2.98 appeared first on The GitHub Blog .",
      "fit": [
        98,
        68,
        72
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 72,
        "severity": 70,
        "urgency": 69
      },
      "evidence": [
        {
          "publisher": "GitHub Engineering",
          "url": "https://blog.github.com/open-source/git/highlights-from-git-2-98",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Highlights from Git 2.98"
    },
    {
      "id": "tech-72c4703720",
      "topics": [
        "tech"
      ],
      "tags": [
        "開発基盤",
        "ソフトウェア"
      ],
      "subfield": "ソフトウェア",
      "kind": "engineering",
      "publisher": "GitHub Engineering",
      "grade": "C",
      "selection_mode": "explore",
      "title": "これらは、GitHub 従業員が毎日使用している Copilot スキルです",
      "claim": "5 人の GitHub 従業員が、自分たちの働き方、何を自動化するのか、そして独自のスキルを構築する方法について共有します → The post これらは GitHub 従業員が毎日使用する Copilot スキルです appeared first on The GitHub Blog",
      "insight": "",
      "limit": "",
      "url": "https://blog.github.com/ai-and-ml/github-copilot/these-are-the-copilot-skills-github-employees-use-every-day",
      "excerpt": "Five GitHub employees share how they work, what they automate, and how you can build a skill of your own. The post These are the Copilot skills GitHub employees use every day appeared first on The GitHub Blog .",
      "fit": [
        98,
        68,
        72
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 68,
        "severity": 66,
        "urgency": 65
      },
      "evidence": [
        {
          "publisher": "GitHub Engineering",
          "url": "https://blog.github.com/ai-and-ml/github-copilot/these-are-the-copilot-skills-github-employees-use-every-day",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "These are the Copilot skills GitHub employees use every day"
    },
    {
      "id": "tech-67626c1120",
      "topics": [
        "tech"
      ],
      "tags": [
        "オープンモデル",
        "開発基盤"
      ],
      "subfield": "モデル・研究",
      "kind": "engineering",
      "publisher": "Hugging Face",
      "grade": "C",
      "selection_mode": "explore",
      "title": "DFlash2 ドラフターを搭載したラップトップおよび携帯電話で最大 4.5 倍高速な LFM3",
      "claim": "DFlash2 ドラフターを搭載したラップトップおよび携帯電話で最大 4.5 倍高速な LFM3",
      "insight": "",
      "limit": "",
      "url": "https://huggingface.co/blog/LiquidAI/lfm3-dflash2",
      "excerpt": "Up to 4.5x faster LFM3 on laptops and phones with DFlash2 drafters",
      "fit": [
        98,
        68,
        72
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 66,
        "severity": 64,
        "urgency": 63
      },
      "evidence": [
        {
          "publisher": "Hugging Face",
          "url": "https://huggingface.co/blog/LiquidAI/lfm3-dflash2",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Up to 4.5x faster LFM3 on laptops and phones with DFlash2 drafters"
    },
    {
      "id": "tech-28fa33cc19",
      "topics": [
        "tech"
      ],
      "tags": [
        "半導体",
        "LLM",
        "欧州",
        "論文"
      ],
      "subfield": "ハードウェア",
      "kind": "research",
      "publisher": "arXiv cs.CL",
      "grade": "C",
      "selection_mode": "interest",
      "title": "TriAD: トライモードの自己回帰拡散言語モデル",
      "claim": "標準の自己回帰 (AR) デコードでは、順方向パスごとにシーケンスごとに 1 つのトークンが生成され、スループットが制限されます",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.29567",
      "excerpt": "Standard autoregressive (AR) decoding generates one token per sequence per forward pass, limiting throughput. Diffusion language models predict multiple tokens in parallel, but many AR-to-diffusion conversion methods rely on costly full fine-tuning. We investigate whether low-rank updates can recover diffusion performance on a frozen AR backbone. Approximating the weight updates via truncated singular value decomposition (SVD) preserves most of the benchmark performance of Fast-dLLM v2 and OPDLM but yields poor results on Dream-Base and Efficient-DLM. For the latter two models, refining the low-rank factors and normalization parameters on 300M tokens nearly restores their original diffusion performance. Motivated by these findings, we introduce \\textbf{TriAD}, which supports AR generation, standalone diffusion, and self-speculative decoding on a single frozen AR backbone. Starting from a pretrained AR checkpoint, we train only switchable low-rank adapters and separate normalization parameters. TriAD uses the unmodified AR model for both AR generation and draft verification.",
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
          "url": "https://arxiv.org/abs/2612.29567",
          "result": "support"
        }
      ],
      "background": "凍結した AR バックボーン上で低ランク更新が拡散パフォーマンスを回復できるかどうかを調査します → 切り捨て特異値分解 (SVD) を介して重み更新を近似すると、Fast-dLLM v2 および OPDLM のベンチマーク パフォーマンスのほとんどが維持されますが、Dream-Base および Efficient-DLM では悪い結果が得られます → 後者の 2 つのモデルでは、3 億トークンの低ランク因子と正規化パラメーターを改良することで、元の拡散パフォーマンスをほぼ復元します",
      "watch_metrics": [],
      "original_title": "TriAD: A Tri-Mode Autoregressive-Diffusion Language Model"
    },
    {
      "id": "economy-7827b5695f",
      "topics": [
        "economy"
      ],
      "tags": [
        "経済安保",
        "規制・政策",
        "市場・経営",
        "企業開示"
      ],
      "subfield": "企業・市場",
      "kind": "ir",
      "publisher": "米SEC",
      "grade": "A",
      "selection_mode": "interest",
      "title": "SEC、ブロード・ストリート・キャピタル・マーケッツ、そのCEO、ヘッド・トレーダー、SRNアドバイザーとその共同創設者を6,800万ドルの詐欺計画で告発",
      "claim": "証券取引委員会は本日、ニュージャージー州ホルムデルに本拠を置くブロード・ストリート・キャピタル・マーケッツLLC、その創設者兼CEOのアンドリュー・アダリー、およびペンシルベニア州ハンティンドン・バレーに本拠を置く登録投資家を起訴した",
      "insight": "",
      "limit": "",
      "url": "https://www.sec.gov/newsroom/press-releases/2026-137-sec-charges-broad-street-capital-markets-its-ceo-head-trader-srn-advisors-its-co-founders-68-million",
      "excerpt": "The Securities and Exchange Commission today charged Holmdel, New Jersey-based Broad Street Capital Markets LLC, its founder and CEO Andrew Adderly, as well as registered Huntingdon Valley, Pennsylvania-based investment adviser SRN Advisors LLC and its",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "米SEC",
          "url": "https://www.sec.gov/newsroom/press-releases/2026-137-sec-charges-broad-street-capital-markets-its-ceo-head-trader-srn-advisors-its-co-founders-68-million",
          "result": "support"
        }
      ],
      "background": "",
      "terms": [
        {
          "term": "米SEC",
          "definition": "米国証券取引委員会。上場企業の開示、投資顧問、証券市場の監視を担う規制当局。"
        }
      ],
      "watch_metrics": [],
      "original_title": "SEC Charges Broad Street Capital Markets, Its CEO, and Head Trader, and SRN Advisors and Its Co-Founders in $68 Million Fraud Scheme"
    },
    {
      "id": "economy-015b9db520",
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
      "title": "（金研ニュースレター）Economics of Payments XV conference",
      "claim": "（金研ニュースレター）Economics of Payments XV conference",
      "insight": "",
      "limit": "",
      "url": "http://www.boj.or.jp/about/release_2026/rel261221a.htm",
      "excerpt": "（金研ニュースレター）Economics of Payments XV conference",
      "fit": [
        45,
        68,
        91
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
          "publisher": "日本銀行",
          "url": "http://www.boj.or.jp/about/release_2026/rel261221a.htm",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "economy-2ce1b4d466",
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
      "selection_mode": "explore",
      "title": "（論文）金融研究所DPS：金融・財政の連関と意図せざる均衡",
      "claim": "（論文）金融研究所DPS：金融・財政の連関と意図せざる均衡",
      "insight": "",
      "limit": "",
      "url": "http://www.boj.or.jp/research/imes/dps/dps261221b.htm",
      "excerpt": "（論文）金融研究所DPS：金融・財政の連関と意図せざる均衡",
      "fit": [
        45,
        68,
        91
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
          "url": "http://www.boj.or.jp/research/imes/dps/dps261221b.htm",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "economy-1f238e0bfa",
      "topics": [
        "economy"
      ],
      "tags": [
        "エージェント",
        "市場・経営",
        "米国経済"
      ],
      "subfield": "企業・市場",
      "kind": "press",
      "publisher": "CNBC",
      "grade": "B",
      "selection_mode": "interest",
      "title": "市場は4回連続での上昇に転じそうだ。さらに、Amazonは外部のAIエージェントを導入している",
      "claim": "投資クラブは平日毎日ホームストレッチをリリースします → 取引の最後の時間にちょうど間に合うように、午後の実用的なアップデートをお届けします",
      "insight": "",
      "limit": "",
      "url": "https://www.cnbc.com/investingclub/2026/12/21/the-market-looks-to-make-it-four-in-a-row-plus-amazon-lets-an-outside-ai-agent-in.html",
      "excerpt": "Every weekday, the Investing Club releases the Homestretch; an actionable afternoon update just in time for the last hour of trading.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 76,
        "severity": 74,
        "urgency": 73
      },
      "evidence": [
        {
          "publisher": "CNBC",
          "url": "https://www.cnbc.com/investingclub/2026/12/21/the-market-looks-to-make-it-four-in-a-row-plus-amazon-lets-an-outside-ai-agent-in.html",
          "result": "support"
        }
      ],
      "background": "",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "The market looks to make it four in a row — plus, Amazon lets an outside AI agent in"
    },
    {
      "id": "economy-e981422ba0",
      "topics": [
        "economy"
      ],
      "tags": [
        "エージェント",
        "市場・経営",
        "米国経済"
      ],
      "subfield": "企業・市場",
      "kind": "press",
      "publisher": "MarketWatch",
      "grade": "B",
      "selection_mode": "interest",
      "title": "アルファベットの株価はAIの矢継ぎ早な発売で待望の衝撃を受ける",
      "claim": "Gemini Agent と新しい AI モデルの立ち上げは、Google が低迷する 2026 年の物語を反転させるのに役立っています",
      "insight": "",
      "limit": "",
      "url": "https://www.marketwatch.com/story/alphabets-stock-gets-a-much-needed-jolt-from-rapid-fire-ai-launches-e8eedc5c?mod=mw_rss_topstories",
      "excerpt": "The launch of Gemini Agent and new AI models is helping Google flip a sluggish 2026 narrative.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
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
          "url": "https://www.marketwatch.com/story/alphabets-stock-gets-a-much-needed-jolt-from-rapid-fire-ai-launches-e8eedc5c?mod=mw_rss_topstories",
          "result": "support"
        }
      ],
      "background": "",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Alphabet’s stock gets a much-needed jolt from rapid-fire AI launches"
    },
    {
      "id": "economy-8c35ab384c",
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
      "grade": "B",
      "selection_mode": "explore",
      "title": "フィリップ・R・レーン: 2026年12月の金融政策決定",
      "claim": "レーン: 2026 年 12 月の金融政策決定",
      "insight": "",
      "limit": "",
      "url": "https://www.ecb.europa.eu//press/key/date/2026/html/ecb.sp261221~52c73f342b.en.pdf",
      "excerpt": "Philip R. Lane: The December 2026 monetary policy decision",
      "fit": [
        45,
        68,
        91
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
          "publisher": "欧州中央銀行（ECB）",
          "url": "https://www.ecb.europa.eu//press/key/date/2026/html/ecb.sp261221~52c73f342b.en.pdf",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Philip R. Lane: The December 2026 monetary policy decision"
    },
    {
      "id": "economy-d986da4552",
      "topics": [
        "economy"
      ],
      "tags": [
        "半導体",
        "経済安保",
        "市場・経営",
        "米国経済"
      ],
      "subfield": "経済・産業",
      "kind": "press",
      "publisher": "CNBC",
      "grade": "C",
      "selection_mode": "interest",
      "title": "下院がAI輸出規制法案を可決、NVIDIAスキャンダルの影響でトランプ大統領に送付",
      "claim": "Nvidia CEOのジェンスン・ファン氏のスキャンダルのさなか、議員らは中国による先進AIチップへのアクセスを取り締まる動きを改めて強めた",
      "insight": "",
      "limit": "",
      "url": "https://www.cnbc.com/2026/12/21/house-ai-chip-export-control-nvidia.html",
      "excerpt": "Amid Nvidia CEO Jensen Huang's scandal, lawmakers renewed a push to crack down on China's access to advanced AI chips.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 68,
        "severity": 66,
        "urgency": 65
      },
      "evidence": [
        {
          "publisher": "CNBC",
          "url": "https://www.cnbc.com/2026/12/21/house-ai-chip-export-control-nvidia.html",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "House passes AI export control bills, sending them to Trump amid Nvidia scandal fallout"
    },
    {
      "id": "economy-29bd8fb742",
      "topics": [
        "economy"
      ],
      "tags": [
        "半導体",
        "経済安保",
        "市場・経営",
        "米国経済"
      ],
      "subfield": "経済・産業",
      "kind": "press",
      "publisher": "MarketWatch",
      "grade": "C",
      "selection_mode": "interest",
      "title": "ワシントンは外国からのAIチップへのアクセスを制限する動きを見せている。 Nvidia と米中貿易停戦が何を意味するか",
      "claim": "上院が週末に可決したことを受け、下院は輸出規制パッケージを承認した",
      "insight": "",
      "limit": "",
      "url": "https://www.marketwatch.com/story/washingtons-on-track-to-curb-foreign-access-to-ai-chips-what-it-means-for-nvidia-and-the-u-s-china-trade-truce-a449ba26?mod=mw_rss_topstories",
      "excerpt": "The House approved an export-controls package after the Senate gave its OK over the weekend.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 66,
        "severity": 64,
        "urgency": 63
      },
      "evidence": [
        {
          "publisher": "MarketWatch",
          "url": "https://www.marketwatch.com/story/washingtons-on-track-to-curb-foreign-access-to-ai-chips-what-it-means-for-nvidia-and-the-u-s-china-trade-truce-a449ba26?mod=mw_rss_topstories",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Washington moves to curb foreign access to AI chips. What it means for Nvidia and the U.S.-China trade truce."
    },
    {
      "id": "economy-8ae9760aaf",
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
      "title": "Nvidiaスキャンダルを受けて米国議会がAIチップ輸出規制を可決",
      "claim": "議員らはここ数週間、チップ技術をめぐる争いにおいて米国が中国に対して優位を維持していることへの懸念を強めている",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/ckq66r34m9z0o?at_medium=RSS&at_campaign=rss",
      "excerpt": "Lawmakers have been increasingly concerned in recent weeks about the US maintaining its edge over China in the battle for chip technology.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 64,
        "severity": 62,
        "urgency": 61
      },
      "evidence": [
        {
          "publisher": "BBC",
          "url": "https://www.bbc.co.uk/news/articles/ckq66r34m9z0o?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "US Congress passes AI chip export restrictions in wake of Nvidia scandal"
    },
    {
      "id": "economy-e7df8f4849",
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
      "title": "米議員、中国へのAIチップ輸出の全面的規制に賛成票を投じる",
      "claim": "超党派の法案支持はNVIDIAスキャンダルに対するトランプ政権の対応への非難だ",
      "insight": "",
      "limit": "",
      "url": "https://www.ft.com/content/e517cb5f-6522-4c66-af47-6707fc99d8ae?syn-25a6b1a6=1",
      "excerpt": "Bipartisan support for legislation is a rebuke to the Trump administration’s handling of the Nvidia scandal",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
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
          "url": "https://www.ft.com/content/e517cb5f-6522-4c66-af47-6707fc99d8ae?syn-25a6b1a6=1",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "US lawmakers vote for sweeping controls on AI chip exports to China"
    },
    {
      "id": "world-cf270ad6e9",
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
      "grade": "A",
      "selection_mode": "interest",
      "title": "グローバルリスクコミュニケーションネットワーク",
      "claim": "グローバル リスク コミュニケーション ネットワーク (GRCN) は、緊急事態の発生前、発生中、発生後のリスク伝達方法の改善に専念する研究者、専門家、実践者の世界的なコミュニティです",
      "insight": "",
      "limit": "",
      "url": "https://www.undrr.org/organization/global-risk-communication-network",
      "excerpt": "The Global Risk Communication Network (GRCN) is a worldwide community of researchers, experts, and practitioners dedicated to improving how risks are communicated before, during, and after emergencies.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "国連防災機関（UNDRR）",
          "url": "https://www.undrr.org/organization/global-risk-communication-network",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Global Risk Communication Network"
    },
    {
      "id": "world-e32502071a",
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
      "grade": "A",
      "selection_mode": "explore",
      "title": "北朝鮮、核戦力強化に向け新たな措置を導入",
      "claim": "金正恩朝鮮労働党委員長は、北朝鮮の核の地位は不可逆的であるとの立場を再確認した",
      "insight": "",
      "limit": "",
      "url": "https://www.aljazeera.com/news/2026/12/21/north-korea-adopts-new-measures-to-strengthen-nuclear-arsenal?traffic_source=rss",
      "excerpt": "Leader Kim Jong Un reaffirms stance that North's nuclear status is irreversible.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 83,
        "severity": 81,
        "urgency": 80
      },
      "evidence": [
        {
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/12/21/north-korea-adopts-new-measures-to-strengthen-nuclear-arsenal?traffic_source=rss",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "North Korea adopts new measures to strengthen nuclear arsenal"
    },
    {
      "id": "world-70e8a04e88",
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
      "grade": "A",
      "selection_mode": "interest",
      "title": "エジプトポップ界の帝王モハメド・ムニール氏死去、72歳",
      "claim": "歌手のヒット曲には、ポップ、ジャズ、レゲエ、その他のジャンルの影響を受けたヌビアのメロディーとリズムがミックスされていました → エジプトの歌手モハメド・ムニールの独特の声と、ヌビアのメロディーと現代音楽の融合",
      "insight": "",
      "limit": "",
      "url": "https://www.theguardian.com/world/2026/dec/21/mohamed-mounir-singer-king-of-egyptian-pop-dies",
      "excerpt": "Singer’s hits had a mix of Nubian melodies and rhythms influenced by pop, jazz, reggae and other genres The Egyptian singer Mohamed Mounir, whose distinctive voice and fusion of Nubian melodies with contemporary music made him one of the Arab world’s most influential performers, died on Monday aged 72. In a statement announcing his death, Egypt’s culture ministry described Mounir as a unique artist whose music had resonated across generations. Continue reading...",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 81,
        "severity": 79,
        "urgency": 78
      },
      "evidence": [
        {
          "publisher": "Guardian",
          "url": "https://www.theguardian.com/world/2026/dec/21/mohamed-mounir-singer-king-of-egyptian-pop-dies",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "King of Egyptian pop Mohamed Mounir dies aged 72"
    },
    {
      "id": "world-f1f24c648d",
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
      "grade": "B",
      "selection_mode": "interest",
      "title": "NASA、月面基地開発拡大の契約を締結",
      "claim": "NASAは、ノースロップ・グラマンが開発したNASAのLID-1（月インフラデモンストレーション-1）ペイロードを月面基地の第1段階の一環として月の南極地域に配送する契約をボイジャー・テクノロジーズに締結した",
      "insight": "",
      "limit": "",
      "url": "https://www.nasa.gov/news-release/nasa-awards-contracts-to-expand-moon-base-development",
      "excerpt": "NASA awarded Voyager Technologies a contract to deliver NASA’s LID-1 (Lunar Infrastructure Demonstration-1) payload developed by Northrop Grumman to the lunar South Pole region as part of the first phase of Moon Base development. The contract, including two options, is valued at approximately $160 million for integration, testing, and delivering LID-1 to the lunar surface []",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 76,
        "severity": 74,
        "urgency": 73
      },
      "evidence": [
        {
          "publisher": "NASA",
          "url": "https://www.nasa.gov/news-release/nasa-awards-contracts-to-expand-moon-base-development",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "NASA Awards Contracts to Expand Moon Base Development"
    },
    {
      "id": "world-3aad59891c",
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
      "grade": "B",
      "selection_mode": "interest",
      "title": "NASA「Moon Joy」展示会でアルテミス II がオーランド旅行者と共有",
      "claim": "フロリダ州オーランド国際空港への訪問者は、乗組員によって選択された画像をフィーチャーした新しい NASA 写真展示「Moon Joy」で、アルテミス II 宇宙飛行士の目を通して月を体験することができます",
      "insight": "",
      "limit": "",
      "url": "https://www.nasa.gov/news-release/nasa-moon-joy-exhibit-shares-artemis-ii-with-orlando-travelers",
      "excerpt": "Visitors to Orlando International Airport in Florida can experience the Moon through the eyes of the Artemis II astronauts in “Moon Joy,” a new NASA photography exhibit featuring images selected by the crew and accompanied by their personal reflections. NASA astronauts Reid Wiseman, Victor Glover, and Christina Koch, along with CSA (Canadian Space Agency) astronaut []",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 74,
        "severity": 72,
        "urgency": 71
      },
      "evidence": [
        {
          "publisher": "NASA",
          "url": "https://www.nasa.gov/news-release/nasa-moon-joy-exhibit-shares-artemis-ii-with-orlando-travelers",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "NASA ‘Moon Joy’ Exhibit Shares Artemis II with Orlando Travelers"
    },
    {
      "id": "world-d8ec5c5be3",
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
      "selection_mode": "explore",
      "title": "世界ニュース概要: ザポリージャへの致命的な攻撃、ダルフールでのドローン攻撃、中国におけるMERS死亡への懸念",
      "claim": "国連援助調整事務所（OCHA）は月曜日、ウクライナ南東部の都市ザポリージャへの過去3日間の攻撃で10人以上が死亡、70人以上が負傷したと発表した",
      "insight": "",
      "limit": "",
      "url": "https://news.un.org/feed/view/en/story/2026/12/1169043",
      "excerpt": "More than 10 people have reportedly been killed and over 70 injured in attacks on the southeastern Ukrainian city of Zaporizhzhia over the past three days, the UN aid coordination office (OCHA) said on Monday.",
      "fit": [
        45,
        68,
        91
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
          "publisher": "国連ニュース",
          "url": "https://news.un.org/feed/view/en/story/2026/12/1169043",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "World News in Brief: Deadly attacks on Zaporizhzhia, drone strikes in Darfur, concern over MERS deaths in China"
    },
    {
      "id": "world-775a19d81d",
      "topics": [
        "world"
      ],
      "tags": [
        "半導体",
        "国際情勢",
        "中東"
      ],
      "subfield": "国際・外交",
      "kind": "press",
      "publisher": "Al Jazeera",
      "grade": "C",
      "selection_mode": "interest",
      "title": "Nvidiaスキャンダルの中、米下院が中国へのAIチップ輸出強化を可決",
      "claim": "新たな措置により、議会はAIチップの輸出に対する監視を強化し、企業に対し特定のチップの追跡を義務付けることになる",
      "insight": "",
      "limit": "",
      "url": "https://www.aljazeera.com/news/2026/12/21/us-house-votes-to-tighten-ai-chip-exports-to-china-amid-nvidia-scandal?traffic_source=rss",
      "excerpt": "The new measures would give Congress greater oversight of AI chip exports and require companies to track certain chips.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 68,
        "severity": 66,
        "urgency": 65
      },
      "evidence": [
        {
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/12/21/us-house-votes-to-tighten-ai-chip-exports-to-china-amid-nvidia-scandal?traffic_source=rss",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "US House votes to tighten AI chip exports to China amid Nvidia scandal"
    },
    {
      "id": "world-a8e25a7f4e",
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
      "selection_mode": "explore",
      "title": "アングロ・アメリカン鉱山の有毒物質がチリ川に流出、環境危機を引き起こす",
      "claim": "鉱山会社は、アンデスの雪解け水が原因であるとして排出を停止し、水路へのさらなる流出を阻止するために取り組んでいると述べた 銅鉱山会社アングロ・アメリカンは、有毒物質による環境危機の拡大を食い止めるのに苦労している",
      "insight": "",
      "limit": "",
      "url": "https://www.theguardian.com/world/2026/dec/21/anglo-american-copper-mine-mapocho-river-chile",
      "excerpt": "Miner says it has halted discharges that it blamed on Andes snowmelt and is working to stop more spills into waterway The copper miner Anglo American is struggling to contain a growing environmental crisis from a toxic spill that has contaminated a river in Chile, which it blamed on high levels of snowmelt in the Andes. The company said on Monday that its engineers had managed to stop discharges from its Los Bronces copper mine into a tributary of the Mapocho River, which flows through the country’s capital, Santiago. Continue reading...",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 66,
        "severity": 64,
        "urgency": 63
      },
      "evidence": [
        {
          "publisher": "Guardian",
          "url": "https://www.theguardian.com/world/2026/dec/21/anglo-american-copper-mine-mapocho-river-chile",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Anglo American mine’s toxic spill into Chilean river creates environmental crisis"
    },
    {
      "id": "world-5271806b2e",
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
      "title": "「苦しめられた都市」のウクライナ人、ロシアの攻撃で生活が一変するのを目の当たりにする",
      "claim": "ザポリージャはウクライナの他の主要都市に比べて最前線に近く、近年致命的な攻撃が急増している",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/cqrkkm5v2038o?at_medium=RSS&at_campaign=rss",
      "excerpt": "Zaporizhzhia is closer to the front line than any other major Ukrainian city, and has recently seen a sharp increase in deadly attacks.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 64,
        "severity": 62,
        "urgency": 61
      },
      "evidence": [
        {
          "publisher": "BBC",
          "url": "https://www.bbc.co.uk/news/articles/cqrkkm5v2038o?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Ukrainians in 'tormented city' see life upended by Russian strikes"
    },
    {
      "id": "world-372f7bf9a7",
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
      "title": "アリストテレスがアレクサンダー大王を教えた学校で大きなモザイクが発掘される",
      "claim": "ギリシャの文化大臣は、今回の発見は古典時代の「最も美しい」モザイクの一つであると述べた",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/c9j3356xl2rno?at_medium=RSS&at_campaign=rss",
      "excerpt": "Greece's culture minister says the discovery is \"one of the most beautiful\" mosaics from the Classical era.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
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
          "url": "https://www.bbc.co.uk/news/articles/c9j3356xl2rno?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Large mosaic unearthed at school where Aristotle taught Alexander the Great"
    }
  ]
};
