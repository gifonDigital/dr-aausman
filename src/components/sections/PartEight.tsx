import { PartHeader, SectionHeading, BodyParagraph, LabeledItem, Gifon, Reslarc } from '../ui/DocElements';

export default function PartEight() {
  return (
    <section>
      <PartHeader
        id="part-eight"
        partNumber="Part VIII"
        title="Conclusion"
      />

      <SectionHeading id="sec-8-0" number="8.0" title="Reflections and Legacy" />
      <BodyParagraph>
        As I look back on this quest, I see not just policies, institutions, and frameworks, but
        a personal journey of conviction, resistance, and perseverance.
      </BodyParagraph>
      <LabeledItem label="a) Triumphs">
        Seeing GEOINT a part of Nigeria's national conversation, witnessing young Nigerians
        embrace the field, and representing Nigeria on global platforms.
      </LabeledItem>
      <LabeledItem label="b) Regrets">
        The years lost to bureaucratic delays, the moments when resources fell short, and the
        opportunities that could have been seized earlier.
      </LabeledItem>
      <LabeledItem label="c) Lessons">
        Change requires both vision and persistence. Great ideas rarely succeed at first
        introduction, but with time, consistency, and passion, they take root.
      </LabeledItem>

      <BodyParagraph>
        My legacy, I hope, will not be the founding of an institution alone, but the awakening of
        a national consciousness, that intelligence, when fused with geospatial power, is the
        compass by which a nation navigates its security, diplomacy, and development. I leave this
        quest with a call to action, to the next generation of Nigerians and Africans.
      </BodyParagraph>
      <BodyParagraph>
        The world is moving faster than ever, driven by data, technology, and foresight. We
        cannot afford to lag. GEOINT is not the future; it is the present. The baton is now yours
        to carry.
      </BodyParagraph>

      <div className="mt-12 p-8 bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl text-center">
        <p className="text-slate-300 text-lg italic mb-6">Thank you.</p>
        <p className="text-slate-200 font-light text-base mb-1">God Bless you</p>
        <p className="text-slate-200 font-light text-base mb-10">
          and God Bless the Federal Republic of Nigeria.
        </p>

        <div className="w-12 h-px bg-amber-500 mx-auto mb-8" />

        {/* <p className="text-slate-100 font-bold text-lg">Dr. AA Usman</p>
        <p className="text-slate-400 text-sm mt-2">Founder/Chair, BOT</p>
        <p className="text-green-500 font-semibold text-sm">
          Geospatial Intelligence Foundation of Nigeria (GIFON)
        </p>
        <div className="mt-4 space-y-1">
          <a
            href="https://www.gifon.org.ng"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-amber-400 hover:text-amber-300 text-sm transition-colors"
          >
            www.gifon.org.ng
          </a>
          <a
            href="mailto:draausman@gifon.org.ng"
            className="block text-slate-500 hover:text-slate-300 text-sm transition-colors"
          >
            draausman@gifon.org.ng
          </a>
        </div> */}
      </div>
    </section>
  );
}
