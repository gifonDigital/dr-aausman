import {
  PartHeader,
  SectionHeading,
  BodyParagraph,
  BulletList,
  Gifon,
  Reslarc,
} from '../ui/DocElements';

export default function PartOne() {
  return (
    <section>
      <PartHeader
        id="part-one"
        partNumber="Part I"
        title="The Call to Action"
        subtitle="Personal Origins &amp; Vision"
      />

      <SectionHeading id="sec-1-0" number="1.0" title="Early Influences" />
      <BodyParagraph>
        I was born into a Nigeria that was brimming with promise but weighed down by the
        contradictions of underdevelopment, insecurity, and missed opportunities. From my earliest
        days, I became aware of a reality that would shape my later quest. Nigeria is rich in
        resources and talent, yet poor in systems, structures, and intelligence driven decision
        making. My academic journey exposed me to the world of geography, mapping, and spatial
        sciences. What began as an intellectual curiosity soon became a professional calling. The
        study of maps, terrain, data, and human movement fascinated me not merely for their
        academic worth, but for their potential to transform how nations think about power,
        security, and development.
      </BodyParagraph>
      <BodyParagraph>
        In those formative years, I began to recognize a truth, Nigeria was navigating the
        complexities of modern threats without the benefit of modern map tools. Wars and
        rebellions depend not only on force, but also on information, tactics, intelligence, and
        planning. Yet our country, Africa's most populous nation and a giant in potential, do not
        have a systematic framework for Geospatial Intelligence (GEOINT), the fusion of imagery,
        mapping, and data analysis to drive defense, security, diplomacy, and development. That
        absence would become the vacuum I felt compelled to fill.
      </BodyParagraph>

      <SectionHeading id="sec-1-1" number="1.1" title="The Early Spark: Planting a Seed in the 1990s" />
      <BodyParagraph>
        In 1995, while Nigeria was still struggling with political instability and economic
        uncertainty, I founded <Reslarc />. At the time, geospatial sciences were virtually
        unknown in mainstream Nigerian discourse.
      </BodyParagraph>
      <BulletList
        items={[
          'Satellite imagery and GeoIntelligence were tools reserved for global powers — the United States, Russia, and later China.',
          'I saw something different: the same tools could secure Nigeria, fuel its development, and position it as Africa\'s geospatial leader.',
        ]}
      />
      <BodyParagraph>
        This was not a fashionable idea. It was lonely, difficult, often dismissed. But it was
        the beginning of a lifelong quest.
      </BodyParagraph>

      <SectionHeading id="sec-1-2" number="1.2" title="The Building Years: RESLARC as a Pioneer" />
      <BodyParagraph>
        Throughout the late 1990s and early 2000s, <Reslarc /> became a quiet incubator of ideas:
      </BodyParagraph>
      <BulletList
        items={[
          'Training a small cadre of analysts in mapping, GIS, and early remote sensing.',
          'Building partnerships with universities and government agencies, often with little funding but strong conviction.',
          'Establishing RESLARC Academy to nurture young talents.',
          'Slowly introducing geospatial applications in defense, agriculture, environmental monitoring, and more.',
        ]}
      />
      <BodyParagraph>
        Every workshop, every training, every field project was a stone laid on the path to
        something larger.
      </BodyParagraph>

      <SectionHeading id="sec-1-3" number="1.3" title="The Vision Broadens: From National to Continental Thinking" />
      <BodyParagraph>
        By the 2010s, I had begun speaking not just about Nigeria but about Africa's place in the
        global Geointelligence landscape.
      </BodyParagraph>
      <BulletList
        items={[
          'I know that without geospatial capacity, Nigeria would remain blind in the 21st-century battlespace.',
          'GeoIntelligence is not just about war, but about food security, disaster response, urban planning, and diplomacy.',
          'My papers and lectures often carried the refrain: "Geography is destiny. But intelligence makes geography power."',
        ]}
      />
      <BodyParagraph>
        What was once a small company's advocacy is becoming a national security doctrine in
        waiting.
      </BodyParagraph>

      <SectionHeading id="sec-1-4" number="1.4" title="The Turning Point: The Birth of GIFON" />
      <BodyParagraph>
        In the 2020s, global realities sharpened Nigeria's urgency:
      </BodyParagraph>
      <BulletList
        items={[
          'Boko Haram insurgency, farmer-herder conflicts, piracy in the Gulf of Guinea, climate-induced floods.',
          'International partners were using geospatial tools to study Nigeria, but Nigeria was not yet studying itself.',
        ]}
      />
      <BodyParagraph>
        It is against this backdrop that I championed the creation of the Geospatial Intelligence
        Foundation of Nigeria (<Gifon />).
      </BodyParagraph>
      <BulletList
        items={[
          <><Gifon /> is envisioned as Nigeria's first dedicated platform to institutionalize geospatial intelligence.</>,
          'It would bring together government, military, academia, industry, and international partners.',
          'Its mission is clear: "Mapping the Future. Empowering the Nation."',
        ]}
      />
      <BodyParagraph>
        From a private sector idea born in <Reslarc />, a national institution with global
        ambition was born.
      </BodyParagraph>

      <SectionHeading id="sec-1-5" number="1.5" title="From RESLARC to GIFON: The Arc of History" />
      <BodyParagraph>
        What began as a single company in 1995 evolved into a continental conglomerate by the
        mid-2020s.
      </BodyParagraph>
      <BulletList
        items={[
          <><Reslarc /> proved that geospatial science had a place in Nigeria.</>,
          <><Gifon /> institutionalized that place and carried it to the international stage.</>,
          'The dream that once seemed radical is now recognized as indispensable to Nigeria\'s survival and Africa\'s rise.',
        ]}
      />

      <SectionHeading id="sec-1-6" number="1.6" title="Early Signs of the Gap" />
      <BodyParagraph>
        I remember vividly sitting in meetings where traditional intelligence briefings were
        presented. Reports were often pages of words: who said what, who moved where, who was
        suspected of what. But as I listened, I found myself asking, can we see this on a map?
        Can we visualize the relationship between these events?
      </BodyParagraph>
      <BodyParagraph>
        The truth was stark, our intelligence was text heavy, fragmented, and disconnected from
        the geospatial dimension. Without maps, models, or location-based analysis, decision
        makers were left with abstractions rather than insights. Meanwhile, across the world,
        nations were transforming how they used intelligence. The United States, through its
        National Geospatial Intelligence Agency (NGA), had made GEOINT a cornerstone of both
        defense and humanitarian operations. Europe was building its Copernicus Program to monitor
        the earth. Even smaller nations were embedding geospatial systems into policing, border
        security, urban planning, and disaster response. Yet Nigeria, Africa's most populous
        country and largest economy, had no clear framework, no dedicated institution, and no
        consolidated strategy for GEOINT.
      </BodyParagraph>

      <SectionHeading id="sec-1-7" number="1.7" title="Why GEOINT for Nigeria?" />
      <BodyParagraph>
        Nigeria's destiny has always been continental and global. With over two hundred million
        citizens, vast landmass, and critical natural resources, it is a nation too important to
        be left without the tools of modern intelligence. Yet for decades, we had relied on
        fragmented mapping agencies, siloed military intelligence, and outdated information
        channels. The question that haunted me was simple: "How can Nigeria remain secure, stable,
        and prosperous in the 21st century without GEOINT?"
      </BodyParagraph>
      <BodyParagraph>
        I understood early that GEOINT is not just about spy satellites or classified defense
        systems. For Nigeria, it is about:
      </BodyParagraph>
      <BulletList
        items={[
          'National Security: Providing the armed forces and intelligence agencies with precision data for counter-insurgency, counterterrorism, and border security.',
          'Development Planning: Guiding urbanization, transportation, energy, and agriculture through accurate spatial data.',
          'Disaster Preparedness: Using mapping and real-time data to prevent floods, manage pandemics, and respond to natural disasters.',
          'Diplomacy and Influence: Enhancing Nigeria\'s credibility in the AU, ECOWAS, and UN by contributing GEOINT capabilities to peacekeeping and humanitarian missions.',
        ]}
      />
      <BodyParagraph>
        The realization struck me with urgency, without GEOINT, Nigeria is blind in an era where
        other nations were seeing the world in sharper detail than ever before.
      </BodyParagraph>

      <SectionHeading id="sec-1-8" number="1.8" title="The Personal Conviction" />
      <BodyParagraph>
        My call was not simply technical; it was also deeply patriotic. I understood that nations
        that mastered GEOINT are nations that protect their sovereignty, safeguard their citizens,
        and guide their development with precision. For Nigeria to rise, we cannot continue
        depending on outdated intelligence approaches. At the time, colleagues dismissed the idea
        as "too advanced" or "a luxury for rich nations." But I knew and argued consistently that
        Nigeria could not afford NOT to embrace GEOINT. For a nation battling asymmetric warfare,
        porous borders, oil theft, cyber threats, and environmental degradation, GEOINT was not
        optional, it is existential. The call, therefore, is not just about bringing a modern
        technology, it is about reshaping how Nigeria thinks about intelligence, decision-making,
        and governance.
      </BodyParagraph>

      <SectionHeading id="sec-1-9" number="1.9" title="Defining the Quest" />
      <BodyParagraph>
        When I accepted this call, I knew it would not be an easy road. I am trying to introduce
        a new doctrine into Nigeria's security and governance ecosystem. It would mean:
      </BodyParagraph>
      <BulletList
        items={[
          'Convincing policymakers who are often resistant to innovative ideas.',
          'Overcoming institutional silos where agencies guarded their data jealously.',
          'Building human capacity in a country where GEOINT training was almost non-existent.',
          'Securing international partnerships without allowing dependency or exploitation.',
        ]}
      />
      <BodyParagraph>
        It is, in every sense, a pioneer's journey to open the minds of leaders, institutions,
        and the public to the reality that the future of intelligence, and by extension national
        power, lay in GEOINT.
      </BodyParagraph>

      <SectionHeading id="sec-1-10" number="1.10" title="A Global Responsibility, A Nigerian Mission" />
      <BodyParagraph>
        I also realized early that this quest is bigger than myself. Nigeria, with its population,
        geography, and influence, could either become a continental leader in GEOINT or remain
        vulnerable, dependent, and perpetually reactive. To me, this is more than a professional
        mission, it is a national duty. Nigeria had answered global calls before, in peacekeeping,
        in diplomacy, in leading African initiatives, now, Nigeria must answer the call in GEOINT,
        and I had to be part of that answer.
      </BodyParagraph>

      <SectionHeading id="sec-1-11" number="1.11" title="Inspiration from Global Movements" />
      <BodyParagraph>
        The world had already embraced GEOINT as a cornerstone of national security and
        development. The United States had institutionalized it through the National Geospatial
        Intelligence Agency (NGA), while other advanced nations had built agencies, policies, and
        doctrines around it. My exposure to international frameworks, from the United Nations
        Committee of Experts on Global Geospatial Information Management (UN-GGIM), the annual
        Defence Geospatial Intelligence (DGI) conferences in London, to the United State
        Geospatial Intelligence Foundation (USGIF) annual GEOINT symposium and dialogues in the
        USA, Europe and Asia. These meets showed me that Nigeria was missing from the
        conversation. While other nations were integrating satellite data, AI, drones, and spatial
        analytics into their governance, Africa's largest economy remained an observer rather than
        a participant.
      </BodyParagraph>
      <BodyParagraph>
        I felt a moral and intellectual burden, Nigeria needed not only to participate, but to
        lead. If we fail to embed GEOINT into our national fabric, we risked perpetual
        vulnerability. But if we succeed, we could leapfrog development stages and emerge as a
        continental hub of intelligence driven transformation. And so, the vision was born to
        plant the seed of GEOINT in Nigeria, nurture it into an institution and elevate it into a
        national pillar for security, diplomacy, and development.
      </BodyParagraph>

      <SectionHeading id="sec-1-12" number="1.12" title="Global Recognition: Nigeria Steps onto the World Stage" />
      <BodyParagraph>
        <Gifon />'s establishment immediately positioned Nigeria differently:
      </BodyParagraph>
      <BulletList
        items={[
          'For the first time, as an observer GIFON could participate meaningfully in UN-GGIM discussions, not just as a passive attendee but as a knowledge contributor.',
          'African partners began to look to Nigeria as a leader in the emerging GEOINT sector.',
          'The global GEOINT community once dominated by Western powers would acknowledge an African voice, backed by a national institution.',
        ]}
      />

      <SectionHeading id="sec-1-13" number="1.13" title="The Personal Legacy: One Man's Determination" />
      <BodyParagraph>
        Behind the conferences, frameworks, and institutional charters lies a deeply personal
        story:
      </BodyParagraph>
      <BulletList
        items={[
          'A man who spent three decades insisting that Nigeria deserved a seat in the global geospatial conversation.',
          'A scholar who bridged academia, industry, and policy with relentless advocacy.',
          'A mentor who raised a generation of analysts, officers, and thinkers who now form the backbone of Nigeria\'s GEOINT capacity.',
        ]}
      />
      <BodyParagraph>
        Dr. Usman's journey is a testament to how one individual's unyielding belief can reshape
        a nation's trajectory.
      </BodyParagraph>
    </section>
  );
}
