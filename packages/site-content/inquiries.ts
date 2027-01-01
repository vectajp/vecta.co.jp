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

function product(id: InquiryProduct, usage: string) {
  return { href: `/${id}`, label: inquiryProducts[id], usage }
}

export const productGroups = [
  {
    title: '情報発信・住民対応',
    links: [
      product('chat', 'AIチャットボット'),
      product('cms', 'ホームページCMS'),
      product('line', 'LINE運用'),
      product('call', 'AIコールセンター'),
    ],
  },
  {
    title: '行政手続き・施設管理',
    links: [
      product('form', '電子申請'),
      product('reserve', '公共施設予約'),
      product('alert', '防災情報管理'),
    ],
  },
]

export const productLinks = productGroups.flatMap((group) => group.links)
