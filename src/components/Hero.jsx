const button =
  'inline-flex min-h-[46px] items-center justify-center rounded-[10px] border px-[21px] text-center text-[14px] font-bold focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-lime'

const stat = 'rounded-[14px] border border-white/10 bg-white/7 px-3.5 pt-3.5 pb-[13px] max-[701px]:px-2.5'
const statNumber = 'block text-[34px] leading-[1.2]'
const statLabel = 'block text-[12px] text-mist'

function Hero() {
  return (
    <section
      className="wrapper grid grid-cols-[minmax(0,1fr)_396px] items-center gap-16 pt-[83px] pb-20 max-[981px]:grid-cols-[minmax(0,1fr)] max-[981px]:gap-12 max-[701px]:gap-[42px] max-[701px]:pt-[58px] max-[701px]:pb-16"
      id="top"
      aria-labelledby="hero-title"
    >
      <div>
        <p className="mb-5 text-[12px] font-black tracking-[0.2em] text-forest max-[701px]:mb-[25px]">
          FORMATION WEB · 2026–2027
        </p>
        <h1
          id="hero-title"
          className="mb-[26px] text-[70px] leading-[1.05] font-bold tracking-[-0.038em] max-[701px]:mb-[25px] max-[701px]:text-[clamp(37px,10.5vw,41px)]"
        >
          Une semaine.
          <br />
          Un sprint. Un projet.
        </h1>
        <p className="mb-[27px] max-w-[540px] text-[18px] leading-[30px] text-muted max-[701px]:mb-9 max-[701px]:text-[16px] max-[701px]:leading-[26.5px]">
          Apprenez en construisant. Chaque semaine, un nouveau projet concret
          pour développer vos compétences et votre portfolio.
        </p>
        <div className="flex flex-wrap gap-3 max-[701px]:flex-col max-[701px]:items-start">
          <a
            className={`${button} border-transparent bg-forest text-white hover:bg-[#172a1f]`}
            href="#programme"
          >
            Découvrir le programme
          </a>
          <a
            className={`${button} border-[#cfd5cc] text-forest hover:border-forest`}
            href="#projet"
          >
            Voir le projet React
          </a>
        </div>
        <p className="mt-[22px] flex items-center gap-[9px] text-[13px] text-muted max-[701px]:mt-6 max-[701px]:items-start">
          <span
            className="size-2 shrink-0 rounded-full bg-lime shadow-[0_0_0_4px_rgba(101,163,13,0.16)] max-[701px]:mt-1.5"
            aria-hidden="true"
          ></span>
          Prochain sprint : React Fundamentals · 21 décembre 2026
        </p>
      </div>

      {/* Carte de statistiques, avec un cercle décoratif (after:) */}
      <aside
        className="relative overflow-hidden rounded-3xl bg-forest p-[30px] text-white shadow-[0_24px_60px_rgba(35,61,45,0.18)] after:absolute after:-top-[115px] after:-right-[115px] after:size-[230px] after:rounded-full after:bg-white/10 max-[701px]:rounded-[20px] max-[701px]:p-[22px]"
        aria-label="Le programme en chiffres"
      >
        <div className="mb-7 flex items-center justify-between gap-2">
          <p className="text-[12px] font-bold tracking-[0.14em] text-[#cfded3]">
            LE PROGRAMME EN CHIFFRES
          </p>
          <span className="relative z-1 shrink-0 rounded-[20px] border border-white/18 bg-white/10 px-[9px] py-[3px] text-[11px] font-bold">
            G1 &amp; G2
          </span>
        </div>
        <ul className="grid grid-cols-3 gap-3">
          <li className={stat}>
            <strong className={statNumber}>7</strong>
            <span className={statLabel}>sprints</span>
          </li>
          <li className={stat}>
            <strong className={statNumber}>5</strong>
            <span className={statLabel}>jours / sprint</span>
          </li>
          <li className={stat}>
            <strong className={statNumber}>2</strong>
            <span className={statLabel}>groupes</span>
          </li>
        </ul>
        <p className="mt-[22px] flex justify-between gap-3 border-t border-white/15 pt-[19px] text-[12px] text-mist">
          <span>Projet du sprint 02</span>
          <strong className="text-right text-white">Landing page React</strong>
        </p>
      </aside>
    </section>
  )
}

export default Hero
