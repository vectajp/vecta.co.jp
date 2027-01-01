export const inquiryProducts = {
  chat: 'SwarrowChat',
  call: 'SwarrowCall',
  line: 'SwarrowPost',
  cms: 'SwarrowSite',
  reserve: 'SwarrowReserve',
} as const

export type InquiryProduct = keyof typeof inquiryProducts

const uses = {
  chat: 'AIチャットボット',
  cms: 'ホームページCMS',
  line: 'LINE運用',
  call: 'AIコールセンター',
  reserve: '公共施設予約',
} satisfies Record<InquiryProduct, string>

export const productLinks = (Object.keys(uses) as InquiryProduct[]).map(
  (id) => ({
    href: `/${id}`,
    label: inquiryProducts[id],
    usage: uses[id],
  }),
)
