import { describe, expect, test } from 'bun:test'
import { navItems, sectionHeadings, site } from './content'

describe('vecta site content', () => {
  test('defines canonical site metadata', () => {
    expect(site.url).toBe('https://www.vecta.co.jp')
    expect(site.title).toBe('Vecta')
    expect(site.description).toContain('公共性')
  })

  test('links the seven Swarrow services, news and company information', () => {
    expect(navItems).toEqual([
      { href: 'https://swarrow.com/chat', label: 'SwarrowChat' },
      { href: 'https://swarrow.com/cms', label: 'SwarrowSite' },
      { href: 'https://swarrow.com/line', label: 'SwarrowPost' },
      { href: 'https://swarrow.com/call', label: 'SwarrowCall' },
      { href: 'https://swarrow.com/form', label: 'SwarrowForm' },
      { href: 'https://swarrow.com/reserve', label: 'SwarrowReserve' },
      { href: 'https://swarrow.com/alert', label: 'SwarrowAlert' },
      { href: '/article/', label: 'ニュース' },
      { href: '/company/', label: '会社情報' },
    ])
    expect(sectionHeadings.company.title).toBe('会社情報')
  })
})
