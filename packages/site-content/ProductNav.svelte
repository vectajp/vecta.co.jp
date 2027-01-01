<script lang="ts">
  import { onDestroy } from 'svelte'
  import { productLinks } from './inquiries'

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
    <div class="menu">
      {#each productLinks as item (item.href)}
        <a
          href={productHref(item.href)}
          aria-current={current === item.href ? 'page' : undefined}
          onclick={close}
        >
          <span>{item.label}</span>
          <span class="usage">{item.usage}</span>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M2 8h12m-5-5 5 5-5 5" />
          </svg>
        </a>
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
    position: relative;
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
    left: 50%;
    transform: translateX(-50%);
    width: 352px;
    padding: 9px;
    background: white;
    border: 1px solid #dce5ef;
    border-radius: 16px;
    box-shadow: 0 16px 48px rgb(9 32 69 / 14%);
    max-height: calc(100dvh - 84px);
    overflow: auto;
  }
  .menu a {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 2px 16px;
    padding: 11px 15px;
    font-size: 17px;
    border-radius: 9px;
  }
  .menu a:is(:hover, :focus-visible, [aria-current]) {
    background: #eff7ff;
  }
  .menu svg {
    grid-column: 2;
    grid-row: 1 / 3;
    color: #2366b5;
  }
  .usage {
    color: #445a72;
    font-weight: 500;
    font-size: 13px;
  }
  @media (max-width: 680px) {
    nav {
      gap: clamp(12px, 3.7vw, 22px);
      font-size: 14px;
    }
    details {
      position: static;
    }
    summary {
      gap: 2px;
    }
    .menu {
      width: min(352px, calc(100vw - 28px));
      left: auto;
      right: 14px;
      transform: none;
    }
  }
  @media (max-width: 380px) {
    nav {
      gap: 10px;
      font-size: 13px;
    }
  }
</style>
