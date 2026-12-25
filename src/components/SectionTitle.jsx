// theme: "default" (fond clair) ou "light" (texte clair sur fond sombre)
const themes = {
  default: { kicker: 'text-lime-dark', title: 'text-ink', text: 'text-muted' },
  light: { kicker: 'text-sky', title: 'text-white', text: 'text-mist max-w-[500px]' },
}

function SectionTitle({ kicker, title, text, theme = 'default' }) {
  const colors = themes[theme]

  return (
    <div>
      <p className={`text-[15px] font-black tracking-[0.2em] ${colors.kicker}`}>{kicker}</p>
      <h2
        className={`mb-4 text-[42px] leading-[1.2] font-bold tracking-[-0.028em] max-[701px]:mb-3.5 max-[701px]:text-[30px] max-[701px]:leading-[1.1] ${colors.title}`}
      >
        {title}
      </h2>
      <p className={`text-[16px] leading-7 ${colors.text}`}>{text}</p>
    </div>
  )
}

export default SectionTitle
