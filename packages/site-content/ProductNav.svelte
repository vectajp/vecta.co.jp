<script lang="ts">
  import { onDestroy } from 'svelte'
  import { productGroups } from './inquiries'
  import ServiceIcon from './ServiceIcon.svelte'

  let {
    productHref,
    newsHref,
    companyHref,
    current,
  }: {
    productHref: (path: string) => string
    newsHref: string
    companyHref: string
    current: string
  } = $props()

  const menuRows =
    1 + Math.max(...productGroups.map((group) => group.links.length))
  let container: HTMLDetailsElement
  let trigger: HTMLElement
  let byHover = false
  let leaving: ReturnType<typeof setTimeout> | undefined
  const cancelClose = () => clearTimeout(leaving)
  onDestroy(cancelClose)

  function close() {
    cancelClose()
    byHover = false
    container.open = false
  }

  function enter(event: PointerEvent) {
    cancelClose()
    if (event.pointerType === 'mouse' && !container.open) {
      byHover = true
      container.open = true
    }
  }

  function leave(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return
    leaving = setTimeout(() => {
      if (!container.querySelector('a:focus')) close()
    }, 180)
  }

  function outside(event: Event) {
    if (
      container.open &&
      event.target instanceof Node &&
      !container.contains(event.target)
    )
      close()
  }

  // A mouse click immediately following hover keeps the menu open.
  function activate(node: HTMLElement) {
    function click(event: MouseEvent) {
      if (byHover && event.detail > 0) event.preventDefault()
      byHover = false
      cancelClose()
    }
    node.addEventListener('click', click)
    return { destroy: () => node.removeEventListener('click', click) }
  }

  function handleEscape(event: KeyboardEvent) {
    if (event.key === 'Escape' && container.open) {
      if (container.contains(document.activeElement)) trigger.focus()
      close()
    }
  }
</script>

<svelte:window
  onpointerdown={outside}
  onfocusin={outside}
  onkeydown={handleEscape}
  onblur={close}
/>

<nav aria-label="グローバルナビゲーション">
  <details bind:this={container} onpointerenter={enter} onpointerleave={leave}>
    <summary bind:this={trigger} use:activate>
      製品
      <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
        <path d="m3 6 5 5 5-5" />
      </svg>
    </summary>
    <div class="menu" style:--rows={menuRows}>
      {#each productGroups as group (group.title)}
        <section class="product-group" aria-label={group.title}>
          <div class="section-title" aria-hidden="true">{group.title}</div>
          {#each group.links as item (item.href)}
            <a
              href={productHref(item.href)}
              aria-current={current === item.href ? 'page' : undefined}
              onclick={close}
            >
              <ServiceIcon product={item.id} />
              <span class="service-copy">
                <span class="usage"
                  >{#each item.usage as phrase (phrase)}
                    <span>{phrase}</span>
                  {/each}</span
                >
                <span class="name">{item.label}</span>
              </span>
              <svg
                class="arrow"
                viewBox="0 0 16 16"
                width="16"
                height="16"
                aria-hidden="true"
              >
                <path d="M2 8h12m-5-5 5 5-5 5" />
              </svg>
            </a>
          {/each}
        </section>
      {/each}
    </div>
  </details>
  <a
    href={newsHref}
    data-sveltekit-reload={newsHref === '/article/' ? true : undefined}
    aria-current={current === '/article' ? 'page' : undefined}
    >ニュース</a
  >
  <a
    href={companyHref}
    aria-current={current === '/company' ? 'page' : undefined}
    >会社情報</a
  >
</nav>

<style>
  nav {
    display: flex;
    align-items: center;
    gap: clamp(18px, 3vw, 42px);
    color: #092045;
    font-family: inherit;
    font-size: 15px;
    font-weight: 700;
    line-height: 1.45;
    white-space: nowrap;
  }
  nav > a,
  summary {
    display: flex;
    align-items: center;
    min-height: 44px;
    gap: 6px;
    cursor: pointer;
    list-style: none;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  nav a,
  nav summary {
    color: inherit;
    text-decoration: none;
  }
  details {
    position: static;
  }
  nav a:focus-visible,
  summary:focus-visible {
    outline: 2px solid #1762ac;
    outline-offset: 3px;
  }
  nav a:hover,
  nav [aria-current],
  details[open] summary,
  summary:hover {
    color: #165ca6;
  }
  svg {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.75;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  details[open] summary svg {
    transform: rotate(180deg);
  }
  .menu {
    box-sizing: border-box;
    position: absolute;
    top: 100%;
    right: max(14px, 5vw);
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    width: min(632px, calc(100vw - 28px));
    padding: 18px 0;
    background: white;
    border: 1px solid #dce5ef;
    border-radius: 16px;
    box-shadow: 0 16px 48px rgb(9 32 69 / 14%);
    max-height: calc(100dvh - 100px);
    overscroll-behavior: contain;
    overflow: auto;
  }
  .product-group {
    min-width: 0;
    padding: 0 12px;
  }
  .product-group + .product-group {
    border-left: 1px solid #dce5ef;
  }
  @supports (grid-template-rows: subgrid) {
    .product-group {
      display: grid;
      grid-template-rows: subgrid;
      grid-row: span var(--rows);
    }
  }
  .section-title {
    font-size: 14px;
    font-weight: 700;
    color: #365879;
    padding: 4px 10px 10px;
  }
  .menu a {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    align-content: start;
    gap: 10px;
    padding: 11px 10px;
    font-size: 17px;
    border-radius: 9px;
  }
  .menu a:is(:hover, :focus-visible, [aria-current]) {
    background: #eff7ff;
  }
  .service-copy {
    display: grid;
    gap: 3px;
    min-width: 0;
  }
  .arrow {
    color: #2366b5;
  }
  .usage {
    white-space: normal;
  }
  .usage > span {
    display: inline-block;
  }
  .name {
    color: #445a72;
    font-weight: 500;
    font-size: 13px;
  }
  @media (min-width: 681px) {
    nav {
      position: relative;
    }
    .menu {
      right: 0;
      width: min(760px, 88vw);
    }
  }
  @media (max-width: 680px) {
    nav {
      gap: clamp(12px, 3.7vw, 22px);
      font-size: 14px;
    }

    summary {
      gap: 2px;
    }
    .menu {
      right: 14px;
      max-height: calc(100dvh - 76px);
      padding: 12px 0;
    }
  }
  @media (max-width: 865px) {
    .menu a {
      --service-icon-size: 34px;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 8px;
      padding-inline: 8px;
      font-size: 15px;
    }
    .product-group {
      padding-inline: 8px;
    }
    .arrow {
      display: none;
    }
  }
  @media (max-width: 580px) {
    .menu {
      right: 8px;
      width: calc(100vw - 16px);
      border-radius: 12px;
    }
    .product-group {
      padding: 0 3px;
    }
    .menu a {
      --service-icon-size: clamp(22px, 6vw, 32px);
      --service-icon-padding: 0.12em;
      padding: 10px 4px;
      gap: 5px;
      font-size: clamp(13px, 3.55vw, 16px);
      white-space: normal;
      overflow-wrap: anywhere;
    }
    .name {
      font-size: clamp(11px, 3vw, 13px);
    }
    .section-title {
      font-size: clamp(11.5px, 3.3vw, 14px);
      padding: 3px 6px 6px;
    }
  }
  @media (max-width: 360px) {
    .menu a {
      --service-icon-size: 16px;
      --service-icon-padding: 0;
      --service-icon-background: transparent;
      gap: 4px;
    }
  }
  @media (max-width: 380px) {
    nav {
      gap: 10px;
      font-size: 13px;
    }
  }
</style>
