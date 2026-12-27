(() => {
  const locales = ["en","zh-Hans","zh-Hant","ja","ko","de","fr","es","pt-BR"]
  const root = document.documentElement
  const choice = () => locales.find(code => '#' + code === location.hash) || ''
  const system = () => {
    for (const raw of navigator.languages?.length ? navigator.languages : [navigator.language]) {
      const code = (raw || '').replace(/_/g, '-').toLowerCase()
      const base = code.split('-')[0]
      const candidate = base === 'zh' ?
        (/^zh-hant\b/.test(code) || /^zh-(tw|hk|mo)\b/.test(code) ? 'zh-Hant' : 'zh-Hans') :
        base === 'pt' ? 'pt-BR' : base
      if (locales.includes(candidate)) return candidate
    }
    return 'en'
  }
  const pick = () => {
    root.lang = choice() || system()
    root.classList.add('enhanced')
  }
  pick()
  document.addEventListener('DOMContentLoaded', () => {
    function sync(focus = false) {
      pick()
      const doc = document.getElementById(root.lang)
      const select = doc.querySelector('select')
      select.value = choice()
      doc.querySelectorAll('.other').forEach(a => a.hash = choice())
      document.title = doc.querySelector('h1').textContent + ' · TrimParley'
      document.querySelector('meta[name="description"]').content = doc.querySelector('.intro p').textContent
      if (focus) select.focus({preventScroll:true})
    }
    sync()
    document.addEventListener('change', event => {
      const input = event.target
      if (!(input instanceof HTMLSelectElement)) return
      const next = new URL(location.href)
      next.hash = input.value
      history.replaceState(null, '', next)
      sync(true)
    })
    window.addEventListener('hashchange', () => sync())
    window.addEventListener('languagechange', () => sync())
    window.addEventListener('pageshow', () => sync())
  })
})()
