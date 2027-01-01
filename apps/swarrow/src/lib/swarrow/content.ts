import { productLinks } from "@vecta/site-content/inquiries";
import { articleUrl, productNews } from "@vecta/site-content/news";
export const site = "https://swarrow.com";
export const siteName = "Swarrow";

export type ProductId = import("@vecta/site-content/inquiries").InquiryProduct;

export type OgImage = {
  path: `/${string}`;
  width: number;
  height: number;
};

export type Product = {
  id: ProductId;
  name: string;
  category: string;
  benefit: string;
  metaDescription: string;
  useCases: readonly string[];
  href: `/${ProductId}`;
  backgroundIcon: string;
  icon: string;
  ogImage: OgImage;
};

export const siteOgImage: OgImage = {
  path: "/swarrow-call/hero-city.webp",
  width: 960,
  height: 540,
};

export const products: readonly Product[] = [
  {
    id: "chat",
    name: "SwarrowChat",
    category: "自治体ホームページ AIチャットボット",
    benefit:
      "ホームページやLINEで住民の自己解決を促し、電話へ集中する前に定型的な質問へ回答します。",
    metaDescription:
      "自治体ホームページ向けAIチャットボットSwarrowChat。公式情報をもとに手続きや必要書類の質問に答え、参照元や電子申請ページへ案内します。回答は公開前に検証し、運用しながら改善します。",
    useCases: ["手続き案内", "必要書類", "施設案内", "予約・申請への誘導"],
    href: "/chat",
    backgroundIcon: "/swarrow/icon.png",
    icon: "/swarrow/icon.png",
    ogImage: { path: "/swarrow-call/chat-ui.webp", width: 1672, height: 941 },
  },
  {
    id: "cms",
    name: "SwarrowSite",
    category: "自治体ホームページCMS",
    benefit:
      "ホームページの編集・承認・公開をまとめて管理。自動チェックとAI修正支援でAA準拠をサポートし、公開した情報はAI窓口にも反映できます。",
    metaDescription:
      "自治体ホームページCMS「SwarrowSite」。柔軟なページ編集、原稿の承認・公開、AI窓口との連携に対応。公開前の自動チェックとAI修正支援で、JIS X 8341-3:2016 AA準拠に向けたサイト運用をサポートします。",
    useCases: ["ホームページ編集", "原稿管理", "承認・公開", "AI窓口との連携"],
    href: "/cms",
    backgroundIcon: "/swarrow/icon.png",
    icon: "/swarrow/icon.png",
    ogImage: { path: "/cms/management.jpg", width: 1440, height: 900 },
  },
  {
    id: "line",
    name: "SwarrowPost",
    category: "自治体LINE運用システム",
    benefit:
      "お知らせの作成・承認・配信とリッチメニューの編集をひとつの管理画面で行えます。",
    metaDescription:
      "自治体LINE運用システム「SwarrowPost」。お知らせの作成・承認・配信とリッチメニュー編集をひとつの管理画面で行えます。下書きや試験配信で内容を確認し、職員の権限に応じて住民向けの情報発信を管理します。",
    useCases: ["お知らせ配信", "承認管理", "試験配信", "リッチメニュー編集"],
    href: "/line",
    backgroundIcon: "/swarrow/icon.png",
    icon: "/swarrow/icon.png",
    ogImage: { path: "/line/delivery.jpg", width: 1248, height: 720 },
  },
  {
    id: "call",
    name: "SwarrowCall",
    category: "自治体AIコールセンター",
    benefit:
      "AIが代表電話の用件を聞き取り、担当職員へ申し送ってから通話をつなぎます。回答や予約受付にも活用できます。",
    metaDescription:
      "自治体AIコールセンターSwarrowCall。代表電話の用件を聞き取り、担当職員への申し送りと通話の接続を支援します。FAQや手順書に基づく音声回答、予約受付、リマインドや一括周知にも活用できます。",
    useCases: ["代表電話の取次", "職員への申し送り", "音声回答", "予約受付"],
    href: "/call",
    backgroundIcon: "/swarrow/icon.png",
    icon: "/swarrow/icon.png",
    ogImage: {
      path: "/swarrow-call/phone-service.webp",
      width: 1586,
      height: 992,
    },
  },
  {
    id: "form",
    name: "SwarrowForm",
    category: "電子申請システム",
    benefit:
      "Webフォーム、自治体ホームページ、LINE、チャットから提出された申請を一つの受付箱で確認できます。",
    metaDescription:
      "自治体向け電子申請システム「SwarrowForm」。Webフォームを単独で公開でき、ホームページやLINE、チャットから届く申請も一つの受付箱で管理できます。施設予約の団体登録にも対応します。",
    useCases: ["電子申請", "受付管理", "補正依頼", "団体登録"],
    href: "/form",
    backgroundIcon: "/swarrow/icon.png",
    icon: "/swarrow/icon.png",
    ogImage: { path: "/form/cover.jpg", width: 1200, height: 630 },
  },
  {
    id: "reserve",
    name: "SwarrowReserve",
    category: "公共施設予約システム",
    benefit:
      "住民は会議室や体育館の空き時間を選んで申し込み、職員は予約台帳で審査や利用許可を管理できます。",
    metaDescription:
      "自治体向け公共施設予約システム「SwarrowReserve」。部屋別の利用時間や料金を設定し、空き枠の確認から申込、審査、利用許可まで管理できます。ホームページやLINEからも予約を受け付けられます。",
    useCases: ["空き状況の確認", "施設予約", "職員審査", "利用許可"],
    href: "/reserve",
    backgroundIcon: "/swarrow/icon.png",
    icon: "/swarrow/icon.png",
    ogImage: { path: "/reserve/center.jpg", width: 1500, height: 1049 },
  },
  {
    id: "alert",
    name: "SwarrowAlert",
    category: "防災情報管理システム",
    benefit:
      "災害情報の発表・訂正・解除と避難所の受入状況を管理し、契約中の媒体に合わせて案内できます。",
    metaDescription:
      "自治体向け防災情報管理システム「SwarrowAlert」。ホームページの災害時表示、避難所の受入状況と地図、チャット・電話の案内、LINEの配信下書きを管理できます。非公開の訓練にも対応します。",
    useCases: ["災害時表示", "避難所管理", "発表・訂正・解除", "防災訓練"],
    href: "/alert",
    backgroundIcon: "/swarrow/icon.png",
    icon: "/swarrow/icon.png",
    ogImage: { path: "/alert/cover.jpg", width: 1200, height: 630 },
  },
];

export const heroCopy = {
  title: "自治体向けAIサービス",
} as const;

export const downloadCtaLabel = "資料ダウンロードを依頼する";

export type DownloadCtaCopy = {
  heading: string[];
  sub: string;
};

export const topDownloadCta: DownloadCtaCopy = {
  heading: ["まずは資料でご確認ください。"],
  sub: "製品デモのご案内や、運用状況のヒアリングのためご連絡いたします。",
};

export const sharedKnowledge = {
  title: "ホームページと電話で知識を共有",
  description:
    "FAQ、手順書、業務データを1つの知識基盤で管理し、SwarrowChatとSwarrowCallの両方から利用できます。",
  adoption: "単独でも、組み合わせても導入可能",
} as const;

export type ProductFeatureCopy = {
  titleLabel: string;
  lead: string;
  list: { title: string; body: string }[];
};

export const chatFeatureCopy: ProductFeatureCopy = {
  titleLabel: "自治体ホームページ AIチャットボット",
  lead: "ホームページやLINEなど、住民が使い慣れた場所で定型的な質問へ回答します。必要な情報へ迷わずたどり着ける入口をつくり、電話をかける前の自己解決を支えます。",
  list: [
    {
      title: "ホームページやLINEに設置",
      body: "住民が普段利用するデジタル窓口から質問できます。",
    },
    {
      title: "自治体の資料をもとに回答",
      body: "FAQ、制度資料、手順書、業務データを案内に活かします。",
    },
    {
      title: "回答から次の手続きへつなぐ",
      body: "申請案内、予約、職員への連携など次の行動へ誘導します。",
    },
  ],
} as const;

export const callFeatureCopy: ProductFeatureCopy = {
  titleLabel: "自治体AIコールセンター",
  lead: "代表電話にかかってきた用件をAIが聞き取り、担当職員へ申し送ってから通話をつなぎます。よくある質問への回答や予約受付など、自治体の業務に合わせた電話対応も構成できます。",
  list: [
    {
      title: "用件に応じて担当先へ取次",
      body: "住民の相談内容を聞き取り、登録された部署や担当者から取次先を選びます。",
    },
    {
      title: "職員への申し送り",
      body: "電話をつなぐ前に用件を伝え、職員が内容を把握して応対を始められるようにします。",
    },
    {
      title: "回答や予約受付にも活用",
      body: "FAQに基づく音声回答や、希望日時・受付項目の聞き取りにも対応します。",
    },
  ],
} as const;

export const pageTitle =
  "Swarrow｜自治体向けAIチャット・CMS・LINE運用・AI電話・電子申請・施設予約・防災";
export const pageDescription =
  "自治体のホームページ・LINE・電話での情報発信と住民対応を支えるSwarrowChat、SwarrowSite（CMS）、SwarrowPost、SwarrowCall、電子申請のSwarrowForm、施設予約のSwarrowReserve、防災情報管理のSwarrowAlertをご紹介します。";

export type CustomerSuccessStep = {
  phase: string;
  title: string;
  body: string;
  video: string;
  poster: string;
  alt: string;
};

export const chatCustomerSuccessSteps: CustomerSuccessStep[] = [
  {
    phase: "1",
    title: "導入準備",
    body: "問い合わせの状況と対象部署を確認し、SwarrowChatの導入範囲を整理します。",
    video: "/swarrow-call/customer-success-step-1.webm",
    poster: "/swarrow-call/customer-success-step-1-poster.webp",
    alt: "カスタマーサクセスチームが導入準備の説明会と進行を支援するイメージ",
  },
  {
    phase: "2",
    title: "初期構築",
    body: "自治体の要件に合わせ、公式ページやFAQ、手順書などの参照情報を整えます。",
    video: "/swarrow-call/customer-success-step-2.webm",
    poster: "/swarrow-call/customer-success-step-2-poster.webp",
    alt: "カスタマーサクセスチームが初期構築の計画を整理するイメージ",
  },
  {
    phase: "3",
    title: "運用改善",
    body: "利用状況と回答内容を確認し、公開後も案内の改善を支援します。",
    video: "/swarrow-call/customer-success-step-3.webm",
    poster: "/swarrow-call/customer-success-step-3-poster.webp",
    alt: "カスタマーサクセスチームが運用データを分析して改善するイメージ",
  },
];

export const callCustomerSuccessSteps: CustomerSuccessStep[] = [
  {
    phase: "1",
    title: "導入準備",
    body: "対象部署と電話問い合わせ業務を整理し、SwarrowCallの導入範囲を専任チームが一緒に設計します。",
    video: "/swarrow-call/customer-success-step-1.webm",
    poster: "/swarrow-call/customer-success-step-1-poster.webp",
    alt: "カスタマーサクセスチームが導入準備の説明会と進行を支援するイメージ",
  },
  {
    phase: "2",
    title: "初期構築",
    body: "自治体の要件をヒアリングし、FAQ、手順書、会話フローなどSwarrowCallが利用する知識基盤を整えます。",
    video: "/swarrow-call/customer-success-step-2.webm",
    poster: "/swarrow-call/customer-success-step-2-poster.webp",
    alt: "カスタマーサクセスチームが初期構築の計画を整理するイメージ",
  },
  {
    phase: "3",
    title: "運用改善",
    body: "利用状況と回答内容を確認し、公開後も案内の改善を支援します。",
    video: "/swarrow-call/customer-success-step-3.webm",
    poster: "/swarrow-call/customer-success-step-3-poster.webp",
    alt: "カスタマーサクセスチームが運用データを分析して改善するイメージ",
  },
];

export const chatCustomerSuccessIntro = {
  lead: "導入準備・初期構築・運用改善を支援",
  body: "SwarrowChatは、導入して終わりのサービスではありません。専任チームが知識基盤の初期構築から利用状況の確認、継続的な改善まで伴走します。",
} as const;

export const callCustomerSuccessIntro = {
  lead: "導入準備・初期構築・運用改善を支援",
  body: "SwarrowCallは、導入して終わりのサービスではありません。専任チームが知識基盤の初期構築から利用状況の確認、継続的な改善まで伴走します。",
} as const;

export type CallCapability = {
  title: string;
  body: string;
  video: string;
  poster: string;
  alt: string;
};

export const callCapabilities: CallCapability[] = [
  {
    title: "タイマー架電機能",
    body: "指定した日時に自動で電話を発信。リマインド、督促、予約確認など、漏れやすい連絡を職員の手作業なしで届けます。",
    video: "/swarrow-call/call-timer.webm",
    poster: "/swarrow-call/call-timer.webp",
    alt: "指定した時間に SwarrowCall からスマートフォンへ電話を発信するイメージ",
  },
  {
    title: "一括発信機能",
    body: "対象者リストへまとめて電話を発信し、案内・確認・周知を一斉に実施。接続状況や応答結果も後から確認できます。",
    video: "/swarrow-call/call-bulk.webm",
    poster: "/swarrow-call/call-bulk.webp",
    alt: "SwarrowCall から多数の電話先へ一括発信するイメージ",
  },
];

export type CaseStudy = {
  town: string;
  title: string;
  img: string;
};

// 導入事例は差し替え用のサンプル(架空の自治体名・実写真に置き換え可能)。
export const cases: CaseStudy[] = [
  {
    town: "みどり野市",
    title:
      "施設予約の電話・窓口対応を廃止。運用を見直し、予約を100%オンライン化",
    img: "/swarrow-call/case-01.jpg",
  },
  {
    town: "うみかぜ町",
    title:
      "メッセージで育む関係人口。移住検討者の登録から相談・イベント案内までを一元化",
    img: "/swarrow-call/case-02.jpg",
  },
  {
    town: "あさひ野市",
    title:
      "ごみ関連の機能を集約し、専用アプリと申請フォームを廃止。受付後の作業を大幅に削減",
    img: "/swarrow-call/case-03.jpg",
  },
  {
    town: "こもれび市",
    title: "メッセージ利用率100%を実現。担当課が協働で構築した一時預かりの予約",
    img: "/swarrow-call/case-04.jpg",
  },
];

// 導入事例は公開準備中。実績追加時に true へ戻す。
export const showCaseStudies = false;

export type News = {
  date: string;
  text: string;
  href: string;
  category: string;
  products: readonly ProductId[];
};

export const news: News[] = productNews.map((item) => ({
  date: item.date.replaceAll("-", "."),
  text: item.title,
  href: articleUrl(item.slug),
  category: item.category,
  products: item.products,
}));

export const chatNews = news.filter((item) => item.products.includes("chat"));

export type NavItem = {
  label: string;
  href: string;
};

export const companyOverviewLink: NavItem = {
  label: "会社情報",
  href: "https://www.vecta.co.jp/company/",
};

const organizationId = `${site}/#organization`;

const organizationEntity = {
  "@type": "Organization",
  "@id": organizationId,
  name: "株式会社Vecta",
  url: "https://www.vecta.co.jp/",
} as const;

const buildServiceEntity = (productId: ProductId, serviceType?: string) => {
  const product = products.find((item) => item.id === productId);
  if (!product) {
    throw new Error(`unknown product id: ${productId}`);
  }
  return {
    "@type": "Service",
    "@id": `${site}/#swarrow-${product.id}`,
    name: product.name,
    serviceType: serviceType ?? product.category,
    category: product.category,
    description: product.benefit,
    url: `${site}${product.href}`,
    provider: { "@id": organizationId },
    audience: {
      "@type": "Audience",
      audienceType: "自治体",
    },
    areaServed: "日本",
  } as const;
};

// 構造化データ: 提供事業者、Web サイト、公開中の製品。トップページ専用。
export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    organizationEntity,
    {
      "@type": "WebSite",
      "@id": `${site}/#website`,
      url: `${site}/`,
      name: siteName,
      description: pageDescription,
      publisher: { "@id": organizationId },
    },
    ...productLinks.map(({ id, usage }) =>
      buildServiceEntity(id, usage.join("")),
    ),
  ],
} as const;

// 構造化データ: 提供事業者と該当製品の Service のみ。製品ページ専用。
export const productJsonLd = (productId: ProductId) => {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationEntity, buildServiceEntity(productId)],
  } as const;
};
