export default {
  "issueDate": "2026-12-20",
  "source_bias_note": "自動収集・日本語要約版（成功ソース 42/43）。原則48時間以内の記事のみ掲載。各記事の要点・背景・重要性は一次資料と報道の本文をもとに編集しています。数値の最終確認は原文リンクでどうぞ。",
  "documents": [
    {
      "id": "tech-a1516fd9cc",
      "topics": [
        "tech"
      ],
      "tags": [
        "LLM",
        "ソフトウェア",
        "インフラ"
      ],
      "subfield": "モデル・研究",
      "kind": "engineering",
      "publisher": "Netflix",
      "grade": "S",
      "selection_mode": "interest",
      "title": "セマンティック ID を使用した Netflix での生成レコメンデーション",
      "claim": "Sejoon Oh、Fernando Amat Gil、Evan Smothers、Dan Iter、Mark Thornburg、Dawit Mureja Argaw、Sourabh Medapati、Thea Wang、Ria Verma、Qiuling Xu、Harshit Syal、Ehsan Gholami、Moumita Bhattacharya、Ashish Rastogi 著 新しくリリースされた番組には、あらすじ、キャスト…",
      "insight": "モデル・研究（LLM・ソフトウェア・インフラ）の動きとして、Netflixの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://netflixtechblog.com/generative-recommendation-at-netflix-with-semantic-ids-8626c8d802f4",
      "excerpt": "By Sejoon Oh, Fernando Amat Gil, Evan Smothers, Dan Iter, Mark Thornburg, Dawit Mureja Argaw, Sourabh Medapati, Thea Wang, Ria Verma, Qiuling Xu, Harshit Syal, Ehsan Gholami, Moumita Bhattacharya, and Ashish Rastogi A newly released show arrives with a synopsis, a cast, and plenty of information about its story. What it does not yet have is much viewing history. For a recommender, that makes finding the right audience harder. At Netflix, we are exploring how a large language model (LLM) can recommend titles and answer questions about them. Semantic IDs (SIDs) connect the model’s understanding of content to specific catalog entries, including titles without viewing history. In this post, we compare two ways of integrating SIDs into the LLM. In our offline experiments across diverse global users, autoregressive SID prediction (i.e., generating one SID token at a time) offered better recommendation quality and lower training cost. Multi-token SID prediction (i.e., generating all its tokens in parallel) served more requests per second & lower recommendation accuracy. Giving titles a meaningful identifier: Semantic IDs A conventional catalog ID is a lookup key. The number itself tells a",
      "fit": [
        91,
        68,
        72
      ],
      "publishedAt": "2026-12-19",
      "eventDate": "2026-12-19",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 98,
        "severity": 97,
        "urgency": 96
      },
      "evidence": [
        {
          "publisher": "Netflix",
          "url": "https://netflixtechblog.com/generative-recommendation-at-netflix-with-semantic-ids-8626c8d802f4",
          "result": "support"
        }
      ],
      "background": "推薦者にとっては、適切な視聴者を見つけることがさらに難しくなります。 Netflix では、大規模言語モデル (LLM) がどのようにしてタイトルを推奨し、そのタイトルに関する質問に答えることができるかを研究しています。セマンティック ID (SID) は、モデルによるコンテンツの理解と、閲覧履歴のないタイトルなどの特定のカタログ エントリとを結び付けます。",
      "watch_metrics": [
        "Netflixによる続報・公式ドキュメント更新",
        "LLMに関する他機関・競合の反応"
      ],
      "original_title": "Generative Recommendation at Netflix with Semantic IDs"
    },
    {
      "id": "tech-7d863d40d0",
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
      "publisher": "Hugging Face / arXiv",
      "grade": "S",
      "selection_mode": "interest",
      "title": "組み込まれた流体インテリジェンスのベンチマーク",
      "claim": "私たちは、身体化された流体知能、つまり、没入型の 3 次元環境における一人称視点から、なじみのない環境の実用的な構造を効率的に推論して活用する能力を研究します。没入型環境で実行される 283 の物理パズルのベンチマークである Flint を紹介します。エージェントは、特権を持たずに視覚を使用して、一人称視点で各環境を認識します。",
      "insight": "エージェント（エージェント・LLM・論文・AI研究）の動きとして、Hugging Face / arXivの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://arxiv.org/abs/2612.29393",
      "excerpt": "We study embodied fluid intelligence, the capacity to efficiently infer and exploit the actionable structure of an unfamiliar environment from first-person perspective in immersive three-dimensional environments. We present Flint, a benchmark of 283 physical puzzles staged in immersive environments. The agent perceives each environment from first-person perspective, using vision, with no privileged information. The agent must infer the environment's objective from the layout and appearance of the environment itself -- and then achieve the objective by physically manipulating the environment's ",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-18",
      "eventDate": "2026-12-18",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 97,
        "severity": 95,
        "urgency": 94
      },
      "evidence": [
        {
          "publisher": "Hugging Face / arXiv",
          "url": "https://arxiv.org/abs/2612.29393",
          "result": "support"
        }
      ],
      "background": "エージェントは、特権情報なしで、視覚を使用して一人称視点で各環境を認識します。エージェントは、環境自体のレイアウトと外観から環境の目的を推測し、環境を物理的に操作することで目的を達成する必要があります。",
      "terms": [
        {
          "term": "AIエージェント",
          "definition": "目標に応じて自律的にツール呼び出し・検索・複数ステップの処理を実行するAIシステム。"
        }
      ],
      "watch_metrics": [
        "Hugging Face / arXivによる続報・公式ドキュメント更新",
        "エージェントに関する他機関・競合の反応"
      ],
      "original_title": "Benchmarking Embodied Fluid Intelligence"
    },
    {
      "id": "tech-667260d7f8",
      "topics": [
        "tech"
      ],
      "tags": [
        "規制・政策",
        "政策",
        "日本"
      ],
      "subfield": "モデル・研究",
      "kind": "government",
      "publisher": "デジタル庁",
      "grade": "A",
      "selection_mode": "explore",
      "title": "電子署名法に関するグレーゾーン解消制度に基づく回答（ウイングアーク1st株式会社）を掲載しました",
      "claim": "電子署名法に関するグレーゾーン解消制度に基づく回答（ウイングアーク1st株式会社）を掲載しました",
      "insight": "モデル・研究（規制・政策・政策・日本）の動きとして、デジタル庁の発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.digital.go.jp/policies/digitalsign_grayzone",
      "excerpt": "電子署名法に関するグレーゾーン解消制度に基づく回答（ウイングアーク1st株式会社）を掲載しました",
      "fit": [
        79,
        68,
        72
      ],
      "publishedAt": "2026-12-18",
      "eventDate": "2026-12-18",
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
          "url": "https://www.digital.go.jp/policies/digitalsign_grayzone",
          "result": "support"
        }
      ],
      "background": "モデル・研究をめぐるデジタル庁の最新の動きです。",
      "watch_metrics": [
        "デジタル庁による続報・公式ドキュメント更新",
        "規制・政策に関する他機関・競合の反応"
      ]
    },
    {
      "id": "tech-ca920b728b",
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
      "grade": "A",
      "selection_mode": "explore",
      "title": "マイナンバーカード・インフォ（自治体向け情報）Vol.138を掲載しました",
      "claim": "マイナンバーカード・インフォ（自治体向け情報）Vol.138を掲載しました",
      "insight": "モデル・研究（政策・日本）の動きとして、デジタル庁の発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.digital.go.jp/policies/mynumber/local-government/info",
      "excerpt": "マイナンバーカード・インフォ（自治体向け情報）Vol.138を掲載しました",
      "fit": [
        79,
        68,
        72
      ],
      "publishedAt": "2026-12-18",
      "eventDate": "2026-12-18",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 83,
        "severity": 81,
        "urgency": 80
      },
      "evidence": [
        {
          "publisher": "デジタル庁",
          "url": "https://www.digital.go.jp/policies/mynumber/local-government/info",
          "result": "support"
        }
      ],
      "background": "モデル・研究をめぐるデジタル庁の最新の動きです。",
      "watch_metrics": [
        "デジタル庁による続報・公式ドキュメント更新",
        "政策に関する他機関・競合の反応"
      ]
    },
    {
      "id": "tech-fbdbf84a44",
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
      "grade": "A",
      "selection_mode": "interest",
      "title": "RPKI 停止中の BGP の監視",
      "claim": "2026 年 11 月 18 日、RIPE NCC は更新された RPKI トラスト アンカー証明書を発行しました。これにより、一部のネットワークで RPKI の停止が発生しました。ここでは、この RPKI の停止が BGP にどのような影響を与えたかを確認し、将来の緩和策を提案します。",
      "insight": "モデル・研究（インフラ・セキュリティ）の動きとして、Cloudflareの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://blog.cloudflare.com/bgp-during-rpki-outage",
      "excerpt": "On November 18, 2026, the RIPE NCC published a renewed RPKI Trust Anchor certificate that caused an RPKI outage for some networks. Here we take a look at how this RPKI outage impacted BGP, and suggest mitigations for the future.",
      "fit": [
        91,
        68,
        72
      ],
      "publishedAt": "2026-12-19",
      "eventDate": "2026-12-19",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 81,
        "severity": 79,
        "urgency": 78
      },
      "evidence": [
        {
          "publisher": "Cloudflare",
          "url": "https://blog.cloudflare.com/bgp-during-rpki-outage",
          "result": "support"
        }
      ],
      "background": "2026 年 11 月 18 日、RIPE NCC は更新された RPKI トラスト アンカー証明書を発行しました。これにより、一部のネットワークで RPKI の停止が発生しました。ここでは、この RPKI の停止が BGP にどのような影響を与えたかを確認し、将来の緩和策を提案します。",
      "watch_metrics": [
        "Cloudflareによる続報・公式ドキュメント更新",
        "インフラに関する他機関・競合の反応"
      ],
      "original_title": "Observing BGP during an RPKI outage"
    },
    {
      "id": "tech-bfb1dfb3f5",
      "topics": [
        "tech"
      ],
      "tags": [
        "半導体",
        "オープンモデル",
        "開発基盤"
      ],
      "subfield": "ハードウェア",
      "kind": "engineering",
      "publisher": "Hugging Face",
      "grade": "B",
      "selection_mode": "interest",
      "title": "NVIDIA Nemotron 3.5 Transcribe を使用したアラビア語 ASR: プロンプト言語が重要な理由",
      "claim": "NVIDIA Nemotron 3.5 Transcribe を使用したアラビア語 ASR: プロンプト言語が重要な理由",
      "insight": "ハードウェア（半導体・オープンモデル・開発基盤）の動きとして、Hugging Faceの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://huggingface.co/blog/nvidia/nemotron-transcribe-arabic-prompts",
      "excerpt": "Arabic ASR with NVIDIA Nemotron 3.5 Transcribe: Why the Prompt Language Matters",
      "fit": [
        97,
        68,
        72
      ],
      "publishedAt": "2026-12-18",
      "eventDate": "2026-12-18",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 76,
        "severity": 74,
        "urgency": 73
      },
      "evidence": [
        {
          "publisher": "Hugging Face",
          "url": "https://huggingface.co/blog/nvidia/nemotron-transcribe-arabic-prompts",
          "result": "support"
        }
      ],
      "background": "ハードウェアをめぐるHugging Faceの最新の動きです。",
      "watch_metrics": [
        "Hugging Faceによる続報・公式ドキュメント更新",
        "半導体に関する他機関・競合の反応"
      ],
      "original_title": "Arabic ASR with NVIDIA Nemotron 3.5 Transcribe: Why the Prompt Language Matters"
    },
    {
      "id": "tech-74bd76d907",
      "topics": [
        "tech"
      ],
      "tags": [
        "半導体",
        "エネルギー・気候",
        "市場・経営",
        "研究"
      ],
      "subfield": "ハードウェア",
      "kind": "research",
      "publisher": "MIT News",
      "grade": "B",
      "selection_mode": "interest",
      "title": "コンチェルト バイオサイエンスは微生物群集の力を活用しています",
      "claim": "同窓生によって設立されたこのスタートアップの携帯電話サイズのチップは、治療法やその他の製品の開発に役立つ微生物の 7,500 万通りの異なる組み合わせを分析しました。",
      "insight": "ハードウェア（半導体・エネルギー・気候・市場・経営・研究）の動きとして、MIT Newsの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://news.mit.edu/2026/concerto-biosciences-tapping-into-power-microbial-communities-1218",
      "excerpt": "The alumni-founded startup’s phone-sized chip has analyzed 75 million distinct combinations of microbes to help develop treatments and other products.",
      "fit": [
        98,
        85,
        72
      ],
      "publishedAt": "2026-12-19",
      "eventDate": "2026-12-19",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 74,
        "severity": 72,
        "urgency": 71
      },
      "evidence": [
        {
          "publisher": "MIT News",
          "url": "https://news.mit.edu/2026/concerto-biosciences-tapping-into-power-microbial-communities-1218",
          "result": "support"
        }
      ],
      "background": "同窓生によって設立されたこのスタートアップの携帯電話サイズのチップは、治療法やその他の製品の開発に役立つ微生物の 7,500 万通りの異なる組み合わせを分析しました。",
      "watch_metrics": [
        "MIT Newsによる続報・公式ドキュメント更新",
        "半導体に関する他機関・競合の反応"
      ],
      "original_title": "Concerto Biosciences is tapping into the power of microbial communities"
    },
    {
      "id": "tech-b1fba7af95",
      "topics": [
        "tech"
      ],
      "tags": [
        "半導体",
        "エネルギー・気候",
        "研究",
        "科学"
      ],
      "subfield": "ハードウェア",
      "kind": "research",
      "publisher": "MIT News",
      "grade": "B",
      "selection_mode": "interest",
      "title": "AI モデルを小型デバイスに適応させるには、トレーニング ノートを簡潔に保つ必要があります",
      "claim": "AI モデルはトレーニング中にすべての計算を書き出す傾向がありますが、新しい方法はそれらの計算を要約するのに役立ち、限られたコンピューティング能力でハードウェアのメモリを節約します。",
      "insight": "ハードウェア（半導体・エネルギー・気候・研究・科学）の動きとして、MIT Newsの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://news.mit.edu/2026/to-adapt-ai-model-to-small-device-keep-training-notes-concise-1217",
      "excerpt": "AI models tend to write out all their calculations during training, but a new method helps them summarize those calculations, saving memory on hardware with limited computing power.",
      "fit": [
        97,
        85,
        72
      ],
      "publishedAt": "2026-12-18",
      "eventDate": "2026-12-18",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 72,
        "severity": 70,
        "urgency": 69
      },
      "evidence": [
        {
          "publisher": "MIT News",
          "url": "https://news.mit.edu/2026/to-adapt-ai-model-to-small-device-keep-training-notes-concise-1217",
          "result": "support"
        }
      ],
      "background": "AI モデルはトレーニング中にすべての計算を書き出す傾向がありますが、新しい方法はそれらの計算を要約するのに役立ち、限られたコンピューティング能力でハードウェアのメモリを節約します。",
      "watch_metrics": [
        "MIT Newsによる続報・公式ドキュメント更新",
        "半導体に関する他機関・競合の反応"
      ],
      "original_title": "To adapt an AI model to a small device, keep its training notes concise"
    },
    {
      "id": "tech-907da1cd29",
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
      "title": "Gemini による数学的証明の発見",
      "claim": "Google Researchによる一次発表・公開資料：「Mathematical proof discovery with Gemini」。",
      "insight": "モデル・研究（AI研究・モデル）の動きとして、Google Researchの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://research.google/blog/mathematical-proof-discovery-with-gemini",
      "excerpt": "Algorithms & Theory",
      "fit": [
        91,
        85,
        72
      ],
      "publishedAt": "2026-12-19",
      "eventDate": "2026-12-19",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 68,
        "severity": 66,
        "urgency": 65
      },
      "evidence": [
        {
          "publisher": "Google Research",
          "url": "https://research.google/blog/mathematical-proof-discovery-with-gemini",
          "result": "support"
        }
      ],
      "background": "モデル・研究をめぐるGoogle Researchの最新の動きです。",
      "watch_metrics": [
        "Google Researchによる続報・公式ドキュメント更新",
        "AI研究に関する他機関・競合の反応"
      ],
      "original_title": "Mathematical proof discovery with Gemini"
    },
    {
      "id": "tech-908cfff2df",
      "topics": [
        "tech"
      ],
      "tags": [
        "セキュリティ",
        "欧州",
        "AI研究",
        "モデル"
      ],
      "subfield": "モデル・研究",
      "kind": "research",
      "publisher": "Google Research",
      "grade": "C",
      "selection_mode": "interest",
      "title": "欧州の検索データ共有義務がユーザーのプライバシーを危険にさらす理由",
      "claim": "Google Researchによる一次発表・公開資料：「Why Europe’s search data sharing mandate puts users’ privacy at risk」。",
      "insight": "モデル・研究（セキュリティ・欧州・AI研究・モデル）の動きとして、Google Researchの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://research.google/blog/why-europes-search-data-sharing-mandate-puts-users-privacy-at-risk",
      "excerpt": "Machine Intelligence",
      "fit": [
        91,
        85,
        72
      ],
      "publishedAt": "2026-12-19",
      "eventDate": "2026-12-19",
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
          "url": "https://research.google/blog/why-europes-search-data-sharing-mandate-puts-users-privacy-at-risk",
          "result": "support"
        }
      ],
      "background": "モデル・研究をめぐるGoogle Researchの最新の動きです。",
      "watch_metrics": [
        "Google Researchによる続報・公式ドキュメント更新",
        "セキュリティに関する他機関・競合の反応"
      ],
      "original_title": "Why Europe’s search data sharing mandate puts users’ privacy at risk"
    },
    {
      "id": "economy-e3bff6fe64",
      "topics": [
        "economy"
      ],
      "tags": [
        "欧州",
        "市場・経営",
        "国際経済"
      ],
      "subfield": "財政・マクロ",
      "kind": "press",
      "publisher": "FT",
      "grade": "S",
      "selection_mode": "explore",
      "title": "欧州はAI革命による税収への脅威を警告",
      "claim": "政府は、より多くの仕事が自動化された場合に労働収入をどのように代替するかを「緊急に」計画する必要があると専門家が警告",
      "insight": "財政・マクロ（欧州・市場・経営・国際経済）の動きとして、FTの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.ft.com/content/7be3e3f9-4015-4adf-b2e2-fb513081e4b8?syn-25a6b1a6=1",
      "excerpt": "Governments must ‘urgently’ game-plan how they would replace income from labour if more jobs are automated, experts warn",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 98,
        "severity": 97,
        "urgency": 96
      },
      "evidence": [
        {
          "publisher": "FT",
          "url": "https://www.ft.com/content/7be3e3f9-4015-4adf-b2e2-fb513081e4b8?syn-25a6b1a6=1",
          "result": "support"
        }
      ],
      "background": "政府は、より多くの仕事が自動化された場合に労働収入をどのように代替するかを「緊急に」計画する必要があると専門家が警告",
      "watch_metrics": [
        "FTによる続報・公式ドキュメント更新",
        "欧州に関する他機関・競合の反応"
      ],
      "original_title": "Europe warned of threat to tax revenues from AI revolution"
    },
    {
      "id": "economy-9ce4ebd906",
      "topics": [
        "economy"
      ],
      "tags": [
        "金融政策",
        "米国経済"
      ],
      "subfield": "経済・産業",
      "kind": "government",
      "publisher": "米FRB",
      "grade": "S",
      "selection_mode": "interest",
      "title": "政府機関は資本規制の枠組みを最新化し、銀行システムの強度を維持するための最終規則を発行する",
      "claim": "政府機関は資本規制の枠組みを最新化し、銀行システムの強度を維持するための最終規則を発行する",
      "insight": "経済・産業（金融政策・米国経済）の動きとして、米FRBの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.federalreserve.gov/newsevents/pressreleases/bcreg20261210a.htm",
      "excerpt": "Agencies issue final rules to modernize the regulatory capital framework and maintain the strength of the banking system",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 97,
        "severity": 95,
        "urgency": 94
      },
      "evidence": [
        {
          "publisher": "米FRB",
          "url": "https://www.federalreserve.gov/newsevents/pressreleases/bcreg20261210a.htm",
          "result": "support"
        }
      ],
      "background": "政府機関は資本規制の枠組みを最新化し、銀行システムの強度を維持するための最終規則を発行する",
      "watch_metrics": [
        "米FRBによる続報・公式ドキュメント更新",
        "金融政策に関する他機関・競合の反応"
      ],
      "original_title": "Agencies issue final rules to modernize the regulatory capital framework and maintain the strength of the banking system"
    },
    {
      "id": "economy-8855bc9bab",
      "topics": [
        "economy"
      ],
      "tags": [
        "金融政策",
        "米国経済"
      ],
      "subfield": "経済・産業",
      "kind": "government",
      "publisher": "米FRB",
      "grade": "A",
      "selection_mode": "interest",
      "title": "連邦準備制度がFOMC声明を発表",
      "claim": "連邦準備制度がFOMC声明を発表",
      "insight": "経済・産業（金融政策・米国経済）の動きとして、米FRBの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm",
      "excerpt": "Federal Reserve issues FOMC statement",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "米FRB",
          "url": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm",
          "result": "support"
        }
      ],
      "background": "経済・産業をめぐる米FRBの最新の動きです。",
      "watch_metrics": [
        "米FRBによる続報・公式ドキュメント更新",
        "金融政策に関する他機関・競合の反応"
      ],
      "original_title": "Federal Reserve issues FOMC statement"
    },
    {
      "id": "economy-8452ea08d8",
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
      "grade": "A",
      "selection_mode": "interest",
      "title": "BofAによると、サイバーセキュリティ株がほぼあらゆるシナリオで勝つために構築された「対AI取引」である理由",
      "claim": "「AI支出が加速しても横ばいでも減速しても需要は変わらない。なぜなら有能なモデルが攻撃者の手に渡らないからである」とアナリストは言う。",
      "insight": "経済・産業（経済安保・市場・経営・米国経済）の動きとして、MarketWatchの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.marketwatch.com/story/why-cybersecurity-stocks-are-a-contra-ai-trade-built-to-win-in-almost-any-scenario-according-to-bofa-3e4ebaee?mod=mw_rss_topstories",
      "excerpt": "“Demand holds whether AI spending accelerates, flattens or slows, because capable models stay in the hands of attackers,” an analyst says.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 83,
        "severity": 81,
        "urgency": 80
      },
      "evidence": [
        {
          "publisher": "MarketWatch",
          "url": "https://www.marketwatch.com/story/why-cybersecurity-stocks-are-a-contra-ai-trade-built-to-win-in-almost-any-scenario-according-to-bofa-3e4ebaee?mod=mw_rss_topstories",
          "result": "support"
        }
      ],
      "background": "「AI支出が加速しても横ばいでも減速しても需要は変わらない。なぜなら有能なモデルが攻撃者の手に渡らないからである」とアナリストは言う。",
      "watch_metrics": [
        "MarketWatchによる続報・公式ドキュメント更新",
        "経済安保に関する他機関・競合の反応"
      ],
      "original_title": "Why cybersecurity stocks are a ‘contra-AI trade’ built to win in almost any scenario, according to BofA"
    },
    {
      "id": "economy-cf4a8ad18a",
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
      "grade": "A",
      "selection_mode": "explore",
      "title": "「これで夜も眠れなくなります」: 不正な AI エージェントが私の銀行口座と貯蓄を空にする可能性はあるでしょうか?",
      "claim": "「私が言っているのは、銀行やその他の機関がサイバー攻撃を受けていることです。」",
      "insight": "経済・産業（セキュリティ・市場・経営・米国経済）の動きとして、MarketWatchの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.marketwatch.com/story/this-keeps-me-awake-at-night-could-rogue-ai-agents-empty-my-bank-account-and-life-savings-814bf053?mod=mw_rss_topstories",
      "excerpt": "“I’m referring to banks and other institutions being cyber attacked.”",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 81,
        "severity": 79,
        "urgency": 78
      },
      "evidence": [
        {
          "publisher": "MarketWatch",
          "url": "https://www.marketwatch.com/story/this-keeps-me-awake-at-night-could-rogue-ai-agents-empty-my-bank-account-and-life-savings-814bf053?mod=mw_rss_topstories",
          "result": "support"
        }
      ],
      "background": "「私が言っているのは、銀行やその他の機関がサイバー攻撃を受けていることです。」",
      "watch_metrics": [
        "MarketWatchによる続報・公式ドキュメント更新",
        "セキュリティに関する他機関・競合の反応"
      ],
      "original_title": "‘This keeps me awake at night’: Could rogue AI agents empty my bank account and life savings?"
    },
    {
      "id": "economy-e9de1eacd7",
      "topics": [
        "economy"
      ],
      "tags": [
        "市場・経営",
        "国際経済"
      ],
      "subfield": "経済・産業",
      "kind": "press",
      "publisher": "FT",
      "grade": "B",
      "selection_mode": "explore",
      "title": "OpenAIは将来への疑念が高まる中、貸し手からのより厳しい要求に直面している",
      "claim": "ChatGPT メーカーは損失と出費が膨れ上がったため、より厳しい条件を提示されている",
      "insight": "経済・産業（市場・経営・国際経済）の動きとして、FTの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.ft.com/content/ca2618e0-3e14-4aa2-b29b-42dc787a4a4f?syn-25a6b1a6=1",
      "excerpt": "ChatGPT maker is being offered stricter terms because of ballooning losses and spending",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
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
          "url": "https://www.ft.com/content/ca2618e0-3e14-4aa2-b29b-42dc787a4a4f?syn-25a6b1a6=1",
          "result": "support"
        }
      ],
      "background": "ChatGPT メーカーは損失と出費が膨れ上がったため、より厳しい条件を提示されている",
      "watch_metrics": [
        "FTによる続報・公式ドキュメント更新",
        "市場・経営に関する他機関・競合の反応"
      ],
      "original_title": "OpenAI faces harsher demands from lenders as doubts about its future grow"
    },
    {
      "id": "economy-bc50a72f23",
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
      "grade": "B",
      "selection_mode": "interest",
      "title": "AI ボットに電話をかけるように依頼しました。何が起こったのか",
      "claim": "AI ボットは数百万人の人間に代わって電話をかけていますが、警告があります。",
      "insight": "経済・産業（市場・経営・国際経済）の動きとして、BBCの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.bbc.co.uk/news/articles/cm0eve81dlxro?at_medium=RSS&at_campaign=rss",
      "excerpt": "AI bots are making phone calls on behalf of humans in their millions - but there's a warning.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 74,
        "severity": 72,
        "urgency": 71
      },
      "evidence": [
        {
          "publisher": "BBC",
          "url": "https://www.bbc.co.uk/news/articles/cm0eve81dlxro?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "AI ボットは数百万人の人間に代わって電話をかけていますが、警告があります。",
      "watch_metrics": [
        "BBCによる続報・公式ドキュメント更新",
        "市場・経営に関する他機関・競合の反応"
      ],
      "original_title": "I asked an AI bot to make my phone calls. Here's what happened"
    },
    {
      "id": "economy-abe1efc0d9",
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
      "grade": "B",
      "selection_mode": "interest",
      "title": "イラン、暴力とヌードを理由に「GTA 6」の販売を禁止",
      "claim": "同国のゲーム規制当局は、このゲームには子供には不適切な「型破りな関係」も含まれていると述べた。",
      "insight": "経済・産業（市場・経営・国際経済）の動きとして、BBCの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.bbc.co.uk/news/articles/ckddd77d0769o?at_medium=RSS&at_campaign=rss",
      "excerpt": "The country's gaming regulator says it also features \"unconventional relationships\" unsuitable for children.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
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
          "url": "https://www.bbc.co.uk/news/articles/ckddd77d0769o?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "同国のゲーム規制当局は、このゲームには子供には不適切な「型破りな関係」も含まれていると述べた。",
      "watch_metrics": [
        "BBCによる続報・公式ドキュメント更新",
        "市場・経営に関する他機関・競合の反応"
      ],
      "original_title": "Iran bans sale of GTA 6 over violence and nudity"
    },
    {
      "id": "economy-439455aa73",
      "topics": [
        "economy"
      ],
      "tags": [
        "欧州",
        "市場・経営",
        "米国経済"
      ],
      "subfield": "企業・市場",
      "kind": "press",
      "publisher": "CNBC",
      "grade": "C",
      "selection_mode": "interest",
      "title": "イランが支援するフーシ派がジッダのガス会社を攻撃、サウジアラビア主導の連合軍が発表",
      "claim": "連合軍は、サウジアラビア西部の港湾都市ジェッダにある液化石油ガス会社Khazeenがドローン攻撃を受けた、と発表しました。",
      "insight": "企業・市場（欧州・市場・経営・米国経済）の動きとして、CNBCの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.cnbc.com/2026/12/20/houthis-strike-saudi-gas-company.html",
      "excerpt": "The coalition said the drone struck liquefied petroleum gas company Khazeen in the western Saudi Arabian port city of Jeddah.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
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
          "url": "https://www.cnbc.com/2026/12/20/houthis-strike-saudi-gas-company.html",
          "result": "support"
        }
      ],
      "background": "連合軍は、サウジアラビア西部の港湾都市ジェッダにある液化石油ガス会社Khazeenがドローン攻撃を受けたとしている。",
      "watch_metrics": [
        "CNBCによる続報・公式ドキュメント更新",
        "欧州に関する他機関・競合の反応"
      ],
      "original_title": "Iran-backed Houthis strike Jeddah gas company, Saudi-led coalition says"
    },
    {
      "id": "economy-aa11cd67b1",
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
      "title": "かつて、このラストベルトの一角はチョコレート、ビール、自動車部品で賑わっていました。マイクロンの 1,000 億ドルの AI チップへの賭けが始まる",
      "claim": "数十年にわたる衰退を経て、ニューヨークのラストベルトはAIの発展の中心地となっている。しかし、マイクロンは復活を起こすことができるだろうか？",
      "insight": "経済・産業（半導体・市場・経営・米国経済）の動きとして、CNBCの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.cnbc.com/2026/12/18/microns-100-billion-ai-chip-bet-comes-for-new-yorks-rust-belt.html",
      "excerpt": "After decades in decline, New York's Rust Belt finds itself at the center of the AI buildout. But can Micron spark a revival?",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-19",
      "eventDate": "2026-12-19",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 66,
        "severity": 64,
        "urgency": 63
      },
      "evidence": [
        {
          "publisher": "CNBC",
          "url": "https://www.cnbc.com/2026/12/18/microns-100-billion-ai-chip-bet-comes-for-new-yorks-rust-belt.html",
          "result": "support"
        }
      ],
      "background": "数十年にわたる衰退を経て、ニューヨークのラストベルトはAIの発展の中心地となっている。しかし、マイクロンは復活を起こすことができるだろうか？",
      "watch_metrics": [
        "CNBCによる続報・公式ドキュメント更新",
        "半導体に関する他機関・競合の反応"
      ],
      "original_title": "Chocolate, beer and auto parts once fueled this corner of the Rust Belt. Now comes Micron’s $100 billion AI chip bet"
    },
    {
      "id": "world-ffdc16b1ba",
      "topics": [
        "world"
      ],
      "tags": [
        "欧州",
        "政策"
      ],
      "subfield": "国際・外交",
      "kind": "government",
      "publisher": "EU理事会",
      "grade": "S",
      "selection_mode": "interest",
      "title": "欧州平和施設：理事会は北マケドニア共和国軍を支援するための2,000万ユーロのパッケージを採択",
      "claim": "本日、理事会は北マケドニア共和国軍の作戦即応性を強化するため、欧州平和ファシリティー（EPF）に基づく4番目の二国間支援措置を採択した。",
      "insight": "国際・外交（欧州・政策）の動きとして、EU理事会の発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/18/european-peace-facility-council-adopts-20-million-package-to-support-the-army-of-the-republic-of-north-macedonia",
      "excerpt": "Today the Council adopted the fourth bilateral assistance measure under the European Peace Facility (EPF) to strengthen the operational readiness of the army of the Republic of North Macedonia.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 98,
        "severity": 97,
        "urgency": 96
      },
      "evidence": [
        {
          "publisher": "EU理事会",
          "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/18/european-peace-facility-council-adopts-20-million-package-to-support-the-army-of-the-republic-of-north-macedonia",
          "result": "support"
        }
      ],
      "background": "本日、理事会は北マケドニア共和国軍の作戦即応性を強化するため、欧州平和ファシリティー（EPF）に基づく4番目の二国間支援措置を採択した。",
      "terms": [
        {
          "term": "EU理事会",
          "definition": "EU加盟国政府の閣僚で構成され、欧州議会とともにEU法案を採択する意思決定機関。"
        }
      ],
      "watch_metrics": [
        "EU理事会による続報・公式ドキュメント更新",
        "欧州に関する他機関・競合の反応"
      ],
      "original_title": "European Peace Facility: Council adopts €20 million package to support the Army of the Republic of North Macedonia"
    },
    {
      "id": "world-c7111e515f",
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
      "grade": "S",
      "selection_mode": "interest",
      "title": "ケニアのオギエク族、自己治療ゾウの研究を巡る「強盗」で科学者を非難",
      "claim": "少数派の先住民が、伝統的知識を同意なしに発表した研究者を非難 ゾウの自己治療に関する記述で国際的な見出しを集めた学術論文が、ケニアの少数民族先住民オギエク人らによって非難され、彼らの伝統的知識は集団の同意なしに発表されたと主張している。この研究は科学誌「Scientific」に掲載された。",
      "insight": "国際・外交（国際情勢・欧州）の動きとして、Guardianの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.theguardian.com/environment/2026/dec/20/indigenous-ogiek-minority-kenya-selfmedicating-elephants-research",
      "excerpt": "The Indigenous minority has condemned researchers for publishing traditional knowledge without consent An academic paper that drew international headlines with its accounts of elephants self-medicating has been condemned by members of Kenya’s Indigenous Ogiek minority, who say their traditional knowledge was published without their collective consent. The study, published in the journal Scientific Reports in September, documented observations of how African elephants are thought to use dozens of medicinal plants to treat their ailments. The research was conducted on the middle and upper slopes of Mount Elgon, on Kenya’s border with Uganda, an area its authors note is “sparsely populated, predominantly with people who identify as Ogiek”. Continue reading...",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 97,
        "severity": 95,
        "urgency": 94
      },
      "evidence": [
        {
          "publisher": "Guardian",
          "url": "https://www.theguardian.com/environment/2026/dec/20/indigenous-ogiek-minority-kenya-selfmedicating-elephants-research",
          "result": "support"
        }
      ],
      "background": "この調査は、ケニアとウガンダの国境にあるエルゴン山の中腹と上部の斜面で行われたが、この地域は「人口がまばらで、主にオギエクと自認する人々が住んでいる」地域であると著者らは指摘している。",
      "watch_metrics": [
        "Guardianによる続報・公式ドキュメント更新",
        "国際情勢に関する他機関・競合の反応"
      ],
      "original_title": "Kenya’s Ogiek people accuse scientists of ‘robbery’ over study on self-medicating elephants"
    },
    {
      "id": "world-605cf3eef1",
      "topics": [
        "world"
      ],
      "tags": [
        "欧州",
        "政策"
      ],
      "subfield": "国際・外交",
      "kind": "government",
      "publisher": "EU理事会",
      "grade": "A",
      "selection_mode": "interest",
      "title": "拡大画像: EUとモルドバ、残り2つのクラスターについて交渉開始",
      "claim": "EUとモルドバは、グリーンアジェンダと持続可能な接続性（クラスター4）および資源、農業、結束（クラスター5）に関連するEU買収に関する交渉を開始した。",
      "insight": "国際・外交（欧州・政策）の動きとして、EU理事会の発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/18/enlargement-eu-and-moldova-open-negotiations-on-two-remaining-clusters",
      "excerpt": "The EU and Moldova opened negotiations on the EU acquis related to green agenda and sustainable connectivity (cluster 4) and resources, agriculture and cohesion (cluster 5).",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "EU理事会",
          "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/18/enlargement-eu-and-moldova-open-negotiations-on-two-remaining-clusters",
          "result": "support"
        }
      ],
      "background": "EUとモルドバは、グリーンアジェンダと持続可能な接続性（クラスター4）および資源、農業、結束（クラスター5）に関連するEU買収に関する交渉を開始した。",
      "watch_metrics": [
        "EU理事会による続報・公式ドキュメント更新",
        "欧州に関する他機関・競合の反応"
      ],
      "original_title": "Enlargement: EU and Moldova open negotiations on two remaining clusters"
    },
    {
      "id": "world-bd4a71a668",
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
      "title": "エイポッド: 2026 年 12 月 20 日 – 夏至: カリフォルニアの日没の年",
      "claim": "APOD 科学 APOD APOD: 2026 年 12 月 20 日 –… 今日の APOD アーカイブ 提出物 インデックス 検索 カレンダー RSS 教育 APOD について話し合う 天文学 今日の写真 宇宙を発見しましょう!毎日、私たちの魅力的な宇宙の異なる画像や写真が、プロの天文学者によって書かれた簡単な説明とともに特集されます。夏至: 一年 […]",
      "insight": "国際・外交（宇宙・科学）の動きとして、NASAの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://science.nasa.gov/image-article/apod-2026-december-20-solstice-a-year-of-california-sunsets",
      "excerpt": "APOD Science APOD APOD: 2026 December 20 –… Today’s APOD Archive Submissions Index Search Calendar RSS Education About Discuss APOD Astronomy Picture of the Day Discover the cosmos! Each day a different image or photograph of our fascinating universe is featured, along with a brief explanation written by a professional astronomer. Solstice: A Year […]",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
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
          "url": "https://science.nasa.gov/image-article/apod-2026-december-20-solstice-a-year-of-california-sunsets",
          "result": "support"
        }
      ],
      "background": "APOD 科学 APOD APOD: 2026 年 12 月 20 日 –… 今日の APOD アーカイブ 提出物 インデックス 検索 カレンダー RSS 教育 APOD について話し合う 天文学 今日の写真 宇宙を発見しましょう!毎日、私たちの魅力的な宇宙の異なる画像や写真が、プロの天文学者によって書かれた簡単な説明とともに特集されます。ソルスティック",
      "watch_metrics": [
        "NASAによる続報・公式ドキュメント更新",
        "宇宙に関する他機関・競合の反応"
      ],
      "original_title": "APOD: 2026 December 20 – Solstice: A Year of California Sunsets"
    },
    {
      "id": "world-dd8350c9fb",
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
      "title": "トランプ政権、ソマリア難民の国外追放に動く：なぜ警戒を強めるのか？",
      "claim": "ホワイトハウスによると、この措置は難民として入国した4,400人以上のソマリア人に影響を与える可能性がある。",
      "insight": "国際・外交（国際情勢・中東）の動きとして、Al Jazeeraの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.aljazeera.com/news/2026/12/20/trump-admin-moves-to-deport-somali-refugees-why-has-it-raised-alarm?traffic_source=rss",
      "excerpt": "The move could affect more than 4,400 Somalis who entered the country as refugees, according to the White House.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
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
          "url": "https://www.aljazeera.com/news/2026/12/20/trump-admin-moves-to-deport-somali-refugees-why-has-it-raised-alarm?traffic_source=rss",
          "result": "support"
        }
      ],
      "background": "ホワイトハウスによると、この措置は難民として入国した4,400人以上のソマリア人に影響を与える可能性がある。",
      "watch_metrics": [
        "Al Jazeeraによる続報・公式ドキュメント更新",
        "国際情勢に関する他機関・競合の反応"
      ],
      "original_title": "Trump admin moves to deport Somali refugees: Why has it raised alarm?"
    },
    {
      "id": "world-b0897459b5",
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
      "title": "イスラエルのアイゼンコット首相は、抗議活動が暴力的な様相を呈する中、「政府は降伏しない」と述べた",
      "claim": "ベンジャミン・ネタニヤフ元首相の呼びかけに応じ、テルアビブでは数千人が街頭に繰り出しました。",
      "insight": "国際・外交（国際情勢）の動きとして、BBCの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.bbc.co.uk/news/articles/cqp9d9l7lxr5o?at_medium=RSS&at_campaign=rss",
      "excerpt": "Thousands took to the streets in Tel Aviv following calls from the former prime minister Benjamin Netanyahu.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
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
          "url": "https://www.bbc.co.uk/news/articles/cqp9d9l7lxr5o?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "ベンジャミン・ネタニヤフ元首相の呼びかけに応じ、テルアビブでは数千人が街頭に繰り出しました。",
      "watch_metrics": [
        "BBCによる続報・公式ドキュメント更新",
        "国際情勢に関する他機関・競合の反応"
      ],
      "original_title": "Israeli PM Eisenkot says government 'will not surrender' as protests turn violent"
    },
    {
      "id": "world-5de67cfde5",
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
      "title": "ロシアによるザポリージャ攻撃で4人死亡。ウクライナ、クリミア橋を再び攻撃",
      "claim": "ゼレンスキー氏は、ロシアが一晩で南部ニコポル市の鉄道を含む７地域の標的を攻撃したと述べた。",
      "insight": "国際・外交（国際情勢・中東）の動きとして、Al Jazeeraの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.aljazeera.com/news/2026/12/20/russian-attacks-on-zaporizhzhia-kill-4-ukraine-attacks-crimea-bridge-again?traffic_source=rss",
      "excerpt": "Zelenskyy says Russia struck targets in seven regions overnight, including the railway in the southern city of Nikopol.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 74,
        "severity": 72,
        "urgency": 71
      },
      "evidence": [
        {
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/12/20/russian-attacks-on-zaporizhzhia-kill-4-ukraine-attacks-crimea-bridge-again?traffic_source=rss",
          "result": "support"
        }
      ],
      "background": "ゼレンスキー氏は、ロシアが一晩で南部ニコポル市の鉄道を含む７地域の標的を攻撃したと述べた。",
      "watch_metrics": [
        "Al Jazeeraによる続報・公式ドキュメント更新",
        "国際情勢に関する他機関・競合の反応"
      ],
      "original_title": "Russian attacks on Zaporizhzhia kill 4; Ukraine attacks Crimea bridge again"
    },
    {
      "id": "world-7a999d1910",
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
      "title": "セルビア、工場爆発調査へ国際協力要請",
      "claim": "セルビアは、16人が死亡した爆発の原因を排除していないとしているが、米国当局はロシアのスパイのせいだとされている。",
      "insight": "国際・外交（国際情勢）の動きとして、BBCの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.bbc.co.uk/news/articles/c8r4g4v691xgo?at_medium=RSS&at_campaign=rss",
      "excerpt": "Serbia says it is not ruling out any cause for the explosion that killed 16 people, while it is alleged that US officials blame Russian spies.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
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
          "url": "https://www.bbc.co.uk/news/articles/c8r4g4v691xgo?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "セルビアは、16人が死亡した爆発の原因を排除していないとしているが、米国当局はロシアのスパイのせいだとされている。",
      "watch_metrics": [
        "BBCによる続報・公式ドキュメント更新",
        "国際情勢に関する他機関・競合の反応"
      ],
      "original_title": "Serbia seeks international help to investigate factory explosion"
    },
    {
      "id": "world-396616aaa6",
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
      "title": "パキスタンのリモートワーカーの労働権の欠如を企業が悪用",
      "claim": "国際企業は人件費を抑えるためにパキスタンのITスタッフを雇用している。これらの労働者の多くが予告なしに、法的手段を必要とせずに解雇できるのは助かります。",
      "insight": "国際・外交（国際情勢・欧州）の動きとして、DWの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.dw.com/en/companies-exploit-lack-of-labor-rights-for-remote-workers-in-pakistan/a-80253549?maca=en-rss-en-world-4025-rdf",
      "excerpt": "International companies use IT staff in Pakistan to keep labor costs low. It helps that many of these workers can be fired without notice and with no legal recourse.",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
      "channel": "feeds",
      "judgment": "正確",
      "scores": {
        "reach": 68,
        "severity": 66,
        "urgency": 65
      },
      "evidence": [
        {
          "publisher": "DW",
          "url": "https://www.dw.com/en/companies-exploit-lack-of-labor-rights-for-remote-workers-in-pakistan/a-80253549?maca=en-rss-en-world-4025-rdf",
          "result": "support"
        }
      ],
      "background": "国際企業は人件費を抑えるためにパキスタンのITスタッフを雇用している。これらの労働者の多くが予告なしに、法的手段を必要とせずに解雇できるのは助かります。",
      "watch_metrics": [
        "DWによる続報・公式ドキュメント更新",
        "国際情勢に関する他機関・競合の反応"
      ],
      "original_title": "Companies exploit lack of labor rights for remote workers in Pakistan"
    },
    {
      "id": "world-5285a20104",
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
      "title": "カナダで医師免許の行使を禁止された医師が、どのようにしてフロリダ州で専門医認定を受けたのでしょうか？",
      "claim": "そして、なぜ彼は新型コロナウイルス感染症、インフルエンザ、がんの治療に工業用漂白剤と抗寄生虫薬を推奨するのでしょうか？ヴィリアム「ウィリアム」マキス氏は、2019年にカナダで医師免許を喪失し、今年アルバータ州で医師を名乗ることが禁止されました。マキス氏の研究は、フロリダ州の公衆衛生局長ジョセフ・ラダポ氏から公に支持されており、現在フロリダ州で有効な医師免許を有しています。そして、",
      "insight": "国際・外交（国際情勢・欧州）の動きとして、Guardianの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.theguardian.com/us-news/2026/dec/20/canada-doctor-florida",
      "excerpt": "And why does he recommend industrial bleach and antiparasitics to treat Covid, flu and cancer? Viliam “William” Makis lost his medical license in Canada in 2019 and was forbidden this year from referring to himself as a doctor in Alberta. Makis, whose research has been publicly supported by Florida’s surgeon general, Joseph Ladapo, now has an active medical license in Florida and is recommending antiparasitics and industrial bleach for illnesses on social media. He made a name for himself online by recommending unproven treatments, like the antiparasitic drug ivermectin, for treating Covid and cancer, and he also blamed Covid vaccines for cancer rates that began rising before the pandemic. Makis recently recommended that the more than 700,000 people who follow him on X turn to chlorine dioxide, a harmful industrial disinfectant, to help with flu and Covid, and he previously suggested it as a potential treatment for cancer. Continue reading...",
      "fit": [
        45,
        68,
        98
      ],
      "publishedAt": "2026-12-20",
      "eventDate": "2026-12-20",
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
          "url": "https://www.theguardian.com/us-news/2026/dec/20/canada-doctor-florida",
          "result": "support"
        }
      ],
      "background": "マキス氏は、その研究がフロリダ州の公衆衛生局長ジョセフ・ラダポ氏から公に支持されており、現在フロリダ州で有効な医師免許を有しています。そしてソーシャルメディア上で、病気の治療に抗寄生虫薬や工業用漂白剤を推奨しています。彼は、新型コロナウイルス感染症やがんの治療に、抗寄生虫薬イベルメクチンなどのエビデンスのない治療法を推奨することでオンライン上で名を馳せました。また、新型コロナワクチンの接種が始まる前から上昇し始めたがんの発生率について、新型コロナワクチンを非難しました。",
      "watch_metrics": [
        "Guardianによる続報・公式ドキュメント更新",
        "国際情勢に関する他機関・競合の反応"
      ],
      "original_title": "How did a doctor banned from practicing medicine in Canada get board certified in Florida?"
    }
  ]
};
