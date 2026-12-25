import SectionTitle from './SectionTitle.jsx'
import FeatureCard from './FeatureCard.jsx'
import program from '../data/program.js'

function Program() {
  return (
    <section className="wrapper pt-[92px] pb-[84px] max-[701px]:py-16" id="programme">
      <SectionTitle
        kicker="LE PROGRAMME"
        title="Apprendre, pratiquer, livrer."
        text="Trois temps forts, un même objectif : rendre chaque étudiant autonome."
      />
      <div className="mt-[39px] grid grid-cols-3 gap-5 max-[981px]:grid-cols-[minmax(0,1fr)] max-[981px]:gap-4 max-[701px]:mt-7">
        {program.map((item) => (
          <FeatureCard
            key={item.id}
            number={item.number}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  )
}

export default Program
