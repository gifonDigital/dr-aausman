import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Award, Users, Mic, BookOpen, Briefcase } from "lucide-react";

const awards = [
  { year: "1998", title: "United Nations Young Entrepreneur Award", desc: "6th World Summit of Young Entrepreneurs, Lyon, France" },
  { year: "2002", title: "Best Environmental Engineering Consulting Firm", desc: "Africa Regional Centre for Marketing, Research & Development" },
  { year: "2002", title: "Best Environmental Company of the Year", desc: "West Africa Marketing Awards" },
  { year: "2002", title: "Corporate Achievers Gold Award", desc: "West Africa Marketing Awards" },
  { year: "2002", title: "International Award for Courage, Patriotism & Service", desc: "West Africa Marketing Awards" },
  { year: "2003", title: "50 Outstanding CEOs in Nigeria", desc: "Tell Magazine" },
  { year: "2003", title: "Leading Scientists of the World", desc: "Environmental Engineering, Mapping and Scientific Research" },
  { year: "2003", title: "GEOSON Award — AGA/Conference Success", desc: "National Body of GEOSON" },
  { year: "2003", title: "Africa Environmental Leader of the Year", desc: "Prime International Achievers Award" },
  { year: "2003", title: "Best Environmental Engineering Company in Nigeria", desc: "PSR Distinguished Leadership Awards" },
  { year: "2003", title: "Award for Loyalty and Patriotism to Nigeria", desc: "FRANOLY Public Relations Consultants" },
  { year: "2003", title: "Africa International Achievers Merit Award for Excellence", desc: "NICON Hilton, Abuja" },
  { year: "2003", title: "Award for Service to Humanity", desc: "Africa International News Magazine" },
  { year: "1999", title: "Leading Environmental Consultants in Nigeria", desc: "University of Agriculture, Abeokuta" },
  { year: "2007", title: "GEOSON Award — FCT Chapter Sustenance", desc: "FCT Chapter of GEOSON" },
  { year: "2008", title: "GEOSON Award — Enugu Chapter Establishment", desc: "Enugu State Chapter of GEOSON" },
  { year: "2008", title: "Houses for Africa Award for Excellence", desc: "Jonah Capital, South Africa" },
  { year: "2018", title: "Fellow, Geoinformation Society of Nigeria", desc: "GEOSON" },
];

const memberships = [
  "Founder and Member — Geospatial Intelligence Foundation of Nigeria (GIFON)",
  "Convener and Technical Advisor — Defence Geospatial Intelligence Symposium-Nigeria",
  "Member — United States Geospatial Intelligence Foundation (USGIF)",
  "Member — Open Geospatial Consortium (OGC)",
  "Member — Urban and Regional Information Systems Association (URISA)",
  "Member — Association of American Geographers",
  "1st Vice President — Geoinformation Society of Nigeria (GEOSON), 2003–2017",
  "Country Representative — Environmental Information Systems, Africa (EIS-AFRICA), since 2007",
  "Country Representative — Africa GIS",
  "Former Country Representative — International Society for Photogrammetry and Remote Sensing (ISPRS)",
  "Member — Geospatial Data Infrastructure International",
  "Member — ECOWAS Geospatial Policy Drafting Committee (2013–2014)",
  "Former Speaker/Resource Person — Defence Geospatial Intelligence (DGI London)",
  "Former Resource Person — United Nations Economic Commission for Africa (UNECA)",
  "Faculty/Advisor — Centre for Advanced Spatial Technologies & Mapping (CAST-MP) Nigeria",
  "Faculty/Advisor — TIGER Centre for the advancement of GEOINT tradecraft in Nigeria",
];

const conferences = [
  { year: "2024", title: "GEOINT Support to Nigerian Defence, Intelligence and Security Agencies", venue: "MAXAR-RESLARC Workshop, Transcorp Hilton Hotel, Abuja" },
  { year: "2023", title: "Paper at GEOSON Annual General Assembly", venue: "Jos, Plateau State" },
  { year: "2014", title: "Locational Analysis in Counter Terrorism — A Case of Nigeria", venue: "DGI London, Queen Elizabeth II International Conference Centre, Westminster" },
  { year: "2013", title: "Geospatial Intelligence (GEOINT)", venue: "DGI London" },
  { year: "2010", title: "Urban Renewal: A Fundamental Development Tool Neglected in Developing Countries", venue: "FIG Conference, Australia" },
  { year: "1992", title: "Remote Sensing and GIS in Assessing Environmental Problems in Oil Producing Deltas", venue: "International Symposium on Geology of Deltas, Port Harcourt" },
  { year: "1992", title: "EIA and the Nigeria Petroleum Industry — The Place of Remote Sensing", venue: "7th Biannual International Seminar on the Nigeria Petroleum Industry, Lagos" },
  { year: "1991", title: "Environmental Sensitivity Index Mapping as Input to Nigeria Oil Spill Contingency Plan", venue: "International Symposium on Oil Spill Contingency Plan, ASCON Badagry" },
  { year: "1991", title: "Man, and the Environment", venue: "Rotary Night, Ikoyi Rotary Club, Lagos" },
  { year: "1990", title: "Socio-Cultural and Geographical Factors in Voting Decision", venue: "33rd Conference, Nigerian Geographical Association, OAU Ile-Ife" },
  { year: "1990", title: "Planning for Election from the Air", venue: "33rd Conference, Nigerian Geographical Association, OAU Ile-Ife" },
  { year: "1989", title: "Comparative Analysis of Aerial Photographs, LANDSAT and SPOT Imagery for Agriculture", venue: "2nd Ford Foundation Workshop, Bayero University, Kano" },
  { year: "1989", title: "Property and Property Value Change in Sabon Gari Area", venue: "32nd Conference, Nigerian Geographical Association, Ekpoma" },
  { year: "1989", title: "Dams — Maintenance in Savanna: Kano Experience", venue: "Environmental Protection Seminar, CSC Kaduna Polytechnic" },
  { year: "1987", title: "Remote Sensing in Nigeria: Problems and Prospects for Survey Companies", venue: "Bayero University Kano / Aston University, Birmingham, UK" },
  { year: "1985", title: "Problems of Remote Sensing in Developing Countries — A Study of Nigeria", venue: "Bayero University, Kano" },
  { year: "1985", title: "Land Fragmentation: A Fundamental Rural Spatial Problem", venue: "Bayero University, Kano" },
];

const professionalRecord = [
  {
    company: "Kenting Earth Sciences, Ottawa-Canada (Kenting Africa Resource Services Limited)",
    period: "1978–1982",
    roles: ["Basic Aerial Mapping & Navigation", "Cartographer", "Land Surveyor", "Photogrammetry and Field Survey Editor", "Field Survey Editor & Project Leader"],
  },
  {
    company: "ALBA Nigeria Limited (Environmental and Safety Services)",
    period: "1991–1993",
    roles: ["Operations Coordinator", "International Oil Spill Clean Up and Remediation Coordinator — Clean Nigeria Associates (CNA)", "Oil Producers Trade Sector (OPTS), CNA Lagos HQ Representative"],
  },
];

const Credentials = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 geo-grid opacity-10" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-primary tracking-[0.2em] uppercase text-sm font-body mb-3">
            Credentials
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4">
            Awards & <span className="text-gradient-gold">Recognition</span>
          </motion.h1>
        </div>
      </section>

      {/* Professional Record */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <Briefcase className="w-6 h-6 text-primary" />
              <p className="text-primary tracking-[0.15em] uppercase text-sm font-body">Career</p>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Professional <span className="text-gradient-gold">Record</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
            {professionalRecord.map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-card border border-border rounded-lg p-6">
                <span className="text-primary font-display text-sm font-semibold">{r.period}</span>
                <h3 className="font-display text-lg font-bold text-foreground mt-1 mb-3">{r.company}</h3>
                <ul className="space-y-2">
                  {r.roles.map((role, j) => (
                    <li key={j} className="text-muted-foreground font-body text-sm flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      {role}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <Award className="w-6 h-6 text-primary" />
              <p className="text-primary tracking-[0.15em] uppercase text-sm font-body">Recognition</p>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Awards & <span className="text-gradient-gold">Honours</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl">
            {awards.map((a, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 6) * 0.05 }} className="bg-card border border-border rounded-lg p-5 hover:border-primary/40 transition-colors">
                <span className="text-primary font-display text-xs font-semibold">{a.year}</span>
                <h3 className="font-display text-sm font-bold text-foreground mt-1 mb-1">{a.title}</h3>
                <p className="text-muted-foreground font-body text-xs">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Memberships */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-6 h-6 text-primary" />
              <p className="text-primary tracking-[0.15em] uppercase text-sm font-body">Affiliations</p>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Professional <span className="text-gradient-gold">Memberships</span>
            </h2>
          </motion.div>

          <div className="max-w-4xl">
            <ul className="grid md:grid-cols-2 gap-3">
              {memberships.map((m, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: (i % 8) * 0.04 }} className="text-muted-foreground font-body text-sm flex items-start gap-2 bg-card border border-border rounded-lg px-4 py-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                  {m}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Conferences */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <Mic className="w-6 h-6 text-primary" />
              <p className="text-primary tracking-[0.15em] uppercase text-sm font-body">Participation & Speaking</p>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Conferences & <span className="text-gradient-gold">Presentations</span>
            </h2>
          </motion.div>

          <div className="max-w-5xl space-y-3">
            {conferences.map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 8) * 0.04 }} className="bg-card border border-border rounded-lg px-5 py-4 hover:border-primary/40 transition-colors flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6">
                <span className="text-primary font-display text-sm font-semibold shrink-0 w-12">{c.year}</span>
                <div>
                  <h3 className="font-display text-sm font-bold text-foreground">{c.title}</h3>
                  <p className="text-muted-foreground font-body text-xs mt-0.5">{c.venue}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Publications - summary */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <BookOpen className="w-6 h-6 text-primary" />
              <p className="text-primary tracking-[0.15em] uppercase text-sm font-body">Publications</p>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Technical Reports & <span className="text-gradient-gold">Publications</span>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-3xl">
              Author, contributor, and editor-in-chief of over 58 technical reports, training manuals, and publications spanning geospatial intelligence, environmental impact assessment, and geophysical surveys.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl">
            {[
              { title: "GPS Application Training Manuals", desc: "Two-volume handbook on Global Positioning Systems (2014)", cat: "Training Manual" },
              { title: "GEOINT Training Manuals", desc: "Three-volume handbook on Geospatial Intelligence and Critical Infrastructure Protection (2012)", cat: "Training Manual" },
              { title: "Nigeria-Cameroun Border Survey Report", desc: "Final Technical Report on Baseline Survey of Border Communities (2014)", cat: "Government Report" },
              { title: "Nigeria-Benin Border Survey Report", desc: "Final Technical Report on Baseline Survey of Border Communities (2014)", cat: "Government Report" },
              { title: "KOLMANI & NASARA Exploratory Well EIAs", desc: "Environmental Impact Assessments for SNEPCO/Chevron exploratory wells, Bauchi State (1998)", cat: "EIA Report" },
              { title: "Abuja Technology Village Reports", desc: "Geophysical Survey, Geotechnical Investigation, and EIA (2008)", cat: "Technical Report" },
              { title: "AUST Comprehensive Survey Reports", desc: "Five reports covering Geotechnical, EIA, Water Course, Geophysical Survey, and Borehole Drilling (2008–2011)", cat: "Technical Report" },
              { title: "River Park Housing Site Reports", desc: "Seven comprehensive reports for 741-hectare site: EIA, Geotechnical, RAP, EMP, and more (2011)", cat: "Technical Report" },
              { title: "Chevron Environmental Evaluation Studies", desc: "Nine EES reports covering Delta, Parabe, Mina, Malu, Isan, Tapa and other fields (1997–2000)", cat: "EIA Report" },
              { title: "Fadama Ecosystem Survey Reports", desc: "16 state-level reports on Critical Fadama Ecosystems for the Federal Ministry of Environment (2004)", cat: "Government Report" },
              { title: "NNPC Pipeline & Railway EIA Reports", desc: "Major infrastructure EIA reports for pipeline projects and Lagos-Kano Railway (1992–2013)", cat: "EIA Report" },
              { title: "Ministry of Petroleum Resources Training Manual", desc: "Human Capacity Building handbook for Ministry HQ staff (2015)", cat: "Training Manual" },
            ].map((pub, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 6) * 0.05 }} className="bg-card border border-border rounded-lg p-5 hover:border-primary/40 transition-colors">
                <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary">{pub.cat}</span>
                <h3 className="font-display text-sm font-bold text-foreground mt-2 mb-1">{pub.title}</h3>
                <p className="text-muted-foreground font-body text-xs">{pub.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Credentials;
