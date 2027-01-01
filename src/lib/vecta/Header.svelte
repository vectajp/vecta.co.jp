<script lang="ts">
  import ProductNav from '@vecta/site-content/ProductNav.svelte'
  import { page } from '$app/state'
  import { siteHref } from './links'
</script>
<header class="site-header">
  <div class="container header-content">
    <a class="brand" href="/" aria-label="Vecta トップページへ"
      ><img
        src="/assets/logo_horizontal.svg"
        alt="Vecta"
        width="1030"
        height="365"
      ></a
    >
    <ProductNav
      productHref={path=>siteHref(`https://swarrow.com${path}`)}
      newsHref="/article/"
      companyHref="/company/"
      current={page.url.pathname.replace(/\/$/, '')}
    />
  </div>
</header>
<style>
  .site-header {
    position: sticky;
    top: 0;
    z-index: 20;
    background: var(--color-white);
    border-bottom: 1px solid var(--color-line);
  }
  .header-content {
    display: flex;
    align-items: center;
    gap: 32px;
    min-height: 84px;
  }
  .brand {
    margin-right: auto;
    display: flex;
  }
  .brand img {
    display: block;
    width: 150px;
    height: auto;
  }
  @media (max-width: 800px) {
    .header-content {
      min-height: 62px;
      gap: 6px;
    }
    .brand img {
      width: clamp(80px, 26vw, 114px);
    }
  }
  @media (max-width: 380px) {
    .header-content {
      width: calc(100% - 24px);
    }
  }
</style>
