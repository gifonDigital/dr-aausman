import { PartHeader, SectionHeading, BodyParagraph, BulletList, LabeledItem } from '../ui/DocElements';

export default function PartSix() {
  return (
    <section>
      <PartHeader
        id="part-six"
        partNumber="Part VI"
        title="GEOINT as a Driver of National Transformation"
      />

      <SectionHeading id="sec-6-0" number="6.0" title="Defense and National Security" />
      <BodyParagraph>
        At the core of GEOINT's value lies its ability to safeguard the state. Nigeria's security
        challenges are diverse, but each one can be transformed through geospatial intelligence.
      </BodyParagraph>

      <SectionHeading id="sec-6-1" number="6.1" title="Counterterrorism and Counterinsurgency" />
      <BodyParagraph>
        The fight against Insurgency and other insurgent groups revealed how costly it is to
        operate without accurate, real-time geospatial awareness. Troops moved into unfamiliar
        terrain blind, while insurgents exploited forests, rivers, and villages to their
        advantage. With GEOINT, every movement could be mapped, every terrain analysed, and every
        operation guided with precision.
      </BodyParagraph>
      <BulletList
        items={[
          'UAV imagery could identify insurgent hideouts in Sambisa Forest.',
          'Heat maps could track migration patterns of displaced populations.',
          'Predictive analytics could forecast insurgent routes before attacks happened.',
        ]}
      />

      <SectionHeading id="sec-6-2" number="6.2" title="Border Management" />
      <BodyParagraph>
        Nigeria's porous borders had long been exploited by smugglers, traffickers, and foreign
        fighters. GEOINT provided tools to monitor border zones in near real-time, linking
        satellite imagery with patrol routes, and integrating biometric checkpoints into spatial
        databases.
      </BodyParagraph>

      <SectionHeading id="sec-6-3" number="6.3" title="Maritime Domain Awareness" />
      <BodyParagraph>
        The Gulf of Guinea, critical for Nigeria's oil exports and global trade, suffered rampant
        piracy. GEOINT offered the ability to track vessel movements, detect unusual patterns, and
        coordinate naval responses with precision.
      </BodyParagraph>
      <BodyParagraph>
        In all these cases, GEOINT is not a replacement for traditional military strength, but a
        force multiplier, ensuring that every bullet, every patrol, and every operation is guided
        by intelligence, not guesswork.
      </BodyParagraph>

      <SectionHeading id="sec-6-4" number="6.4" title="Diplomacy and Global Standing" />
      <BodyParagraph>
        Security is only part of the story. For Nigeria, GEOINT can become a tool of diplomatic
        influence and global credibility.
      </BodyParagraph>
      <LabeledItem label="a) African Union & ECOWAS">
        Nigeria, as West Africa's leader, needed to offer more than troops to regional crises. By
        contributing geospatial analysis to ECOWAS peace missions, Nigeria would lead with
        intelligence, not just workforce.
      </LabeledItem>
      <LabeledItem label="b) United Nations">
        During UN peacekeeping operations, countries with GEOINT capacity often set the agenda.
        By bringing GEOINT to UN missions, Nigeria would elevate its voice at the Security Council
        and beyond.
      </LabeledItem>
      <LabeledItem label="c) Soft Power">
        Offering geospatial insights on climate change, humanitarian crises, or disaster response
        positioned Nigeria as a responsible global actor, shifting its image from a nation of
        problems to a nation of solutions.
      </LabeledItem>
      <BodyParagraph>
        I often argued that GEOINT is as much about diplomacy as it is about defence, it is a
        part of Nigeria's ticket to the global table of GEOINT knowledge driven nations.
      </BodyParagraph>

      <SectionHeading id="sec-6-5" number="6.5" title="Developmental Leapfrogging" />
      <BodyParagraph>
        The most profound promise of GEOINT lay in its power to drive Nigeria's development
        agenda.
      </BodyParagraph>

      <LabeledItem label="a) Agriculture and Food Security">
        GEOINT enabled precision agriculture, using satellite imagery and drones to monitor soil
        moisture, crop health, and seasonal patterns. With this, Nigeria could feed itself, reduce
        imports, and stabilize rural economies.
      </LabeledItem>
      <LabeledItem label="b) Urban Planning and Smart Cities">
        Cities like Lagos and Abuja were growing chaotically. GEOINT offered the chance to plan
        smarter, mapping transportation flows, infrastructure gaps, and housing needs before chaos
        became unmanageable.
      </LabeledItem>
      <LabeledItem label="c) Disaster Preparedness and Environmental Management">
        Floods in Lokoja, desertification in the north, and oil spills in the Niger Delta
        highlighted Nigeria's environmental vulnerabilities. GEOINT-based early warning systems
        could save lives, protect assets, and reduce recovery costs.
      </LabeledItem>
      <LabeledItem label="d) Energy and Infrastructure">
        Nigeria's electricity grid, pipelines, and transportation networks could be monitored and
        secured with geospatial tools, reducing sabotage and inefficiency.
      </LabeledItem>
      <LabeledItem label="e) Public Health">
        From Ebola to COVID-19, Nigeria struggled to track and respond to epidemics. GEOINT
        enabled spatial mapping of outbreaks, distribution of medical supplies, and assessment of
        healthcare access.
      </LabeledItem>
      <BodyParagraph>
        In each of these areas, GEOINT has been the missing link, the invisible architecture that
        could transform policy into progress.
      </BodyParagraph>
    </section>
  );
}
