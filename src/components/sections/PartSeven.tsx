import { PartHeader, SectionHeading, BodyParagraph, BulletList, LabeledItem, Gifon } from '../ui/DocElements';

export default function PartSeven() {
  return (
    <section>
      <PartHeader
        id="part-seven"
        partNumber="Part VII"
        title="The Future and Your Legacy"
      />

      <SectionHeading id="sec-7-1" number="7.1" title="Institutionalizing GEOINT in Nigeria" />
      <BodyParagraph>
        For GEOINT to survive beyond advocacy and pilot programs, it had to be institutionalized.
        My vision was never about a single individual or organization; it was about embedding
        GEOINT into the DNA of Nigeria's governance and security. This means:
      </BodyParagraph>
      <LabeledItem label="a) Policy Integration">
        GEOINT must be written into Nigeria's national security strategy, development plans, and
        legislative frameworks.
      </LabeledItem>
      <LabeledItem label="b) Permanent Structures">
        Establishing a National GEOINT Agency or Directorate with a clear mandate, budget, and
        interagency authority.
      </LabeledItem>
      <LabeledItem label="c) Education and Training">
        GEOINT curricula in universities, defense academies, and civil service institutions to
        ensure continuous skill development.
      </LabeledItem>
      <LabeledItem label="d) National Data Sovereignty">
        Protecting Nigeria's geospatial data from external dependence, ensuring that critical
        national information remained in Nigerian hands.
      </LabeledItem>
      <LabeledItem label="e) Public-Private Collaboration">
        Leveraging Nigeria's private sector, tech innovators, and startups to develop indigenous
        solutions for GEOINT challenges.
      </LabeledItem>
      <BodyParagraph>
        By embedding GEOINT into systems and structures, Nigeria would never again be blind in a
        world driven by data.
      </BodyParagraph>

      <SectionHeading id="sec-7-2" number="7.2" title="Africa and the Global South" />
      <BodyParagraph>
        Nigeria's quest for GEOINT is not just about Nigeria. I envisioned it as a continental
        responsibility. With its size, population, and influence, Nigeria is uniquely positioned
        to become Africa's GEOINT hub.
      </BodyParagraph>
      <BulletList
        items={[
          'Regional Leadership: Training and supporting ECOWAS states to adopt GEOINT, creating a cooperative regional intelligence framework.',
          'African Union: Contributing geospatial intelligence to AU peace and security missions, climate monitoring, and infrastructure planning.',
          'Global South Collaboration: Partnering with countries in Asia and Latin America facing similar developmental and security challenges, sharing knowledge and solutions.',
        ]}
      />
      <BodyParagraph>
        In this vision, Nigeria's rise in GEOINT would lift Africa's collective capacity, shifting
        the continent from dependency to innovation.
      </BodyParagraph>
    </section>
  );
}
