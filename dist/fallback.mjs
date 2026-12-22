export default {
  "issueDate": "2026-12-23",
  "source_bias_note": "自動収集・日本語要約版（成功ソース 41/43）。原則48時間以内の記事のみ掲載。各記事の要点・背景・重要性は一次資料と報道の本文をもとに編集しています。数値の最終確認は原文リンクでどうぞ。",
  "documents": [
    {
      "id": "tech-eb81d036c4",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "セキュリティ",
        "欧州",
        "論文"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.AI",
      "grade": "S",
      "selection_mode": "interest",
      "title": "プライバシー最優先のマルチエージェント AI を活用した SBIRT 用仮想カウンセラー: 大規模なアバター モデルとゼロ保持アーキテクチャの統合",
      "claim": "スクリーニング、簡易介入、および治療への紹介 (SBIRT) フレームワークは物質使用の問題の早期発見に重要ですが、その臨床導入はリソースの制約と患者によって妨げられています",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.31537",
      "excerpt": "The Screening, Brief Intervention, and Referral to Treatment (SBIRT) framework is critical for early detection of substance use problems, yet its clinical adoption is impeded by resource constraints and patient reluctance to disclose sen- sitive behaviors. While Large Language Models (LLMs) offer conversational capabilities, their clinical deployment is limited by unreliable protocol adherence and privacy concerns. We introduce a Privacy-First Multi-Agent Virtual Counselor that operationalizes SBIRT by treating LLMs as protocol-driven generators governed by an explicit state machine, rather than autonomous decision-makers. Our blackboard-based architecture orchestrates specialized agents for screening such as AUDIT (Alcohol Use Disorders Identification Tests) and DAST (Drug Abuse Screening Test), motivational interviewing, and crisis response, achieving 97.2% protocol accuracy and 98.8% crisis detection recall on 500 simulated profiles.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-22",
      "eventDate": "2026-12-22",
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
          "url": "https://arxiv.org/abs/2612.31537",
          "result": "support"
        }
      ],
      "background": "LLM を自律的な意思決定者ではなく、明示的なステート マシンによって管理されるプロトコル駆動のジェネレーターとして扱うことで、SBIRT を運用可能にするプライバシー優先マルチエージェント仮想カウンセラーを導入します → 当社の黒板ベースのアーキテクチャは、AUDIT (アルコール使用障害識別テスト) や DAST (薬物乱用スクリーニング テスト) などのスクリーニング、動機付け面接、危機対応のための専門エージェントを調整し、97.2% のプロトコル精度と 98.8% の危機検出を達成します",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Privacy-First Multi-Agent AI Powered Virtual Counselor for SBIRT: Integrating Large Avatar Models with Zero-Retention Architectures"
    },
    {
      "id": "tech-d3de2dde97",
      "topics": [
        "tech"
      ],
      "tags": [
        "インフラ",
        "セキュリティ"
      ],
      "subfield": "モデル・研究",
      "kind": "engineering",
      "publisher": "Cloudflare",
      "grade": "S",
      "selection_mode": "explore",
      "title": "Autonomous WAF の導入: 攻撃は次のパターンにあります",
      "claim": "AI エージェントは、無害に見えるリクエストを含むアプリケーションを一度に 1 つずつ調査します → Autonomous WAF は、ゾーンのトラフィックが数分にわたってどのように動作するかを監視し、攻撃キャンペーンや異常を特定し、それらを阻止するルールを推奨します",
      "insight": "",
      "limit": "",
      "url": "https://blog.cloudflare.com/autonomous-waf",
      "excerpt": "AI agents probe applications with requests that look harmless one at a time. Autonomous WAF watches how a zone's traffic behaves over minutes, spots attack campaigns and anomalies, and recommends a rule to stop them. It’s available in closed beta and will be an optional feature of Cloudflare WAF.",
      "fit": [
        98,
        68,
        72
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 97,
        "severity": 95,
        "urgency": 94
      },
      "evidence": [
        {
          "publisher": "Cloudflare",
          "url": "https://blog.cloudflare.com/autonomous-waf",
          "result": "support"
        }
      ],
      "background": "これはクローズドベータ版で利用可能で、Cloudflare WAF のオプション機能になります",
      "watch_metrics": [],
      "original_title": "Introducing Autonomous WAF: The attack is in the pattern"
    },
    {
      "id": "tech-a4b0cfc676",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "開発基盤",
        "ソフトウェア"
      ],
      "subfield": "エージェント",
      "kind": "engineering",
      "publisher": "GitHub Engineering",
      "grade": "A",
      "selection_mode": "interest",
      "title": "データ分析エージェントがリクエスト間で学習できるとしたらどうなるでしょうか?",
      "claim": "これは、自己改善型の分析エージェントへの第一歩です → The post データ分析エージェントがリクエストの間に学習できるとしたらどうなるでしょうか?最初に登場したのは GitHub ブログ です",
      "insight": "",
      "limit": "",
      "url": "https://blog.github.com/ai-and-ml/github-copilot/qubot-season-two-how-githubs-in-house-analytics-agent-learned-to-dream",
      "excerpt": "This is a first step toward a self-improving analytics agent. The post What if your data analytics agent can learn in between requests? appeared first on The GitHub Blog .",
      "fit": [
        98,
        68,
        72
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "GitHub Engineering",
          "url": "https://blog.github.com/ai-and-ml/github-copilot/qubot-season-two-how-githubs-in-house-analytics-agent-learned-to-dream",
          "result": "support"
        }
      ],
      "background": "最初に登場したのは GitHub ブログ です",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "What if your data analytics agent can learn in between requests?"
    },
    {
      "id": "tech-f956ba8ff4",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "セキュリティ",
        "インフラ"
      ],
      "subfield": "エージェント",
      "kind": "engineering",
      "publisher": "Cloudflare",
      "grade": "A",
      "selection_mode": "interest",
      "title": "最前線からの教訓: AI を活用したサイバー攻撃からの防御",
      "claim": "攻撃者が非運用サイト、API、および盗まれたトークンに対してエージェント フレームワークを展開するため、インシデント対応の問い合わせは 12 月 1 日以来 3,000% 急増しました → これらの攻撃がどのように展開されるか、そしてそれらをブロックする方法は次のとおりです",
      "insight": "",
      "limit": "",
      "url": "https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks",
      "excerpt": "Incident response calls have jumped 3,000% since December 1 as attackers deploy agentic frameworks against non-production sites, APIs, and stolen tokens. Here is how those attacks unfold and how to block them.",
      "fit": [
        98,
        68,
        72
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 83,
        "severity": 81,
        "urgency": 80
      },
      "evidence": [
        {
          "publisher": "Cloudflare",
          "url": "https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks",
          "result": "support"
        }
      ],
      "background": "ARTEX に関するブログ投稿を公開してから 1 か月間で、AI を利用したサイバー攻撃が急増しました → 12 月初旬までに、複数の攻撃者が攻撃活動を加速するためにエージェント攻撃フレームワーク (AOF) を使用し、国民国家が政府の目標を侵害するために AOF を使用していることを観察しました → 当社の REACT インシデント対応ユニットでは、12 月 1 日以来、インシデント対応コールが 3,000% 増加しました",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Lessons from the front lines: Defending against AI-powered cyber attacks"
    },
    {
      "id": "tech-ffd4848685",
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
      "title": "IRCOMPASS: 階層エージェントと IR 再分析による LLVM パスの最適化",
      "claim": "効果的なコンパイラ パス パイプラインを選択すると、標準の最適化レベルを超えてプログラムのパフォーマンスを向上させることができます",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.32574",
      "excerpt": "Selecting effective compiler pass pipelines can improve program performance beyond standard optimization levels. However, existing approaches make limited use of program-specific compiler analyses to coordinate pass decisions across LLVM's hierarchy as transformations reshape the intermediate representation (IR). We present IRCompass, a hierarchical multi-agent framework that uses general purpose large language models (LLMs) to synthesize LLVM pass pipelines without task-specific training. IRCompass selects relevant compiler analyses and combines their results with a knowledge base of pass semantics, dependencies, and legal scopes to guide optimization. A global planner coordinates Module, CGSCC, Function, and Loop agents, whose proposals are composed and validated under LLVM's New Pass Manager. After evaluating candidates on the target hardware, IRCompass reanalyzes the retained transformed IR and combines the updated compiler evidence with measured outcomes to revise subsequent scope and pass choices. This allows the search to revisit optimization opportunities exposed by earlier transformations.",
      "fit": [
        98,
        85,
        72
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
          "publisher": "arXiv cs.SE",
          "url": "https://arxiv.org/abs/2612.32574",
          "result": "support"
        }
      ],
      "background": "汎用ラージ言語モデル (LLM) を使用して、タスク固有のトレーニングを行わずに LLVM パス パイプラインを合成する階層型マルチエージェント フレームワークである IRCompass を紹介します → IRCompass は、関連するコンパイラー分析を選択し、その結果をパス セマンティクス、依存関係、および法的範囲の知識ベースと組み合わせて、最適化をガイドします → グローバル プランナーは、モジュール、CGSCC、関数、およびループ エージェントを調整し、その提案は LLVM の新しいパス マネージャーの下で作成および検証されます",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "IRCOMPASS: LLVM Pass Optimization through Hierarchical Agents and IR Reanalysis"
    },
    {
      "id": "tech-69e1e39356",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "LLM",
        "セキュリティ",
        "論文"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.AI",
      "grade": "B",
      "selection_mode": "interest",
      "title": "DeskEval-Slides: AI プレゼンテーション生成のためのプロダクションに合わせたきめ細かいベンチマーク",
      "claim": "大規模言語モデル (LLM) エージェントは、信頼性が高く使用可能なアーティファクトを生成することが不可欠なオフィス ワークフローで使用されることが増えています",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.31455",
      "excerpt": "Large language model (LLM) agents are increasingly used in office workflows, where generating reliable and usable artifacts is essential. Presentation generation exemplifies this challenge, yet its evaluation remains difficult. Existing benchmarks assess multiple quality dimensions, but aggregate scores can obscure capability-specific failures, while basic validity checks offer limited differentiation among stronger systems. We introduce DeskEval-Slides, a production-aligned benchmark comprising 192 full-deck generation tasks across eight application domains, balancing alignment with real-world request distributions and diverse capability coverage. To enable fine-grained diagnosis, we develop an evidence-grounded evaluation hierarchy. Following an initial validity gate (L0), it assesses structural quality (L1), content reliability (L2), and visual quality (L3). The levels represent progressively demanding criteria rather than strict sequential filters. The evaluation draws on editable structures, rendered layouts, source materials, and visual judgments. Traceable diagnostics, severity-aware penalties, and deduplication support interpretable capability scores.",
      "fit": [
        98,
        85,
        72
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
          "publisher": "arXiv cs.AI",
          "url": "https://arxiv.org/abs/2612.31455",
          "result": "support"
        }
      ],
      "background": "既存のベンチマークは複数の品質側面を評価しますが、スコアを集計すると機能固有の障害が曖昧になる可能性があり、一方、基本的な妥当性チェックでは、より強力なシステム間の差別化が限定的になります → DeskEval-Slides は、8 つのアプリケーション ドメインにわたる 192 のフルデッキ生成タスクで構成され、実際のリクエスト分布と多様な機能範囲との調整のバランスをとった、本番環境に合わせたベンチマークです → きめ細かい診断を可能にするために、証拠に基づいた評価を開発します",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        },
        {
          "term": "VLM",
          "definition": "Vision-Language Model。画像・画面とテキストを同時に理解・処理するマルチモーダルモデル。"
        }
      ],
      "watch_metrics": [],
      "original_title": "DeskEval-Slides: A Production-Aligned, Fine-Grained Benchmark for AI Presentation Generation"
    },
    {
      "id": "tech-c45620f713",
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
      "title": "LLM エージェントを使用した眼科における大規模言語モデルの系統的レビューの自動化",
      "claim": "大規模言語モデル (LLM) は、手動で論文を選別してデータを抽出する負担を軽減することで、文献の体系的なレビューを自動化するアプローチを提供します",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.31549",
      "excerpt": "Large language models (LLMs) present an approach to automate systematic reviews of literature by taking away the burden of manually screening papers and extracting data. Despite their potential, there are several key limitations regarding their accuracy in screening papers and extracting key pieces of data from the full texts of papers. We use two base models (Qwen3-8B and GPT-5) and two agentic systems (one utilizing multi-agent debate to screen papers for relevance, and one utilizing an auxiliary agent to evaluate pieces of evidence extracted from a paper) in order to automate the process of a systematic review, applying it to a systematic review of LLM research and applications in ophthalmology with existing human annotations. We find that this agentic system provides major improvements in performance: the F1 score in screening increases from zero-shot performance from 0.817 to 0.888 for a Qwen-based agent, and from 0.865 to 0.921 for a GPT-based agent. In addition, the accuracy of extraction increases from 0.733 to 0.814 alongside it.",
      "fit": [
        98,
        85,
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
          "publisher": "arXiv cs.CL",
          "url": "https://arxiv.org/abs/2612.31549",
          "result": "support"
        }
      ],
      "background": "私たちは系統的レビューのプロセスを自動化するために、2 つの基本モデル (Qwen3-8B および GPT-5) と 2 つのエージェント システム (1 つはマルチエージェントの議論を利用して論文の関連性を選別するシステム、もう 1 つは補助エージェントを利用して論文から抽出された証拠の一部を評価するシステム) を使用し、システム的レビューのプロセスを自動化し、LLM 研究と既存の人による注釈を使用した眼科への応用の系統的レビューに適用します → このエージェント システムによりパフォーマンスが大幅に向上していることがわかりました (画面の F1 スコア)",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Automating a Systematic Review of Large Language Models in Ophthalmology Using LLM Agents"
    },
    {
      "id": "tech-485b3725f8",
      "topics": [
        "tech"
      ],
      "tags": [
        "LLM",
        "AI基盤",
        "公式発表"
      ],
      "subfield": "モデル・研究",
      "kind": "engineering",
      "publisher": "OpenAI",
      "grade": "B",
      "selection_mode": "interest",
      "title": "金融サービス向けの新しい ChatGPT は GPT-6.3 Astra でよりスマートになります",
      "claim": "GPT-6.3 Astra を使用して金融サービス向けの新しい ChatGPT を探索してください: より強力な財務推論、改善された財務検索、企業スクリーニング ツール、および拡張された財務データ",
      "insight": "",
      "limit": "",
      "url": "https://openai.com/index/chatgpt-financial-services-updates",
      "excerpt": "Explore the new ChatGPT for Financial Services with GPT-6.3 Astra: stronger financial reasoning, improved financial search, company screening tools, and expanded financial data.",
      "fit": [
        98,
        68,
        72
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 72,
        "severity": 70,
        "urgency": 69
      },
      "evidence": [
        {
          "publisher": "OpenAI",
          "url": "https://openai.com/index/chatgpt-financial-services-updates",
          "result": "support"
        }
      ],
      "background": "より強力な財務推論と判断、改善された財務検索、および新しいツールにより、財務専門家はより多くの機会をより深く評価できるようになります → 今月初めに、財務上の推論と判断に大幅な改善をもたらす GPT‑6.3 Astra ⁠ をリリースしました → モデル開発の一環として、財務検索ツールをより効果的に使用できるようにモデルをトレーニングし、複雑な財務文書全体の情報を検索して統合できるようにしました",
      "watch_metrics": [],
      "original_title": "The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra"
    },
    {
      "id": "tech-63f38ec277",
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
      "title": "2026 年の MIT コミュニティ: 1 年を振り返る",
      "claim": "トップ記事では、計画中の量子システム研究所、メトロポリタン美術館のグランドオープン、AI の成長と影響に関する会話などが取り上げられました",
      "insight": "",
      "limit": "",
      "url": "https://news.mit.edu/2026/mit-community-year-review-1222",
      "excerpt": "Top stories highlighted the planned Quantum Systems Laboratory, the grand opening of the Met Warehouse, conversations about the growth and influence of AI, and more.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 68,
        "severity": 66,
        "urgency": 65
      },
      "evidence": [
        {
          "publisher": "MIT News",
          "url": "https://news.mit.edu/2026/mit-community-year-review-1222",
          "result": "support"
        }
      ],
      "background": "MIT ニュース オフィスの Web サイトでダウンロードできる画像は、クリエイティブ コモンズ表示、非営利、改変禁止ライセンスに基づいて、非営利団体、報道機関、および一般の人々に提供されています → 提供された画像は、サイズに合わせてトリミングする以外に変更することはできません → 画像を複製する場合はクレジットラインを使用する必要があります → 以下に提供されていない場合は、画像のクレジットを「MIT」に記載してください → 2026 年、MIT は Quant の発表により、量子科学技術に新たな取り組みを行いました",
      "watch_metrics": [],
      "original_title": "MIT community in 2026: A year in review"
    },
    {
      "id": "tech-dfb12c3f85",
      "topics": [
        "tech"
      ],
      "tags": [
        "AI研究",
        "モデル"
      ],
      "subfield": "モデル・研究",
      "kind": "research",
      "publisher": "Google Research",
      "grade": "C",
      "selection_mode": "explore",
      "title": "Google ショッピングでの埋め込み不要のトピック発見",
      "claim": "Google Researchによる一次発表・公開資料：「Embedding-free topic discovery in Google Shopping」",
      "insight": "",
      "limit": "",
      "url": "https://research.google/blog/embedding-free-topic-discovery-in-google-shopping",
      "excerpt": "Machine Intelligence",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 66,
        "severity": 64,
        "urgency": 63
      },
      "evidence": [
        {
          "publisher": "Google Research",
          "url": "https://research.google/blog/embedding-free-topic-discovery-in-google-shopping",
          "result": "support"
        }
      ],
      "background": "Google Research のスタッフ リサーチ サイエンティストである Alexander Knop 氏と、Google ショッピングのソフトウェア エンジニアである Aymane Lotfi 氏による LLM 主導の反復組織およびパーティショニング エンジン向け会話アーキテクチャは、LLM を使用した個別テキスト ドメイン内で完全に動作する、埋め込みのないトピック検出フレームワークです → ここでは、Google ショッピングの何百万ものクエリにわたって、プライバシーを保護する買い物客の意図インテリジェンスを強化する方法を紹介します → 人々は毎日 10 億回以上 Google で買い物をしています",
      "watch_metrics": [],
      "original_title": "Embedding-free topic discovery in Google Shopping"
    },
    {
      "id": "economy-0570a32005",
      "topics": [
        "economy"
      ],
      "tags": [
        "規制・政策",
        "金融政策",
        "日本経済"
      ],
      "subfield": "経済・産業",
      "kind": "government",
      "publisher": "日本銀行",
      "grade": "A",
      "selection_mode": "explore",
      "title": "日本銀行政策委員会月報（令和8年11月号）",
      "claim": "日本銀行政策委員会月報（令和8年11月号）",
      "insight": "",
      "limit": "",
      "url": "http://www.boj.or.jp/about/organization/policyboard/pb_geppo/pbgp2611.htm",
      "excerpt": "日本銀行政策委員会月報（令和8年11月号）",
      "fit": [
        45,
        68,
        91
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
          "publisher": "日本銀行",
          "url": "http://www.boj.or.jp/about/organization/policyboard/pb_geppo/pbgp2611.htm",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "economy-b71ca3b92d",
      "topics": [
        "economy"
      ],
      "tags": [
        "金融政策",
        "財政",
        "日本経済"
      ],
      "subfield": "財政・マクロ",
      "kind": "government",
      "publisher": "財務省",
      "grade": "A",
      "selection_mode": "explore",
      "title": "流動性供給(第468回)入札において追加発行した国債の銘柄",
      "claim": "流動性供給(第468回)入札において追加発行した国債の銘柄",
      "insight": "",
      "limit": "",
      "url": "https://www.mof.go.jp/jgbs/auction/calendar/nyusatsu/resul20261222a.htm",
      "excerpt": "流動性供給(第468回)入札において追加発行した国債の銘柄",
      "fit": [
        45,
        68,
        91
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
          "publisher": "財務省",
          "url": "https://www.mof.go.jp/jgbs/auction/calendar/nyusatsu/resul20261222a.htm",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "economy-f72eb0b4ad",
      "topics": [
        "economy"
      ],
      "tags": [
        "金融政策",
        "日本経済"
      ],
      "subfield": "財政・マクロ",
      "kind": "government",
      "publisher": "日本銀行",
      "grade": "A",
      "selection_mode": "explore",
      "title": "日本銀行が保有する国債の銘柄別残高",
      "claim": "日本銀行による一次発表・公開資料：「日本銀行が保有する国債の銘柄別残高」",
      "insight": "",
      "limit": "",
      "url": "http://www.boj.or.jp/statistics/boj/other/mei/release/2026/mei261218.xlsx",
      "excerpt": "日本銀行が保有する国債の銘柄別残高",
      "fit": [
        45,
        68,
        91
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
          "publisher": "日本銀行",
          "url": "http://www.boj.or.jp/statistics/boj/other/mei/release/2026/mei261218.xlsx",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "economy-fb28eb836f",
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
      "publisher": "FT",
      "grade": "B",
      "selection_mode": "interest",
      "title": "米国の輸出制限でチップ株株が下落",
      "claim": "月曜日に可決された法案により、米中間の貿易摩擦が再燃する恐れがある",
      "insight": "",
      "limit": "",
      "url": "https://www.ft.com/content/e067585f-172f-41df-9175-4821b3e83215?syn-25a6b1a6=1",
      "excerpt": "Legislation passed on Monday threatens to reignite trade tensions between Washington and Beijing",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 76,
        "severity": 74,
        "urgency": 73
      },
      "evidence": [
        {
          "publisher": "FT",
          "url": "https://www.ft.com/content/e067585f-172f-41df-9175-4821b3e83215?syn-25a6b1a6=1",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Chip stocks fall on US export curbs"
    },
    {
      "id": "economy-d4093173f9",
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
      "grade": "B",
      "selection_mode": "interest",
      "title": "Nvidiaの信用格付け、輸出違反の可能性と経営陣の監督不足を理由にS&Pにより引き下げ",
      "claim": "エヌビディアの財務ファンダメンタルズは引き続き好調だが、「輸出規制違反の可能性や進行中の調査が信用の下振れリスクをもたらしている」とＳ＆Ｐは述べた",
      "insight": "",
      "limit": "",
      "url": "https://www.cnbc.com/2026/12/22/nvidia-nvda-downgrade.html",
      "excerpt": "Nvidia's financial fundamentals remain strong but \"potential export-control violations and ongoing investigations pose downside credit risks,\" S&P said.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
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
          "url": "https://www.cnbc.com/2026/12/22/nvidia-nvda-downgrade.html",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Nvidia credit rating cut by S&P on potential export violations and lack of executive oversight"
    },
    {
      "id": "economy-f1b75bf444",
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
      "grade": "B",
      "selection_mode": "interest",
      "title": "論説: AIチップ輸出法案の脅威は中国の報復を引き起こす可能性が最も高い",
      "claim": "議会はチップ輸出規制を強化する法案を可決した → 半導体製造ツールの制限は、2027年に中国がテクノロジーを超えた報復に拍車をかける可能性がある",
      "insight": "",
      "limit": "",
      "url": "https://www.cnbc.com/2026/12/22/chip-export-controls-china.html",
      "excerpt": "Congress passed a bill to tighten chip export controls. Limits on chipmaking tools could spur China to retaliate beyond tech in 2027.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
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
          "url": "https://www.cnbc.com/2026/12/22/chip-export-controls-china.html",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Op-ed: The AI chip exports bill threat most likely to trigger Chinese retaliation"
    },
    {
      "id": "economy-08ba4f266d",
      "topics": [
        "economy"
      ],
      "tags": [
        "半導体",
        "規制・政策",
        "市場・経営",
        "米国経済"
      ],
      "subfield": "経済・産業",
      "kind": "press",
      "publisher": "MarketWatch",
      "grade": "C",
      "selection_mode": "interest",
      "title": "マッチ法可決後、エヌビディアやその他のチップ株は下落する。中国の次の動きは大きな問題だ",
      "claim": "アナリストらによると、中国は報復する前に、米国とその同盟国がこの規則をどの程度厳密に履行するかを見極めるのを待つ可能性がある",
      "insight": "",
      "limit": "",
      "url": "https://www.marketwatch.com/story/nvidia-and-asml-stock-fall-after-congress-passes-the-match-act-why-beijing-may-hold-its-fire-e17ea024?mod=mw_rss_topstories",
      "excerpt": "China may wait to see how strictly the rule is implemented by the U.S. and its allies before retaliating, analysts say.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 68,
        "severity": 66,
        "urgency": 65
      },
      "evidence": [
        {
          "publisher": "MarketWatch",
          "url": "https://www.marketwatch.com/story/nvidia-and-asml-stock-fall-after-congress-passes-the-match-act-why-beijing-may-hold-its-fire-e17ea024?mod=mw_rss_topstories",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Nvidia and other chip stocks slide after the Match Act passes. China’s next move is the big question."
    },
    {
      "id": "economy-27c766ab67",
      "topics": [
        "economy"
      ],
      "tags": [
        "市場・経営",
        "国際経済"
      ],
      "subfield": "経済・産業",
      "kind": "press",
      "publisher": "BBC",
      "grade": "C",
      "selection_mode": "interest",
      "title": "スーパーマーケットの野菜のお祭りセールが農家の激怒を引き起こす",
      "claim": "農家は、コストの上昇に苦戦している一方で、店頭で野菜の袋が1ペンスで販売されていることに怒っている",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/cmdxxrky7xpeo?at_medium=RSS&at_campaign=rss",
      "excerpt": "Farmers are angry store vegetable bags are being sold for 1p while they struggle with rising costs.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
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
          "url": "https://www.bbc.co.uk/news/articles/cmdxxrky7xpeo?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "農家のラッセル・アボット氏は、今年はこれまで経験した中で最悪の売上だったと述べた 英国のスーパーマーケットでの野菜袋のわずか1ペンスでの販売は、顧客への直接販売に打撃を与え、食品の価値について誤ったメッセージを伝えているとして農家らから怒りの声が上がっている → サフォーク州でトレーラーで野菜を販売しているある農家は、売り上げが激減したとBBCに語り、「スーパーマーケットがやったことは小さな店を潰すことだ」と語った → モリソンズをはじめとするスーパーマーケット、",
      "watch_metrics": [],
      "original_title": "Festive 1p supermarket veg sale causes farmer fury"
    },
    {
      "id": "economy-fef75610c3",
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
      "grade": "C",
      "selection_mode": "interest",
      "title": "39 歳の娘の収入は 115,000 ドルで、家賃なしで暮らしており、退職後の資金は 30,000 ドルあります。追いつくには遅すぎますか？",
      "claim": "「彼女の雇用主は退職金制度を提供していません → 」",
      "insight": "",
      "limit": "",
      "url": "https://www.marketwatch.com/story/she-has-no-plans-for-marriage-my-daughter-39-earns-115-000-lives-rent-free-but-only-has-30-000-for-retirement-what-should-she-do-923c358a?mod=mw_rss_topstories",
      "excerpt": "“Her employer does not offer any retirement plan.”",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 64,
        "severity": 62,
        "urgency": 61
      },
      "evidence": [
        {
          "publisher": "MarketWatch",
          "url": "https://www.marketwatch.com/story/she-has-no-plans-for-marriage-my-daughter-39-earns-115-000-lives-rent-free-but-only-has-30-000-for-retirement-what-should-she-do-923c358a?mod=mw_rss_topstories",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "My daughter, 39, earns $115,000, lives rent-free — and has $30,000 for retirement. Is it too late to catch up?"
    },
    {
      "id": "economy-e2ee024f4e",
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
      "title": "米国のチップ輸出規制が Nvidia と世界に何を意味するか",
      "claim": "強力な法案は、オランダ、日本、韓国を含む米国の同盟国を不安にさせる可能性がある",
      "insight": "",
      "limit": "",
      "url": "https://www.ft.com/content/3b0a28cf-fb16-4eca-b7cc-ad0a500ea35e?syn-25a6b1a6=1",
      "excerpt": "Powerful package of legislation could unsettle American allies, including the Netherlands, Japan and South Korea",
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
          "url": "https://www.ft.com/content/3b0a28cf-fb16-4eca-b7cc-ad0a500ea35e?syn-25a6b1a6=1",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "What US chip export controls will mean for Nvidia and the world"
    },
    {
      "id": "world-b43c4263ed",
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
      "title": "NASA の黄金時代: 歴史的な 2026 年、月から火星まで",
      "claim": "2026 年は NASA にとって歴史的な年でした → アルテミス II ミッションで、50 年以上ぶりに宇宙飛行士を月周回に送り、安全に帰還させたことは始まりにすぎません",
      "insight": "",
      "limit": "",
      "url": "https://www.nasa.gov/news-release/nasas-golden-age-historic-2026-from-moon-to-mars",
      "excerpt": "2026 was a historic year for NASA. Sending astronauts around the Moon for the first time in more than 50 years and bringing them home safely during the Artemis II mission was just the beginning. This year NASA also announced plans for building humanity’s first Moon Base and launched its next-generation Nancy Grace Roman Space []",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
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
          "url": "https://www.nasa.gov/news-release/nasas-golden-age-historic-2026-from-moon-to-mars",
          "result": "support"
        }
      ],
      "background": "今年、NASA は人類初の月面基地を建設する計画も発表し、次世代のナンシー グレース ローマン スペースを打ち上げました []",
      "watch_metrics": [],
      "original_title": "NASA’s Golden Age: Historic 2026, From Moon to Mars"
    },
    {
      "id": "world-e4d8872f9b",
      "topics": [
        "world"
      ],
      "tags": [
        "市場・経営",
        "宇宙",
        "科学"
      ],
      "subfield": "国際・外交",
      "kind": "government",
      "publisher": "NASA",
      "grade": "A",
      "selection_mode": "interest",
      "title": "大マゼラン雲の中で宇宙へ",
      "claim": "NASA のナンシー グレース ローマン宇宙望遠鏡によって撮影され、2026 年 12 月に公開されたこの画像では、大マゼラン雲 (LMC) が星とともに輝いています",
      "insight": "",
      "limit": "",
      "url": "https://www.nasa.gov/image-article/space-out-in-the-large-magellanic-cloud",
      "excerpt": "The Large Magellanic Cloud (LMC) sparkles with stars in this image captured by NASA’s Nancy Grace Roman Space Telescope and released December 2026. The LMC, a satellite galaxy of our Milky Way, is so large and near that it spans a sky area twice as tall and 10 times wider than a full moon covers. []",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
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
          "url": "https://www.nasa.gov/image-article/space-out-in-the-large-magellanic-cloud",
          "result": "support"
        }
      ],
      "background": "NASA+ で無料で、NASA の Space Out でローマンの最初の画像を見てリラックスした旅をお楽しみください → Space Out は、宇宙と地球の超高解像度画像と穏やかな音楽を組み合わせたものです → 画像クレジット: NASA、STScI、カリフォルニア工科大学/IPAC → 画像処理: Joseph DePasquale (STScI)、Alyssa Pagan (STScI)、Robert Hurt (Caltech/IPAC)、Dario Fadda (STScI)、Maxime Rizzo (NASA Goddard)",
      "watch_metrics": [],
      "original_title": "Space Out in the Large Magellanic Cloud"
    },
    {
      "id": "world-e327dcc841",
      "topics": [
        "world"
      ],
      "tags": [
        "エージェント",
        "国際情勢",
        "欧州"
      ],
      "subfield": "国際・外交",
      "kind": "press",
      "publisher": "Guardian",
      "grade": "A",
      "selection_mode": "interest",
      "title": "キューバのスパイだった元米国大使、国籍剥奪に同意",
      "claim": "ビクトル・マヌエル・ロシャ氏の2024年の有罪判決は、米国外交史上最も長期にわたる裏切りの一つを明らかにした スパイとしてキューバのために数十年働いてきた元米国大使が、その職を剥奪されることに同意した",
      "insight": "",
      "limit": "",
      "url": "https://www.theguardian.com/us-news/2026/dec/22/victor-manuel-rocha-ambassador-cuba-spy-citizenship",
      "excerpt": "Victor Manuel Rocha’s 2024 conviction revealed one of the longest-running betrayals in US foreign service history A former US ambassador who spent decades working for Cuba as a spy has agreed to be stripped of his citizenship – while also withdrawing a sworn admission that he began working for the Cuban government before he became an American citizen. Victor Manuel Rocha, 76, a former American ambassador to Bolivia, has been serving a 15-year federal prison sentence after admitting in 2024 that he had worked as an agent for Cuba while he was working at the US state department. The Associated Press contributed reporting Continue reading...",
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
          "url": "https://www.theguardian.com/us-news/2026/dec/22/victor-manuel-rocha-ambassador-cuba-spy-citizenship",
          "result": "support"
        }
      ],
      "background": "AP通信が報道に貢献しました 続きを読む",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Ex-US ambassador who was spy for Cuba agrees to be stripped of citizenship"
    },
    {
      "id": "world-dfd84b20bf",
      "topics": [
        "world"
      ],
      "tags": [
        "経済安保",
        "国際情勢"
      ],
      "subfield": "通商・経済安保",
      "kind": "press",
      "publisher": "BBC",
      "grade": "B",
      "selection_mode": "interest",
      "title": "ストライキで17人死亡、フーシ派とイエメン政府が非難の応酬",
      "claim": "フーシ派はサウジ航空機が民間人キャンプを爆撃したと主張しているが、政府はフーシ派の弾道ミサイルがその地域に命中したとしている",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/crz99pyd2xn3o?at_medium=RSS&at_campaign=rss",
      "excerpt": "The Houthis say Saudi aircraft bombed a camp of civilians, but the government says a Houthi ballistic missile hit the area.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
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
          "url": "https://www.bbc.co.uk/news/articles/crz99pyd2xn3o?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "フーシ派が運営するテレビには多数の子供の遺体が映されている フーシ派が運営する保健省によると、イエメンの首都サヌアでのストライキで、子供を含む少なくとも17人が死亡、30人が負傷した → 報道官は、サウジ航空機がバニ・アル・ハリス北部地区の民間人キャンプを爆撃したと述べた → サウジ軍からは直ちにコメントは得られていない",
      "watch_metrics": [],
      "original_title": "Houthis and Yemen government trade blame after strike kills 17"
    },
    {
      "id": "world-bedba2014f",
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
      "title": "英国、フォークランド諸島に対する「経済戦争」を巡りアルゼンチンの通商協定参加に拒否権発動の可能性",
      "claim": "独占：英国はすでに太平洋パートナーシップの加盟国であり、ミレイ政府が島の経済と人々に対する脅威を止めることを望んでいる英国は、潜在的に太平洋貿易協定へのアルゼンチンの参加を阻止する構えだ",
      "insight": "",
      "limit": "",
      "url": "https://www.theguardian.com/uk-news/2026/dec/22/britain-may-veto-argentina-joining-trade-deal-over-economic-warfare-against-falklands",
      "excerpt": "Exclusive: UK is already member of Pacific partnership and wants Milei’s government to stop threats against islands’ economy and people Britain is poised to block Argentina’s bid to join a Pacific trade deal potentially worth billions to its economy in response to the “economic warfare” being waged on the Falkland Islands. The use of a British veto over Argentina’s application is being considered by ministers as they seek to force president Javier Milei to back down on recent threats. Continue reading...",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 74,
        "severity": 72,
        "urgency": 71
      },
      "evidence": [
        {
          "publisher": "Guardian",
          "url": "https://www.theguardian.com/uk-news/2026/dec/22/britain-may-veto-argentina-joining-trade-deal-over-economic-warfare-against-falklands",
          "result": "support"
        }
      ],
      "background": "英国は2024年12月に環太平洋パートナーシップに関する包括的および先進協定（CPTPP）に参加し、5億人以上の市場への英国の輸出品の関税を引き上げた → アルゼンチンは今年6月に参加を申請したが、英国はオーストラリア、日本、メキシコを含むCPTPP加盟12カ国のうちの1つであり、新規申請者に対して拒否権を持っている → ホワイトホール関係者は、英国は「アルゼンチンがフォークランド諸島に経済戦争を仕掛けることを黙って許すつもりはない → ただ、そうするつもりはない」と語った",
      "watch_metrics": [],
      "original_title": "Britain may veto Argentina joining trade deal over ‘economic warfare’ against Falklands"
    },
    {
      "id": "world-c553ed0756",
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
      "grade": "B",
      "selection_mode": "explore",
      "title": "ネタニヤフ首相がFOXニュースで発言する中、アイゼンコット首相がフロリダに上陸",
      "claim": "イスラエルの新首相ガディ・アイゼンコットがフロリダに到着し、邸宅のマール・ア・ラーゴでドナルド・トランプと会談した",
      "insight": "",
      "limit": "",
      "url": "https://www.aljazeera.com/video/newsfeed/2026/12/22/eisenkot-lands-in-florida-as-netanyahu-takes-to-fox-news?traffic_source=rss",
      "excerpt": "Israel’s new PM, Gadi Eisenkot, arrived in Florida to meet Donald Trump at his residence, Mar-a-Lago.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 72,
        "severity": 70,
        "urgency": 69
      },
      "evidence": [
        {
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/video/newsfeed/2026/12/22/eisenkot-lands-in-florida-as-netanyahu-takes-to-fox-news?traffic_source=rss",
          "result": "support"
        }
      ],
      "background": "ネタニヤフ首相がFOXニュースに応じる中、アイゼンコット氏がフロリダに上陸 イスラエルの新首相ガディ・アイゼンコット氏がドナルド・トランプ氏の邸宅マール・ア・ラーゴに会うためフロリダに到着した中、前任者のベンヤミン・ネタニヤフ氏がトランプ大統領のお気に入りの朝の番組の一つに出演し、イランに対する軍事行動を訴えた",
      "watch_metrics": [],
      "original_title": "Eisenkot lands in Florida as Netanyahu takes to Fox News"
    },
    {
      "id": "world-4dfd70a8ca",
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
      "title": "ライブ：イスラエルのアイゼンコット氏がトランプ氏と会談、首相として初の外遊となる",
      "claim": "アイゼンコット氏は初訪米でホワイトハウスとワシントンを経由せず、フロリダ州の自宅でトランプ氏と面会する",
      "insight": "",
      "limit": "",
      "url": "https://www.aljazeera.com/news/liveblog/2026/12/22/live-israels-eisenkot-to-meet-trump-marking-first-foreign-trip-as-pm?traffic_source=rss",
      "excerpt": "Eisenkot will meet Trump at his Florida home, bypassing the White House and Washington in first visit to the US.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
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
          "url": "https://www.aljazeera.com/news/liveblog/2026/12/22/live-israels-eisenkot-to-meet-trump-marking-first-foreign-trip-as-pm?traffic_source=rss",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Live: Israel’s Eisenkot to meet Trump, marking first foreign trip as PM"
    },
    {
      "id": "world-12cdacf2b5",
      "topics": [
        "world"
      ],
      "tags": [
        "金融政策",
        "日本",
        "国際情勢"
      ],
      "subfield": "デジタル政策",
      "kind": "press",
      "publisher": "NHK",
      "grade": "C",
      "selection_mode": "interest",
      "title": "メガバンクが預金獲得へ中小企業向け金融サービスを強化",
      "claim": "金利のある世界が本格化し、金融機関の間では個人だけでなく法人からも預金を獲得しようという競争が激しくなっていて、メガバンク3行はAIやデジタルも活用し中小企業との取引を増やすためのサービスを強化してい",
      "insight": "",
      "limit": "",
      "url": "https://news.web.nhk/newsweb/na/nd-20261223de96014",
      "excerpt": "金利のある世界が本格化し、金融機関の間では個人だけでなく法人からも預金を獲得しようという競争が激しくなっていて、メガバンク3行はAIやデジタルも活用し中小企業との取引を増やすためのサービスを強化してい",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 66,
        "severity": 64,
        "urgency": 63
      },
      "evidence": [
        {
          "publisher": "NHK",
          "url": "https://news.web.nhk/newsweb/na/nd-20261223de96014",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "world-d8aab5128b",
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
      "selection_mode": "explore",
      "title": "レバノンとイスラエルが武装解除を進める中、ヒズボラの抗議活動が拡大",
      "claim": "ヒズボラがレバノンの首相と大統領に辞任を要求する中、イラン支援組織に武装解除を強制しようとする政府の取り組みを巡り、両者の対立は激化している",
      "insight": "",
      "limit": "",
      "url": "https://www.dw.com/en/hezbollah-s-protests-grow-as-lebanon-israel-push-disarmament/a-80277834?maca=en-rss-en-world-4025-rdf",
      "excerpt": "As Hezbollah calls on Lebanon's prime minister and president to step down, the confrontation between the two sides intensifies over government efforts to force the Iran-backed group to disarm.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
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
          "url": "https://www.dw.com/en/hezbollah-s-protests-grow-as-lebanon-israel-push-disarmament/a-80277834?maca=en-rss-en-world-4025-rdf",
          "result": "support"
        }
      ],
      "background": "ここ数週間で最大規模となるヒズボラの反政府デモは、レバノンの脆弱な治安状況を悪化させている → レバノンのナワフ・サラーム首相とジョセフ・アウン大統領に対するヒズボラ支持者15万人以上がベイルートで黄旗を振り、スローガンを叫んだ大規模集会の後、銃を持った男が発砲し、1人が死亡、数人が負傷したとレバノン保健当局が日曜日に発表した → レバノンでは12月初旬以来、親ヒズボラ集会の波が見られている",
      "watch_metrics": [],
      "original_title": "Hezbollah's protests grow as Lebanon, Israel push disarmament"
    },
    {
      "id": "world-18b09a03e6",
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
      "grade": "C",
      "selection_mode": "interest",
      "title": "トランプ大統領、ホワイトハウス近くの歴史的建造物を自身の図書館財団に売却する契約を確認",
      "claim": "批評家らは、2500万ドルの値札は赤十字本部の価値のほんの一部だと主張するが、トランプ政権は法律に従っていたと主張している",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/ck5yy3p0py7qo?at_medium=RSS&at_campaign=rss",
      "excerpt": "Critics say the $25m price tag is a fraction of the value of the Red Cross headquarters, while the Trump administration says it followed the law.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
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
          "url": "https://www.bbc.co.uk/news/articles/ck5yy3p0py7qo?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "ドナルド・トランプ大統領は、政権がワシントンDCにある歴史あるアメリカ赤十字社の本部をトランプ大統領図書館財団に売却することに同意したと述べた → 大統領は火曜日の声明で、主な目的はホワイトハウスの拡張だが、この合意は法的および倫理的な問題を引き起こしていると述べた → 報道によると、一般調達局（GSA）はこの不動産をトランプ財団に2500万ドル（2000万ポンド）で売却する予定だが、これは評価額の4分の1にも満たないものだったという",
      "watch_metrics": [],
      "original_title": "Trump confirms deal to sell historic building near White House to his library foundation"
    }
  ]
};
