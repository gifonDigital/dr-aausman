import { PartHeader, SectionHeading, BodyParagraph, BulletList, LabeledItem } from '../ui/DocElements';

export default function PartFive() {
  return (
    <section>
      <PartHeader
        id="part-five"
        partNumber="Part V"
        title="The Architecture of GEOINT Nigeria"
      />

      <SectionHeading id="sec-5-1" number="5.1" title="The National GEOINT Framework" />
      <BodyParagraph>
        Every enduring idea must be translated into a structure, a framework that outlives
        individuals and moments. For Nigeria, my task is to define a National GEOINT Framework
        that could:
      </BodyParagraph>
      <LabeledItem label="a) Unify Intelligence Efforts">
        Break down the silos between the armed forces, police, and civil mapping institutions etc.
      </LabeledItem>
      <LabeledItem label="b) Standardize Data">
        Ensure that mapping, imagery, and geospatial data followed common standards, accessible
        across agencies.
      </LabeledItem>
      <LabeledItem label="c) Drive Policy">
        Influence government decisions with geospatial evidence, not guesswork.
      </LabeledItem>
      <LabeledItem label="d) Institutionalize GEOINT">
        Anchor geospatial intelligence within laws, doctrines, and national strategies, making it
        a permanent part of Nigeria's governance fabric.
      </LabeledItem>
      <BodyParagraph>
        At its heart, the framework is about integration. GEOINT is not another agency or
        bureaucracy; it is the glue connecting security, diplomacy, development, and innovation.
      </BodyParagraph>

      <SectionHeading id="sec-5-2" number="5.2" title="Building Infrastructure for GEOINT" />
      <BodyParagraph>
        For GEOINT to thrive, Nigeria needed more than vision; it needs infrastructure. I have
        been advocating for a layered architecture that include:
      </BodyParagraph>
      <LabeledItem label="a) National Geospatial Data Centers">
        Secure repositories where satellite imagery, mapping data, and analytics could be stored
        and shared.
      </LabeledItem>
      <LabeledItem label="b) Integration with Satellites">
        Leveraging Nigeria's satellites (like NigeriaSat-1 and subsequent space programs) for
        domestic intelligence and development.
      </LabeledItem>
      <LabeledItem label="c) Drone and UAV Systems">
        Affordable, flexible tools for real-time mapping of conflict zones, borders, and disaster
        sites.
      </LabeledItem>
      <LabeledItem label="d) Artificial Intelligence and Big Data Analytics">
        To move beyond static maps into predictive models, forecasting insurgent movements,
        monitoring floods, or anticipating urban growth.
      </LabeledItem>
      <LabeledItem label="e) Secure Networks">
        Ensuring data sovereignty and cybersecurity protection against external manipulation or
        espionage.
      </LabeledItem>
      <BodyParagraph>
        I often argued that investing in GEOINT infrastructure was not a luxury, but a form of
        national insurance. It prevents losses that would otherwise drain the economy, from oil
        pipeline sabotage to poorly planned cities.
      </BodyParagraph>

      <SectionHeading id="sec-5-3" number="5.3" title="Critical Infrastructure Protection" />
      <BodyParagraph>
        One of the strongest cases for GEOINT in Nigeria is its direct application to Critical
        Infrastructure Protection (CIP). Nigeria's economy and survival depend on thirteen (13)
        critical sectors, each vulnerable to threats. GEOINT offered a unifying solution:
      </BodyParagraph>
      <BulletList
        items={[
          'Defense & Security: Real-time mapping of insurgent zones, troop movement planning, and precision targeting.',
          'Energy: Monitoring pipelines, detecting sabotage, and managing power grids.',
          'ICT & Cyber: Mapping digital vulnerabilities and integrating cyber-physical threat assessments.',
          'Transportation: Securing airports, seaports, and road networks.',
          'Water Resources: Tracking dams, rivers, and flood risks.',
          'Food & Agriculture: Crop monitoring, food supply chain mapping, and early warning systems for famine.',
          'Health: Spatial tracking of disease outbreaks, health facility accessibility, and vaccination coverage.',
          'Finance: Monitoring infrastructure critical to banking and stock exchanges.',
          'Emergency Services: Real-time disaster response coordination.',
          'Manufacturing: Securing production hubs and industrial clusters.',
          'Chemical & Biological: Hazard mapping of sensitive facilities.',
          'Government Facilities: Protecting key government institutions and leadership centers.',
          'Public Safety: Monitoring urban crime trends and crowd control for events.',
        ]}
      />
      <BodyParagraph>
        By linking GEOINT to these sectors, I am able to demonstrate to leaders that this was not
        just "another idea" — it was a national necessity.
      </BodyParagraph>
    </section>
  );
}
