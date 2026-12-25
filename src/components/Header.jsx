const focus = 'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-lime'
const navLink = `hover:text-forest hover:underline ${focus}`

function Header() {
  return (
    <header className="border-b border-line">
      <div className="wrapper flex h-[74px] items-center">
        <a className={`flex items-center gap-[11px] ${focus}`} href="#top">
          <span
            className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-forest font-mono text-[16px] font-bold text-white"
            aria-hidden="true"
          >
            N.
          </span>
          <span>
            <span className="block text-[15px] leading-[1.25] font-bold">NAJM / Sprint Hub</span>
            <span className="block text-[11px] leading-[1.35] text-muted">
              Formation web · G1 &amp; G2
            </span>
          </span>
        </a>

        <nav
          className="ml-auto flex gap-7 text-[14px] font-semibold text-muted max-[701px]:hidden"
          aria-label="Navigation principale"
        >
          <a className={navLink} href="#programme">Programme</a>
          <a className={navLink} href="#projet">Projet</a>
          <a className={navLink} href="#contact">Contact</a>
        </nav>

        <a
          className={`ml-7 inline-flex min-h-10 items-center justify-center rounded-[10px] border border-transparent bg-forest px-[17px] text-center text-[14px] font-bold text-white hover:bg-[#172a1f] max-[701px]:ml-auto ${focus}`}
          href="#contact"
        >
          Rejoindre
        </a>
      </div>
    </header>
  )
}

export default Header
