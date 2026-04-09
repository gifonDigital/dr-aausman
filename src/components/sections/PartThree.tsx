import { PartHeader, SectionHeading, BodyParagraph, BulletList, Gifon } from '../ui/DocElements';

export default function PartThree() {
  return (
    <section>
      <PartHeader
        id="part-three"
        partNumber="Part III"
        title="Building the Foundation"
      />

      <SectionHeading id="sec-3-1" number="3.1" title="The Birth of the Vision: From Concept to Advocacy" />
      <BodyParagraph>
        Every transformative idea begins as a whisper, a conviction that the world can be
        different. For me, the idea of embedding Geospatial Intelligence (GEOINT) into Nigeria's
        national fabric began not in a government office or military briefing room, but in quiet
        moments of reflection. I had seen how nations abroad were harnessing geospatial power to
        anticipate crises, protect citizens, and drive development. I knew, with absolute clarity,
        that Nigeria could not afford to be left behind.
      </BodyParagraph>
      <BodyParagraph>
        The challenge was enormous: GEOINT was unknown in Nigeria. Few policymakers understood
        it. Fewer still could articulate its value. Introducing it meant starting with awareness
        and advocacy. I began crafting papers, delivering lectures, and speaking wherever an
        audience could be found — universities, military, conferences, and informal policy
        roundtables. In those early years, I encountered scepticism. Some thought GEOINT was
        "too advanced" for Nigeria. Others dismissed it as a foreign concept irrelevant to African
        realities. But I pressed on, guided by the conviction that once decision makers grasped
        its potential, the tide would turn.
      </BodyParagraph>

      <SectionHeading id="sec-3-2" number="3.2" title="Laying Institutional Roots" />
      <BodyParagraph>
        I quickly realized that advocacy without structure would fade into noise. Nigeria needed a
        homegrown institution that would carry the GEOINT torch, an organization that could blend
        research, training, advocacy, and international collaboration. Out of this conviction was
        born the Geospatial Intelligence Foundation of Nigeria (<Gifon />).
      </BodyParagraph>
      <BodyParagraph>
        <Gifon /> is not just another NGO; it is a movement. Its objectives are clear:
      </BodyParagraph>
      <BulletList
        items={[
          'To introduce, define, and institutionalize GEOINT in Nigeria.',
          'To build human capital through training, research, and mentorship.',
          'To integrate defense, security, and development within one geospatial framework.',
          'To position Nigeria within the global GEOINT and geospatial governance community.',
        ]}
      />
      <BodyParagraph>
        The founding was both an act of courage and necessity. With limited resources, I brought
        together like-minded professionals, young researchers, and visionaries who shared the
        dream. Our slogan, "Mapping the Future. Empowering the Nation," captured both the spirit
        and the mission.
      </BodyParagraph>

      <SectionHeading id="sec-3-3" number="3.3" title="International Positioning" />
      <BodyParagraph>
        Even as we built locally, I knew Nigeria could not afford isolation. GEOINT was global by
        nature. Data satellites orbited across borders, and international standards governed their
        use. If Nigeria were to thrive, we had to plug into global conversations. My first steps
        were to connect with platforms such as the United Nations Committee of Experts on Global
        Geospatial Information Management (UN-GGIM). I have commenced advocating not just for
        participation but for leadership. Slowly, doors opened: invitations to meetings,
        recognition from peers, and opportunities to articulate Nigeria's potential role.
      </BodyParagraph>
      <BodyParagraph>
        <Gifon /> has become Nigeria's unofficial voice in GEOINT circles, bridging the gap
        between our national realities and international best practices. Through publications,
        partnerships, and conferences, we will position Nigeria not as a passive recipient of
        global standards but as a potential leader in the African GEOINT space.
      </BodyParagraph>
    </section>
  );
}
