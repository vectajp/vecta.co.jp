export const newsCategories = [
  '導入・採択',
  'メディア掲載',
  '機能アップデート',
  '技術開発',
  '開発レポート',
  'コラム',
  'お知らせ',
] as const

export type NewsCategory = (typeof newsCategories)[number]

export const shelterDemo =
  'https://site.swarrow.com/s/22983f76-fa5b-42da-a960-b4ce9dc66c51/index.html?view=shelter-demo'

export const productNews = (
  [
    {
      slug: 'swarrowalert-202701',
      image: '/article/swarrowalert-202701.jpg',
      imageAlt:
        'SwarrowAlertの災害情報発表画面。発表・訂正・解除と避難所の受入状況を管理',
      imageWidth: 1200,
      imageHeight: 630,
      date: '2027-01-01',
      category: '開発レポート',
      title: '自治体向け防災情報管理システム「SwarrowAlert」を開発しました',
      description:
        '災害情報の発表・訂正・解除を一つの画面で管理します。ホームページ、チャット、電話、LINEでの案内の流れと、避難所の受入状況を確認できるデモを紹介します。',
      products: ['alert', 'chat', 'cms', 'line', 'call'],
    },
    {
      slug: 'swarrowform-202612',
      image: '/article/swarrowform-202612.jpg',
      imageAlt:
        'SwarrowFormの受付箱。複数の窓口から届く申請の審査状況と担当を一覧で確認',
      imageWidth: 1200,
      imageHeight: 630,
      date: '2026-12-31',
      category: '開発レポート',
      title: '自治体向け電子申請システム「SwarrowForm」を開発しました',
      description:
        'WebやLINEなどから届く申請を一つの受付箱で管理できます。住民がチャットで手続きを探し、記入例を見ながら申し込む流れと、職員の審査画面を紹介します。',
      products: ['form', 'chat', 'cms', 'line', 'reserve'],
    },
    {
      slug: 'swarrowchat-search-202701',
      image: '/article/swarrowchat-search-202701.png',
      imageAlt:
        '改善幅が最大の自治体では根拠資料が上位5件に入った割合が64％から87％に向上。別の容量試験で検索用ベクトルの保存容量を約97.6％削減',
      imageWidth: 1200,
      imageHeight: 630,
      date: '2027-01-01',
      category: '技術開発',
      title: 'SwarrowChatの検索基盤を自社開発しました',
      description:
        '社内検証では、回答の根拠が検索上位5件に入る割合が5自治体すべてで向上しました。改善幅は最大23ポイントです。検索用ベクトルの保存容量も約97.6％削減しました。',
      products: ['chat'],
    },
    {
      slug: 'swarrow-assistant-202612',
      image: '/article/swarrow-assistant-202612.png',
      imageAlt:
        'Swarrowの内蔵AIで、職員が依頼した変更を会話で調整し、変更前と変更後を確認して承認する流れ',
      imageWidth: 1200,
      imageHeight: 630,
      date: '2026-12-31',
      category: '機能アップデート',
      title: 'Swarrowの内蔵AIが画面をまたぐ依頼と修正に対応しました',
      description:
        '管理画面を移動しても依頼内容を引き継ぎます。記事の下書きやチャットの参照資料を会話で調整し、変更前後の違いを確認してから承認できます。',
      products: ['chat'],
    },
    {
      slug: 'swarrowreserve-202612',
      image: '/article/swarrowreserve-202612.png',
      imageAlt:
        '公共施設予約システム「SwarrowReserve」。施設の空き時間を確認し、利用を申し込み、予約の確定を確認する流れ',
      imageWidth: 1200,
      imageHeight: 630,
      date: '2026-12-30',
      category: '開発レポート',
      title: '公共施設予約システム「SwarrowReserve」を開発しました',
      description:
        'カレンダーでの空き時間の選択から、SwarrowChat・LINE・自治体ホームページを通じた予約まで、画面例とともに紹介します。予約に合わせて扉を解錠するスマートロック連携も検証しています。',
      products: ['chat', 'cms', 'line', 'reserve'],
    },
    {
      slug: 'swarrowreserve-rooms-202612',
      image: '/article/swarrowreserve-rooms-202612.png',
      imageAlt:
        '予約枠の設定例。同じ施設にある会議室は30分単位、ホールは60分単位で予約を受け付ける',
      imageWidth: 1200,
      imageHeight: 630,
      date: '2026-12-30',
      category: '開発レポート',
      title: 'SwarrowReserveで部屋ごとに予約条件を設定できるようにしました',
      description:
        '開館時間や料金は施設全体で設定し、会議室やホールごとに異なる条件だけを変更できます。SwarrowChatで空き時間を探して申し込む流れも紹介します。',
      products: ['chat', 'reserve'],
    },
    {
      slug: 'swarrowchat-pdf-analysis-202612',
      image: '/article/swarrowchat-pdf-analysis-202612.png',
      imageAlt:
        'PDF解析の負荷試験。3自治体の181ページを繰り返して延べ1万ページを処理。起動・準備に4分02秒、解析に9分59秒、合計14分01秒',
      imageWidth: 1200,
      imageHeight: 630,
      date: '2026-12-28',
      category: '技術開発',
      title:
        'SwarrowChatのPDF解析を高速化し、延べ1万ページを約14分で処理しました',
      description:
        '自治体のPDFに含まれる本文や表、紙をスキャンした画像を読み取る処理を改良しました。3自治体の181ページを繰り返し使った社内の負荷試験で、起動から解析完了までの時間を測定しました。',
      products: ['chat'],
    },
    {
      slug: 'swarrowchat-pdf-zoom-202612',
      image: '/article/swarrowchat-pdf-zoom-202612.png',
      imageAlt: 'PDFの表で強調した行と、その行を含む範囲を拡大した図',
      imageWidth: 1200,
      imageHeight: 630,
      date: '2026-12-25',
      category: '開発レポート',
      title: 'SwarrowChatでPDFの引用箇所を拡大表示できるようにしました',
      description:
        '回答の根拠となった箇所をPDFの原本上で強調し、拡大しても見失わないようにしました。料金表の注記や申請条件を前後の記載と一緒に確認できます。',
      products: ['chat'],
    },
    {
      slug: 'gdx-ppp-lab-202612',
      image: '/article/gdx-ppp-lab-202612.png',
      imageAlt:
        '2026年12月16日開催の官民連携ラボ第2回。登壇者の株式会社Vecta代表取締役 宮川直也',
      imageWidth: 1200,
      imageHeight: 630,
      date: '2026-12-16',
      category: 'お知らせ',
      title: '自治体DX推進協議会の「官民連携ラボ」に代表の宮川が登壇しました',
      description:
        '都城市のAI相談窓口を題材に、市の課題をどう捉え、提案から運用開始に至ったかを紹介しました。主催者のページでアーカイブ視聴の案内をご覧いただけます。',
      products: ['chat'],
    },
    {
      slug: 'miyakonojo-gdx-interview-202612',
      image: '/assets/municipal-ai-window-editorial.webp',
      imageAlt: 'スマートフォンから自治体のAI相談窓口を利用する様子',
      imageWidth: 1672,
      imageHeight: 941,
      date: '2026-12-06',
      category: 'メディア掲載',
      title:
        '都城市とVectaの対談記事が自治体DX推進協議会のサイトに掲載されました',
      description:
        '都城市デジタル統括課の佐藤泰格氏と当社代表の宮川が、AI相談窓口の立ち上げや、市の電子申請ページまで案内するための工夫を語りました。',
      products: ['chat'],
    },
    {
      slug: 'swarrowchat-pdf-pages-202611',
      image: '/assets/concept-knowledge-poster.webp',
      imageAlt:
        '文書やデータベースなど、情報を蓄積し検索するための資料を表したイラスト',
      imageWidth: 960,
      imageHeight: 540,
      date: '2026-11-30',
      category: '開発レポート',
      title: 'SwarrowChatでPDFの複数ページにまたがる情報の検索を改善しました',
      description:
        '手続きの概要と必要書類が別のページにある場合にも、質問に関係する記載を探せるよう、PDFのページごとに引用候補を選ぶ処理を見直しました。',
      products: ['chat'],
    },
    {
      slug: 'swarrowpost-202611',
      image: '/article/swarrowpost-202611-cover.jpg',
      imageAlt:
        'SwarrowPost。職員がパソコンでお知らせを作成し、住民がLINEで受け取る画面のイメージ',
      imageWidth: 1200,
      imageHeight: 630,
      date: '2026-11-05',
      category: '開発レポート',
      title: '自治体向けLINE運用システム「SwarrowPost」を開発しました',
      description:
        '職員がLINEの配信文を作成し、住民に届くメッセージをプレビューで確認できます。ホームページで公開した記事の取り込みや、リッチメニューの編集にも対応しました。',
      products: ['line'],
    },
    {
      slug: 'swarrowsite-202610',
      image: '/article/swarrowsite-202610-cover.jpg',
      imageAlt:
        'SwarrowSite。自治体ホームページの原稿を編集し、公開前に内容を確認する画面のイメージ',
      imageWidth: 1200,
      imageHeight: 630,
      date: '2026-10-28',
      category: '開発レポート',
      title: '自治体ホームページ用CMS「SwarrowSite」を開発しました',
      description:
        '自治体の各部署が原稿や画像、PDFを管理し、承認状況を確認できるCMSです。パスワード付きの試行サイトで、住民に公開する前にページの見え方を確認できます。',
      products: ['cms'],
    },
    {
      slug: 'miyakonojo-ai-window-launch-202610',
      image: '/assets/municipal-ai-window-editorial.webp',
      imageAlt: '自治体ホームページのAI窓口で質問する利用者のイラスト',
      imageWidth: 1672,
      imageHeight: 941,
      date: '2026-10-01',
      category: '導入・採択',
      title:
        '都城市公式ホームページでSwarrowChatを活用したAI相談窓口の運用が始まりました',
      description:
        '2026年10月1日、都城市公式ホームページでAI相談窓口の運用を開始しました。公式情報をもとに、チャットや音声で手続き・暮らしに関する質問を受け付けます。',
      products: ['chat'],
    },
    {
      slug: 'swarrowchat-voice-navigation-202610',
      image: '/assets/swarrowchat-voice.webp',
      imageAlt: 'スマートフォンに話しかけて相談する利用者のイラスト',
      imageWidth: 1983,
      imageHeight: 793,
      date: '2026-10-06',
      category: '機能アップデート',
      title: 'SwarrowChatの音声会話と参照元ページへの移動を改善しました',
      description:
        '2026年10月4日から6日の更新で、スマートフォンでの音声入力の制御と、全画面表示中に参照元ページを開く際の動作を改善しました。',
      products: ['chat'],
    },
    {
      slug: 'miyakonojo-digital-gyosei-2026',
      image: '/assets/municipal-ai-window-editorial.webp',
      imageAlt: '自治体ホームページのAI窓口で質問する利用者のイラスト',
      imageWidth: 1672,
      imageHeight: 941,
      date: '2026-10-01',
      category: 'メディア掲載',
      title: '都城市のAI窓口の取り組みが「デジタル行政」で紹介されました',
      description:
        '2026年10月1日公開の佐藤泰格氏による寄稿で、SwarrowChatを活用した都城市のAI窓口の仕組みと実証の狙いが紹介されています。',
      products: ['chat'],
    },
    {
      slug: 'swarrowchat-usage-report-202607',
      image: '/assets/swarrowchat-analytics-editorial.webp',
      imageAlt: '質問と資料を整理し、利用状況を確認する仕組みのイラスト',
      imageWidth: 1672,
      imageHeight: 941,
      date: '2026-07-27',
      category: '開発レポート',
      title: 'SwarrowChatの利用状況と回答評価を確認するレポートを開発',
      description:
        '日別・時間帯別の利用状況と回答への評価を確認する管理機能を開発。2026年7月に行った、案内内容の改善につなげる集計機能の実装を紹介します。',
      products: ['chat'],
    },
    {
      slug: 'swarrowchat-question-categories-202610',
      image: '/assets/swarrowchat-analytics-editorial.webp',
      imageAlt: '問い合わせをテーマごとに整理する仕組みのイラスト',
      imageWidth: 1672,
      imageHeight: 941,
      date: '2026-10-01',
      category: '開発レポート',
      title: 'SwarrowChatの質問を分類して問い合わせ傾向を確認する機能を開発',
      description:
        '業務に合わせた分類項目の設定、新しい質問の自動分類、カテゴリ別の集計を実装。2026年10月の開発内容を紹介します。',
      products: ['chat'],
    },
    {
      slug: 'swarrowchat-widget-layout-202609',
      image: '/assets/swarrowchat-wide.webp',
      imageAlt: 'SwarrowChatの回答と参照資料を並べて確認する画面',
      imageWidth: 980,
      imageHeight: 760,
      date: '2026-09-18',
      category: '開発レポート',
      title: 'SwarrowChatの配置・サイズ変更とスマートフォン表示を改善',
      description:
        '2026年9月の開発で、チャット画面の移動、8方向のサイズ変更、スマートフォンの表示領域に合わせたレイアウトを見直しました。',
      products: ['chat'],
    },
    {
      slug: 'swarrowchat-multilingual-guide-202610',
      image: '/assets/municipal-ai-window-editorial.webp',
      imageAlt: 'スマートフォンから自治体の情報を尋ねる利用者のイラスト',
      imageWidth: 1672,
      imageHeight: 941,
      date: '2026-07-20',
      category: '開発レポート',
      title: 'SwarrowChatの多言語自動応答を開発',
      description:
        '2026年7月20日、質問の言語に合わせて回答する設定を実装し、検証環境で動作を確認しました。自治体情報を多言語で案内するための開発を紹介します。',
      products: ['chat'],
    },
    {
      slug: 'swarrowchat-website-updates-202604',
      image: '/assets/swarrowchat-wide.webp',
      imageAlt: '自治体の公式資料を参照して案内するSwarrowChatの画面',
      imageWidth: 980,
      imageHeight: 760,
      date: '2026-04-24',
      category: '開発レポート',
      title: '自治体ホームページの新着情報を定期的に取り込む機能を開発',
      description:
        '2026年4月24日、ホームページの定期取得とスケジュール管理を実装しました。新しいページをAIの参照情報に追加するための開発を紹介します。',
      products: ['chat'],
    },
    {
      slug: 'swarrowcall-response-latency-202604',
      image: '/assets/swarrowcall-service.webp',
      imageAlt: '電話で質問する利用者とAIによる情報検索のイラスト',
      imageWidth: 1586,
      imageHeight: 992,
      date: '2026-04-30',
      category: '開発レポート',
      title: 'SwarrowCallの電話応答の待ち時間を減らす取り組み',
      description:
        '通話開始時の準備と発話中の先行検索により、回答までの待ち時間を減らす処理を開発。2026年4月に行った実装を紹介します。',
      products: ['call'],
    },
    {
      slug: 'swarrowcall-phone-transfer-202605',
      image: '/assets/swarrowcall-service.webp',
      imageAlt: 'AIが電話の問い合わせを受け付ける流れのイラスト',
      imageWidth: 1586,
      imageHeight: 992,
      date: '2026-05-30',
      category: '開発レポート',
      title: 'SwarrowCallでAIが受けた電話を担当先へ取り次ぐ機能を開発',
      description:
        'AIによる一次受付後に、担当先へ電話と用件を引き継ぐ機能を開発。2026年5月の電話転送・引継ぎ処理の実装を紹介します。',
      products: ['call'],
    },
    {
      slug: 'miyakonojo-ai-window-nhk',
      image: '/assets/municipal-ai-news-scene.webp',
      imageAlt:
        'キャスターがテキストチャットと音声会話のAI窓口を紹介するイラスト',
      imageWidth: 1860,
      imageHeight: 846,
      date: '2026-10-17',
      category: 'メディア掲載',
      title: '都城市のAI相談窓口がNHK「てげビビ！サタデー」で紹介されました',
      description:
        'SwarrowChatを活用した都城市のAI相談窓口が、2026年10月17日放送のNHK宮崎放送局「てげビビ！サタデー」で紹介されました。',
      products: ['chat'],
    },
    {
      slug: 'miyakonojo-dx-challenge-2026',
      image: '/assets/swarrowchat-wide.webp',
      imageAlt: 'SwarrowChatの回答と参照資料を確認する画面',
      imageWidth: 980,
      imageHeight: 760,
      date: '2026-08-03',
      category: '導入・採択',
      title: 'SwarrowChatが都城市DXチャレンジプロジェクトに採択されました',
      description:
        '都城市は2026年8月3日、Vectaが提案した自治体ホームページAI窓口プロジェクトを令和8年度の第1号案件として採択したことを公表しました。',
      products: ['chat'],
    },
  ] as const
).toSorted((a, b) => b.date.localeCompare(a.date))

export const articleUrl = (slug: string) =>
  `https://www.vecta.co.jp/article/${slug}/`
