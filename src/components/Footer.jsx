const focus = 'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-lime'
const navLink = `hover:text-forest hover:underline ${focus}`

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line text-[12px] text-muted">
      <div className="wrapper grid min-h-20 grid-cols-[1fr_auto_1fr] items-center gap-4 max-[701px]:grid-cols-[minmax(0,1fr)] max-[701px]:justify-items-center max-[701px]:py-7 max-[701px]:text-center">
        <a
          className={`flex items-center gap-[9px] justify-self-start text-ink max-[701px]:justify-self-center ${focus}`}
          href="#top"
        >
          <span
            className="grid size-7 shrink-0 place-items-center rounded-[7px] bg-forest font-mono text-[12px] font-bold text-white"
            aria-hidden="true"
          >
            N.
          </span>
          <span className="text-[12px] leading-[1.25] font-bold">NAJM / Sprint Hub</span>
        </a>
        <p>© {year} NAJM — Formation web G1 &amp; G2</p>
        <nav
          className="flex gap-5 justify-self-end max-[701px]:justify-self-center"
          aria-label="Navigation du pied de page"
        >
          <a className={navLink} href="#programme">Programme</a>
          <a className={navLink} href="#projet">Projet</a>
          <a className={navLink} href="#contact">Contact</a>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
