import {
  PartHeader,
  SectionHeading,
  BodyParagraph,
  BulletList,
  SubHeading,
} from '../ui/DocElements';

export default function PartFour() {
  return (
    <section>
      <PartHeader
        id="part-four"
        partNumber="Part IV"
        title="The Struggles and Breakthroughs"
      />

      <SectionHeading id="sec-4-1" number="4.1" title="Challenges Encountered" />
      <BodyParagraph>
        No great vision advances without resistance. As I pushed GEOINT into Nigeria's
        consciousness, I quickly discovered that the obstacles were as formidable as the
        opportunities.
      </BodyParagraph>

      <SubHeading>a) Bureaucratic Inertia</SubHeading>
      <BodyParagraph>
        Government institutions, long accustomed to working in silos, were reluctant to embrace
        a unifying geospatial framework. Ministries and agencies guarded their turf jealously,
        often preferring duplication to integration. My proposals were sometimes met with polite
        nods, but little follow through.
      </BodyParagraph>

      <SubHeading>b) Limited Awareness</SubHeading>
      <BodyParagraph>
        Among policymakers, GEOINT was an unfamiliar language. To some, it sounded like science
        fiction. Explaining that it was not merely about satellites, but about integrating
        geospatial data into national planning, was a battle of patience and persistence.
      </BodyParagraph>

      <SubHeading>c) Funding Constraints</SubHeading>
      <BodyParagraph>
        GEOINT requires investment in data infrastructure, training, and technology. Yet in a
        country grappling with pressing needs, convincing funders and government officials to
        prioritize it was no small task. Resources are scarce, and priorities often shifted with
        politics.
      </BodyParagraph>

      <SubHeading>d) Institutional Rivalries</SubHeading>
      <BodyParagraph>
        The intelligence and security sectors are notorious for competition. Some actors perceived
        GEOINT not as a unifying framework, but as a threat to their existing authority. I had to
        navigate egos, mistrust, and power struggles carefully, without compromising the vision.
      </BodyParagraph>

      <SubHeading>e) The Intellectual Challenge</SubHeading>
      <BodyParagraph>
        The most profound obstacle was psychological: persuading people to think differently.
        Nigeria had long been reactive, responding to crises after they exploded. GEOINT demanded
        an initiative taking mindset of predicting, anticipating, and preventing crises.
        Convincing a system wired for reaction to embrace anticipation was no small feat.
      </BodyParagraph>

      <SectionHeading id="sec-4-2" number="4.2" title="Breakthrough Moments" />
      <BodyParagraph>
        Despite the hurdles, there were moments when the clouds parted, and the vision gained
        momentum.
      </BodyParagraph>

      <SubHeading>a) Recognition by Government Circles</SubHeading>
      <BodyParagraph>
        Through persistence, I began to see GEOINT appear in conversations among senior
        officials. Invitations to security roundtables and policy meetings signalled that the idea
        was taking root. Each recognition was a victory, however small, against the tide of
        indifference.
      </BodyParagraph>

      <SubHeading>b) Academic and Research Partnerships</SubHeading>
      <BodyParagraph>
        Universities and research institutions began to open their doors. Young scholars, eager
        to contribute to something new, found in GEOINT a fertile field. Training workshops and
        seminars multiplied, building a pool of early adopters who would carry the movement
        forward.
      </BodyParagraph>

      <SubHeading>c) International Acknowledgment</SubHeading>
      <BodyParagraph>
        The most affirming breakthroughs came from outside Nigeria. At global gatherings, when
        GIFON was mentioned or Nigeria was acknowledged as part of GEOINT dialogue, it confirmed
        that we were no longer invisible. International partners began to look to us for
        collaboration.
      </BodyParagraph>

      <SubHeading>d) Pilot Programs and Proof of Concept</SubHeading>
      <BodyParagraph>
        Small but significant projects — mapping exercises, early-warning prototypes, and training
        modules — demonstrated that GEOINT was not abstract theory, but practical reality. These
        proofs of concept silenced doubters and gave credibility to the cause.
      </BodyParagraph>

      <SectionHeading id="sec-4-3" number="4.3" title="The Human Capital Battle" />
      <BodyParagraph>
        A vision without people is a dream unfulfilled. I knew that to sustain GEOINT in Nigeria,
        we needed more than policy and institutions; we needed people, skilled, enthusiastic, and
        visionary. I began to focus intensely on human capital development:
      </BodyParagraph>
      <BulletList
        items={[
          'Mentoring the Next Generation: Young Nigerians were introduced to GEOINT through lectures, internships, and workshops. A growing number have found in it, not just a career path, but a sense of national mission.',
          'Building Networks: Communities of practice has begun to emerge — geographers, defense analysts, software engineers, environmental scientists are all converging around the GEOINT idea.',
          'Creating Ownership: By making young Nigerians stakeholders in the vision, GEOINT will cease to be "my idea" and became "our mission."',
        ]}
      />
      <BodyParagraph>
        I came to understand that the most powerful satellite or software is meaningless without
        the human mind trained to use it. Nigeria's greatest GEOINT asset was not in the skies or
        in data centers, but in the minds of its people.
      </BodyParagraph>
    </section>
  );
}
