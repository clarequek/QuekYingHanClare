import type { ImageSourcePropType } from 'react-native';
import type { ExperiencePhoto } from '../components/PhotoCarousel';

const experienceData = [
  {
    id: 1,
    jobTitle: 'Product Management Intern',
    company: 'Monee · ShopeePay Wallet Services',
    period: 'Aug – Dec 2026',
    reflectionTitle: 'Learning how a big company really runs.',
    // Shown on phones in place of the full reflections, with a 'Read more' toggle.
    summary:
      'My first big MNC and my fastest-paced internship. I learned how many teams it takes to ship one feature, and how clear processes and good PRDs keep everyone moving.',
    reflections: [
      'Monee was my first time inside a large MNC, and the fastest-paced of all my internships. I learned how many teams it takes to ship one feature, and how clearly each team owns its part.',
      "The biggest lesson was structure. Every launch followed the same path: clarify requirements, write the PRD, review it, build, UAT, live testing, rollout. Clear SOPs meant I always knew what came next. My PRD writing and stakeholder management with engineers and designers improved a lot, and that's my biggest takeaway from the internship.",
      "Clarifying requirements with local teams didn't come naturally to me, and I'm still working on it. I also got to co-own a product set to roll out early next year (details are confidential), and I tracked the data after features went live to see whether they worked.",
    ],
    caseStudyLabel: null,
    caseStudyUrl: null,
    instagramHandle: 'monee',
    logo: require('@/assets/images/experience/logo-monee.png') as ImageSourcePropType,
    photos: [
      {
        source: require('@/assets/images/experience/monee-office.jpg'),
        alt: 'The monee team posing in front of the monee logo at the office',
      },
      {
        source: require('@/assets/images/experience/monee-superpark.jpg'),
        alt: 'The monee team at Superpark, in matching purple grip socks',
      },
      {
        source: require('@/assets/images/experience/monee-mrt.jpg'),
        alt: 'A selfie of Clare and teammates by a colourful mural in an MRT station',
      },
    ] as ExperiencePhoto[],
  },
  {
    id: 2,
    jobTitle: 'Product Management Intern',
    company: 'Under Armour',
    period: 'Jan – Jun 2026',
    reflectionTitle: 'Learning the business side of product.',
    summary:
      'I turned retail planners’ pain points into requirements for a machine learning forecasting tool, and wrote my first PRDs, learning to think past the happy flow.',
    reflections: [
      'At Under Armour I moved closer to the business. I spoke with commercial and retail stakeholders, collected their planning pain points, and turned them into requirements for a machine learning forecasting tool for campaign planners.',
      'This is where I wrote my first PRDs. Writing for engineers taught me to present information more clearly and in a more structured way. It also taught me to think through edge cases instead of only the happy flow, because real users rarely follow the happy flow.',
    ],
    caseStudyLabel: null,
    caseStudyUrl: null,
    instagramHandle: 'underarmour',
    logo: require('@/assets/images/experience/logo-underarmour.png') as ImageSourcePropType,
    // Solo photo first, then the team photos.
    photos: [
      {
        source: require('@/assets/images/experience/ua-solo.jpg'),
        alt: 'Clare holding her Rookie Program certificate beside the Under Armour logo',
      },
      {
        source: require('@/assets/images/experience/ua-sumo.jpg'),
        alt: 'The Under Armour team posing with two colleagues in inflatable sumo suits',
      },
      {
        source: require('@/assets/images/experience/ua-trio.jpg'),
        alt: 'Clare with two teammates in front of the Under Armour logo wall',
      },
      {
        source: require('@/assets/images/experience/ua-rookies.jpg'),
        alt: 'The Rookie Program cohort holding their 2026 certificates by the logo wall',
      },
      {
        source: require('@/assets/images/experience/ua-rookies-seated.jpg'),
        alt: 'The Rookie Program cohort seated in the office with their certificates',
      },
    ] as ExperiencePhoto[],
  },
  {
    id: 3,
    jobTitle: 'Product Management Intern',
    company: 'Coffee Meets Bagel',
    period: 'Feb – Dec 2025',
    reflectionTitle: 'Where I learned how to be a product person.',
    summary:
      'My longest internship, and where I grew the most. I learned to start with the question before the data, helped lift chat engagement 15%, taught myself machine learning, and ran localisation across three markets.',
    reflections: [
      'CMB was my longest internship, and where I grew the most. The first thing it taught me was to use data with purpose. I started out pulling numbers without really asking what I was trying to learn, until I realised the value is in the question you ask before you query. Asking better questions led me to ghosting as a core engagement problem, and chat engagement rose 15% after we launched a fix. Talking to users taught me the same lesson. How you phrase a question decides what you learn, so I got deliberate about my wording, and the insights got much richer.',
      "When simple linear regression wasn't giving me results I was happy with, I taught myself machine learning to push further. It was also my first time building AI features, including writing golden prompts, and later I used LLMs to build an internal tool that boosted productivity for CRM campaigns.",
      'Not everything went smoothly. I took on localisation across Thailand, Taiwan and Hong Kong, and it was my first time running project management in the real world, so I stumbled. Prompt engagement did rise 25%, but the lasting value was the framework I built from getting it wrong, which I’ve applied to my school projects and every internship since. Writing my first OKRs gave me a clear standard to hold myself accountable to.',
      'My mentor made a big difference throughout. They guided my work and also taught me how to think about shaping a career in product, which I took home with me.',
    ],
    caseStudyLabel: 'View the multi-language help centre article',
    caseStudyUrl:
      'https://help.ww.coffeemeetsbagel.com/hc/en-us/articles/51421126097427-Multi-language-Support',
    instagramHandle: 'coffeemeetsbagel',
    logo: require('@/assets/images/experience/logo-cmb.png') as ImageSourcePropType,
    photos: [
      {
        source: require('@/assets/images/experience/cmb-team.jpg'),
        alt: 'Clare with the Coffee Meets Bagel team in the office, making heart and peace signs',
      },
    ] as ExperiencePhoto[],
  },
].map((experience) => ({
  ...experience,
  jobDesc: [experience.reflectionTitle, ...experience.reflections].join('\n\n'),
  skills: [],
}));

export default experienceData;
