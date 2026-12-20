export default {
  "issueDate": "2026-12-20",
  "source_bias_note": "自動収集・日本語要約版（成功ソース 41/43）。原則48時間以内の記事のみ掲載。各記事の要点・背景・重要性は一次資料と報道の本文をもとに編集しています。数値の最終確認は原文リンクでどうぞ。",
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
      "background": "By Sejoon Oh, Fernando Amat Gil, Evan Smothers, Dan Iter, Mark Thornburg, Dawit Mureja Argaw, Sourabh Medapati, Thea Wang, Ria Verma, Qiuling Xu, Harshit Syal, Ehsan Gholami, Moumita Bhattacharya, and Ashish Rastogi A newly released show arrives with a synopsis, a cast, and plenty of information about its story. What it does not yet have ",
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
      "background": "We study embodied fluid intelligence, the capacity to efficiently infer and exploit the actionable structure of an unfamiliar environment from first-person perspective in immersive three-dimensional environments. We present Flint, a benchmark of 283 physical puzzles staged in immersive environments. The agent perceives each environment fr",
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
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "Cloudflare",
          "url": "https://blog.cloudflare.com/bgp-during-rpki-outage",
          "result": "support"
        }
      ],
      "background": "On November 18, 2026, the RIPE NCC published a renewed RPKI Trust Anchor certificate that caused an RPKI outage for some networks. Here we take a look at how this RPKI outage impacted BGP, and suggest mitigations for the future.",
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
      "grade": "A",
      "selection_mode": "interest",
      "title": "NVIDIA Nemotron 3.5 Transcribe を使用したアラビア語 ASR: プロンプト言語が重要な理由",
      "claim": "Hugging Faceの公式公開資料。背景と詳細は原文リンクから一次確認できます。",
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
        "reach": 83,
        "severity": 81,
        "urgency": 80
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
      "grade": "A",
      "selection_mode": "interest",
      "title": "コンチェルト バイオサイエンスは微生物群集の力を活用しています",
      "claim": "同窓生によって設立されたこのスタートアップの携帯電話サイズのチップは、7,500 万もの異なる微生物の組み合わせを分析し、治療法やその他の製品の開発に役立ててきました。",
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
        "reach": 81,
        "severity": 79,
        "urgency": 78
      },
      "evidence": [
        {
          "publisher": "MIT News",
          "url": "https://news.mit.edu/2026/concerto-biosciences-tapping-into-power-microbial-communities-1218",
          "result": "support"
        }
      ],
      "background": "The alumni-founded startup’s phone-sized chip has analyzed 75 million distinct combinations of microbes to help develop treatments and other products.",
      "watch_metrics": [
        "MIT Newsによる続報・公式ドキュメント更新",
        "半導体に関する他機関・競合の反応"
      ],
      "original_title": "Concerto Biosciences is tapping into the power of microbial communities"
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
      "grade": "B",
      "selection_mode": "explore",
      "title": "Gemini による数学的証明の発見",
      "claim": "Google Researchの公式公開資料。背景と詳細は原文リンクから一次確認できます。",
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
        "reach": 76,
        "severity": 74,
        "urgency": 73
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
      "grade": "B",
      "selection_mode": "interest",
      "title": "欧州の検索データ共有義務がユーザーのプライバシーを危険にさらす理由",
      "claim": "Google Researchの公式公開資料。背景と詳細は原文リンクから一次確認できます。",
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
        "reach": 74,
        "severity": 72,
        "urgency": 71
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
      "background": "AI models tend to write out all their calculations during training, but a new method helps them summarize those calculations, saving memory on hardware with limited computing power.",
      "watch_metrics": [
        "MIT Newsによる続報・公式ドキュメント更新",
        "半導体に関する他機関・競合の反応"
      ],
      "original_title": "To adapt an AI model to a small device, keep its training notes concise"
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
      "grade": "C",
      "selection_mode": "explore",
      "title": "電子署名法に関するグレーゾーン解消制度に基づく回答（ウイングアーク1st株式会社）を掲載しました",
      "claim": "デジタル庁による一次発表・公開資料：「電子署名法に関するグレーゾーン解消制度に基づく回答（ウイングアーク1st株式会社）を掲載しました」。",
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
        "reach": 68,
        "severity": 66,
        "urgency": 65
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
      "grade": "C",
      "selection_mode": "explore",
      "title": "マイナンバーカード・インフォ（自治体向け情報）Vol.138を掲載しました",
      "claim": "デジタル庁による一次発表・公開資料：「マイナンバーカード・インフォ（自治体向け情報）Vol.138を掲載しました」。",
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
        "reach": 66,
        "severity": 64,
        "urgency": 63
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
        "reach": 98,
        "severity": 97,
        "urgency": 96
      },
      "evidence": [
        {
          "publisher": "米FRB",
          "url": "https://www.federalreserve.gov/newsevents/pressreleases/bcreg20261210a.htm",
          "result": "support"
        }
      ],
      "background": "Agencies issue final rules to modernize the regulatory capital framework and maintain the strength of the banking system",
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
      "grade": "S",
      "selection_mode": "interest",
      "title": "FRBがFOMC声明を発表",
      "claim": "FRBがFOMC声明を発表",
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
        "reach": 97,
        "severity": 95,
        "urgency": 94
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
      "claim": "「AI支出が加速しても、横ばいしても、減速しても、需要は変わらない。なぜなら、有能なモデルが攻撃者の手に渡らないからである」とアナリストは言う。",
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
        "reach": 85,
        "severity": 83,
        "urgency": 82
      },
      "evidence": [
        {
          "publisher": "MarketWatch",
          "url": "https://www.marketwatch.com/story/why-cybersecurity-stocks-are-a-contra-ai-trade-built-to-win-in-almost-any-scenario-according-to-bofa-3e4ebaee?mod=mw_rss_topstories",
          "result": "support"
        }
      ],
      "background": "“Demand holds whether AI spending accelerates, flattens or slows, because capable models stay in the hands of attackers,” an analyst says.",
      "watch_metrics": [
        "MarketWatchによる続報・公式ドキュメント更新",
        "経済安保に関する他機関・競合の反応"
      ],
      "original_title": "Why cybersecurity stocks are a ‘contra-AI trade’ built to win in almost any scenario, according to BofA"
    },
    {
      "id": "economy-43f90cd5d1",
      "topics": [
        "economy"
      ],
      "tags": [
        "経済安保",
        "市場・経営",
        "国際経済"
      ],
      "subfield": "財政・マクロ",
      "kind": "press",
      "publisher": "FT",
      "grade": "A",
      "selection_mode": "interest",
      "title": "政府系ファンド、新税を前に英国の不動産投資を見直す",
      "claim": "ノルウェーのノルゲス銀行インベストメント・マネジメントやシンガポールのGICなどの不動産大手投資家が将来のプロジェクトへの影響を検討",
      "insight": "財政・マクロ（経済安保・市場・経営・国際経済）の動きとして、FTの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.ft.com/content/2ba074c7-1482-4c4f-a9a8-9b54684b099a?syn-25a6b1a6=1",
      "excerpt": "Major investors in real estate such as Norway’s Norges Bank Investment Management and Singapore’s GIC consider impact on future projects",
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
          "publisher": "FT",
          "url": "https://www.ft.com/content/2ba074c7-1482-4c4f-a9a8-9b54684b099a?syn-25a6b1a6=1",
          "result": "support"
        }
      ],
      "background": "Major investors in real estate such as Norway’s Norges Bank Investment Management and Singapore’s GIC consider impact on future projects",
      "watch_metrics": [
        "FTによる続報・公式ドキュメント更新",
        "経済安保に関する他機関・競合の反応"
      ],
      "original_title": "Sovereign wealth funds review UK property investments ahead of new tax"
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
      "grade": "A",
      "selection_mode": "explore",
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
        "reach": 81,
        "severity": 79,
        "urgency": 78
      },
      "evidence": [
        {
          "publisher": "BBC",
          "url": "https://www.bbc.co.uk/news/articles/cm0eve81dlxro?at_medium=RSS&at_campaign=rss",
          "result": "support"
        }
      ],
      "background": "AI bots are making phone calls on behalf of humans in their millions - but there's a warning.",
      "watch_metrics": [
        "BBCによる続報・公式ドキュメント更新",
        "市場・経営に関する他機関・競合の反応"
      ],
      "original_title": "I asked an AI bot to make my phone calls. Here's what happened"
    },
    {
      "id": "economy-5599835330",
      "topics": [
        "economy"
      ],
      "tags": [
        "市場・経営",
        "米国経済"
      ],
      "subfield": "財政・マクロ",
      "kind": "press",
      "publisher": "MarketWatch",
      "grade": "B",
      "selection_mode": "explore",
      "title": "私の息子は訴訟で30万ドルの和解金を受け取ることになる。 IRSからどうやって守るのでしょうか？",
      "claim": "「彼は現在賃貸に住んでおり、3万ドルの借金を抱えていますが、これは同年齢の人にとっては珍しいことではありません。」",
      "insight": "財政・マクロ（市場・経営・米国経済）の動きとして、MarketWatchの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.marketwatch.com/story/we-want-to-avoid-any-costly-mistakes-my-son-will-receive-300-000-from-a-lawsuit-how-can-he-minimize-his-taxes-13852aef?mod=mw_rss_topstories",
      "excerpt": "“He currently rents and has $30,000 in debt, which isn’t unusual for someone his age.”",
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
          "publisher": "MarketWatch",
          "url": "https://www.marketwatch.com/story/we-want-to-avoid-any-costly-mistakes-my-son-will-receive-300-000-from-a-lawsuit-how-can-he-minimize-his-taxes-13852aef?mod=mw_rss_topstories",
          "result": "support"
        }
      ],
      "background": "“He currently rents and has $30,000 in debt, which isn’t unusual for someone his age.”",
      "watch_metrics": [
        "MarketWatchによる続報・公式ドキュメント更新",
        "市場・経営に関する他機関・競合の反応"
      ],
      "original_title": "My son will receive a $300,000 settlement from a lawsuit. How do we protect it from the IRS?"
    },
    {
      "id": "economy-2e621f57aa",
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
      "title": "2028年影のキャンペーン激化、ヴァンス氏は共和党活動家らからブーイングを浴びる",
      "claim": "ターニングポイント会議での厳しい反応は、大統領選を検討する米国副大統領とマルコ・ルビオの課題を浮き彫りにする",
      "insight": "経済・産業（市場・経営・国際経済）の動きとして、FTの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.ft.com/content/778fbc8e-fcea-45f4-999a-0cc07f0bd93e?syn-25a6b1a6=1",
      "excerpt": "Tough reception at Turning Point conference highlights challenge for US vice-president and Marco Rubio as they ponder presidential runs",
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
          "publisher": "FT",
          "url": "https://www.ft.com/content/778fbc8e-fcea-45f4-999a-0cc07f0bd93e?syn-25a6b1a6=1",
          "result": "support"
        }
      ],
      "background": "Tough reception at Turning Point conference highlights challenge for US vice-president and Marco Rubio as they ponder presidential runs",
      "watch_metrics": [
        "FTによる続報・公式ドキュメント更新",
        "市場・経営に関する他機関・競合の反応"
      ],
      "original_title": "Vance booed by Republican activists as 2028 shadow campaign heats up"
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
      "background": "The country's gaming regulator says it also features \"unconventional relationships\" unsuitable for children.",
      "watch_metrics": [
        "BBCによる続報・公式ドキュメント更新",
        "市場・経営に関する他機関・競合の反応"
      ],
      "original_title": "Iran bans sale of GTA 6 over violence and nudity"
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
        "reach": 68,
        "severity": 66,
        "urgency": 65
      },
      "evidence": [
        {
          "publisher": "CNBC",
          "url": "https://www.cnbc.com/2026/12/18/microns-100-billion-ai-chip-bet-comes-for-new-yorks-rust-belt.html",
          "result": "support"
        }
      ],
      "background": "After decades in decline, New York's Rust Belt finds itself at the center of the AI buildout. But can Micron spark a revival?",
      "watch_metrics": [
        "CNBCによる続報・公式ドキュメント更新",
        "半導体に関する他機関・競合の反応"
      ],
      "original_title": "Chocolate, beer and auto parts once fueled this corner of the Rust Belt. Now comes Micron’s $100 billion AI chip bet"
    },
    {
      "id": "economy-3aaa7630a0",
      "topics": [
        "economy"
      ],
      "tags": [
        "半導体",
        "市場・経営",
        "米国経済"
      ],
      "subfield": "企業・市場",
      "kind": "press",
      "publisher": "CNBC",
      "grade": "C",
      "selection_mode": "interest",
      "title": "上院公聴会後、ラトニック氏がコマースを去るとの市場予想オッズは低下",
      "claim": "議員らは米国のチップ輸出規制を巡りハワード・ラトニック商務長官に質問した。ドナルド・トランプ大統領は、ラトニック氏はうまく弁護したと述べた。",
      "insight": "企業・市場（半導体・市場・経営・米国経済）の動きとして、CNBCの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.cnbc.com/2026/12/18/howard-lutnick-kalshi-odds-senate-hearing.html",
      "excerpt": "Lawmakers questioned Commerce Secretary Howard Lutnick over U.S. chip export controls. President Donald Trump said Lutnick defended himself well.",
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
          "url": "https://www.cnbc.com/2026/12/18/howard-lutnick-kalshi-odds-senate-hearing.html",
          "result": "support"
        }
      ],
      "background": "Lawmakers questioned Commerce Secretary Howard Lutnick over U.S. chip export controls. President Donald Trump said Lutnick defended himself well.",
      "watch_metrics": [
        "CNBCによる続報・公式ドキュメント更新",
        "半導体に関する他機関・競合の反応"
      ],
      "original_title": "Prediction market odds of Lutnick leaving Commerce fall after Senate hearing"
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
      "background": "Today the Council adopted the fourth bilateral assistance measure under the European Peace Facility (EPF) to strengthen the operational readiness of the army of the Republic of North Macedonia.",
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
      "background": "The Indigenous minority has condemned researchers for publishing traditional knowledge without consent An academic paper that drew international headlines with its accounts of elephants self-medicating has been condemned by members of Kenya’s Indigenous Ogiek minority, who say their traditional knowledge was published without their collec",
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
      "background": "The EU and Moldova opened negotiations on the EU acquis related to green agenda and sustainable connectivity (cluster 4) and resources, agriculture and cohesion (cluster 5).",
      "watch_metrics": [
        "EU理事会による続報・公式ドキュメント更新",
        "欧州に関する他機関・競合の反応"
      ],
      "original_title": "Enlargement: EU and Moldova open negotiations on two remaining clusters"
    },
    {
      "id": "world-2f43ebc945",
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
      "grade": "A",
      "selection_mode": "interest",
      "title": "ヴィラット・コーリとシュブマン・ギルのトンズがインドをODIシリーズでスリランカに勝利に導く",
      "claim": "インドは3連戦の初戦で敗れたが、次の2試合で盛り返して見事勝利を収めた。",
      "insight": "通商・経済安保（経済安保・国際情勢・中東）の動きとして、Al Jazeeraの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.aljazeera.com/sports/2026/12/20/virat-kohli-shubman-gill-india-sri-lanka-odi-series-win-cricket?traffic_source=rss",
      "excerpt": "India lost the opener of the three-match series but bounced back in the next two to clinch victory in style.",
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
          "publisher": "Al Jazeera",
          "url": "https://www.aljazeera.com/sports/2026/12/20/virat-kohli-shubman-gill-india-sri-lanka-odi-series-win-cricket?traffic_source=rss",
          "result": "support"
        }
      ],
      "background": "India lost the opener of the three-match series but bounced back in the next two to clinch victory in style.",
      "watch_metrics": [
        "Al Jazeeraによる続報・公式ドキュメント更新",
        "経済安保に関する他機関・競合の反応"
      ],
      "original_title": "Virat Kohli, Shubman Gill tons guide India to ODI series win over Sri Lanka"
    },
    {
      "id": "world-af3269e0d2",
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
      "title": "米国東海岸のクリスマス旅行を脅かす巨大な嵐：知っておくべきこと",
      "claim": "米国全土で悪天候が発生しており、休暇期間中の旅行に混乱が生じる恐れがある。",
      "insight": "国際・外交（国際情勢・中東）の動きとして、Al Jazeeraの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.aljazeera.com/news/2026/12/20/huge-storm-threatening-xmas-travels-in-us-east-coast-what-to-know?traffic_source=rss",
      "excerpt": "Severe weather is sweeping across the United States, with the risk of travel disruptions over the holiday period.",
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
          "url": "https://www.aljazeera.com/news/2026/12/20/huge-storm-threatening-xmas-travels-in-us-east-coast-what-to-know?traffic_source=rss",
          "result": "support"
        }
      ],
      "background": "Severe weather is sweeping across the United States, with the risk of travel disruptions over the holiday period.",
      "watch_metrics": [
        "Al Jazeeraによる続報・公式ドキュメント更新",
        "国際情勢に関する他機関・競合の反応"
      ],
      "original_title": "Huge storm threatening Christmas travels in US East Coast: What to know"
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
      "title": "アイゼンコット首相、イスラエルの抗議活動が暴力化する中、政府は「降伏しない」と発言",
      "claim": "ベンヤミン・ネタニヤフ元首相の呼びかけに応じて、テルアビブでは数千人が街頭に繰り出した。",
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
      "background": "Thousands took to the streets in Tel Aviv following calls from the former prime minister Benjamin Netanyahu.",
      "watch_metrics": [
        "BBCによる続報・公式ドキュメント更新",
        "国際情勢に関する他機関・競合の反応"
      ],
      "original_title": "Eisenkot says government 'will not surrender' as Israel protests turn violent"
    },
    {
      "id": "world-496677e121",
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
      "grade": "B",
      "selection_mode": "explore",
      "title": "オーストリアの援助団体がルーマニアの最も貧しい子供たちを支援",
      "claim": "ルーマニアは悪名高い施設保育制度をほぼ廃止したが、貧困と教育の欠如は依然として100万人以上の子どもたちにとって問題となっている。オーストリアの援助団体が支援に乗り出している。",
      "insight": "国際・外交（国際情勢・欧州）の動きとして、DWの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.dw.com/en/austrian-aid-group-supports-romania-s-poorest-children/a-80266729?maca=en-rss-en-world-4025-rdf",
      "excerpt": "Romania has largely ended its notorious system of institutional childcare, but poverty and lack of education continue to be a problem for more than a million children. An Austrian aid organization is trying to help.",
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
          "publisher": "DW",
          "url": "https://www.dw.com/en/austrian-aid-group-supports-romania-s-poorest-children/a-80266729?maca=en-rss-en-world-4025-rdf",
          "result": "support"
        }
      ],
      "background": "Romania has largely ended its notorious system of institutional childcare, but poverty and lack of education continue to be a problem for more than a million children. An Austrian aid organization is trying to help.",
      "watch_metrics": [
        "DWによる続報・公式ドキュメント更新",
        "国際情勢に関する他機関・競合の反応"
      ],
      "original_title": "Austrian aid group supports Romania's poorest children"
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
      "background": "Serbia says it is not ruling out any cause for the explosion that killed 16 people, while it is alleged that US officials blame Russian spies.",
      "watch_metrics": [
        "BBCによる続報・公式ドキュメント更新",
        "国際情勢に関する他機関・競合の反応"
      ],
      "original_title": "Serbia seeks international help to investigate factory explosion"
    },
    {
      "id": "world-e0eb2649b5",
      "topics": [
        "world"
      ],
      "tags": [
        "エネルギー・気候",
        "国際情勢",
        "欧州"
      ],
      "subfield": "国際・外交",
      "kind": "press",
      "publisher": "DW",
      "grade": "C",
      "selection_mode": "explore",
      "title": "ウクライナのクリスマス：ロシアによる砲撃と奇跡を願う",
      "claim": "停電や冬の厳しい風にも関わらず、ウクライナ人は休日の雰囲気を少しでも広めようと最善を尽くしている。多くの人は、休日の伝統を祝い、他の人たちと時間を過ごすことに希望を見出しています。",
      "insight": "国際・外交（エネルギー・気候・国際情勢・欧州）の動きとして、DWの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.dw.com/en/christmas-in-ukraine-bombarded-by-russia-and-hoping-for-a-miracle/a-80256748?maca=en-rss-en-world-4025-rdf",
      "excerpt": "In spite of power outages and the biting winter winds, Ukrainians are doing their best to spread a little holiday cheer. Many find hope in celebrating holiday traditions and spending time with others.",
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
          "url": "https://www.dw.com/en/christmas-in-ukraine-bombarded-by-russia-and-hoping-for-a-miracle/a-80256748?maca=en-rss-en-world-4025-rdf",
          "result": "support"
        }
      ],
      "background": "In spite of power outages and the biting winter winds, Ukrainians are doing their best to spread a little holiday cheer. Many find hope in celebrating holiday traditions and spending time with others.",
      "watch_metrics": [
        "DWによる続報・公式ドキュメント更新",
        "エネルギー・気候に関する他機関・競合の反応"
      ],
      "original_title": "Christmas in Ukraine: Bombarded by Russia and hoping for a miracle"
    },
    {
      "id": "world-812b19e625",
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
      "title": "エクアドル、エルニーニョによる大雨で少なくとも12人死亡",
      "claim": "海岸沿いの町サンビセンテとその他の地域が継続的な豪雨と鉄砲水に見舞われ、コミュニティが破壊された エクアドルのダニエル・ノボア大統領は、特に強力なエルニーニョによる大雨に見舞われた海岸沿いの町サンビセンテで救助隊が生存者を捜索していると述べた。西部マナビ州サンビセンテでは金曜日、少なくとも９人が死亡した。",
      "insight": "国際・外交（国際情勢・欧州）の動きとして、Guardianの発表内容が今後の前提をどう変えるかが焦点です。",
      "limit": "続報で数値・条件の確定内容を確認する必要があります。",
      "url": "https://www.theguardian.com/world/2026/dec/19/many-dead-ecuador-catastrophic-rains-el-nino",
      "excerpt": "Coastal town of San Vicente and other regions hit by continuous downpours and flash flooding that have destroyed communities Rescuers are searching for survivors in San Vicente, a coastal town battered by heavy rains fuelled by a particularly powerful El Niño , Ecuador’s president, Daniel Noboa, has said. At least nine people died on Friday in San Vicente, in the western province of Manabí, after hours of continuous rainfall, overflowing streams and a flash flood that swept away several homes. Three also died in the nearby port city of Manta, also in Manabí. Continue reading...",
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
          "url": "https://www.theguardian.com/world/2026/dec/19/many-dead-ecuador-catastrophic-rains-el-nino",
          "result": "support"
        }
      ],
      "background": "Coastal town of San Vicente and other regions hit by continuous downpours and flash flooding that have destroyed communities Rescuers are searching for survivors in San Vicente, a coastal town battered by heavy rains fuelled by a particularly powerful El Niño , Ecuador’s president, Daniel Noboa, has said. At least nine people died on Frid",
      "watch_metrics": [
        "Guardianによる続報・公式ドキュメント更新",
        "国際情勢に関する他機関・競合の反応"
      ],
      "original_title": "At least 12 dead in Ecuador after catastrophic rains fuelled by El Niño"
    }
  ]
};
