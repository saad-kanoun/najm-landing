function CTA({ title, text, email }) {
  return (
    <section
      className="wrapper py-[84px] max-[701px]:py-14"
      id="contact"
      aria-labelledby="cta-title"
    >
      {/* Les deux cercles décoratifs sont faits avec before: et after: */}
      <div className="relative isolate overflow-hidden rounded-[26px] bg-sky px-6 pt-[73px] pb-[57px] text-center before:absolute before:-top-[45px] before:-right-10 before:-z-1 before:size-[120px] before:rounded-full before:bg-white/38 after:absolute after:-bottom-[90px] after:-left-[70px] after:-z-1 after:size-[180px] after:rounded-full after:bg-white/38 max-[701px]:rounded-[20px] max-[701px]:px-5 max-[701px]:pt-[52px] max-[701px]:pb-11">
        <p className="mb-1 text-[12px] font-black tracking-[0.2em] text-[#1f4a5c] max-[701px]:mb-2.5 max-[701px]:text-[11px]">
          PRÊT POUR LE PROCHAIN SPRINT ?
        </p>
        <h2
          id="cta-title"
          className="mx-auto mb-3.5 max-w-[620px] text-[46px] leading-[52px] font-bold tracking-[-0.03em] max-[701px]:text-[30px] max-[701px]:leading-[1.15] max-[701px]:text-balance"
        >
          {title}
        </h2>
        <p className="mb-[26px] text-[16px] text-[#35473c]">{text}</p>
        <a
          className="inline-flex min-h-[50px] items-center justify-center rounded-[10px] border border-transparent bg-forest px-6 text-center text-[14px] font-bold text-white hover:bg-[#172a1f] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-lime"
          href={`mailto:${email}`}
        >
          Rejoindre la formation
        </a>
      </div>
    </section>
  )
}

export default CTA
