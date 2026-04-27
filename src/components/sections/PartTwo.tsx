import { PartHeader, SectionHeading, BodyParagraph, LabeledItem } from '../ui/DocElements';

export default function PartTwo() {
  return (
    <section>
      <PartHeader
        id="part-two"
        partNumber="Part II"
        title="Nigeria's Strategic Context"
      />

      <SectionHeading id="sec-2-1" number="2.1" title="The National Security Landscape" />
      <BodyParagraph>
        Nigeria's geography is both a blessing and a burden. Stretching from the Sahel to the
        Atlantic, bordered by six nations, and endowed with vast resources, Nigeria is
        strategically located. Yet this geography has also exposed the nation to complex threats:
      </BodyParagraph>
      <LabeledItem label="a) Terrorism and Insurgency">
        The rise of Insurgency in the northeast, splinter factions, and the spread of extremist
        networks posed existential threats to national unity.
      </LabeledItem>
      <LabeledItem label="b) Banditry and Organized Crime">
        In the northwest and northcentral regions, armed bandit groups exploited ungoverned
        spaces, leaving communities vulnerable.
      </LabeledItem>
      <LabeledItem label="c) Piracy and Maritime Insecurity">
        The Gulf of Guinea emerged as one of the world's most dangerous waters, with piracy
        undermining trade and energy security.
      </LabeledItem>
      <LabeledItem label="d) Border Control Challenges">
        With porous frontiers stretching over 4,000 kilometres, Nigeria struggled to monitor
        cross-border smuggling, trafficking, and infiltration.
      </LabeledItem>
      <LabeledItem label="e) Cyber and Hybrid Threats">
        Increasingly, adversaries combined physical violence with digital warfare, testing
        Nigeria's weak preparedness.
      </LabeledItem>
      <BodyParagraph>
        In this environment, traditional military tactics — boots on the ground, reactive
        policing, and ad hoc intelligence — proved insufficient. What was missing was the
        geospatial dimension: the ability to see, map, and predict threats in real-time,
        integrating terrain, movement, and data into operational strategy.
      </BodyParagraph>

      <SectionHeading id="sec-2-2" number="2.2" title="The Developmental Dimension" />
      <BodyParagraph>
        Nigeria's challenges were not limited to security. The struggle for development exposed
        equally urgent needs for geospatial intelligence:
      </BodyParagraph>
      <LabeledItem label="a) Urbanization">
        Cities like Lagos, Abuja, Kano, and Port Harcourt were expanding rapidly without
        effective spatial planning. Informal settlements, traffic chaos, and infrastructure
        breakdowns worsened by the year.
      </LabeledItem>
      <LabeledItem label="b) Agriculture and Food Security">
        With over 70% of Nigerians relying on agriculture, the absence of spatial data limited
        productivity, crop monitoring, and climate adaptation.
      </LabeledItem>
      <LabeledItem label="c) Energy Infrastructure">
        Pipelines, power grids, and refineries suffered constant sabotage and inefficiency. GEOINT
        could have provided monitoring and predictive maintenance.
      </LabeledItem>
      <LabeledItem label="d) Climate Change and Environment">
        Desertification in the north, flooding in the south, and oil spills in the Niger Delta
        highlighted the urgent need for geospatial monitoring.
      </LabeledItem>
      <LabeledItem label="e) Health and Disaster Response">
        During epidemics like Ebola and COVID-19, Nigeria struggled to track spread patterns
        spatially, a weakness that GEOINT could directly address.
      </LabeledItem>
      <BodyParagraph>
        This development, I realized, was itself a national security issue. A nation that could
        not plan its cities, protect its environment, or feed its people was a nation perpetually
        vulnerable. GEOINT is not only about defense; it is about survival and sustainable growth.
      </BodyParagraph>

      <SectionHeading id="sec-2-3" number="2.3" title="The Intelligence Gap" />
      <BodyParagraph>
        The most sobering realization came when I examined Nigeria's intelligence architecture.
        Multiple agencies, military, the police, and civil mapping agencies were all working in
        isolation. There was no unifying framework, no interoperable data system, and no culture
        of sharing. The consequences were clear:
      </BodyParagraph>
      <LabeledItem label="a) Fragmented Data">
        Maps were outdated, incomplete, or held in silos.
      </LabeledItem>
      <LabeledItem label="b) Slow Decision-Making">
        Without geospatial analytics, responses to crises were delayed and often misdirected.
      </LabeledItem>
      <LabeledItem label="c) Duplication of Efforts">
        Agencies wasted resources building parallel systems.
      </LabeledItem>
      <LabeledItem label="d) Blind Spots">
        Critical areas — border zones, maritime corridors, rural conflict areas — went unmapped
        and unmonitored.
      </LabeledItem>
      <BodyParagraph>
        This was the gap I sought to fill. I envisioned GEOINT as the bridge that could unify
        Nigeria's intelligence community, link security to development, and align national
        priorities with global best practices.
      </BodyParagraph>
    </section>
  );
}
