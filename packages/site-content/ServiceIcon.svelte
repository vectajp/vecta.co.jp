<script lang="ts">
  import BotMessageSquare from '@lucide/svelte/icons/bot-message-square'
  import CalendarCheck from '@lucide/svelte/icons/calendar-check'
  import FilePenLine from '@lucide/svelte/icons/file-pen-line'
  import Headset from '@lucide/svelte/icons/headset'
  import PanelsTopLeft from '@lucide/svelte/icons/panels-top-left'
  import Send from '@lucide/svelte/icons/send'
  import Siren from '@lucide/svelte/icons/siren'
  import type { InquiryProduct } from './inquiries'

  let { product }: { product: InquiryProduct } = $props()

  const services = {
    chat: { icon: BotMessageSquare, color: '#1467c8' },
    cms: { icon: PanelsTopLeft, color: '#4b57c5' },
    line: { icon: Send, color: '#078350' },
    call: { icon: Headset, color: '#087e93' },
    form: { icon: FilePenLine, color: '#067568' },
    reserve: { icon: CalendarCheck, color: '#6550b7' },
    alert: { icon: Siren, color: '#c44b28' },
  }
  const service = $derived(services[product])
</script>

<span class="service-icon" style:color={service.color} aria-hidden="true">
  <service.icon size="100%" strokeWidth={1.9} />
</span>

<style>
  .service-icon {
    box-sizing: border-box;
    display: inline-flex;
    flex: none;
    width: 1em;
    height: 1em;
    font-size: var(--service-icon-size, 40px);
    padding: var(--service-icon-padding, 0.19em);
    border-radius: 0.28em;
    background: var(
      --service-icon-background,
      color-mix(in srgb, currentColor 10%, white)
    );
  }
</style>
