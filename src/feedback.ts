// Opens the shared feedback panel of discuss.integ.life (shared file, copied into each repo unchanged; how it works:
// github.com/integ-life/integ-feedback docs/widget.md). Nothing is fetched until someone asks for the panel.
type Options = { item: string; lang: string; onOpen: () => void }
const ready = () => (window as unknown as { IntegFeedback?: { open(o: Options): Promise<boolean> } }).IntegFeedback
let loading: Promise<void> | undefined

const load = () =>
  (loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://discuss.integ.life/v1/embed.js'
    script.dataset.placement = 'manual'
    script.onload = () => resolve()
    script.onerror = () => {
      script.remove()
      loading = undefined
      reject(new Error('feedback'))
    }
    document.head.append(script)
  }))

/** Rejects when the panel cannot be loaded; onOpen runs just before it shows. */
export async function openFeedback(options: Options) {
  if (!ready()) await load()
  await ready()!.open(options)
}
