<script lang="ts">
  let {
    src,
    alt,
    caption,
    width,
    height,
  }: {
    src: string
    alt: string
    caption: string
    width: number
    height: number
  } = $props()
</script>

<figure style:max-width={width+'px'}>
  <a href={src} target="_blank" rel="noopener noreferrer">
    <img {src} {alt} {width} {height} loading="lazy" decoding="async">
  </a>
  <figcaption>{caption}</figcaption>
</figure>

<style>
  figure {
    margin: 1.75rem auto 2.25rem;
  }
  a {
    display: block;
    cursor: zoom-in;
  }
  img {
    display: block;
    width: 100%;
    height: auto;
    box-sizing: border-box;
    border: 1px solid var(--color-line);
    border-radius: 12px;
    box-shadow: 0 5px 24px rgb(13 49 83 / 6%);
  }
  figcaption {
    margin-top: 0.9rem;
    text-align: center;
    text-wrap: pretty;
    line-height: 1.7;
    font-size: 0.9rem;
  }
</style>
