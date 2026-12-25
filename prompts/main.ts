/** Older in-app browsers can refuse the clipboard API, so fall back to a hidden text box. */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const box = document.createElement('textarea')
    box.value = text
    box.readOnly = true
    box.style.position = 'fixed'
    box.style.opacity = '0'
    document.body.append(box)
    box.select()
    box.setSelectionRange(0, text.length)
    const ok = document.execCommand('copy')
    box.remove()
    return ok
  }
}

const live = document.getElementById('status')!

for (const btn of document.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
  btn.addEventListener('click', async () => {
    const source = document.getElementById(btn.dataset.copy!)!
    const ok = await copyText(source.textContent ?? '')
    if (!ok) source.closest('details')!.open = true
    btn.textContent = ok ? 'Copied' : 'Copy it below'
    btn.classList.toggle('done', ok)
    live.textContent = ok ? 'Prompt copied' : 'Copying is blocked here. Select the text below.'
    setTimeout(() => {
      btn.textContent = 'Copy prompt'
      btn.classList.remove('done')
    }, 2500)
  })
}
