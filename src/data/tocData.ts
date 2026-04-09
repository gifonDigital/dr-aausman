export interface TocSection {
  id: string;
  label: string;
}

export interface TocPart {
  id: string;
  partNumber: string;
  title: string;
  sections: TocSection[];
}

export const tocData: TocPart[] = [
  {
    id: 'part-one',
    partNumber: 'Part I',
    title: 'The Call to Action',
    sections: [
      { id: 'sec-1-0', label: '1.0 Early Influences' },
      { id: 'sec-1-1', label: '1.1 The Early Spark' },
      { id: 'sec-1-2', label: '1.2 The Building Years' },
      { id: 'sec-1-3', label: '1.3 The Vision Broadens' },
      { id: 'sec-1-4', label: '1.4 The Turning Point' },
      { id: 'sec-1-5', label: '1.5 From RESLARC to GIFON' },
      { id: 'sec-1-6', label: '1.6 Early Signs of the Gap' },
      { id: 'sec-1-7', label: '1.7 Why GEOINT for Nigeria?' },
      { id: 'sec-1-8', label: '1.8 The Personal Conviction' },
      { id: 'sec-1-9', label: '1.9 Defining the Quest' },
      { id: 'sec-1-10', label: '1.10 A Global Responsibility' },
      { id: 'sec-1-11', label: '1.11 Inspiration from Global Movements' },
      { id: 'sec-1-12', label: '1.12 Global Recognition' },
      { id: 'sec-1-13', label: '1.13 The Personal Legacy' },
    ],
  },
  {
    id: 'part-two',
    partNumber: 'Part II',
    title: "Nigeria's Strategic Context",
    sections: [
      { id: 'sec-2-1', label: '2.1 The National Security Landscape' },
      { id: 'sec-2-2', label: '2.2 The Developmental Dimension' },
      { id: 'sec-2-3', label: '2.3 The Intelligence Gap' },
    ],
  },
  {
    id: 'part-three',
    partNumber: 'Part III',
    title: 'Building the Foundation',
    sections: [
      { id: 'sec-3-1', label: '3.1 The Birth of the Vision' },
      { id: 'sec-3-2', label: '3.2 Laying Institutional Roots' },
      { id: 'sec-3-3', label: '3.3 International Positioning' },
    ],
  },
  {
    id: 'part-four',
    partNumber: 'Part IV',
    title: 'The Struggles and Breakthroughs',
    sections: [
      { id: 'sec-4-1', label: '4.1 Challenges Encountered' },
      { id: 'sec-4-2', label: '4.2 Breakthrough Moments' },
      { id: 'sec-4-3', label: '4.3 The Human Capital Battle' },
    ],
  },
  {
    id: 'part-five',
    partNumber: 'Part V',
    title: 'The Architecture of GEOINT Nigeria',
    sections: [
      { id: 'sec-5-1', label: '5.1 The National GEOINT Framework' },
      { id: 'sec-5-2', label: '5.2 Building Infrastructure' },
      { id: 'sec-5-3', label: '5.3 Critical Infrastructure Protection' },
    ],
  },
  {
    id: 'part-six',
    partNumber: 'Part VI',
    title: 'GEOINT as National Transformation',
    sections: [
      { id: 'sec-6-0', label: '6.0 Defense and National Security' },
      { id: 'sec-6-1', label: '6.1 Counterterrorism & Counterinsurgency' },
      { id: 'sec-6-2', label: '6.2 Border Management' },
      { id: 'sec-6-3', label: '6.3 Maritime Domain Awareness' },
      { id: 'sec-6-4', label: '6.4 Diplomacy and Global Standing' },
      { id: 'sec-6-5', label: '6.5 Developmental Leapfrogging' },
    ],
  },
  {
    id: 'part-seven',
    partNumber: 'Part VII',
    title: 'The Future and Your Legacy',
    sections: [
      { id: 'sec-7-1', label: '7.1 Institutionalizing GEOINT' },
      { id: 'sec-7-2', label: '7.2 Africa and the Global South' },
    ],
  },
  {
    id: 'part-eight',
    partNumber: 'Part VIII',
    title: 'Conclusion',
    sections: [{ id: 'sec-8-0', label: '8.0 Reflections and Legacy' }],
  },
];
