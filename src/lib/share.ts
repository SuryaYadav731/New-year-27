import { toast } from './state'

async function write(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Older browsers and non-HTTPS pages.
    const area = document.createElement('textarea')
    area.value = text
    area.style.cssText = 'position:fixed;opacity:0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

export async function copyText(text: string, what: string) {
  toast((await write(text)) ? `${what} copied` : 'Copying was blocked. Select the text to copy it.')
}

export async function shareText(text: string, what: string) {
  if (!navigator.share) {
    toast((await write(text)) ? `Sharing is not available here, so the ${what} was copied instead` : 'Sharing is not available in this browser.')
    return
  }
  try {
    await navigator.share({ title: 'Happy New Year 2027', text })
  } catch (err) {
    if ((err as DOMException).name !== 'AbortError') toast(`Sharing did not work. Try copying the ${what} instead.`)
  }
}

export const whatsappUrl = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`
