export const inquiryProducts = {
  chat: 'SwarrowChat',
  call: 'SwarrowCall',
  line: 'SwarrowPost',
  cms: 'SwarrowSite',
  reserve: 'SwarrowReserve',
  form: 'SwarrowForm',
  alert: 'SwarrowAlert',
} as const

export type InquiryProduct = keyof typeof inquiryProducts

function product(id: InquiryProduct, ...usage: string[]) {
  return { id, href: `/${id}`, label: inquiryProducts[id], usage }
}

export const productGroups = [
  {
    title: '情報発信・住民対応',
    links: [
      product('chat', 'AIチャットボット'),
      product('cms', '自治体ホームページ', '構築サービス'),
      product('line', '自治体LINE', '運用システム'),
      product('call', 'AIコールセンター'),
    ],
  },
  {
    title: '行政手続き・施設管理',
    links: [
      product('form', '電子申請システム'),
      product('reserve', '公共施設', '予約システム'),
      product('alert', '防災情報', '管理システム'),
    ],
  },
]

export const productLinks = productGroups.flatMap((group) => group.links)
