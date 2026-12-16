// All the words on the site live here, so you can edit them without touching components.

export const site = {
  name: 'Sneha Sharma',
  email: 'imsnehasharma0326@gmail.com',
  github: 'https://github.com/codewith-sneha/',
  linkedin: 'https://www.linkedin.com/in/sneha-sharma-03s26/',
  // After you add your resume to client/public (for example Sneha_Sharma_Resume.pdf),
  // set this to '/Sneha_Sharma_Resume.pdf'. While it is empty, the Resume buttons stay hidden.
  resumeUrl: '',
}

export const nav = [
  { id: 'work', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'research', label: 'Research' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  eyebrow: 'Software developer, MCA at IGDTUW',
  headlineStart: 'Building software.',
  headlineAccent: 'Exploring intelligent systems.',
  description:
    'MCA student at IGDTUW with a year of professional software development experience. I build full-stack web apps and AI-powered tools, including an AI learning assistant that finished in the top 8 at a hackathon.',
}

// Graph: skills and what Sneha is doing. Projects live in their own section.
export const graph = {
  defaultId: 'ml',
  nodes: [
    { id: 'react', type: 'skill', label: 'React', x: 90, y: 90, r: 14, blurb: 'Front ends for GPTify, Shopingo and this site.' },
    { id: 'typescript', type: 'skill', label: 'TypeScript', x: 150, y: 185, r: 12, blurb: 'Used at Rein Games to build the Magicland lobby.' },
    { id: 'javascript', type: 'skill', label: 'JavaScript', x: 50, y: 220, r: 13, blurb: 'The language behind my React and Node.js projects.' },
    { id: 'node', type: 'skill', label: 'Node.js', x: 90, y: 370, r: 14, blurb: 'Back ends for GPTify and Shopingo.' },
    { id: 'express', type: 'skill', label: 'Express', x: 190, y: 440, r: 12, blurb: 'REST APIs with JWT login for GPTify and Shopingo.' },
    { id: 'mongodb', type: 'skill', label: 'MongoDB', x: 180, y: 320, r: 13, blurb: 'Stores users, chats, products and orders.' },
    { id: 'gemini', type: 'skill', label: 'Gemini API', x: 210, y: 90, r: 15, blurb: 'Powers the answers in GPTify and the AI Learning Assistant.' },
    { id: 'python', type: 'skill', label: 'Python', x: 350, y: 370, r: 14, blurb: 'Back end and AI code for the AI Learning Assistant.' },
    { id: 'fastapi', type: 'skill', label: 'FastAPI', x: 330, y: 445, r: 12, blurb: 'The API behind the AI Learning Assistant.' },
    { id: 'research', type: 'doing', label: 'Research', x: 320, y: 40, r: 18, blurb: 'Best Paper Award and a Bloomsbury publication on women entrepreneurship.' },
    { id: 'hackathons', type: 'doing', label: 'Hackathons', x: 400, y: 90, r: 22, blurb: 'Top 8 finish with the AI Learning Assistant.' },
    { id: 'sih', type: 'doing', label: 'SIH', x: 480, y: 200, r: 20, blurb: 'Smart India Hackathon, the national problem-solving competition.' },
    { id: 'ml', type: 'doing', label: 'Learning ML and AI', x: 450, y: 330, r: 28, blurb: 'Studying machine learning and AI, building on Python and the Gemini API.' },
  ],
  // Pairs that light up together.
  links: [
    ['ml', 'python'],
    ['ml', 'gemini'],
    ['hackathons', 'fastapi'],
    ['hackathons', 'python'],
    ['hackathons', 'gemini'],
    ['react', 'javascript'],
    ['typescript', 'javascript'],
    ['node', 'javascript'],
    ['node', 'express'],
    ['express', 'mongodb'],
    ['fastapi', 'python'],
  ],
}

export const projects = [
  {
    id: 'ai-learning-assistant',
    featured: true,
    kicker: 'Hackathon, top 8 finish',
    title: 'AI Learning Assistant',
    summary:
      'An AI video learning assistant that turns passive lectures into active learning. It pauses at checkpoints and asks questions based only on what the student has already watched.',
    points: [
      'Answers come only from the part of the lecture already watched, so nothing is spoiled.',
      'Pauses at checkpoints with multiple-choice questions and cited answers.',
      'A Chrome extension adds the assistant as a sidebar on YouTube.',
    ],
    stack: ['FastAPI', 'Python', 'Qdrant', 'Gemini', 'RAG'],
    live: 'https://ai-learning-assistant-alpha.vercel.app/',
    code: 'https://github.com/codewith-sneha/AHGV_Hackathon',
    visual: 'lecture',
    domain: 'ai-learning-assistant-alpha.vercel.app',
  },
  {
    id: 'gptify',
    kicker: 'AI chat application',
    title: 'GPTify',
    summary:
      'A full-stack AI chat application. A React interface talks to a Node and Express backend that calls the Gemini API.',
    points: [
      'Secure sign-up and login with JWT.',
      'Chats and messages stored per user in MongoDB.',
      'Responsive interface with dark and light modes.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API'],
    live: 'https://ai-chatbot-five-kappa-39.vercel.app/',
    code: 'https://github.com/codewith-sneha/AiChatbot',
    visual: 'shot',
    domain: 'ai-chatbot-five-kappa-39.vercel.app',
  },
  {
    id: 'shopingo',
    kicker: 'E-commerce application',
    title: 'Shopingo',
    summary:
      'A full-stack online store built with the MERN stack, with a customer storefront and a separate admin panel.',
    points: [
      'Product catalogue, cart and user accounts with JWT login.',
      'Admin panel to add products and manage orders.',
      'Image uploads handled on the server.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    live: 'https://shopingo-six.vercel.app/',
    code: 'https://github.com/codewith-sneha/shopingo',
    visual: 'shot',
    domain: 'shopingo-six.vercel.app',
  },
]

export const moreProjects = {
  text: 'More projects, including a kindergarten website and a contact diary, are on GitHub.',
  href: 'https://github.com/codewith-sneha/',
}

export const experience = [
  {
    company: 'Rein Games',
    role: 'Game Developer',
    period: 'August 2024 to August 2025',
    bullets: [
      'Built the main portrait lobby for Magicland, a real-money gaming product, and owned its screen logic and flow, using Cocos Creator and TypeScript.',
      'Designed how the lobby is put together from cards and panels, and rebuilt the app flow from landscape-only to portrait, from the opening screens through game and theme selection.',
      'Connected the lobby to backend services for live player counts, lobby content, and connections between players and into games.',
      'Used Android Studio to build and test the app and to add native Android features, such as calendar integration.',
      'Worked in a team using Git on Bitbucket.',
    ],
    stack: ['Cocos Creator', 'TypeScript', 'Android Studio', 'Git', 'Bitbucket'],
  },
]

export const skills = [
  { title: 'Languages', accent: 'violet', items: ['JavaScript', 'TypeScript', 'Python', 'C++', 'C'] },
  { title: 'Frontend', accent: 'violet', items: ['React', 'HTML', 'CSS', 'Tailwind CSS'] },
  { title: 'Backend and databases', accent: 'violet', items: ['Node.js', 'Express', 'FastAPI', 'REST APIs', 'JWT authentication', 'MongoDB', 'Qdrant, a vector database'] },
  { title: 'AI and LLM integration', accent: 'cyan', items: ['Gemini API', 'Retrieval-augmented generation', 'Embeddings'] },
  { title: 'Game and mobile', accent: 'violet', items: ['Cocos Creator', 'Android Studio'] },
  { title: 'Fundamentals and tools', accent: 'violet', items: ['Data structures and algorithms', 'Object-oriented programming', 'Git and GitHub', 'Bitbucket', 'Postman', 'Linux'] },
]

export const education = {
  degrees: [
    { title: 'MCA, IGDTUW', detail: 'Indira Gandhi Delhi Technical University for Women, 2026 to 2028' },
    { title: 'BCA, JIMS', detail: 'Jagan Institute of Management Studies, 2022 to 2025, CGPA 9.3' },
  ],
  achievements: [
    { value: '226', label: 'NIMCET 2026, all India rank' },
    { value: '5', label: 'IGDTUW MCA entrance, rank' },
    { value: '2', label: 'BCA at JIMS, university rank' },
    { value: 'Top 8', label: 'Hackathon finish with the AI Learning Assistant' },
  ],
}

export const research = {
  badges: ['Best Paper Award', 'Published by Bloomsbury, 2024'],
  title: 'Bridging the Gap: Empowering Youth and Women for Sustainable Global Business',
  venue: 'Presented at an international conference organised by RDIAS, affiliated to IPU, Delhi',
  guide: 'Written under the guidance of Ms. Deepika',
  summary:
    'A study of the current position of women in business, based on a survey I conducted. The paper also gives suggestions on how people can take part in the entrepreneurship journey of women in India.',
}

export const contact = {
  heading: "Let's connect the dots.",
  text: 'Open to summer 2027 internships and full-time software roles in full-stack development, backend development and AI-powered applications.',
}
