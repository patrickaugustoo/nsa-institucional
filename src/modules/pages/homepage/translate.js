import { ref } from 'vue'

// o idioma vem do cookie; sem cookie, inglês
export const lang = ref(document.cookie.match(/googtrans=\/en\/(\w+)/)?.[1] || 'en')

window.googleTranslateElementInit = () => {
  new google.translate.TranslateElement(
    { pageLanguage: 'en', includedLanguages: 'en,pt', autoDisplay: false },
    'google_translate_element'
  )
}

const script = document.createElement('script')
script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
document.head.appendChild(script)

export const setLang = (l) => {
  if (l === lang.value) return

  // limpa o cookie (com e sem domain, porque o Google pode gravar das duas formas)
  const clear = 'googtrans=; path=/; max-age=0'
  document.cookie = clear
  document.cookie = `${clear}; domain=${location.hostname}`

  if (l !== 'en') document.cookie = `googtrans=/en/${l}; path=/`

  location.reload()
}