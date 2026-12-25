import type { Block } from '@/types/content';
export const about = {
  intro: '41Labs is a web development studio. We design and build business websites, custom web applications and website redesigns.',
  story: ['41Labs was created around a simple idea: every business deserves a professional digital presence, whatever its size or location.',
    'We combine clear design with practical technology to turn ideas into websites and applications people can use easily.'],
  sections: [
    { title: 'What we believe', text: 'A small business should be able to look as professional online as a large one.' },
    { title: 'Our approach', text: 'Understand the business first, agree scope and price, then design, build and hand over.' },
    { title: 'What we build', text: 'Business websites, custom web applications and website redesigns.' },
    { title: 'Our vision', text: 'Businesses of every size reaching customers beyond their own area.' },
  ] as Block[],
  why: ['Solutions tailored to your requirements','Responsive, modern design','Clear project scope and pricing','Direct communication','Practical technology choices','Focus on performance and usability'],
  process: [['Understand','Discuss your business and requirements.'],['Plan','Define features, scope and pricing.'],['Design','Create the visual experience.'],['Develop','Build and test the website.'],['Launch','Deploy and hand over the project.']]
    .map(([title, text]) => ({ title, text })) as Block[],
};
