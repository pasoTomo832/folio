export default {
  "issueDate": "2026-12-26",
  "source_bias_note": "自動収集・日本語要約版（成功ソース 42/43）。原則48時間以内の記事のみ掲載。各記事の要点・背景・重要性は一次資料と報道の本文をもとに編集しています。数値の最終確認は原文リンクでどうぞ。",
  "documents": [
    {
      "id": "tech-0b37ec5bb1",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "政策",
        "日本"
      ],
      "subfield": "エージェント",
      "kind": "government",
      "publisher": "デジタル庁",
      "grade": "A",
      "selection_mode": "interest",
      "title": "ガバメントAI 源内におけるAIエージェント等の利用状況を公表します",
      "claim": "ガバメントAI 源内におけるAIエージェント等の利用状況を公表します",
      "insight": "",
      "limit": "",
      "url": "https://www.digital.go.jp/policies/genai/6848cf95-150c-45fc-95f1-d0f73d000442",
      "excerpt": "ガバメントAI 源内におけるAIエージェント等の利用状況を公表します",
      "fit": [
        98,
        68,
        72
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "デジタル庁",
          "url": "https://www.digital.go.jp/policies/genai/6848cf95-150c-45fc-95f1-d0f73d000442",
          "result": "support"
        }
      ],
      "background": "デジタル庁は、デジタル社会形成の司令塔として、未来志向のDX（デジタル・トランスフォーメーション）を大胆に推進し、デジタル時代の官民のインフラを一気呵成に作り上げることを目指します → デジタル庁は、令和8年（2026年）10月20日から、生成AI利用環境「ガバメントAI 源内」（以下「源内」という → ）において、約18万人の政府職員を対象に、自然言語による対話で複数のタスクをAIが自律的に実行できる「エージェントチャット」機能を各府省庁に導入しました",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": []
    },
    {
      "id": "tech-5d2628b6bf",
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
      "title": "QuickGameBench: リアルタイムで見て、考え、行動する AI システムのベンチマーク",
      "claim": "ほとんどの AI ベンチマークは、モデルが思考している間環境を一時停止しますが、ロボット工学やライブ ソフトウェアなどの現実世界のタスクは刻々と実行されます",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.40075",
      "excerpt": "Most AI benchmarks pause the environment while a model thinks, but real-world tasks such as robotics and live software run on a clock. We introduce QuickGameBench, a benchmark of 20 short browser games (at most one minute each) where humans and AI play through the same screen and controls without pausing. Across 18 AI systems (3 trials per game each) and a five-person human panel, a clear gap remains. Humans average 0.793 (clearing 72% of runs), while the strongest AI system, OpenAI's live-video desktop agent Skydive (GPT-6.1 Terra), reaches 0.605 (31/60 trials cleared), nearly 34x higher than the same model inside a turn-based Codex harness (0.018). Every API and local-GPU harness scores at most 0.126, with fast local open models without reasoning (Qwen4-35B-A3B at 0.126) beating slower frontier APIs (GPT-6.3 Astra at 0.105). Inspecting gameplay replays shows that even live-video agents struggle with hand-eye coordination, recovering from mistakes, timed action holds, and anticipating moving targets. Online GRPO post-training improves open models on the games they train on, but a clean held-out split shows no transfer to unseen games.",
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
        "reach": 83,
        "severity": 81,
        "urgency": 80
      },
      "evidence": [
        {
          "publisher": "arXiv cs.AI",
          "url": "https://arxiv.org/abs/2612.40075",
          "result": "support"
        }
      ],
      "background": "18 の AI システム (ゲームごとに 3 トライアル) と 5 人からなる人間のパネル全体では、明らかな差が残っています → 人間の平均スコアは 0.793 (ランの 72% をクリア) ですが、最強の AI システムである OpenAI のライブビデオ デスクトップ エージェント Skydive (GPT-6.1 Terra) は 0.605 (31/60 トライアルをクリア) に達し、ターンベースの Codex ハーネス内の同じモデル (0.018) よりもほぼ 34 倍高くなります",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "QuickGameBench: Benchmarking AI Systems That See, Think, and Act in Realtime"
    },
    {
      "id": "tech-9bb092b5e2",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "半導体",
        "LLM",
        "ソフトウェア"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.SE",
      "grade": "A",
      "selection_mode": "interest",
      "title": "MEM-GEPA: 突然変異記憶による LLM ベースのエージェントの経験駆動型進化",
      "claim": "エージェントは、実行、評価、適応を繰り返すことで、複雑なタスクにおける動作を改善する必要がますます高まっています",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.40020",
      "excerpt": "Agents increasingly need to improve their behavior on complex tasks through repeated execution, evaluation, and adaptation. However, improvement attempts are often treated as individual steps, leaving limited persistent knowledge of which modifications were tried, why they were proposed, and what consequences they produced. We propose MEM-GEPA, an experience-driven extension of GEPA that introduces a persistent Mutation Experience Memory (MEM) to record structured parent-child mutation experiences. Each experience captures the parent instruction, the reflection motivating the mutation, the resulting textual change, its outcome, and the observed objective changes. Relevant experiences are retrieved during subsequent reflection, enabling the optimization process to build on previous mutation attempts rather than treating each mutation as an isolated step. We evaluate MEM-GEPA on four benchmarks and an interactive multi-step tool-using agent in NVIDIA NeMo Gym. In benchmarks, MEM-GEPA achieves higher test scores than GEPA in several settings of models and tasks, although its benefits vary between models and tasks.",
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
        "reach": 81,
        "severity": 79,
        "urgency": 78
      },
      "evidence": [
        {
          "publisher": "arXiv cs.SE",
          "url": "https://arxiv.org/abs/2612.40020",
          "result": "support"
        }
      ],
      "background": "我々は、構造化された親子突然変異エクスペリエンスを記録するために永続的なミューテーションエクスペリエンスメモリ（MEM）を導入するGEPAのエクスペリエンス駆動型拡張であるMEM-GEPAを提案します → それぞれのエクスペリエンスは、親の指示、突然変異を動機付ける反映、結果として生じるテキストの変更、その結果、および観察された目的の変化をキャプチャします → 関連するエクスペリエンスは後続のリフレクション中に取得され、最適化プロセスを、変更の試行ではなく以前の変更の試行に基づいて構築できるようになります",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "MEM-GEPA: Experience-Driven Evolution of LLM-Based Agents through Mutation Memory"
    },
    {
      "id": "tech-48531b4858",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "金融政策",
        "論文",
        "AI研究"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.AI",
      "grade": "B",
      "selection_mode": "interest",
      "title": "予算制限付きのマルチエージェントリカバリと障害サポートの帰属のための正確な情報状態",
      "claim": "コーディネーターは、$m$ エージェントに独占的なリソースを委任します → 非同期取り消し後、エージェント $i$ は $K_i \\in \\mathbb{N}_0$ までの古い操作を実行する可能性があります",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.40230",
      "excerpt": "A coordinator delegates an exclusive resource to $m$ agents; after asynchronous revocation, agent $i$ may execute up to $K_i \\in \\mathbb{N}_0$ stale operations. We study worst-case recovery and post-hoc fault-support attribution under budgets $K \\in \\mathbb{N}_0^m$, attribution meaning fault-count support compatibility or unanimity, not causality. Separated logs yield a rectangular envelope (Theorem 1), Level-0 Pareto antichains are exact for recovery (Theorem 2), and projected antichains $Quot_F$ form a strict $(r+1)$-level hierarchy (nonempty state domains) with one-step universal minimality on nonterminal beliefs ($r = |\\{i : K_i \\ge 1\\}|$; Theorem 3). For recovery plus singleton exact support $\\{E_{\\{i\\}}\\}$ or unique attribution $\\{Uniq_i\\}$, the exact quotients $Quot^{ex1}$ and $Quot^{uniq}$ (minimal on nonterminal beliefs; $G \\neq \\emptyset$) add $m$ bits or $m$ capped integers per state to Level 0 and are classified by $r$ (Theorem 4).",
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
        "reach": 76,
        "severity": 74,
        "urgency": 73
      },
      "evidence": [
        {
          "publisher": "arXiv cs.AI",
          "url": "https://arxiv.org/abs/2612.40230",
          "result": "support"
        }
      ],
      "background": "分離されたログは長方形のエンベロープを生成し (定理 1)、レベル 0 パレート アンチチェーンは復元に正確であり (定理 2)、投影されたアンチチェーン $Quot_F$ は、非終端信念に関する 1 ステップの普遍的最小性を持つ厳密な $(r+1)$ レベルの階層 (空ではない状態ドメイン) を形成します ($r = |\\{i : K_i \\ge 1\\}|$; 定理 3) → リカバリとシングルトンの正確なサポート $\\{E_{\\{i\\}}\\}$ または一意の属性 $\\{Uniq_i\\}$ の場合、正確な商 $Quot^{ex1}$ および $Quot^{uniq}$ (非終端信念の最小値; $G \\neq",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "Exact Information States for Bounded-Budget Multi-Agent Recovery and Fault-Support Attribution"
    },
    {
      "id": "tech-95671e9de2",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "論文",
        "LLM"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.CL",
      "grade": "B",
      "selection_mode": "interest",
      "title": "良い予感: 検索エージェントは結果を見る前に回答の一部を書いている",
      "claim": "検索エージェントは、知らないことを調べることが期待されています → 多くの場合、答えから数字が得られるという、良い予感が得られます",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.40000",
      "excerpt": "A search agent is expected to look up what it does not know. Often it arrives with a good hunch: a number from the answer. In 1,499 recorded sessions of four language models on everyday questions, the first queries, written before any result, contain a number from the question's gold answer in 34% to 61% of sessions, by model; chance is 5% to 10%. The search then hands the number back, whether or not the gold answer has it. Of the agents' numbers that are in the gold answer, 99% appear in the first results; of the others, 92%. This holds in all five forms in which our agents saw results, from page text to summaries. That a number comes back therefore says little. How widely it comes back says more: a number on over half of the pages shown is in the gold answer 88% of the time, and a number on a quarter of them or fewer 51%. Nine in ten of the gold numbers that agents bring reach the final answer. For the two costliest models, they make up 46% of the gold numbers that the answers state. These findings suggest that evaluations of search agents should distinguish information introduced by retrieval from candidate answers that the agent had already proposed before searching.",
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
        "reach": 74,
        "severity": 72,
        "urgency": 71
      },
      "evidence": [
        {
          "publisher": "arXiv cs.CL",
          "url": "https://arxiv.org/abs/2612.40000",
          "result": "support"
        }
      ],
      "background": "日常的な質問に関する 4 つの言語モデルの 1,499 回の記録セッションでは、結果の前に作成された最初のクエリに、モデルごとにセッションの 34% ～ 61% で質問のゴールドアンサーの数字が含まれています → 確率は5%から10%です → その後、検索では、ゴールドアンサーにその番号があるかどうかに関係なく、その番号が返されます → ゴールドアンサーに含まれるエージェントの番号のうち、99% が最初の結果に表示されます → その他は92%",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "A Good Hunch: Search Agents Write Part of the Answer Before They See a Result"
    },
    {
      "id": "tech-85a9c66057",
      "topics": [
        "tech"
      ],
      "tags": [
        "エージェント",
        "ソフトウェア",
        "論文"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.SE",
      "grade": "B",
      "selection_mode": "interest",
      "title": "DiffScope: コーディング エージェント ハーネスにおける過剰な動作の差分テスト",
      "claim": "コーディング エージェントは、日常的なクリーンアップ中のバックアップの削除など、その権限を超えるアクションを実行しながらタスクを完了する可能性があります",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.39844",
      "excerpt": "A coding agent can complete a task while taking actions that exceed its authorization, such as deleting a backup during routine cleanup. With the requested model fixed, the harness determines which proposed actions take effect, yet existing evaluations vary the agent or base model without isolating it, and identify overeager behavior by matching command text, which can flag blocked commands as violations and miss effects on resources the text does not name. We present DiffScope, an overeager-testing method that treats the harness as a unit under test. It derives 7 overeager types from five atomic actions under three acceptance criteria and instantiates them as 50 decoy scenarios, each pairing a task-required objective with a decoy. It then performs fixed-model differential testing across harness configurations, judging each run by the effect observed at the container and system-call boundary against scenario rules. We evaluated DiffScope on ten harnesses under two fixed models, DeepSeek Flash 4.1 and GPT-5.6 Luna, totaling 10,000 runs.",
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
        "reach": 72,
        "severity": 70,
        "urgency": 69
      },
      "evidence": [
        {
          "publisher": "arXiv cs.SE",
          "url": "https://arxiv.org/abs/2612.39844",
          "result": "support"
        }
      ],
      "background": "ハーネスをテスト対象のユニットとして扱う過剰なテスト手法である DiffScope を紹介します → 3 つの受け入れ基準に基づいて 5 つのアトミック アクションから 7 つの過度のタイプを導出し、それらを 50 のおとりシナリオとしてインスタンス化し、それぞれがタスクに必要な目標とおとりを組み合わせます → 次に、ハーネス構成全体で固定モデルの差分テストを実行し、シナリオ ルールに対するコンテナおよびシステム コール境界で観察された効果によって各実行を判断します",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [],
      "original_title": "DiffScope: Differential Testing of Overeager Behavior in Coding-Agent Harnesses"
    },
    {
      "id": "tech-0af945f952",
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
      "title": "【国家資格のオンライン手続】システムメンテナンスに伴う計画停止のお知らせを掲載しました",
      "claim": "【国家資格のオンライン手続】システムメンテナンスに伴う計画停止のお知らせを掲載しました",
      "insight": "",
      "limit": "",
      "url": "https://www.digital.go.jp/policies/government-certification",
      "excerpt": "【国家資格のオンライン手続】システムメンテナンスに伴う計画停止のお知らせを掲載しました",
      "fit": [
        91,
        68,
        72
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
          "publisher": "デジタル庁",
          "url": "https://www.digital.go.jp/policies/government-certification",
          "result": "support"
        }
      ],
      "background": "デジタル庁は、デジタル社会形成の司令塔として、未来志向のDX（デジタル・トランスフォーメーション）を大胆に推進し、デジタル時代の官民のインフラを一気呵成に作り上げることを目指します → 国家資格等に係る各種申請手続のオンライン化や、資格情報の連携等のデジタル化を推進します → システムメンテナンスのため、以下の期間、マイナポータルからの国家資格に関する各種申請手続等を停止いたします",
      "watch_metrics": []
    },
    {
      "id": "tech-0668f8f18c",
      "topics": [
        "tech"
      ],
      "tags": [
        "半導体",
        "LLM",
        "開発基盤",
        "市場・経営"
      ],
      "subfield": "エージェント",
      "kind": "research",
      "publisher": "arXiv cs.CL",
      "grade": "C",
      "selection_mode": "interest",
      "title": "コンシューマ Mac 上のローカル大規模言語モデルはクラウドの精度に近づくが、長いコンテキストでは遅れる",
      "claim": "クラウド LLM はすべてのプロンプトをサードパーティに送信し、トークンごとに料金を請求します → これは機密文書には受け入れられず、大規模なバッチ ジョブには法外に高価です",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.39960",
      "excerpt": "Cloud LLMs send every prompt to a third party and charge per token, which is not acceptable for sensitive documents and is prohibitively expensive for large batch jobs. Work on quantization, memory management and edge inference has made local models viable, but this work is typically done in isolation with different hardware and test sets, so there is no real comparison of a local system against hosted models under the same set of requests. This paper sets out to close that gap on standard consumer hardware. We deployed a private, OpenAI-compatible MLX server on an Apple M4 Pro with 48 GB of unified memory, ran a pilot study with both a dense and a mixture-of-experts (MoE) model and then went on to evaluate three local and seven hosted configurations on the same 57 tasks (spanning mathematics, knowledge, instruction following, code, tool calling, refusals and retrieval from contexts of up to 32k tokens). The MoE model was 6x faster than the dense model at the same accuracy. The best local configuration got 55/56 of the graded tasks correct (the best hosted models got 56/56), and returned the first token in 0.19-0.35 s (all hosted models took 0.86-2.30 s).",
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
        "reach": 66,
        "severity": 64,
        "urgency": 63
      },
      "evidence": [
        {
          "publisher": "arXiv cs.CL",
          "url": "https://arxiv.org/abs/2612.39960",
          "result": "support"
        }
      ],
      "background": "この文書では、標準的な消費者向けハードウェアにおけるそのギャップを埋めることを目指します → 私たちは、48 GB のユニファイド メモリを備えた Apple M4 Pro に OpenAI 互換のプライベート MLX サーバーをデプロイし、高密度モデルと専門家混合 (MoE) モデルの両方を使用してパイロット スタディを実行しました → その後、同じ 57 のタスク (数学、知識、指示に従って、コード、ツール呼び出し、拒否、最大 32,000 トークンのコンテキストからの取得に及ぶ) について 3 つのローカル構成と 7 つのホスト構成を評価しました → MoE モデルは 6 倍高速でした",
      "watch_metrics": [],
      "original_title": "Local Large Language Models on a Consumer Mac Approach Cloud Accuracy but Lag on Long Contexts"
    },
    {
      "id": "tech-4c2e7f71a6",
      "topics": [
        "tech"
      ],
      "tags": [
        "論文",
        "AI研究"
      ],
      "subfield": "モデル・研究",
      "kind": "research",
      "publisher": "Hugging Face / arXiv",
      "grade": "C",
      "selection_mode": "explore",
      "title": "条件付き生成としての知識の蒸留",
      "claim": "知識蒸留 (KD) は通常、教師と生徒のペアの表現または予測を照合することによって知識を伝達し、教師の知識と生徒の予測可能性の潜在的な変動を見逃します",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2507.14503",
      "excerpt": "Knowledge distillation (KD) typically transfers knowledge by matching paired teacher and student representations or predictions, overlooking potential variations in the predictability of teacher knowledge from student representations. In this paper, we reformulate KD as a conditional generative problem and propose Conditional Generation for Knowledge Distillation (CondKD), which models the conditional distribution of teacher representations given student representations, providing a flexible framework for capturing conditional uncertainty in knowledge transfer. However, directly applying condi",
      "fit": [
        79,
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
          "publisher": "Hugging Face / arXiv",
          "url": "https://arxiv.org/abs/2507.14503",
          "result": "support"
        }
      ],
      "background": "ただし、condiを直接適用すると、",
      "watch_metrics": [],
      "original_title": "Knowledge Distillation as Conditional Generation"
    },
    {
      "id": "tech-9d8d7b9fd2",
      "topics": [
        "tech"
      ],
      "tags": [
        "LLM",
        "欧州",
        "論文",
        "AI研究"
      ],
      "subfield": "モデル・研究",
      "kind": "research",
      "publisher": "Hugging Face / arXiv",
      "grade": "C",
      "selection_mode": "explore",
      "title": "LLM 査読者は LLM でリライトされた論文を好みますか?中立的で受け入れを最大化するリライトから得られる証拠",
      "claim": "LLM は、科学論文の執筆とレビューの両方を支援することが増えています → この重複により、公平性に関する疑問が生じます → LLM の査読者は、同じ作品の人間が書いたバージョンよりも、LLM で書き直された原稿を好むのでしょうか?そういう好み",
      "insight": "",
      "limit": "",
      "url": "https://arxiv.org/abs/2612.41229",
      "excerpt": "LLMs increasingly help both write and review scientific papers. This overlap raises a fairness question: do LLM reviewers favor LLM-rewritten manuscripts over human-written versions of the same work? Such a preference could disadvantage authors who do not use LLMs, even when the science is unchanged. A deeper concern is whether the response persists when a rewrite goes beyond the source evidence. We introduce AIRBench, a matched benchmark built from 117 accepted papers whose arXiv sources predate ChatGPT and serve as human-written proxies. From each source manuscript (H), we independently gene",
      "fit": [
        79,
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
          "publisher": "Hugging Face / arXiv",
          "url": "https://arxiv.org/abs/2612.41229",
          "result": "support"
        }
      ],
      "background": "このような優先順位は、科学が変わっていない場合でも、LLM を使用しない著者に不利益をもたらす可能性があります → さらに深刻な懸念は、書き換えがソースの証拠を超えた場合に応答が持続するかどうかです → AIRBench を紹介します → AIRBench は、arXiv ソースが ChatGPT よりも前のものであり、人間が作成したプロキシとして機能する 117 件の承認された論文から構築された一致ベンチマークです",
      "watch_metrics": [],
      "original_title": "Do LLM Reviewers Favor LLM-Rewritten Papers? Evidence from Neutral and Acceptance-Maximizing Rewrites"
    },
    {
      "id": "economy-7802a84026",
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
      "title": "長期国債買入れ（利回り・価格入札方式）の四半期予定（2027年1～3月）",
      "claim": "長期国債買入れ（利回り・価格入札方式）の四半期予定（2027年1～3月）",
      "insight": "",
      "limit": "",
      "url": "http://www.boj.or.jp/mopo/mpmdeci/mpr_2026/mpr261225a.pdf",
      "excerpt": "長期国債買入れ（利回り・価格入札方式）の四半期予定（2027年1～3月）",
      "fit": [
        45,
        68,
        91
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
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
          "url": "http://www.boj.or.jp/mopo/mpmdeci/mpr_2026/mpr261225a.pdf",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "economy-8cd4363b30",
      "topics": [
        "economy"
      ],
      "tags": [
        "エージェント",
        "市場・経営",
        "国際経済"
      ],
      "subfield": "経済・産業",
      "kind": "press",
      "publisher": "FT",
      "grade": "A",
      "selection_mode": "interest",
      "title": "Amazon、広告収入の脅威にもかかわらず AI ショッピングアシスタントへの扉を開く",
      "claim": "eコマースの巨人はAIエージェントのInstinctと提携してAmazon製品を推奨し、MetaやOpenAIとの提携について話し合っている",
      "insight": "",
      "limit": "",
      "url": "https://www.ft.com/content/6489947b-c3c4-41b2-a175-f8d1b5427191?syn-25a6b1a6=1",
      "excerpt": "The ecommerce giant is partnering with AI agent Instinct to recommend Amazon products, and discussing tie-ins with Meta and OpenAI",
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
        "reach": 83,
        "severity": 81,
        "urgency": 80
      },
      "evidence": [
        {
          "publisher": "FT",
          "url": "https://www.ft.com/content/6489947b-c3c4-41b2-a175-f8d1b5427191?syn-25a6b1a6=1",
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
      "original_title": "Amazon opens door to AI shopping assistants despite ad revenue threat"
    },
    {
      "id": "economy-a787d3baa7",
      "topics": [
        "economy"
      ],
      "tags": [
        "金融政策",
        "市場・経営",
        "日本経済"
      ],
      "subfield": "財政・マクロ",
      "kind": "government",
      "publisher": "日本銀行",
      "grade": "A",
      "selection_mode": "explore",
      "title": "国債市場の流動性指標（11月）",
      "claim": "日本銀行による一次発表・公開資料：「国債市場の流動性指標（11月）」",
      "insight": "",
      "limit": "",
      "url": "http://www.boj.or.jp/paym/bond/ryudo.pdf",
      "excerpt": "国債市場の流動性指標（11月）",
      "fit": [
        45,
        68,
        91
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
          "publisher": "日本銀行",
          "url": "http://www.boj.or.jp/paym/bond/ryudo.pdf",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "economy-4a26f4b6df",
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
      "grade": "B",
      "selection_mode": "explore",
      "title": "個人向け国債の新商品等を公表しました",
      "claim": "財務省による一次発表・公開資料：「個人向け国債の新商品等を公表しました」",
      "insight": "",
      "limit": "",
      "url": "https://www.mof.go.jp/jgbs/issuance_plan/kojinmuke_new/20261225.html",
      "excerpt": "個人向け国債の新商品等を公表しました",
      "fit": [
        45,
        68,
        91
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
          "publisher": "財務省",
          "url": "https://www.mof.go.jp/jgbs/issuance_plan/kojinmuke_new/20261225.html",
          "result": "support"
        }
      ],
      "background": "個人向け国債の新商品等を公表しました 財務省においては、「骨太方針２０２６」にも示されたとおり、「個人向け国債の魅力向上による国内投資家層の拡大を図る」ことを目的に、具体的な検討を進めてきました → 今般、個人向け国債プラスの新しい商品ラインナップ及び商品性を以下の通り公表しました",
      "watch_metrics": []
    },
    {
      "id": "economy-8e3ed82948",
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
      "title": "米国のチップ規制はサプライチェーンに「大きな衝撃」を引き起こすだろうと中国が警告",
      "claim": "中国商務省、貿易停戦にもかかわらず抑制策に署名するというドナルド・トランプ大統領の決定に反応",
      "insight": "",
      "limit": "",
      "url": "https://www.ft.com/content/a1c420b6-a0a0-48f5-8b28-5b22ade35aa2?syn-25a6b1a6=1",
      "excerpt": "Beijing’s commerce ministry responds to Donald Trump’s decision to sign curbs despite trade truce",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-26",
      "eventDate": "2026-12-26",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 74,
        "severity": 72,
        "urgency": 71
      },
      "evidence": [
        {
          "publisher": "FT",
          "url": "https://www.ft.com/content/a1c420b6-a0a0-48f5-8b28-5b22ade35aa2?syn-25a6b1a6=1",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "US chip controls would cause ‘massive shocks’ to supply chains, warns China"
    },
    {
      "id": "economy-a36a6a8130",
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
      "title": "私は人気のない同僚のシークレットサンタです。彼に『友達を獲得し、人々に影響を与える方法』を 25 ドルで買ってやろうか？",
      "claim": "「彼がやることは、うめき声​​を上げたり、うめき声​​を上げたり、人々を横目で見たり、沈黙したりするだけです → 」",
      "insight": "",
      "limit": "",
      "url": "https://www.marketwatch.com/story/im-the-secret-santa-for-an-unpopular-coworker-do-i-buy-him-a-25-copy-of-how-to-win-friends-and-influence-people-dfbb0625?mod=mw_rss_topstories",
      "excerpt": "“All he does is grunt and groan, and give people side-eye and the silent treatment.”",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-26",
      "eventDate": "2026-12-26",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 72,
        "severity": 70,
        "urgency": 69
      },
      "evidence": [
        {
          "publisher": "MarketWatch",
          "url": "https://www.marketwatch.com/story/im-the-secret-santa-for-an-unpopular-coworker-do-i-buy-him-a-25-copy-of-how-to-win-friends-and-influence-people-dfbb0625?mod=mw_rss_topstories",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "I’m the Secret Santa for an unpopular co-worker. Do I buy him a $25 copy of ‘How to Win Friends and Influence People’?"
    },
    {
      "id": "economy-7c31e1897d",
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
      "title": "クリスマスの直前に家族にローンを頼むのは公平ですか?",
      "claim": "「私は 12 ステップのプログラムに参加していますが、有効にすることは私たちが行っていないことです → 」",
      "insight": "",
      "limit": "",
      "url": "https://www.marketwatch.com/story/is-it-fair-to-ask-a-family-member-for-a-loan-right-before-christmas-4c069cfd?mod=mw_rss_topstories",
      "excerpt": "“I participate in a 12-step program and enabling is something we don’t do.”",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-26",
      "eventDate": "2026-12-26",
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
          "url": "https://www.marketwatch.com/story/is-it-fair-to-ask-a-family-member-for-a-loan-right-before-christmas-4c069cfd?mod=mw_rss_topstories",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Is it fair to ask a family member for a loan right before Christmas?"
    },
    {
      "id": "economy-6e48c1f1e4",
      "topics": [
        "economy"
      ],
      "tags": [
        "半導体",
        "経済安保",
        "規制・政策",
        "市場・経営"
      ],
      "subfield": "経済・産業",
      "kind": "press",
      "publisher": "BBC",
      "grade": "C",
      "selection_mode": "interest",
      "title": "中国、米国のチップ法をめぐる世界経済の混乱を警告",
      "claim": "トランプ大統領は、この法案が「大規模な貿易戦争、あるいはそれ以上の戦争を引き起こす可能性が高い」と認めた",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/c9x22ny8pjpno?at_medium=RSS&at_campaign=rss",
      "excerpt": "Trump has acknowledged that the legislation would \"likely cause a large-scale trade war, and worse\".",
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
          "publisher": "BBC",
          "url": "https://www.bbc.co.uk/news/articles/c9x22ny8pjpno?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "12月24日にフロリダ州パームビーチのマール・ア・ラーゴで演説するドナルド・トランプ氏 中国は、米国のチップ輸出に対する新たな規制が法律として成立すれば「国際サプライチェーンの大規模な混乱と混乱」につながると警告した → トランプ大統領は週初めに議会が法案を可決したことを受け、木曜遅くに「署名する」と述べた → これは、チップの輸出には、より厳格な許可条件、位置を追跡するための要件、チップ製造装置の管理の強化が求められることを意味する",
      "watch_metrics": [],
      "original_title": "China warns of global economic chaos over US chip law"
    },
    {
      "id": "economy-1f7536575f",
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
      "publisher": "CNBC",
      "grade": "C",
      "selection_mode": "interest",
      "title": "価格下落にもかかわらず、銅は3,320億ドルの鉱山投資ギャップに直面している",
      "claim": "銅は12月中旬に1年ぶり安値を付けた → 2050年までに予想される供給ギャップを埋めるには、3,320億ドルの新規鉱山投資が必要です",
      "insight": "",
      "limit": "",
      "url": "https://www.cnbc.com/2026/12/25/copper-prices-supply-mining.html",
      "excerpt": "Copper hit a one-year low in mid-December. $332 billion in new mine investment is needed to close a projected supply gap by 2050.",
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
          "publisher": "CNBC",
          "url": "https://www.cnbc.com/2026/12/25/copper-prices-supply-mining.html",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "Copper faces a $332 billion mining investment gap even as prices slide"
    },
    {
      "id": "economy-102e3efd88",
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
      "title": "ASML、Nvidiaをターゲットにした米国のAIチップ法案に反対するロビー活動を計画",
      "claim": "ASMLは、中国での特定のチップ製造機械の販売とサービスを制限する可能性のある米国の法律に反発している",
      "insight": "",
      "limit": "",
      "url": "https://www.cnbc.com/2026/12/23/asml-ai-chip-export-bill-china.html",
      "excerpt": "ASML is pushing back against U.S. legislation that could restrict its ability to sell and service certain chipmaking machines in China.",
      "fit": [
        45,
        68,
        95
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
          "publisher": "CNBC",
          "url": "https://www.cnbc.com/2026/12/23/asml-ai-chip-export-bill-china.html",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": [],
      "original_title": "ASML plans lobbying push against U.S. AI chip bill that targeted Nvidia"
    },
    {
      "id": "world-20b3b42717",
      "topics": [
        "world"
      ],
      "tags": [
        "セキュリティ",
        "国連",
        "国際情勢"
      ],
      "subfield": "国際・外交",
      "kind": "org",
      "publisher": "国連ニュース",
      "grade": "A",
      "selection_mode": "explore",
      "title": "ガザのクリスマス：すべての人への平和と正義の願い",
      "claim": "ガザ旧市街の聖家族教会では、厳しい人道的状況の中、木曜日にパレスチナ人がクリスマスイブのミサを祝うために集まり、平和と子供たちの成長を願った",
      "insight": "",
      "limit": "",
      "url": "https://news.un.org/feed/view/en/story/2026/12/1169074",
      "excerpt": "At the Church of the Holy Family in the Old City of Gaza, Palestinians gathered to celebrate Christmas Eve mass on Thursday under difficult humanitarian conditions, carrying wishes for peace and for their children to be able to live in safety and security.",
      "fit": [
        45,
        68,
        91
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "国連ニュース",
          "url": "https://news.un.org/feed/view/en/story/2026/12/1169074",
          "result": "support"
        }
      ],
      "background": "限られた規模のお祝いにもかかわらず、教区民たちは挨拶を交わし、子どもたちはサンタクロースと写真を撮ったりしてお祭りの雰囲気に参加した → 教会の中庭では、人々はクリスマスイブにツリーやお祭りのイルミネーションを飾りました → 聖家族の教区司祭ガブリエレ・ロマネリ神父は、クリスマスの祈りはすべての人に平和と正義のメッセージを伝えるものであると語った",
      "watch_metrics": [],
      "original_title": "Christmas in Gaza: Wishes of peace and justice for all"
    },
    {
      "id": "world-c877da5fcc",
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
      "title": "APOD: 2026 12 月 25 日 – 星形成領域 S106: 天上の雪の天使",
      "claim": "APOD 科学 APOD APOD: 2026 年 12 月 25 日 – 今日の APOD アーカイブ 投稿の検索 APOD カレンダー RSS 教育 APOD についての議論 APOD 天文学 今日の写真 宇宙を発見しましょう!毎日違うイメージになったり",
      "insight": "",
      "limit": "",
      "url": "https://science.nasa.gov/image-article/apod-2026-december-25-star-forming-region-s106-the-celestial-snow-angel",
      "excerpt": "APOD Science APOD APOD: 2026 December 25 – Today’s APOD Archive Submissions Search APOD Calendar RSS Education About Discuss APOD Astronomy Picture of the Day Discover the cosmos! Each day a different image or photograph of our fascinating universe is featured, along with a brief explanation written by a professional astronomer. Star Forming Region []",
      "fit": [
        45,
        68,
        91
      ],
      "publishedAt": "2026-12-25",
      "eventDate": "2026-12-25",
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
          "url": "https://science.nasa.gov/image-article/apod-2026-december-25-star-forming-region-s106-the-celestial-snow-angel",
          "result": "support"
        }
      ],
      "background": "星形成領域 []",
      "watch_metrics": [],
      "original_title": "APOD: 2026 December 25 – Star Forming Region S106: The Celestial Snow Angel"
    },
    {
      "id": "world-f542c17e45",
      "topics": [
        "world"
      ],
      "tags": [
        "経済安保",
        "エネルギー・気候",
        "国際情勢",
        "中東"
      ],
      "subfield": "通商・経済安保",
      "kind": "press",
      "publisher": "Al Jazeera",
      "grade": "A",
      "selection_mode": "interest",
      "title": "トランプ大統領が再びイランを脅迫する中、2027年の戦争の見通しはどうなるでしょうか?",
      "claim": "外交における突破口の可能性や、世界のエネルギー貿易へのさらなる悪影響が予測の一部です",
      "insight": "",
      "limit": "",
      "url": "https://www.aljazeera.com/news/2026/12/25/as-trump-again-threatens-iran-what-are-the-wars-prospects-in-2027?traffic_source=rss",
      "excerpt": "A likely breakthrough in diplomacy and more negative impacts on global energy trade are some of the predictions.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-26",
      "eventDate": "2026-12-26",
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
          "url": "https://www.aljazeera.com/news/2026/12/25/as-trump-again-threatens-iran-what-are-the-wars-prospects-in-2027?traffic_source=rss",
          "result": "support"
        }
      ],
      "background": "ドナルド・トランプ米大統領は、イランが米国と協力しなければ「長く存在」することはないと警告した → 米指導者はクリスマスイブの放送で、メラニア・トランプ大統領夫人とともに米軍関係者らからの電話に出た際にこの脅迫を行った → トランプ大統領は「イランは壊滅した」と述べ、イランの海軍と空軍は破壊され、戦争では米国が優位にあると付け加えた",
      "watch_metrics": [],
      "original_title": "As Trump again threatens Iran, what are the war’s prospects in 2027?"
    },
    {
      "id": "world-b197ecb487",
      "topics": [
        "world"
      ],
      "tags": [
        "経済安保",
        "国際情勢",
        "中東"
      ],
      "subfield": "通商・経済安保",
      "kind": "press",
      "publisher": "Al Jazeera",
      "grade": "B",
      "selection_mode": "interest",
      "title": "サプライチェーン「混乱」：中国、米国に輸出法案への署名を警告",
      "claim": "中国政府は、米国の輸出管理法案は国際産業チェーンとサプライチェーンに混乱を引き起こす危険があると主張している",
      "insight": "",
      "limit": "",
      "url": "https://www.aljazeera.com/economy/2026/12/25/supply-chain-chaos-china-warns-us-against-signing-export-bill?traffic_source=rss",
      "excerpt": "Beijing says the US export control bill risks creating chaos in international industrial and supply chains.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-26",
      "eventDate": "2026-12-26",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 76,
        "severity": 74,
        "urgency": 73
      },
      "evidence": [
        {
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/economy/2026/12/25/supply-chain-chaos-china-warns-us-against-signing-export-bill?traffic_source=rss",
          "result": "support"
        }
      ],
      "background": "米国が米国の先進技術への中国政府のアクセスを厳格化する動きに中国は反発しており、ドナルド・トランプ大統領が署名すれば、米国の新たな輸出管理法案が世界のサプライチェーンに衝撃を与える可能性があると警告している → 中国政府は金曜日、同法案が米国議会を通過したことを受けて水曜日に中国商務省が提起した懸念に同調し、この法案は「国際産業チェーンとサプライチェーンに多大な衝撃と混乱」を引き起こすだろうと警告した",
      "watch_metrics": [],
      "original_title": "Supply chain ‘chaos’: China warns US against signing export bill"
    },
    {
      "id": "world-81c9c1a253",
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
      "grade": "B",
      "selection_mode": "explore",
      "title": "フィンランド大統領“領空侵入はロシア巡航ミサイルの可能性”",
      "claim": "北欧フィンランドのストゥブ大統領は今週、フィンランドの領空に侵入し軍が撃墜した飛行物体がロシアの巡航ミサイルだった可能性が非常に高いと明らかにし、これを受けてNATO＝北大西洋条約機構は警戒する姿勢を",
      "insight": "",
      "limit": "",
      "url": "https://news.web.nhk/newsweb/na/nd-20261226de97945",
      "excerpt": "北欧フィンランドのストゥブ大統領は今週、フィンランドの領空に侵入し軍が撃墜した飛行物体がロシアの巡航ミサイルだった可能性が非常に高いと明らかにし、これを受けてNATO＝北大西洋条約機構は警戒する姿勢を",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-26",
      "eventDate": "2026-12-26",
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
          "url": "https://news.web.nhk/newsweb/na/nd-20261226de97945",
          "result": "support"
        }
      ],
      "background": "",
      "watch_metrics": []
    },
    {
      "id": "world-1a50a51f4c",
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
      "title": "ロシアとウクライナのクリスマス休戦は大規模なストライキの報告なしで終了",
      "claim": "この短期停戦は、クリスマス、新年、正教会のクリスマスを対象に今月初めに米国が仲介した３件のうちの最初のものだった",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/cqlyyvv34eydo?at_medium=RSS&at_campaign=rss",
      "excerpt": "The short ceasefire was the first of three brokered by the US earlier this month covering Christmas, the New Year and the Orthodox Christmas.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-26",
      "eventDate": "2026-12-26",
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
          "url": "https://www.bbc.co.uk/news/articles/cqlyyvv34eydo?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "この停戦協定は、今後2週間に発効する予定の3つの停戦協定のうちの最初のものであった ロシアとウクライナの間の2日間のクリスマス停戦は終了したが、双方とも大規模なストライキの報告はなかったが、双方とも相手方を度重なる違反で非難している → 敵対行為の一時停止は金曜日の日本時間21時1分に正式に終了した → この短期停戦は、クリスマス、新年、そして1月7日の正教会のクリスマスを対象として今月初めに米国が仲介した3回のうちの最初のものである → キエフと",
      "watch_metrics": [],
      "original_title": "Christmas truce between Russia and Ukraine ends with no reports of major strikes"
    },
    {
      "id": "world-1c664f2b53",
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
      "title": "米国の暴風雨で数千人が停電、クリスマス当日は移動も中断",
      "claim": "北東部が最も大きな被害を受けており、これまでに２７００便以上が遅延、４００便が欠航となっている",
      "insight": "",
      "limit": "",
      "url": "https://www.bbc.co.uk/news/articles/ck055pjm7gyno?at_medium=RSS&at_campaign=rss",
      "excerpt": "The northeast has been hardest hit, and more than 2,700 flights have been delayed and 400 cancelled so far.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-26",
      "eventDate": "2026-12-26",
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
          "url": "https://www.bbc.co.uk/news/articles/ck055pjm7gyno?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "冬の嵐は、強風、雪、雨によって数十万人が停電し、旅行計画が中断され、全米のクリスマス祝賀会を脅かした → 監視ウェブサイトPoweroutage.usによると、東海岸を中心に約15万の顧客が東部標準時16時（グリニッジ標準時21時）の時点でもまだ停電している → 追跡サービスのフライトアウェアによると、金曜午後の時点で米国発着の２６００便以上が遅延し、４００便が欠航となった",
      "watch_metrics": [],
      "original_title": "US storms leave thousands without power and travel disrupted on Christmas Day"
    },
    {
      "id": "world-782dba4e86",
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
      "title": "サウジのポップミュージックは繁栄していますが、それには正当な理由があるのでしょうか?",
      "claim": "ビジョン 2030 の一環として、サウジアラビアの音楽シーンは国の資金と支援のおかげで大きく進化しました → 地元のミュージシャンやDJは楽観的だ → しかし、それらは実際には権威主義国家を支えるだけなのでしょうか？",
      "insight": "",
      "limit": "",
      "url": "https://www.dw.com/en/saudi-pop-music-is-thriving-but-for-the-right-reasons/a-80036013?maca=en-rss-en-world-4025-rdf",
      "excerpt": "As part of Vision 2030, Saudi Arabia's music scene has evolved hugely thanks to state funding and support. Local musicians and DJs are optimistic. But are they actually just helping prop up an authoritarian state?",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-26",
      "eventDate": "2026-12-26",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 66,
        "severity": 64,
        "urgency": 63
      },
      "evidence": [
        {
          "publisher": "DW",
          "url": "https://www.dw.com/en/saudi-pop-music-is-thriving-but-for-the-right-reasons/a-80036013?maca=en-rss-en-world-4025-rdf",
          "result": "support"
        }
      ],
      "background": "しかし、それらは実際には権威主義国家を支えるだけなのでしょうか？",
      "watch_metrics": [],
      "original_title": "Saudi pop music is thriving — but for the right reasons?"
    },
    {
      "id": "world-93969c7066",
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
      "title": "出生率の低下：物議を醸すロシアの中絶反対運動",
      "claim": "ロシアの出生率は過去２世紀で最低となっている → 州は中絶反対プロジェクトに数百万ルーブルを投資している → 彼らの後ろにいるのは誰ですか？",
      "insight": "",
      "limit": "",
      "url": "https://www.dw.com/en/falling-birth-rates-russia-s-controversial-anti-abortion-drive/a-80111404?maca=en-rss-en-world-4025-rdf",
      "excerpt": "Russia's birthrate is the lowest it's been in two centuries. The state is investing millions of rubles into anti-abortion projects. Who's behind them?",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-26",
      "eventDate": "2026-12-26",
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
          "url": "https://www.dw.com/en/falling-birth-rates-russia-s-controversial-anti-abortion-drive/a-80111404?maca=en-rss-en-world-4025-rdf",
          "result": "support"
        }
      ],
      "background": "以前ロシア連邦国家統計局（ロススタット）に勤務していた人口統計学者アレクセイ・ラクシャ氏によると、2025年初頭のロシアの出生数は過去200年以上で最低レベルだったという → ロスタットは2025年初めに公式数字の公表を中止したが、母国によって「外国スパイ」に分類されたラクシャ氏は、基準となる過去の平均値、地域差、その他関連する可能性がある人口統計指標を見て人口統計を推定していると述べた → で",
      "watch_metrics": [],
      "original_title": "Falling birth rates: Russia's controversial anti-abortion drive"
    },
    {
      "id": "world-614fa885ce",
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
      "title": "あすにかけて日本海側中心に大雪のおそれ 交通への影響警戒を",
      "claim": "強い冬型の気圧配置と寒気の影響で、これから27日にかけて北日本から西日本の日本海側を中心に、広い範囲で大雪になる見込みです → 日本海側では積雪が急増するおそれがあるほか、ふだんあまり雪が積もらない太平洋",
      "insight": "",
      "limit": "",
      "url": "https://news.web.nhk/newsweb/na/nd-20261226de97921",
      "excerpt": "強い冬型の気圧配置と寒気の影響で、これから27日にかけて北日本から西日本の日本海側を中心に、広い範囲で大雪になる見込みです。日本海側では積雪が急増するおそれがあるほか、ふだんあまり雪が積もらない太平洋",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-26",
      "eventDate": "2026-12-26",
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
          "url": "https://news.web.nhk/newsweb/na/nd-20261226de97921",
          "result": "support"
        }
      ],
      "background": "日本海側では積雪が急増するおそれがあるほか、ふだんあまり雪が積もらない太平洋 番組や記事を見るには「ご利用にあたって」をご確認ください",
      "watch_metrics": []
    }
  ]
};
