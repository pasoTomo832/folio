export default {
  "issueDate": "2026-12-24",
  "source_bias_note": "自動収集・日本語要約版（成功ソース 42/43）。原則48時間以内の記事のみ掲載。各記事の要点・背景・重要性は一次資料と報道の本文をもとに編集しています。数値の最終確認は原文リンクでどうぞ。",
  "documents": [
    {
      "id": "tech-62da1834bc",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "半導体",
        "LLM",
        "開発基盤"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.AI",
      "grade": "A",
      "selection_mode": "interest",
      "title": "CoPack-Agents: ゼロスワップ メモリ再利用と、同じ場所に配置された AI エージェント向けのフェーズ認識 KV スケジューリング",
      "claim": "RAM が少ない単一の Linux ホスト上でローカルのオープンウェイト LLM と並行して数十または数百のステートフル AI エージェントを実行すると、ストック Linux とストック vLLM 0.35.0 の 3 つの具体的なボトルネックが明らかになります",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.35695",
      "excerpt": "Running dozens or hundreds of stateful AI agents alongside a local open-weights LLM on a single tight-RAM Linux host exposes three concrete bottlenecks in stock Linux and stock vLLM 0.35.0. First, Linux swap keeps idle microVMs alive as host processes; inside a strict 5.0 GiB cgroup v2 cap, even 32 GiB of NVMe swap hits OOM at N=905 calibrated VMs. Second, vLLM's LRU offload policy ignores agent lifecycle state. Third, vLLM's static priority queue never re-ages waiting requests, allowing continuous streams of short turns to starve long-context Turn-0 agents. We present CoPack-Agents (v0.0.1), an open-source Linux prototype that coordinates zero-swap sandbox reclamation, tiered KV eviction, request scheduling, and shared NVMe I/O. Under memory pressure, CoPack-Agents merges only dirty 4 KiB guest pages into a sparse NVMe delta file and exits the idle VM process completely. A quantized ETA eviction policy (auto_belady) uses observed queue-wait and tool-duration EWMAs, while Virtual Finish Time (VFT) deadlines bound arrival cut-in. Because GCP L4 instances lack nested /dev/kvm, we evaluate Firecracker KVM density and live NVIDIA L4 GPU co-location on separate GCP hosts.",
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
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "arXiv cs.AI",
          "url": "https://arxiv.org/abs/2612.35695",
          "result": "support"
        }
      ],
      "background": "2 番目に、vLLM の LRU オフロード ポリシーはエージェントのライフサイクル状態を無視します → 3 番目に、vLLM の静的優先キューは待機中のリクエストを再エージングすることがないため、短いターンの継続的なストリームが長いコンテキストのターン 0 エージェントを枯渇させることができます → ゼロスワップ サンドボックス再利用、階層化された KV エビクション、リクエスト スケジューリング、および共有 NVMe I/O を調整するオープンソース Linux プロトタイプである CoPack-Agents (v0.0.1) を紹介します",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        },
        {
          "term": "オープンモデル",
          "definition": "モデルの重みやコードが公開され、自社環境で検証・カスタマイズ・運用できるAIモデル。"
        },
        {
          "term": "証券ベーススワップ",
          "definition": "単一証券や狭い指数の価格変動を交換するデリバティブ契約。米SECの報告規制対象。"
        }
      ],
      "watch_metrics": [],
      "original_title": "CoPack-Agents: Zero-Swap Memory Reclamation and Phase-Aware KV Scheduling for Co-Located AI Agents"
    },
    {
      "id": "tech-37de81411e",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "半導体",
        "LLM",
        "欧州"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.AI",
      "grade": "A",
      "selection_mode": "interest",
      "title": "DemandKV: LLM 提供のための階層型 KV キャッシュによるスパース アテンションの学習",
      "claim": "コーディング エージェント、ツール使用ワークフロー、ドキュメント アシスタントなどのマルチターン LLM アプリケーションは、GPU HBM を日常的にオーバーフローさせる大きなキー/値 (KV) キャッシュを蓄積します",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.35756",
      "excerpt": "Multi-turn LLM applications such as coding agents, tool-use workflows, and document assistants accumulate large key-value (KV) caches that routinely overflow GPU HBM. Offloading full KV histories to host DRAM provides ample capacity, but dense attention stalls on much slower PCIe links. Sparse attention can decouple active BF16 KV residency and PCIe traffic from context length, yet existing sparse methods lose accuracy on real multi-turn, coding, and agent tasks. We present DemandKV, a serving system that unites learned sparse attention on frozen weights with demand-paged host-GPU KV caching. DemandKV retains the complete KV history in host DRAM and keeps only a compact 68 B per-KV-head routing index per token in GPU HBM (6.6%-13.3% of BF16 KV). To preserve full accuracy without fine-tuning the model, the router models token meaning apart from relative position, allocates larger budgets to sensitive layers, and restores unselected background tokens using a running value mean.",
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
        "reach": 83,
        "severity": 81,
        "urgency": 80
      },
      "evidence": [
        {
          "publisher": "arXiv cs.AI",
          "url": "https://arxiv.org/abs/2612.35756",
          "result": "support"
        }
      ],
      "background": "スパース アテンションにより、アクティブな BF16 KV の常駐と PCIe トラフィックがコンテキストの長さから切り離される可能性がありますが、既存のスパース手法では実際のマルチターン、コーディング、およびエージェント タスクの精度が失われます → DemandKV は、凍結された重みに対する学習されたスパース アテンションとデマンド ページングされたホスト GPU KV キャッシュを統合するサービス システムです → DemandKV はホスト DRAM に完全な KV 履歴を保持し、GPU HBM にはトークンごとにコンパクトな 68 B の KV ヘッドごとのルーティング インデックスのみを保持します (BF16 KV の 6.6% ～ 13.3%)",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "DemandKV: Learned Sparse Attention with Tiered KV Caching for LLM Serving"
    },
    {
      "id": "tech-a84c542e32",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "LLM",
        "開発基盤",
        "規制・政策"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.CL",
      "grade": "A",
      "selection_mode": "interest",
      "title": "MiniSkydive: リアルタイム コンピュータの使用と対話のためのオープンソースの全二重エージェントの探索",
      "claim": "コンピュータ使用エージェント (CUA) は、リアルタイムの人間と AI のデスクトップ コラボレーションに向けて移行しています → ただし、既存のオープンソース CUA は依然としてターンベースであり、強力な推論に依存しているため、リアルタイム要件を満たしていません",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.35593",
      "excerpt": "Computer-use agents (CUAs) are moving toward real-time human-AI desktop collaboration. However, existing open-source CUAs remain turn-based and rely on heavyweight reasoning, failing to meet real-time requirements, whereas emerging full-duplex multimodal models (e.g., MiniCPM-o 4.5) are designed primarily for spoken dialogue and fall short on desktop tasks. This paper presents MiniSkydive, a training-free full-duplex agent for real-time computer use and interaction. MiniSkydive is based on three core designs. First, we decouple continuous audio-visual perception from action execution, allowing the agent to act proactively as the user speaks and respond immediately to interruptions. Second, we unify fast execution (System 1) and slow reasoning (System 2) over a shared context, combining low-latency GUI control with on-demand deliberate planning. Third, we pair a compact rolling context with on-demand recall of raw interaction history, bounding context length without losing memory details. Coupling these designs enables responsive desktop collaboration and reliable long-horizon computer use. We conduct experiments to validate the effectiveness of MiniSkydive.",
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
        "reach": 81,
        "severity": 79,
        "urgency": 78
      },
      "evidence": [
        {
          "publisher": "arXiv cs.CL",
          "url": "https://arxiv.org/abs/2612.35593",
          "result": "support"
        }
      ],
      "background": "この文書では、リアルタイムのコンピュータ使用と対話のためのトレーニング不要の全二重エージェントである MiniSkydive について説明します → MiniSkydive は 3 つのコア設計に基づいています → まず、継続的な視聴覚認識をアクションの実行から切り離し、エージェントがユーザーの発話に合わせて積極的に行動し、中断に即座に対応できるようにします",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        },
        {
          "term": "VLM",
          "definition": "Vision-Language Model。画像・画面とテキストを同時に理解・処理するマルチモーダルモデル。"
        },
        {
          "term": "オープンモデル",
          "definition": "モデルの重みやコードが公開され、自社環境で検証・カスタマイズ・運用できるAIモデル。"
        }
      ],
      "watch_metrics": [],
      "original_title": "MiniSkydive: Exploring Open-Source Full-Duplex Agents for Real-Time Computer Use and Interaction"
    },
    {
      "id": "tech-dd8b501ab9",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "LLM",
        "ソフトウェア",
        "論文"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.SE",
      "grade": "B",
      "selection_mode": "interest",
      "title": "ETHOGRAM: 実行可能ファイルの動作によるツール使用トレースのクラスタリング",
      "claim": "実稼働 LLM エージェントは大量のツール使用トレースを生成し、そのほとんどは少数の基礎的な手順を繰り返します",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.35583",
      "excerpt": "Production LLM agents emit large volumes of tool-use traces, most of which repeat a small number of underlying procedures. We present ETHOGRAM, a system that clusters agent traces by their executed behavior, the ordered sequence of tool calls, rather than by the user request that triggered them, to distill redundant traffic into representative scenario candidates and surface traces that match no known behavior as potential drift for review. Two difficulties shape the design. Execution order carries signal, so we embed each tool call separately and align traces with Dynamic Time Warping (DTW); a controlled comparison shows order-agnostic optimal transport and retry-penalizing edit distance both do worse. And with no ground-truth labels, we validate with a label-free suite spanning three independent families (structure from the raw calls, a held-out cross-modal check on user text the clusterer never sees, and an LLM-perceptual audit), plus a matched-coverage test that separates real gains from methods that merely cluster fewer traces.",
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
        "reach": 76,
        "severity": 74,
        "urgency": 73
      },
      "evidence": [
        {
          "publisher": "arXiv cs.SE",
          "url": "https://arxiv.org/abs/2612.35583",
          "result": "support"
        }
      ],
      "background": "デザインを形づくるには 2 つの困難があります → 実行順序はシグナルを伝達するため、各ツール呼び出しを個別に埋め込み、Dynamic Time Warping (DTW) を使用してトレースを調整します → 制御された比較では、順序に依存しない最適なトランスポートと、再試行ペナルティを課す編集距離の両方が悪化していることがわかります → また、グラウンド トゥルース ラベルを使用せず、3 つの独立したファミリーにまたがるラベルフリー スイートで検証します (生の呼び出しからの構造、クラスタラーが決して見ることのないユーザー テキストのホールドアウト クロスモーダル チェック、および LLM 知覚監査)",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "ETHOGRAM: Clustering Tool-Use Traces by Executable Behavior"
    },
    {
      "id": "tech-da6124acc8",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "LLM",
        "開発基盤",
        "セキュリティ"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.SE",
      "grade": "B",
      "selection_mode": "interest",
      "title": "LLM ベースのシステムにおける行動指示成果物と要件の関係について",
      "claim": "LLM ベースのシステムは、ソフトウェア成果物に組み込まれた自然言語命令に依存して、実行時の動作に影響を与えます",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.35810",
      "excerpt": "LLM-based systems rely on natural-language instructions incorporated into software artifacts to influence their runtime behaviour. These include prompts embedded in source code, reusable prompt templates, agent role definitions, tool descriptions, and orchestration instructions. Such artifacts may encode behavioural expectations, constraints, and design decisions relevant to software requirements. The relationship between these instruction artifacts and requirements is not always explicit or direct. While some instructions reflect documented requirements, others support them indirectly or encode implementation decisions without an obvious requirements origin. This raises questions about how requirements engineering should account for these artifacts and their evolution. This paper aims to strengthen the connection between requirements engineering and the development and evolution of behavioural instruction artifacts in LLM-based systems. This calls for moving beyond the management of individual instructions toward understanding their role in requirements satisfaction and the implications of their evolution for software quality.",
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
        "reach": 74,
        "severity": 72,
        "urgency": 71
      },
      "evidence": [
        {
          "publisher": "arXiv cs.SE",
          "url": "https://arxiv.org/abs/2612.35810",
          "result": "support"
        }
      ],
      "background": "このようなアーティファクトは、ソフトウェア要件に関連する動作上の期待、制約、および設計上の決定をコード化する可能性があります → これらの命令成果物と要件の間の関係は、必ずしも明示的または直接的であるとは限りません → 文書化された要件を反映する命令もあれば、それらを間接的にサポートしたり、明確な要件の起源がなくても実装の決定をエンコードしたりする命令もあります",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "On the Relationship Between Behavioural Instruction Artifacts and Requirements in LLM-Based Systems"
    },
    {
      "id": "tech-cc7e7e3933",
      "topics": [
        "tech"
      ],
      "tags": [
        "LLM",
        "開発基盤",
        "インフラ",
        "セキュリティ"
      ],
      "subfield": "基盤・運用",
      "kind": "engineering",
      "publisher": "Cloudflare",
      "grade": "B",
      "selection_mode": "interest",
      "title": "プリフィル・デコードを超えて：TEPD分離によるオープンウェイトマルチモーダルLLMのスケーリング",
      "claim": "標準的なプリフィル・デコードの分離では、大規模なマルチモーダルLLMの運用には不十分です → ここでは、より効率的なルーティングとより高いスループットを実現するために、トークナイザーとビジョンエンコーダーを分離する方法をご紹介します",
      "insight": "",
      "limit": "",
      "url": "https://blog.cloudflare.com/tepd-disaggregation",
      "excerpt": "Standard prefill-decode disaggregation falls short for serving multimodal LLMs at scale. Here’s how we disaggregated the tokenizer and vision encoder to enable more efficient routing and greater throughput.",
      "fit": [
        98,
        68,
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
          "publisher": "Cloudflare",
          "url": "https://blog.cloudflare.com/tepd-disaggregation",
          "result": "support"
        }
      ],
      "background": "Cloudflare Workers AIは、GLM 5.3、Inkling 2 Small、Gemma 4 26B、DeepSeek-V4.1-Flash-1214などの最先端のオープンウェイト大規模言語モデル（LLM）のサーバーレスエンドポイントをホストしています → 以前、プリフィル・デコード（PD）の分離を使用して最先端のLLMを効率的に提供する方法について説明しました → これにより、リアルタイムのトラフィックパターンに基づいて、計算負荷の高いプリフィルとメモリ負荷の高いデコードを個別にスケーリングできます → 完全な推論パイプライン",
      "terms": [
        {
          "term": "オープンモデル",
          "definition": "モデルの重みやコードが公開され、自社環境で検証・カスタマイズ・運用できるAIモデル。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Beyond prefill-decode: scaling open-weight multimodal LLMs with TEPD disaggregation"
    },
    {
      "id": "tech-f9c97c9dd3",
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
      "grade": "C",
      "selection_mode": "interest",
      "title": "ツールの裏返し: 関数呼び出しのための大規模言語モデルのポストトレーニングの改善",
      "claim": "関数呼び出しは、大規模言語モデル (LLM) エージェントの中核機能であり、エージェントが外部ツールと対話できるようにします",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.35696",
      "excerpt": "Function calling is a core capability of large language model (LLM) agents, enabling them to interact with external tools. A key challenge is deciding whether any available tool can fulfill the user request, especially when a tool looks relevant but cannot fulfill it. We investigate post-training for direct function calling and find that supervised fine-tuning (SFT) substantially improves accuracy, with limited further gains from DPO or GRPO. After SFT, the model may still call a tool that looks relevant but cannot fulfill the request. We propose Tools Inside-Out (TIO), a two-stage post-training framework that selects examples from the existing training data through Reason-Filtered Replay and adds new refusal examples through Hard-Negative Refusals. To reinforce correct tool use, we prompt the model to reason through training requests, and we replay only the call outputs from correct responses. To reduce erroneous calls, we replace usable tools with look-alikes that cannot fulfill the same requests and train the model to make no call. Experiments on Llama and Qwen models show that TIO improves single-turn accuracy on BFCL under both LoRA and full-parameter fine-tuning.",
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
          "publisher": "arXiv cs.CL",
          "url": "https://arxiv.org/abs/2612.35696",
          "result": "support"
        }
      ],
      "background": "直接関数呼び出しのトレーニング後の調査を行ったところ、教師あり微調整 (SFT) によって精度が大幅に向上しますが、DPO または GRPO によるさらなる利益は限られていることがわかりました → SFT 後も、モデルは関連性があるように見えてもリクエストを実行できないツールを呼び出す可能性があります → 私たちは、Reason-Filtered Replay を通じて既存のトレーニング データから例を選択し、Hard-Negative Refusals を通じて新しい拒否例を追加する 2 段階のポストトレーニング フレームワークである Tools Inside-Out (TIO) を提案します",
      "watch_metrics": [],
      "original_title": "Tools Inside-Out: Improving Post-Training of Large Language Models for Function Calling"
    },
    {
      "id": "tech-c9399438b9",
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
      "title": "魔法の夜: MIT 音楽アンサンブルがニューイングランド・ペイトリオッツとそのファンのために演奏",
      "claim": "MIT のミュージシャンはジレット スタジアムで 60,000 人以上を楽しませており、ある参加者は「本当に魔法のような、忘れられない人生経験でした → 私の心は MIT の音楽への愛でいっぱいです!」と述べました",
      "insight": "",
      "limit": "",
      "url": "https://news.mit.edu/2026/mit-music-ensembles-perform-for-new-england-patriots-and-fans-1223",
      "excerpt": "MIT musicians entertain over 60,000 at Gillette Stadium, with one participant stating: “It was a truly magical, unforgettable life experience. My heart is so full of love for Music at MIT!”",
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
        "reach": 66,
        "severity": 64,
        "urgency": 63
      },
      "evidence": [
        {
          "publisher": "MIT News",
          "url": "https://news.mit.edu/2026/mit-music-ensembles-perform-for-new-england-patriots-and-fans-1223",
          "result": "support"
        }
      ],
      "background": "MITコンサート合唱団、MIT室内合唱団、MITボーカル・ジャズ・アンサンブルのミュージシャンが、ニューイングランド・ペイトリオッツの試合前ショーで6万人以上のファンの前で「オー・フォーチュナ」を演奏し、ハーフタイムにはMITフェスティバル・ジャズ・アンサンブルも加わって「エブリ・リトル・シング・シー・ドゥ・イズ・マジック」を演奏した → 「ライブでやってるんだ！」ジレット・スタジアムのエンドゾーンで90人の歌手がカール・オルフの「カルミナ・ブラーナ」の「オー・フォルトゥナ」を歌っていることに気づいたパッツ・ファンは大声で叫んだ → 何十年もの間、ニューイングランド・ペイトリオッツは",
      "watch_metrics": [],
      "original_title": "A magical night: MIT music ensembles perform for the New England Patriots and their fans"
    },
    {
      "id": "tech-69a10536a2",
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
      "title": "物理学者は、実際に原子を照らすことなく、光を使って原子を「見る」",
      "claim": "この技術は原子の量子状態を非破壊で測定する方法を提供するため、将来の量子コンピューターの読み出しステップを高速化できる可能性があります",
      "insight": "",
      "limit": "",
      "url": "https://news.mit.edu/2026/physicists-use-light-to-see-atom-without-illuminating-it-1223",
      "excerpt": "Offering a nondestructive way to measure an atom’s quantum state, the technique could speed up the read-out step in future quantum computers.",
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
        "reach": 64,
        "severity": 62,
        "urgency": 61
      },
      "evidence": [
        {
          "publisher": "MIT News",
          "url": "https://news.mit.edu/2026/physicists-use-light-to-see-atom-without-illuminating-it-1223",
          "result": "support"
        }
      ],
      "background": "彼らのアプローチは、将来の量子コンピューターにおける量子ビットの読み出しの高速化に役立つ可能性があります → MIT ニュース オフィスの Web サイトでダウンロードできる画像は、クリエイティブ コモンズ表示、非営利、改変禁止ライセンスに基づいて、非営利団体、報道機関、および一般の人々に提供されています → 提供された画像は、サイズに合わせてトリミングする以外に変更することはできません",
      "watch_metrics": [],
      "original_title": "Physicists use light to “see” an atom, without actually illuminating it"
    },
    {
      "id": "tech-52cf3ca112",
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
      "title": "生の NMR スペクトルを正確な分子構造に変換",
      "claim": "Google Researchによる一次発表・公開資料：「Transforming raw NMR spectra into precise molecular structures」",
      "insight": "",
      "limit": "",
      "url": "https://research.google/blog/transforming-raw-nmr-spectra-into-precise-molecular-structures",
      "excerpt": "General Science",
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
        "reach": 63,
        "severity": 61,
        "urgency": 60
      },
      "evidence": [
        {
          "publisher": "Google Research",
          "url": "https://research.google/blog/transforming-raw-nmr-spectra-into-precise-molecular-structures",
          "result": "support"
        }
      ],
      "background": "Google Research 客員教授研究員 Hadi Tavassol 氏とソフトウェア エンジニア Eric First 氏 ルールベースの化学、3D 機械学習、Antigravity のチームワーク マルチエージェント ハーネスを組み合わせて、生の NMR スペクトルを正確な分子構造にデコードする、科学者主導の AI システムを紹介します → 医薬品開発、化学合成、および材料科学では、化合物の物理的、電子的、生物学的特性は完全にその正確な二次元 (2D) 分子に依存します",
      "watch_metrics": [],
      "original_title": "Transforming raw NMR spectra into precise molecular structures"
    },
    {
      "id": "economy-d4ede921f0",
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
      "grade": "A",
      "selection_mode": "interest",
      "title": "米中、チップ輸出法案を巡る緊張高まる中、貿易停戦を6カ月延長",
      "claim": "伝えられるところによると、中国は半導体の輸出を制限する米国の動きを受けて、レアアースの販売を削減すると脅している",
      "insight": "",
      "limit": "",
      "url": "https://www.marketwatch.com/story/rare-earth-stocks-surge-as-china-weighs-banning-critical-mineral-exports-threatening-new-u-s-trade-war-fe6a5c3f?mod=mw_rss_topstories",
      "excerpt": "China is reportedly threatening to curb its rare-earth sales in the wake of Washington’s move to restrict chip exports.",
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
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "MarketWatch",
          "url": "https://www.marketwatch.com/story/rare-earth-stocks-surge-as-china-weighs-banning-critical-mineral-exports-threatening-new-u-s-trade-war-fe6a5c3f?mod=mw_rss_topstories",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "U.S. and China extend trade truce by six months as tensions mount over chip-export bill"
    },
    {
      "id": "economy-95cbc2ce1c",
      "topics": [
        "economy"
      ],
      "tags": [
        "金融政策",
        "規制・政策",
        "日本経済"
      ],
      "subfield": "金融・物価",
      "kind": "government",
      "publisher": "日本銀行",
      "grade": "A",
      "selection_mode": "explore",
      "title": "金融政策決定会合議事要旨（10月29、30日開催分）",
      "claim": "金融政策決定会合議事要旨（10月29、30日開催分）",
      "insight": "",
      "limit": "",
      "url": "http://www.boj.or.jp/mopo/mpmsche_minu/minu_2026/g261030.pdf",
      "excerpt": "金融政策決定会合議事要旨（10月29、30日開催分）",
      "fit": [
        45,
        68,
        91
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
          "publisher": "日本銀行",
          "url": "http://www.boj.or.jp/mopo/mpmsche_minu/minu_2026/g261030.pdf",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "economy-af1e92c201",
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
      "title": "BIS国際資金取引統計および国際与信統計の日本分集計結果",
      "claim": "BIS国際資金取引統計および国際与信統計の日本分集計結果",
      "insight": "",
      "limit": "",
      "url": "http://www.boj.or.jp/statistics/bis/ibs/index.htm",
      "excerpt": "BIS国際資金取引統計および国際与信統計の日本分集計結果",
      "fit": [
        45,
        68,
        91
      ],
      "publishedAt": "2026-12-23",
      "eventDate": "2026-12-23",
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
          "url": "http://www.boj.or.jp/statistics/bis/ibs/index.htm",
          "result": "support"
        }
      ],
      "background": "日本銀行では、1998年6月末分より、「BIS国際資金取引統計（ BIS International Locational Banking Statistics ）」および「BIS国際与信統計（ BIS International Consolidated Banking Statistics ）」について、日本分集計結果を公表しています → 国際決済銀行（BIS）は、この日本分集計結果をはじめ各国・地域中央銀行の結果を合算し、グローバル・ベースでの集計結果を BISのホームページ （外部サイトへのリンク）で公表しています → 四半期計数の時系列データは、 時系列統計データ検索サイト に掲載しております",
      "watch_metrics": []
    },
    {
      "id": "economy-a0b0538801",
      "topics": [
        "economy"
      ],
      "tags": [
        "半導体",
        "セキュリティ",
        "市場・経営",
        "欧州"
      ],
      "subfield": "企業・市場",
      "kind": "press",
      "publisher": "Guardian",
      "grade": "B",
      "selection_mode": "interest",
      "title": "Nvidiaの注文キャンセルが中古AIチップ市場の供給過剰を引き起こす",
      "claim": "Nvidiaの社長ジェンセン・ファンが中国スパイ容疑者との不倫を認めたことを受けて、米国の輸出取り締まりに続く「供給ショック」 Nvidia製のコンピューターチップの注文がキャンセルされ、中古GPUの供給過剰につながった",
      "insight": "",
      "limit": "",
      "url": "https://www.theguardian.com/technology/2026/dec/23/cancelled-nvidia-orders-spark-glut-in-secondhand-ai-chip-market",
      "excerpt": "‘Supply shock’ follows US export crackdown after Nvidia boss Jensen Huang admitted to affair with alleged Chinese spy Cancelled orders for computer chips made by Nvidia have led to a glut of secondhand GPUs, or artificial intelligence chips, a product that has become the lifeblood of the AI economy. The admission by the CEO of Nvidia, Jensen Huang, that he had an affair with an alleged Chinese spy resulted in the US’s Bureau of Industry and Security putting new export controls in force , designed to stop Chinese companies from accessing or buying the latest Nvidia chips. Continue reading...",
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
          "publisher": "Guardian",
          "url": "https://www.theguardian.com/technology/2026/dec/23/cancelled-nvidia-orders-spark-glut-in-secondhand-ai-chip-market",
          "result": "support"
        }
      ],
      "background": "これらの規制の影響は現在、まだ形成中の中古 GPU の新しい市場に波及しています → 「私たちが目にしているのは、供給ショックが起きているということだ」とジャック・デュアメル氏は言う → 彼は今年、AIチップの販売を仲介し、売り手と買い手のマッチングを支援するLAに本拠を置く取引所GPU Martを設立した → デュアメル氏の会社は過去数カ月間に数億ドル相当の注文を移動させたと同氏は語った",
      "watch_metrics": [],
      "original_title": "Cancelled Nvidia orders spark glut in secondhand AI chip market"
    },
    {
      "id": "economy-b1e62fa446",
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
      "grade": "B",
      "selection_mode": "interest",
      "title": "米中、トランプ大統領がAIチップ輸出法案を検討中、貿易停戦を6カ月延長",
      "claim": "ドナルド・トランプ大統領がAIチップの輸出規制を強化する法案を検討する中、米国と中国は通商停戦を7月10日まで延長することで合意した",
      "insight": "",
      "limit": "",
      "url": "https://www.cnbc.com/2026/12/23/trump-china-trade-truce-extension-bessent-greer.html",
      "excerpt": "The U.S. and China agreed to extend their trade truce through July 10, as President Donald Trump weighs legislation tightening AI chip export controls.",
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
        "reach": 74,
        "severity": 72,
        "urgency": 71
      },
      "evidence": [
        {
          "publisher": "CNBC",
          "url": "https://www.cnbc.com/2026/12/23/trump-china-trade-truce-extension-bessent-greer.html",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "U.S., China extend trade truce by six months as Trump weighs AI chip export bill"
    },
    {
      "id": "economy-73b4505f27",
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
      "grade": "B",
      "selection_mode": "interest",
      "title": "トランプ大統領、AIチップ輸出規制法案に署名するかどうかは未定",
      "claim": "トランプ大統領は、中国向けの先進AIチップに対する米国の輸出規制を強化する超党派の法案に署名するかどうかとの質問に対し、「様子を見る」と答えた",
      "insight": "",
      "limit": "",
      "url": "https://www.cnbc.com/2026/12/22/trump-ai-chip-export-controls-bill-china-nvidia.html",
      "excerpt": "Trump said “we’ll see” when asked whether he would sign bipartisan legislation tightening U.S. export controls on advanced AI chips bound for China.",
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
        "reach": 72,
        "severity": 70,
        "urgency": 69
      },
      "evidence": [
        {
          "publisher": "CNBC",
          "url": "https://www.cnbc.com/2026/12/22/trump-ai-chip-export-controls-bill-china-nvidia.html",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Trump leaves open whether he’ll sign AI chip export control bill"
    },
    {
      "id": "economy-2c52685136",
      "topics": [
        "economy"
      ],
      "tags": [
        "金融政策",
        "経済安保",
        "市場・経営",
        "国際経済"
      ],
      "subfield": "経済・産業",
      "kind": "press",
      "publisher": "FT",
      "grade": "C",
      "selection_mode": "interest",
      "title": "米中、貿易停戦6カ月延長で合意",
      "claim": "スコット・ベッセント財務長官は、両国が釜山協定の期限を7月に延期することで合意したと述べた",
      "insight": "",
      "limit": "",
      "url": "https://www.ft.com/content/07d20f82-4e8e-45da-98a8-cd3a722f23c5?syn-25a6b1a6=1",
      "excerpt": "Treasury secretary Scott Bessent says the two nations agree to move Busan Agreement expiration to July",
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
        "reach": 68,
        "severity": 66,
        "urgency": 65
      },
      "evidence": [
        {
          "publisher": "FT",
          "url": "https://www.ft.com/content/07d20f82-4e8e-45da-98a8-cd3a722f23c5?syn-25a6b1a6=1",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "US and China agree 6-month extension to trade truce"
    },
    {
      "id": "economy-1c361bcaa3",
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
      "selection_mode": "explore",
      "title": "改革が始まるにつれ、ペットの飼い主に獣医師の費用に関する詳細情報が提供される",
      "claim": "英国の大規模獣医は一般的な治療の価格表とペットケアプランのより明確な内訳を公表する必要がある",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/c6p33w0xkvw1o?at_medium=RSS&at_campaign=rss",
      "excerpt": "Large UK vets must now publish price lists for common treatments and clearer breakdowns of pet care plans",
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
          "url": "https://www.bbc.co.uk/news/articles/c6p33w0xkvw1o?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "競争市場庁（CMA）によると、今回の変更は、ペットの飼い主が費用をより適切に比較し、治療の金額に見合った価値を評価できるよう支援することを目的としている → 監視機関は、これによって競争が促進され、価格が引き下げられることを期待している → これらは、物価がインフレ率のほぼ2倍で上昇していることが判明したこの分野の調査を受けて、CMAが導入した最初の大規模な改革である",
      "watch_metrics": [],
      "original_title": "Pet owners given more information on vet costs as reforms kick in"
    },
    {
      "id": "economy-3a613b3d69",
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
      "title": "なぜ米国の新たなチップ規制の施行はほぼ不可能なのか",
      "claim": "専門家らは、既存の抜け穴や関税の問題が、中国へのチップ販売を制限する米国の動きを弱めるだろうと警告している",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/cm200p74pq3eo?at_medium=RSS&at_campaign=rss",
      "excerpt": "Experts have warned existing loopholes and customs challenges will undermine the US drive to restrict chip sales to China.",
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
          "publisher": "BBC",
          "url": "https://www.bbc.co.uk/news/articles/cm200p74pq3eo?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "世界各国は、最も強力なAIチップの海外販売をさらに制限する米国の計画を非難している → また、エヌビディアのチップを中国に密輸する疑惑の中心国であるシンガポールとマレーシアでは、専門家らが中国によるチップへのアクセスを阻止する努力は無駄になると警告している → 「中国人は非常に決意の強い人々です",
      "watch_metrics": [],
      "original_title": "Why new US chip controls will be all but impossible to enforce"
    },
    {
      "id": "economy-2a6cc6b3c4",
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
      "title": "PwCのトップがジェンセン・ファンとともにステージ上でウィスキーを飲み干して懸念を引き起こした",
      "claim": "ポール・グリッグスの行動は、NVIDIAのスキャンダルが勃発する数週間前に何百人もの同僚の前で行われた",
      "insight": "",
      "limit": "",
      "url": "https://www.ft.com/content/ce4a3982-07a0-4d68-9eed-19e109665276?syn-25a6b1a6=1",
      "excerpt": "Paul Griggs’ behaviour in front of hundreds of colleagues came weeks before Nvidia scandal erupted",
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
          "publisher": "FT",
          "url": "https://www.ft.com/content/ce4a3982-07a0-4d68-9eed-19e109665276?syn-25a6b1a6=1",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "PwC boss sparked concern by downing whiskey on stage with Jensen Huang"
    },
    {
      "id": "world-803ab0e095",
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
      "title": "NASAのMoonFall月面ドローンがJPLで具体化",
      "claim": "NASA のインジェニュイティ マーズ ヘリコプターによる赤い惑星の空を横切る先駆的な飛行に触発され、飛行ドローンのグループを月の南極地域に送るというミッションが、NASA のジェットで進められています",
      "insight": "",
      "limit": "",
      "url": "https://www.nasa.gov/missions/moonfall/nasas-moonfall-lunar-drones-taking-shape-at-jpl",
      "excerpt": "Inspired by the pioneering flights made across the Red Planet’s skies by NASA’s Ingenuity Mars Helicopter, a mission to send a group of flying drones to the Moon’s South Pole region is moving forward at the agency’s Jet Propulsion Laboratory in Southern California. The mission, MoonFall, is part of Phase 1 of Moon Base, humanity’s []",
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
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "NASA",
          "url": "https://www.nasa.gov/missions/moonfall/nasas-moonfall-lunar-drones-taking-shape-at-jpl",
          "result": "support"
        }
      ],
      "background": "NASAが2026年3月にMoonFallを発表して以来、約140人のJPLエンジニアと専門家からなるチームは、ミッションコンセプトとドローン設計の改良、プロトタイプの構築、実際の環境とシミュレートされた環境でのシステムのテスト、ハードウェアの構築計画に取り組んできた → 彼らは現在、商用ドローンを使用して飛行ソフトウェアのフィールドテストを行っています → 今から約 1 年後には、最初の MoonFall ドローンが完成し、過酷な打ち上げと着陸に耐えられるかどうかを確認するための環境テストの準備が整います",
      "watch_metrics": [],
      "original_title": "NASA’s MoonFall Lunar Drones Taking Shape at JPL"
    },
    {
      "id": "world-c7592ccca7",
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
      "title": "NASAの火星探査機「キュリオシティ」が最長期間の地上ミッションに成功",
      "claim": "水曜日、NASAの探査車キュリオシティは火星の地表での最長稼働ミッションの記録を破り、そのマイルストーンを予期してセルフィーを撮影した",
      "insight": "",
      "limit": "",
      "url": "https://www.nasa.gov/missions/mars-science-laboratory/curiosity-rover/nasas-curiosity-mars-rover-becomes-longest-operating-surface-mission",
      "excerpt": "On Wednesday, NASA’s Curiosity rover broke the record for the longest-operating mission on the Martian surface, and it took a selfie in anticipation of the milestone. Since landing in Gale Crater in 2012, the rover has operated for 5,112 Martian days, or sols (a Martian day is 24 hours, 39 minutes), which is one more []",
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
        "reach": 83,
        "severity": 81,
        "urgency": 80
      },
      "evidence": [
        {
          "publisher": "NASA",
          "url": "https://www.nasa.gov/missions/mars-science-laboratory/curiosity-rover/nasas-curiosity-mars-rover-becomes-longest-operating-surface-mission",
          "result": "support"
        }
      ],
      "background": "キュリオシティのミッションの5,101番目と5,106番目のソルである17日、自撮り写真には、「ヴァッレ・グランデ」という愛称の渓谷にある砂埃に覆われた探査車が写っており、背後には「コルディレラ」という愛称のビュートが迫っている → キュリオシティは最近この場所で岩石サンプルを掘削し、そこで科学者たちは結晶化した堆積物から作られた米粒サイズのフレークに気づきました → 着陸から 2 年後、キュリオシティはゲイル クレーターの底から 5 km (3 マイル) そびえ立つシャープ山の麓を登り始めました",
      "watch_metrics": [],
      "original_title": "NASA’s Curiosity Mars Rover Becomes Longest-Operating Surface Mission"
    },
    {
      "id": "world-1c27be7353",
      "topics": [
        "world"
      ],
      "tags": [
        "半導体",
        "欧州",
        "国際情勢"
      ],
      "subfield": "通商・経済安保",
      "kind": "press",
      "publisher": "Guardian",
      "grade": "A",
      "selection_mode": "interest",
      "title": "米国によるAIチップ規制を受け、中国はレアアースの輸出禁止を検討していると報じられている",
      "claim": "中国政府は、ワシントンの技術規制に直面して、重要な鉱物の優位性を武器にする用意があることを示している → 中国は、可能性を含む新たなレアアース輸出規制を検討していると伝えられている",
      "insight": "",
      "limit": "",
      "url": "https://www.theguardian.com/world/2026/dec/23/china-rare-earth-exports-us-curbs-ai-chips",
      "excerpt": "Beijing has shown it is willing to weaponise its dominance of critical minerals in face of Washington’s ⁠tech restrictions China is reportedly considering new rare earth export restrictions, including a possible outright ban, in retaliation over US curbs on its access to advanced AI chips. China is also weighing whether to ​extend its controls to foreign-made chipmaking equipment containing Chinese rare earths, the report by Reuters news agency said, potentially giving it leverage over semiconductor manufacturers worldwide, including in the US. Continue reading...",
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
        "reach": 81,
        "severity": 79,
        "urgency": 78
      },
      "evidence": [
        {
          "publisher": "Guardian",
          "url": "https://www.theguardian.com/world/2026/dec/23/china-rare-earth-exports-us-curbs-ai-chips",
          "result": "support"
        }
      ],
      "background": "レアアースは、自動車製造、エレクトロニクス、再生可能エネルギー、防衛などのハイテク分野の製造に不可欠な金属元素のグループです → 中国は供給能力と精製能力の両方で優位に立っています → 中国政府はすでにその優位性を世界の舞台でうまく活用できることを示している",
      "watch_metrics": [],
      "original_title": "China reportedly considering rare earth export ban after US curbs on AI chips"
    },
    {
      "id": "world-e6f01ac42f",
      "topics": [
        "world"
      ],
      "tags": [
        "経済安保",
        "日本",
        "国際情勢"
      ],
      "subfield": "通商・経済安保",
      "kind": "press",
      "publisher": "NHK",
      "grade": "B",
      "selection_mode": "interest",
      "title": "米中貿易摩擦“休戦”6か月間延長で合意 米財務長官ら明らかに",
      "claim": "1月10日に期限を迎えるアメリカと中国の貿易摩擦の「休戦」について、ベッセント財務長官らは、2027年7月10日まで6か月間延長することで合意したと明らかにしました → 今回の合意で貿易摩擦の激化は当面回",
      "insight": "",
      "limit": "",
      "url": "https://news.web.nhk/newsweb/na/nd-20261224de96602",
      "excerpt": "1月10日に期限を迎えるアメリカと中国の貿易摩擦の「休戦」について、ベッセント財務長官らは、2027年7月10日まで6か月間延長することで合意したと明らかにしました。今回の合意で貿易摩擦の激化は当面回",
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
        "reach": 76,
        "severity": 74,
        "urgency": 73
      },
      "evidence": [
        {
          "publisher": "NHK",
          "url": "https://news.web.nhk/newsweb/na/nd-20261224de96602",
          "result": "support"
        }
      ],
      "background": "今回の合意で貿易摩擦の激化は当面回 番組や記事を見るには「ご利用にあたって」をご確認ください",
      "watch_metrics": []
    },
    {
      "id": "world-74eb272a47",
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
      "grade": "B",
      "selection_mode": "explore",
      "title": "トランプ政権、難民として認められたソマリア移民の強制送還を阻止",
      "claim": "ボストン判事、擁護団体による法的異議申し立てを検討中、1月まで一時的に動きを停止 米連邦判事は、トランプ政権による4,400人以上のソマリア人殺害を一時的に阻止した",
      "insight": "",
      "limit": "",
      "url": "https://www.theguardian.com/us-news/2026/dec/23/judge-blocks-somali-refugee-deportations-trump",
      "excerpt": "Boston judge temporarily halts move until January while he considers legal challenge brought by advocacy groups A US federal ⁠judge has temporarily blocked the Trump administration from ⁠making more than 4,400 ⁠Somali immigrants who were ​admitted as refugees subject to deportation. In an order issued on Wednesday, US district Judge Myong Joun in Boston halted the move until 8 January while he considers a legal challenge. Continue reading...",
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
        "reach": 74,
        "severity": 72,
        "urgency": 71
      },
      "evidence": [
        {
          "publisher": "Guardian",
          "url": "https://www.theguardian.com/us-news/2026/dec/23/judge-blocks-somali-refugee-deportations-trump",
          "result": "support"
        }
      ],
      "background": "前日、国土安全保障省のマークウェイン・マリン長官は、同省が難民に対し2月15日まで自主退去か強制送還の猶予を与えていると発表した → 自主的に渡航する人には、米国外への渡航費として3000ドルが提供される → マルコ・ルビオ米国務長官は先週、ソマリア難民の米国滞在継続は「外交政策に重大な影響」をもたらすと主張し、金曜日には永住権を取得していない数千人が米国への入国を認めたと判断した",
      "watch_metrics": [],
      "original_title": "Trump administration blocked from deporting Somali immigrants admitted as refugees"
    },
    {
      "id": "world-d46a8d207b",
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
      "title": "なぜ民主党はトランプ大統領の2500万ドルの赤十字建設協定を非難するのでしょうか?",
      "claim": "トランプ政権は、歴史あるアメリカ赤十字社の本部を民間財団に売却することに同意した",
      "insight": "",
      "limit": "",
      "url": "https://www.aljazeera.com/video/newsfeed/2026/12/23/why-are-democrats-calling-out-trumps-25m-red-cross-building-deal?traffic_source=rss",
      "excerpt": "The Trump administration agreed to sell the American Red Cross’s historic headquarters to a private foundation.",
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
        "reach": 72,
        "severity": 70,
        "urgency": 69
      },
      "evidence": [
        {
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/video/newsfeed/2026/12/23/why-are-democrats-calling-out-trumps-25m-red-cross-building-deal?traffic_source=rss",
          "result": "support"
        }
      ],
      "background": "赤十字社は相談がなかったと主張しており、民主党は売却を阻止すると明言している → アルジャジーラのヌール・ヘガジー氏がこの論争について解説する",
      "watch_metrics": [],
      "original_title": "Why are Democrats calling out Trump’s $25m Red Cross building deal?"
    },
    {
      "id": "world-5600293d04",
      "topics": [
        "world"
      ],
      "tags": [
        "エネルギー・気候",
        "国際情勢"
      ],
      "subfield": "国際・外交",
      "kind": "press",
      "publisher": "BBC",
      "grade": "C",
      "selection_mode": "interest",
      "title": "クリスマス停戦が近づく中、ウクライナでロシア空爆で少なくとも14人死亡",
      "claim": "キエフへの持続的な攻撃により数千人が停電したため、死亡者の中にはザポリージャの母親と2人の娘も含まれている",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/cqgkk722013zo?at_medium=RSS&at_campaign=rss",
      "excerpt": "Those killed include a mother and her two daughters in Zaporizhzhia, as a sustained attack on Kyiv cut power to thousands.",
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
        "reach": 68,
        "severity": 66,
        "urgency": 65
      },
      "evidence": [
        {
          "publisher": "BBC",
          "url": "https://www.bbc.co.uk/news/articles/cqgkk722013zo?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "キエフへの致命的なミサイル攻撃、住宅と学校に被害 水曜日の夜に始まる予定の3回の48時間停戦のうち最初の1回を前に、ウクライナ当局によると、キエフ、ザポリージャ、ドニプロに対するロシアの空襲で少なくとも14人が死亡、20人が負傷した → 夜間の集中砲火はここ数週間でキエフで最も続いたものの一つで、無人機の波から始まり、少なくとも12発の弾道ミサイルが市内に着弾した → 少なくともさらに4人が",
      "watch_metrics": [],
      "original_title": "Russian strikes kill at least 14 in Ukraine as Christmas ceasefire approaches"
    },
    {
      "id": "world-0462955e9b",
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
      "title": "韓国の学生らが最高裁判所長官の更迭に抗議",
      "claim": "最高裁判所長官の更迭を求める政府の動きに数千人の韓国学生が抗議",
      "insight": "",
      "limit": "",
      "url": "https://www.aljazeera.com/video/newsfeed/2026/12/23/south-korean-students-protest-ousting-of-supreme-court-chief-justice?traffic_source=rss",
      "excerpt": "Thousands of South Korean students protest the government's push to oust the Supreme Court chief justice.",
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
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/video/newsfeed/2026/12/23/south-korean-students-protest-ousting-of-supreme-court-chief-justice?traffic_source=rss",
          "result": "support"
        }
      ],
      "background": "ソウルの延世大学近くで、彼らは民主党が司法の独立を損なっていると非難するスローガンを唱えた",
      "watch_metrics": [],
      "original_title": "South Korean students protest ousting of Supreme Court chief justice"
    },
    {
      "id": "world-cf0c95b50e",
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
      "title": "ハリウッド、96歳で死去した「非凡な」クリント・イーストウッドを追悼",
      "claim": "アーノルド・シュワルツェネッガーは、高く評価されている俳優兼監督に敬意を表するスターの一人です",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/cmeww1742pv7o?at_medium=RSS&at_campaign=rss",
      "excerpt": "Arnold Schwarzenegger is among the stars paying tribute to the acclaimed actor and director.",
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
          "publisher": "BBC",
          "url": "https://www.bbc.co.uk/news/articles/cmeww1742pv7o?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "俳優兼監督のクリント・イーストウッドの死を受けて追悼の声が殺到しており、ハリウッドの同業者らは彼の輝かしいキャリアと舞台裏での友情を祝っている → 「彼らは自分のヒーローに会ってはいけないと言います → 彼らはクリントに会ったこともありません」と俳優のアーノルド・シュワルツェネッガーは語った",
      "watch_metrics": [],
      "original_title": "Hollywood remembers 'extraordinary' Clint Eastwood after death aged 96"
    },
    {
      "id": "world-cb23264e6b",
      "topics": [
        "world"
      ],
      "tags": [
        "半導体",
        "エネルギー・気候",
        "国際情勢",
        "欧州"
      ],
      "subfield": "国際・外交",
      "kind": "press",
      "publisher": "DW",
      "grade": "C",
      "selection_mode": "interest",
      "title": "米国と中国は2027年にもろい休戦を維持できるだろうか?",
      "claim": "米民主党は議会を掌握する中で、台湾へのさらなる支援と半導体輸出の抑制を求める構えだ → ドナルド・トランプの政治的資本は衰えつつあるかもしれないが、習近平は再び権力を強化しつつある",
      "insight": "",
      "limit": "",
      "url": "https://www.dw.com/en/can-the-us-and-china-preserve-their-brittle-truce-in-2027/a-80284283?maca=en-rss-en-world-4025-rdf",
      "excerpt": "US Democrats are set to push for more Taiwan support and curbs on chip exports as they take control of the Congress. While Donald Trump's political capital might be waning, Xi Jinping is once again consolidating power.",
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
          "publisher": "DW",
          "url": "https://www.dw.com/en/can-the-us-and-china-preserve-their-brittle-truce-in-2027/a-80284283?maca=en-rss-en-world-4025-rdf",
          "result": "support"
        }
      ],
      "background": "2026年が終わりに近づく中、ドナルド・トランプ大統領の中国に関する発言は、2025年に両国の超大国間の貿易戦争を引き起こしたこれまでの好戦的なスタイルに比べ、はるかに抑制的かつ慎重に聞こえる → 水曜日、米国大統領は、米国は「強く、しかし中国を尊重」すべきであると述べ、アジアのライバルに対する米国のチップ輸出の規制を強化する超党派の法案に懐疑的な姿勢を表明した → トランプ大統領は、米国は「エリート」チップのみを保護し、それ以外はすべて中国に送るべきだと示唆した",
      "watch_metrics": [],
      "original_title": "Can the US and China preserve their brittle truce in 2027?"
    }
  ]
};
