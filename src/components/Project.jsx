import SectionTitle from './SectionTitle.jsx'

const points = ['Vite + React', 'JSX & props', 'CSS responsive', 'Livraison GitHub']

function Project() {
  return (
    <section className="bg-forest py-[84px] text-white max-[701px]:py-16" id="projet">
      <div className="wrapper grid grid-cols-[minmax(0,1fr)_504px] items-center gap-[90px] max-[981px]:grid-cols-[minmax(0,1fr)] max-[981px]:gap-12">
        <div>
          <SectionTitle
            kicker="PROJET DU SPRINT 02"
            title="Une landing page en React."
            text="Un premier projet pour découvrir React, structurer une interface et construire une expérience responsive."
            theme="light"
          />
          <ul className="mt-[25px] grid max-w-[486px] grid-cols-2 gap-3 text-[14px]">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-[9px]">
                <span
                  className="grid size-5 shrink-0 place-items-center rounded-full bg-sky/18 text-[12px] font-bold text-sky"
                  aria-hidden="true"
                >
                  ✓
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Aperçu de code purement décoratif */}
        <div
          className="min-w-0 rounded-[20px] border border-white/9 bg-[#1a2d22] px-[22px] pt-[22px] pb-6 shadow-[0_24px_60px_rgba(0,0,0,0.22)] max-[701px]:p-[18px]"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3.5 text-[11px] font-bold tracking-[0.08em] text-[#a9bcae]">
            <span>APP.JSX</span>
            <span className="flex gap-1.5">
              <i className="size-[9px] rounded-full bg-lime"></i>
              <i className="size-[9px] rounded-full bg-sky"></i>
              <i className="size-[9px] rounded-full bg-[#3d5a48]"></i>
            </span>
          </div>
          <pre className="mt-[18px] overflow-hidden text-[13px] leading-[25.2px] whitespace-pre-wrap text-[#d9f2fb]">
            <code className="block">
              <span className="text-[#7f9786]">{'<!-- Une page, des composants -->'}</span>
              {'\n<Header />\n<main>\n  <Hero />\n  <Program />\n  <Project />\n  <CTA />\n</main>\n<Footer />'}
            </code>
          </pre>
        </div>
      </div>
    </section>
  )
}

export default Project
