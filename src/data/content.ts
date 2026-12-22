const MARQUEE_BASE =
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P';

export const MARQUEE_IMAGES: string[] = [
  `${MARQUEE_BASE}/248bfc5d-56db-4239-9b8b-55d078c89c70.webp`,
  `${MARQUEE_BASE}/42da50f7-535b-49bc-a72a-0138b2f15755.webp`,
  `${MARQUEE_BASE}/7ada20e6-bbc6-453e-b6a4-680482f45f83.webp`,
  `${MARQUEE_BASE}/3bf83841-dc08-4ce8-8854-b34e6bbe7dd9.webp`,
  `${MARQUEE_BASE}/f5d2e3bf-2320-43f8-94ec-8b451f0537d8.webp`,
  `${MARQUEE_BASE}/2a92fa81-1507-4698-b82e-641a8e1ebd54.webp`,
  `${MARQUEE_BASE}/12228a3b-6b4d-4054-87b2-0b7b2e21a464.webp`,
  `${MARQUEE_BASE}/55e16004-e636-4340-8194-9719ea9f0033.webp`,
  `${MARQUEE_BASE}/1185e3d2-9101-42b5-bee0-54c53c1e2c66.webp`,
  `${MARQUEE_BASE}/7e8cae29-2041-43ae-ae70-4aa1ca292eba.webp`,
  `${MARQUEE_BASE}/18674b94-060b-4a3b-9fd4-5d25a0951ace.webp`,
  `${MARQUEE_BASE}/ef3346bf-f2a4-4657-8941-0b7dbf781c0e.webp`,
  `${MARQUEE_BASE}/f43de64a-7d88-4b0b-b9cb-d93ae4378f7d.webp`,
  `${MARQUEE_BASE}/02e9b7cc-3194-4206-b4d5-6280cce7170f.webp`,
  `${MARQUEE_BASE}/8dd2ab4a-166c-4c64-a6c4-57ef2c9618e3.webp`,
  `${MARQUEE_BASE}/0fcce704-0219-4d80-876f-fe1effbef7b5.webp`,
  `${MARQUEE_BASE}/78f09194-6f98-4b51-8bf2-555b3d613e5a.webp`,
  `${MARQUEE_BASE}/ec416072-5508-4057-81b3-db72b42c510c.webp`,
  `${MARQUEE_BASE}/c95010ee-ded7-45ac-82ca-b76f4e742dd7.webp`,
  `${MARQUEE_BASE}/c77626df-fc94-46d4-a032-069923d39ef0.webp`,
  `${MARQUEE_BASE}/5f31a038-b188-4d05-81e9-1427fc36609b.webp`,
];

const HIGGS_BASE =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F';

const higgs = (file: string) => `${HIGGS_BASE}${file}&w=1280&q=85`;

export interface Project {
  number: string;
  name: string;
  category: string;
  col1Image1: string;
  col1Image2: string;
  col2Image: string;
}

export const PROJECTS: Project[] = [
  {
    number: '01',
    name: 'Nextlevel Studio',
    category: 'Client',
    col1Image1: higgs('hf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png'),
    col1Image2: higgs('hf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png'),
    col2Image: higgs('hf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png'),
  },
  {
    number: '02',
    name: 'Aura Brand Identity',
    category: 'Personal',
    col1Image1: higgs('hf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png'),
    col1Image2: higgs('hf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png'),
    col2Image: higgs('hf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png'),
  },
  {
    number: '03',
    name: 'Solaris Digital',
    category: 'Client',
    col1Image1: higgs('hf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png'),
    col1Image2: higgs('hf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png'),
    col2Image: higgs('hf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png'),
  },
];

export interface Service {
  number: string;
  name: string;
  description: string;
}

export const SERVICES: Service[] = [
  {
    number: '01',
    name: '3D Modeling',
    description:
      'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.',
  },
  {
    number: '02',
    name: 'Rendering',
    description:
      'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.',
  },
  {
    number: '03',
    name: 'Motion Design',
    description:
      'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.',
  },
  {
    number: '04',
    name: 'Branding',
    description:
      'Crafting cohesive visual identities — from logos to full brand systems — that communicate a clear and memorable presence.',
  },
  {
    number: '05',
    name: 'Web Design',
    description:
      'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.',
  },
];

const FIGMA_BASE = 'https://shrug-person-78902957.figma.site/_components/v2';

export const HERO_PORTRAIT_URL = `${FIGMA_BASE}/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png`;

const DECOR_BASE = `${FIGMA_BASE}/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7`;

export const DECOR_IMAGES = {
  moon: `${DECOR_BASE}/moon_icon.11395d36.png`,
  object: `${DECOR_BASE}/p59_1.4659672e.png`,
  lego: `${DECOR_BASE}/lego_icon-1.703bb594.png`,
  group: `${DECOR_BASE}/Group_134-1.2e04f3ce.png`,
};
