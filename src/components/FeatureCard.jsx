// Une petite icône décorative pour chaque numéro de carte
const icons = {
  '01': (
    <>
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </>
  ),
  '02': (
    <>
      <path d="m16 18 6-6-6-6" />
      <path d="m8 6-6 6 6 6" />
    </>
  ),
  '03': (
    <>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <path d="m9 11 3 3L22 4" />
    </>
  ),
}

function FeatureCard({ number, title, description }) {
  return (
    <article className="min-h-60 rounded-[18px] border border-line bg-white px-[26px] pt-[26px] pb-[30px] max-[981px]:min-h-0">
      <div className="mb-[30px] flex items-center justify-between">
        <span className="grid h-7 w-[29px] place-items-center rounded-[7px] bg-[#e9f3d9] font-mono text-[12px] font-bold text-lime-dark">
          {number}
        </span>
        <span
          className="grid size-9 place-items-center rounded-[9px] border border-line bg-paper text-forest"
          aria-hidden="true"
        >
          <svg
            className="size-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {icons[number]}
          </svg>
        </span>
      </div>
      <h3 className="mb-3 text-[18px] font-bold">{title}</h3>
      <p className="text-[14px] leading-[23px] text-muted">{description}</p>
    </article>
  )
}

export default FeatureCard
