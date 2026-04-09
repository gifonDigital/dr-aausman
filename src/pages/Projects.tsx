import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Building2, Shield, MapPin, Droplets, Factory, Globe } from "lucide-react";

const geointCentres = [
  "Defence Intelligence Agency (DIA)",
  "Nigeria Army Intelligence Corps (NAIC)",
  "Nigerian Airforce (NAF)",
  "Defence Space Administration (DSA)",
  "Independent National Electoral Commission (INEC)",
];

const trainedAgencies = [
  "Office of The National Security Adviser (ONSA)",
  "Defence Head Quarters (DHQ)",
  "Nigerian Army (NA)",
  "Nigerian Army Intelligence Corps (NAIC)",
  "Nigerian Navy (NN)",
  "Nigerian Air Force (NAF)",
  "Defence Intelligence Agency (DIA)",
  "Nigeria Intelligence Agency (NIA)",
  "Department of State Security Services (DSS)",
  "Defence Space Administration (DSA)",
  "Nigerian Security and Civil Defence Corps (NSCDC)",
  "Nigerian Customs Service (NSC)",
  "Nigeria Police Force (NPF)",
  "Independent National Electoral Commission (INEC)",
];

const internationalExcursions = [
  "Office of The National Security Adviser (ONSA)",
  "Defence Head Quarters (DHQ)",
  "Nigerian Army (NA)",
  "Nigerian Army Intelligence Corps (NAIC)",
  "Nigerian Navy (NN)",
  "Nigerian Air Force (NAF)",
  "Defence Intelligence Agency (DIA)",
  "Nigeria Intelligence Agency (NIA)",
  "Department of State Security Services (DSS)",
  "Defence Space Administration (DSA)",
  "Nigerian National Petroleum Corporation (NNPC)",
  "Lagos State Government (LASG)",
  "Akwa Ibom State Government (AKWSG)",
  "Kano State Government (KNSG)",
];

const mappingProjects = [
  {
    title: "Kenting Africa Resource Services — National Mapping",
    period: "1978–1982",
    description: "Aerial Photo Interpretation, Cartographic Draughting, and Land Surveying across multiple Nigerian regions.",
    items: [
      "Township Mapping of Kano State",
      "Township Mapping of Greater Jos (Jos & Bukuru)",
      "Township Mapping of Bauchi, Gombe, Azare, Kari, Darazo",
      "Township Mapping of Katsina and Environs",
      "Township Mapping of Bonny Island & Opobo",
      "Township Mapping of Shagamu and Environs",
      "Township Mapping of Asaba, Ubulu Uku and Environs",
      "Topographic Mapping of the entire Federal Capital Territory and Abuja",
    ],
  },
  {
    title: "National Population Commission",
    period: "1990",
    description: "Map Production from interpretation of Aerial Photographs and Cartography in association with Professor Michael Mortimore and Professor Sebastian Patrick, Kano.",
  },
  {
    title: "Kano Closed Settled Zone — Satellite & Aerial Analysis",
    period: "1989–1990",
    description: "Cartographic Map Production and updating of existing Topographic and Township Maps using SPOT satellite imagery and sequential Aerial Photos, monitoring the effect of dam construction on fadama cultivation.",
  },
  {
    title: "FACU Agricultural Land Use Mapping",
    period: "1989–1990",
    description: "Aerial Photo Interpretation for land use maps studying the nature, rate and effective limits of intensification in the small holder farming system of the Kano Closed Settled Zone (KCSZ).",
  },
  {
    title: "Benue Trough Environmental Baseline Survey Maps",
    period: "1997",
    description: "Production of Topographic and Township Base Maps from LANDSAT and SPOT imagery for the Environmental Baseline Survey (39,000 sq km) at Chevron Overseas Facility, San Ramon, California, USA.",
  },
  {
    title: "Bitumen Belt of Southwest Nigeria Maps",
    period: "2002",
    description: "Production of Topographic and Township Base Maps from satellite imagery for the Baseline Survey of the Bitumen Belt at RESLARC Mapping facility in Lagos and Abuja.",
  },
];

interface ProjectItem {
  id: number;
  title: string;
  client: string;
  period: string;
  description: string;
  category: string;
}

const fieldProjects: ProjectItem[] = [
  { id: 1, title: "Bitumen Project Environmental Baseline Surveys", client: "Federal Ministry of Solid Minerals Development / BPIC", period: "2001–2003", description: "Environmental Baseline Surveys covering Lagos, Ogun, Ondo and Edo States.", category: "environment" },
  { id: 2, title: "Bitumen Project Geophysical Surveys", client: "Federal Ministry of Solid Minerals Development / BPIC", period: "2001–2003", description: "Geophysical Surveys covering Lagos, Ogun, Ondo and Edo States.", category: "geophysical" },
  { id: 3, title: "Bitumen Project Geotechnical Investigation", client: "Federal Ministry of Solid Minerals Development / BPIC", period: "2001–2003", description: "Geotechnical Investigation covering Lagos, Ogun, Ondo and Edo States.", category: "geophysical" },
  { id: 4, title: "Bitumen Project Socio-Economic Surveys", client: "Federal Ministry of Solid Minerals Development / BPIC", period: "2001–2003", description: "Socio-Economic and Human Landscape Surveys covering Lagos, Ogun, Ondo and Edo States.", category: "environment" },
  { id: 5, title: "Nigeria-Republic of Benin Border Mapping", client: "Office of the SGF, Federal Government of Nigeria", period: "2014", description: "Baseline Survey and Mapping of Nigeria-Republic of Benin Border Communities.", category: "mapping" },
  { id: 6, title: "Nigeria-Republic of Cameroun Border Mapping", client: "Office of the SGF, Federal Government of Nigeria", period: "2014", description: "Baseline Survey and Mapping of Nigeria-Republic of Cameroun Border Communities.", category: "mapping" },
  { id: 7, title: "GPS Training for WAAPP", client: "World Bank / West Africa Agricultural Productivity Programme", period: "2014", description: "Training on the Application of Global Positioning Systems (GPS) Nationwide.", category: "training" },
  { id: 8, title: "CAST-MP Centre Setup", client: "RESLARC", period: "2011–2012", description: "Technical Schema and setup of the Centre for Advanced Spatial Technologies & Mapping (CAST-MP), Asokoro District with world-class Geospatial Technologies.", category: "geoint" },
  { id: 9, title: "IAR&T Environmental Baseline Study", client: "Federal Ministry of Agriculture / World Bank / WAAPP", period: "2014", description: "Environmental Baseline Study and Social Management Plan for IAR&T Ibadan intervention areas of Oyo State.", category: "environment" },
  { id: 10, title: "Lagos-Kano & Port Harcourt-Jos Rail Lines EIA", client: "Infrastructure Concession and Regulatory Commission (ICRC)", period: "2012–2013", description: "Environmental Impact Assessment for the Rehabilitation of Lagos-Kano and Port Harcourt-Jos Rail Lines & Extensions.", category: "environment" },
  { id: 11, title: "Port Harcourt International Airport EIA", client: "Federal Airports Authority of Nigeria (FAAN)", period: "2009", description: "Environmental Impact Assessment of the Port Harcourt International Airport.", category: "environment" },
  { id: 12, title: "Benue Trough Joint Environmental Baseline Survey", client: "Shell (SNEPCO), Chevron, ELF — Joint Venture", period: "1996–2000", description: "Joint Environmental Baseline Survey covering Bauchi, Gombe, Adamawa, Taraba, Yobe, Jigawa and Plateau States (39,000+ sq km).", category: "oil-gas" },
  { id: 13, title: "SNEPCO Alkaleri Exploratory Drilling", client: "Shell Nigeria Exploration and Production Company (SNEPCO)", period: "1996–1999", description: "Drilling operations at Alkaleri LGA of Bauchi State for Exploration and Production.", category: "oil-gas" },
  { id: 14, title: "NASARA 1 Exploratory Well EIA", client: "SNEPCO", period: "1997–1998", description: "Environmental Impact Assessment of the NASARA 1 Exploratory Drilling Well in Alkaleri LGA, Bauchi State.", category: "oil-gas" },
  { id: 15, title: "KOLMANI 1 Exploratory Oil Well EIA", client: "Chevron Petroleum Nigeria Limited", period: "1997–1999", description: "Environmental Impact Assessment of KOLMANI 1 Exploratory Oil Well Site in Futuk, Bauchi State.", category: "oil-gas" },
  { id: 16, title: "UNDP Industrial Development Feasibility Study", client: "United Nations Development Programme (UNDP)", period: "1997–1998", description: "Feasibility Study for Industrial Development in Nigeria under the Federal Ministry of Industry.", category: "development" },
  { id: 17, title: "Abuja Technology Village (ATV) Surveys", client: "Federal Capital Development Authority (FCDA)", period: "2007–2008", description: "Geophysical Survey, Geotechnical Investigation, and Environmental Impact Assessment of the Abuja Technology Village.", category: "geophysical" },
  { id: 18, title: "Kusaki/Yanga Satellite Town Surveys", client: "FCDA", period: "2007–2008", description: "Geophysical Survey, Resistivity Sounding, and Geotechnical Investigation of Kusaki/Yanga Satellite Town.", category: "geophysical" },
  { id: 19, title: "Dakwo District Engineering Design", client: "FCDA", period: "2007–2013", description: "Final Engineering Design of Roads and Production of Tender Documents for Dakwo District in Phase 3 of the FCC.", category: "development" },
  { id: 20, title: "Okanje District Infrastructure Design", client: "FCDA", period: "2007–2013", description: "Final Engineering Design of Electricity Distribution and Telecommunication Network for Okanje District in Phase 3 of the FCC.", category: "development" },
  { id: 21, title: "Ministry of Petroleum Resources Capacity Building", client: "Federal Ministry of Petroleum Resources", period: "2012", description: "Human Capacity Building of 138 staff (Batches A & B) at the Ministry's HQ in Abuja.", category: "training" },
  { id: 22, title: "FCT Aerial Mapping Logistics", client: "FCDA / Swedesurvey AB", period: "2003–2009", description: "Country Logistics and Support Provider for the Aerial Mapping of FCT in conjunction with Swedesurvey AB.", category: "mapping" },
  { id: 23, title: "Kaduna State Solid Waste Privatization", client: "Kaduna State Government", period: "1995–1998", description: "Consultancy on Solid Waste Management and privatization of waste collection in Kaduna Capital.", category: "environment" },
  { id: 24, title: "Kaduna State Land Administration Reform", client: "Kaduna State Government", period: "1995–1998", description: "Reorganizing the Land Administration System of the Bureau for Lands, Survey and Town Planning.", category: "development" },
  { id: 25, title: "African University of Science & Technology (AUST)", client: "Nelson Mandela Institution, Washington DC", period: "2007–2008", description: "Comprehensive surveys including Geotechnical Investigation, EIA, Water Course Survey, Geophysical Survey, and Water Borehole Drilling at AUST site.", category: "geophysical" },
  { id: 26, title: "River Park Housing Site (741 hectares)", client: "Houses for Africa (HFA) / Jonah Capital, South Africa", period: "2008–2011", description: "Full suite: Geophysical Surveys, EIA, Geotechnical Investigation, Resettlement Action Plan, Environmental Management Plan, Water Course Survey, and Socio-Economic Assessment.", category: "environment" },
  { id: 27, title: "Consolidated Oil Bella Field EIA", client: "Consolidated Oil, Lagos", period: "1992–1993", description: "Environmental Impact Assessment of Offshore OPL 113 and its onshore coastal environments.", category: "oil-gas" },
  { id: 28, title: "NNPC Pipeline Phase III EIA", client: "NNPC Engineering and Technical Department", period: "1992–1993", description: "Environmental Impact Assessment of the Enugu-Makurdi-Yola Pipeline and Depots Project.", category: "oil-gas" },
  { id: 29, title: "CNA Oil Spill Contingency Manual", client: "ANGLO American UK / Alba Nigeria", period: "1991–1993", description: "Production of the Clean Nigeria Associates (CNA) Oil Spill Contingency Manual and Lagos representative of the Oil Producers Trade Sector.", category: "oil-gas" },
  { id: 30, title: "Universal Gas OML 11 & 13 EIA", client: "Timliz Oil and Gas Company Limited", period: "1993–1994", description: "Environmental Impact Assessment for NGL and LPG Extraction and Recovery of Associated Gas.", category: "oil-gas" },
  { id: 31, title: "Plateau State Solid Waste Master Plan", client: "Jos Urban Metropolitan Development Board", period: "1995", description: "Solid Waste and Commercialization Master Plan programme.", category: "environment" },
  { id: 32, title: "FIIRO Pilot Plant Feasibility Study", client: "UNDP / Federal Ministry of Industry & Science and Technology", period: "1996–1997", description: "Feasibility Study for the development of a Pilot Plant for Food Processing at Federal Institute of Industrial Research, Oshodi.", category: "development" },
  { id: 33, title: "Chevron Delta & South Fields EES", client: "Chevron Nigeria Limited", period: "1998–1999", description: "Environmental Evaluation Studies of Delta, Delta South, Tapa, Parabe, Mina, Malu, Isan, and West Isan Fields in Delta State.", category: "oil-gas" },
  { id: 34, title: "Fadama Ecosystems Surveys — 15 States + FCT", client: "Federal Ministry of Environment / World Bank", period: "2004", description: "Identification and Socio-Ecological Survey of Critical Fadama Ecosystems across Kano, Katsina, Kaduna, Yobe, Sokoto, Kwara, Oyo, Niger, Imo, Plateau, FCT, Taraba, Adamawa, Borno, Bauchi, and Gombe States.", category: "environment" },
  { id: 35, title: "Komadugu-Yobe & Cross River Basin Hydrological Maps", client: "European Economic Mission / Water Supply & Sanitation Programme", period: "2009", description: "Production and Delivery of Hydrological Maps of Komadugu-Yobe and Cross River Basins of Nigeria.", category: "mapping" },
  { id: 36, title: "3rd National Fadama Development Project Training", client: "Federal Ministry of Agriculture", period: "2012", description: "Train the Trainer Workshop for the 3rd National Fadama Development Project.", category: "training" },
  { id: 37, title: "Lagos-Kano Railway Line EIA", client: "ICRC / World Bank", period: "2013", description: "Environmental Impact Assessment of the Lagos-Kano Railway Line.", category: "environment" },
];

const categoryColors: Record<string, string> = {
  "oil-gas": "bg-primary/20 text-primary",
  environment: "bg-accent/20 text-accent",
  geophysical: "bg-secondary text-foreground",
  mapping: "bg-primary/10 text-primary",
  training: "bg-accent/10 text-accent",
  development: "bg-secondary text-muted-foreground",
  geoint: "bg-primary/30 text-primary",
};

const categoryLabels: Record<string, string> = {
  "oil-gas": "Oil & Gas",
  environment: "Environmental",
  geophysical: "Geophysical",
  mapping: "Mapping",
  training: "Training",
  development: "Development",
  geoint: "GEOINT",
};

const Projects = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 geo-grid opacity-10" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-primary tracking-[0.2em] uppercase text-sm font-body mb-3">
            Portfolio
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4">
            Projects & <span className="text-gradient-gold">Centres</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-muted-foreground max-w-2xl mx-auto">
            Over four decades of impactful work across geospatial intelligence, environmental management, mapping, and national development.
          </motion.p>
        </div>
      </section>

      {/* GEOINT Centres */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-6 h-6 text-primary" />
              <p className="text-primary tracking-[0.15em] uppercase text-sm font-body">GEOINT Infrastructure</p>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Centres <span className="text-gradient-gold">Designed & Built</span>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-3xl">
              Conceptualized, designed, and built GEOINT centres for Nigeria's most critical defence and governance institutions.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl">
            {geointCentres.map((centre, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card border border-border rounded-lg p-6 hover:border-primary/40 transition-colors"
              >
                <Building2 className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-display text-lg font-bold text-foreground">{centre}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Training & Mentoring */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              GEOINT <span className="text-gradient-gold">Training & Mentoring</span>
            </h2>
            <p className="text-muted-foreground max-w-3xl">
              Trained and mentored officers from Nigeria's military, intelligence and security agencies in Geospatial Intelligence.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl">
            <div>
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Agencies Trained</h3>
              <ul className="space-y-2">
                {trainedAgencies.map((a, i) => (
                  <li key={i} className="text-muted-foreground font-body text-sm flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-foreground mb-4">International GEOINT Excursions</h3>
              <p className="text-muted-foreground font-body text-sm mb-4">
                Led officers and personnel to DGI London and USA GEOINT international conferences:
              </p>
              <ul className="space-y-2">
                {internationalExcursions.map((a, i) => (
                  <li key={i} className="text-muted-foreground font-body text-sm flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Large-Scale Mapping */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <MapPin className="w-6 h-6 text-primary" />
              <p className="text-primary tracking-[0.15em] uppercase text-sm font-body">Cartography & Remote Sensing</p>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Large-Scale <span className="text-gradient-gold">Mapping Projects</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
            {mappingProjects.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card border border-border rounded-lg p-6 hover:border-primary/40 transition-colors"
              >
                <span className="text-primary font-display text-sm font-semibold">{p.period}</span>
                <h3 className="font-display text-lg font-bold text-foreground mt-1 mb-2">{p.title}</h3>
                <p className="text-muted-foreground font-body text-justify text-sm leading-relaxed">{p.description}</p>
                {p.items && (
                  <ul className="mt-3 space-y-1">
                    {p.items.map((item, j) => (
                      <li key={j} className="text-muted-foreground font-body text-xs flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Field Project Consultancies */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <Globe className="w-6 h-6 text-primary" />
              <p className="text-primary tracking-[0.15em] uppercase text-sm font-body">Consultancies</p>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Field Project <span className="text-gradient-gold">Consultancies</span>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-3xl">
              Over 77 major field consultancy projects spanning environmental assessment, oil & gas exploration, infrastructure development, and geospatial training.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl">
            {fieldProjects.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 6) * 0.05 }}
                className="bg-card border border-border rounded-lg p-5 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-primary font-display text-xs font-semibold">{p.period}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${categoryColors[p.category]}`}>
                    {categoryLabels[p.category]}
                  </span>
                </div>
                <h3 className="font-display text-sm font-bold text-foreground mb-1">{p.title}</h3>
                <p className="text-muted-foreground font-body text-xs mb-2">{p.client}</p>
                <p className="text-muted-foreground/70 font-body text-xs leading-relaxed">{p.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;
