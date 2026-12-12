<script lang="ts">
  import X from "@lucide/svelte/icons/x";
  import { onMount } from "svelte";
  import { page } from "$app/state";

  let dialog: HTMLDialogElement | undefined = $state();
  let image = $state<{ src: string; alt: string; ratio: number } | null>(null);
  let opener: HTMLAnchorElement | null = null;
  let unlockScroll: (() => void) | undefined;

  function close() {
    dialog?.close();
    afterClose();
  }

  function afterNativeClose() {
    if (!dialog?.open) afterClose();
  }

  function afterClose() {
    unlockScroll?.();
    unlockScroll = undefined;
    image = null;
    if (opener?.isConnected) opener.focus({ preventScroll: true });
    opener = null;
  }

  function openImage(event: MouseEvent) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !(event.target instanceof Element) ||
      !dialog ||
      dialog.open
    )
      return;

    const link = event.target.closest<HTMLAnchorElement>(
      "a[data-image-preview]",
    );
    const thumbnail = link?.querySelector("img");
    if (!link || !thumbnail) return;

    event.preventDefault();
    image = {
      src: link.href,
      alt: thumbnail.alt,
      ratio:
        (thumbnail.naturalWidth || thumbnail.width) /
        (thumbnail.naturalHeight || thumbnail.height || 1),
    };
    opener = link;
    const rootOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    unlockScroll = () => {
      document.documentElement.style.overflow = rootOverflow;
      document.body.style.overflow = bodyOverflow;
    };
    dialog.showModal();
  }

  function closeFromKeyboard(event: KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "Tab") {
      event.preventDefault();
      dialog?.querySelector<HTMLButtonElement>("button")?.focus();
    }
  }

  function closeFromBackground(event: MouseEvent) {
    if (event.target === dialog) close();
  }

  $effect(() => {
    page.url.pathname;
    return () => {
      close();
    };
  });

  onMount(() => {
    // Handle the image link before SvelteKit starts client navigation.
    window.addEventListener("click", openImage, true);
    return () => {
      window.removeEventListener("click", openImage, true);
      unlockScroll?.();
    };
  });
</script>

<dialog
  bind:this={dialog}
  aria-label="画像の拡大表示"
  onclick={closeFromBackground}
  onkeydown={closeFromKeyboard}
  onclose={afterNativeClose}
>
  <button
    type="button"
    class="close"
    aria-label="拡大画像を閉じる"
    onclick={close}
  >
    <X size={26} stroke-width={1.8} aria-hidden="true" />
  </button>
  {#if image}
    <img
      class="preview"
      src={image.src}
      alt={image.alt}
      style:--preview-ratio={image.ratio}
    >
  {/if}
</dialog>

<style>
  dialog {
    box-sizing: border-box;
    width: 100%;
    max-width: none;
    height: 100dvh;
    max-height: none;
    margin: 0;
    padding: 4.5rem clamp(1rem, 3vw, 3rem) 1.5rem;
    border: 0;
    background: transparent;
    overflow: auto;
    overscroll-behavior: contain;
  }
  dialog[open] {
    display: grid;
    place-items: center;
  }
  dialog::backdrop {
    background: rgba(5, 17, 37, 0.88);
  }
  .preview {
    display: block;
    width: min(100%, calc((100dvh - 6rem) * var(--preview-ratio)));
    max-width: 100%;
    height: auto;
    max-height: calc(100dvh - 6rem);
    object-fit: contain;
  }
  .close {
    position: fixed;
    top: max(1rem, env(safe-area-inset-top));
    right: max(1rem, env(safe-area-inset-right));
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.45);
    border-radius: 50%;
    background: #092045;
    color: #fff;
    cursor: pointer;
  }
  .close:hover {
    background: #2366b5;
  }
  .close:focus-visible {
    outline: 3px solid #fff;
    outline-offset: 4px;
  }
</style>
