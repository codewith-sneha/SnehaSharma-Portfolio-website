// All the words on the site live here, so you can edit them without touching components.

export const site = {
  name: 'Sneha Sharma',
  email: 'imsnehasharma0326@gmail.com',
  github: 'https://github.com/codewith-sneha/',
  linkedin: 'https://www.linkedin.com/in/sneha-sharma-03s26/',
  resumeUrl: '/Sneha_Sharma_Resume.pdf',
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
  eyebrow: 'Software developer | MCA at IGDTUW',
  headlineStart: 'Building software.',
  headlineAccent: 'Exploring intelligent systems.',
  description:
    'MCA student at IGDTUW. I spent a year building the lobby of a real-money mobile game in TypeScript and Cocos Creator. Now I build full-stack apps with React, Node.js and MongoDB, and AI tools that use LLMs and retrieval.',
  availability: 'Seeking Summer 2027 SDE and backend internships. MCA expected graduation: 2028.',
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
    { id: 'sih', type: 'doing', label: 'SIH', x: 480, y: 200, r: 20, blurb: 'Cleared the internal round of Smart India Hackathon 2026, Problem Statement 09 (Manganese Operations, MOIL).' },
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
      'An AI learning assistant for video lectures. A student pauses, asks a doubt, and gets a cited answer grounded in the lecture they have watched and in permitted study materials.',
    points: [
      'Answers use only the lecture up to the current timestamp, so upcoming topics are not revealed.',
      'Searches lecture transcripts and PDF notes, with citations that jump to the timestamp.',
      'Quizzes with scores and weak topics, an AI mock interview, and a Chrome extension for YouTube.',
    ],
    stack: ['FastAPI', 'Python', 'Qdrant', 'Gemini', 'RAG'],
    live: 'https://ai-learning-assistant-alpha.vercel.app/',
    code: 'https://github.com/codewith-sneha/AHGV_Hackathon',
    caseStudy: 'ai-learning-assistant',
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
    caseStudy: 'gptify',
    visual: 'flow',
    domain: 'ai-chatbot-five-kappa-39.vercel.app',
  },
  {
    id: 'shopingo',
    kicker: 'E-commerce application',
    title: 'Shopingo',
    summary:
      'A full-stack online store built with the MERN stack, with a customer storefront and a separate admin panel.',
    points: [
      'Storefront with product listing, search and a cart.',
      'Customer accounts and a separate admin login, both using JWT.',
      'Admin panel to add and delete products, with images uploaded to Cloudinary.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    live: 'https://shopingo-six.vercel.app/',
    code: 'https://github.com/codewith-sneha/shopingo',
    caseStudy: 'shopingo',
    visual: 'flow',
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
      'Converted 20+ lobby screens and flows of Magicland, a real-money game with thousands of players, from landscape to portrait, including the Teen Patti variants.',
      'Main developer of the portrait lobby, in a team of two with one mentor, owning screen logic and flow in Cocos Creator and TypeScript.',
      'Built the lobby from reusable cards and panels, with live player counts, content and player connections all coming from backend services.',
      'Used Android Studio to build, test and add native Android features such as calendar integration. Worked in Git and Bitbucket.',
    ],
    stack: ['Cocos Creator', 'TypeScript', 'Android Studio', 'Git', 'Bitbucket'],
  },
]

// Chips shown with a cyan outline: the core stack for SDE and backend roles.
export const coreSkills = ['C++', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'Express', 'MongoDB']

// Chips shown with a dashed outline: still being learned, not yet used in a shipped project.
export const learningSkills = ['Machine learning']

export const skillsLegend = 'Cyan outline: core stack. Dashed outline: currently learning. Everything else: used in projects.'

export const skills = [
  { title: 'Languages', accent: 'violet', items: ['C++', 'JavaScript', 'TypeScript', 'Python', 'C'] },
  { title: 'Frontend', accent: 'violet', items: ['React', 'HTML', 'CSS', 'Tailwind CSS'] },
  { title: 'Backend and databases', accent: 'violet', items: ['Node.js', 'Express', 'FastAPI', 'REST APIs', 'JWT authentication', 'MongoDB', 'Qdrant, a vector database'] },
  { title: 'AI and LLM integration', accent: 'cyan', items: ['Gemini API', 'Retrieval-augmented generation', 'Embeddings', 'Machine learning'] },
  { title: 'Game and mobile', accent: 'violet', items: ['Cocos Creator', 'Android Studio'] },
  { title: 'Tools', accent: 'violet', items: ['Git and GitHub', 'Bitbucket', 'Postman', 'Linux'] },
]

// Shown as plain text under the skills grid, so it is not an empty claim chip.
export const fundamentals = 'Coursework: data structures and algorithms, object-oriented programming.'

export const education = {
  degrees: [
    { title: 'MCA, IGDTUW', detail: 'Indira Gandhi Delhi Technical University for Women, 2026 to 2028' },
    { title: 'BCA, JIMS', detail: 'Jagan Institute of Management Studies, 2022 to 2025, CGPA 9.3' },
  ],
  achievements: [
    { value: '226', label: 'NIMCET 2026, all India rank' },
    { value: '5', label: 'IGDTUW MCA entrance, rank' },
    { value: '2', label: 'Rank in BCA at JIMS' },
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
  // Add the official publisher or conference page here (a DOI, an ISBN page or a certificate link).
  // While this is empty, no "View publication" link is shown.
  publicationUrl: '',
}

export const contact = {
  heading: "Let's connect the dots.",
  text: 'Seeking Summer 2027 SDE, backend and full-stack internships. MCA expected graduation: 2028.',
}

// Engineering notes shown under the project cards. Everything here comes from the code in each repository.
export const caseStudies = [
  {
    id: 'ai-learning-assistant',
    title: 'AI Learning Assistant',
    tagline: 'Case study: how the "no spoilers" rule is enforced',
    open: true,
    problem:
      'Chatting with a whole lecture video gives answers from the entire video. That spoils what comes next and lets students skip the thinking. The goal was an assistant that only knows what the student has already watched.',
    flowTitle: 'How a question is answered',
    flow: [
      { label: 'Ingest', text: 'Transcripts, PDFs and slides are split into chunks that keep their start and end times.' },
      { label: 'Embed and store', text: 'Each chunk is embedded and saved in Qdrant with its time range and source.' },
      { label: 'Scoped search', text: 'A question searches only chunks that end at or before the current playback time.' },
      { label: 'Second check', text: 'The same rule is checked again in code before any text reaches the model.' },
      { label: 'Answer', text: 'Gemini answers from those chunks only, with citations such as the video timestamp.' },
    ],
    decisions: [
      {
        title: 'The guard runs twice',
        text: 'The time limit is a filter inside the Qdrant query, and a separate function re-checks every returned chunk. A mistake in one place does not leak unwatched content.',
      },
      {
        title: 'Refuse instead of guess',
        text: 'Matches below a similarity threshold are not used. A topic that is not found gets "not covered yet", and an off-topic question gets "out of scope".',
      },
      {
        title: 'A separate "covered later?" check',
        text: 'When nothing matches, an inverted filter looks only at later parts of the same video, to decide whether to say "this comes later". That text is never shown.',
      },
      {
        title: 'Intent rules before the model',
        text: 'Simple rules pick the task (answer, example, summary, quiz, compare) before retrieval, so routing needs no extra LLM call.',
      },
      {
        title: 'Quizzes are prepared early',
        text: 'Quizzes are generated in the background as the student nears the end of the lecture and cached, so the final assessment opens without a long wait.',
      },
      {
        title: 'Built for a free server',
        text: 'Embeddings use fastembed (ONNX) instead of PyTorch to fit in the 512 MB memory of a free Render instance. Gemini calls retry with backoff and then fall back to a second model.',
      },
    ],
    limits: [
      'Only chunks that have fully ended count as watched, so the sentence being spoken at the current timestamp is not searchable until it finishes.',
      'Intent routing uses simple rules. It is fast and cheap, but unusual phrasing can fall back to the default answer mode.',
      'Answer quality depends on the transcript. Lectures without a good transcript need a speech-to-text step first.',
    ],
    links: [
      { label: 'Live demo', href: 'https://ai-learning-assistant-alpha.vercel.app/' },
      { label: 'Source code', href: 'https://github.com/codewith-sneha/AHGV_Hackathon' },
      { label: 'Setup instructions', href: 'https://github.com/codewith-sneha/AHGV_Hackathon#readme' },
    ],
  },
  {
    id: 'gptify',
    title: 'GPTify',
    tagline: 'How a message travels from the browser to Gemini and back',
    flow: [
      { label: 'Sign in', text: 'Passwords are hashed with bcrypt. Login returns a JWT that expires in three days.' },
      { label: 'Protect', text: 'Middleware verifies the Bearer token and loads the user before any chat or message route runs.' },
      { label: 'Message', text: 'POST /api/message finds the chat by user id and chat id, so users can only reach their own chats.' },
      { label: 'Gemini', text: 'The OpenAI SDK is pointed at Gemini\'s OpenAI-compatible endpoint and calls gemini-2.5-flash.' },
      { label: 'Save', text: 'Both the question and the reply are saved in the chat document in MongoDB, then returned.' },
    ],
    decisions: [
      {
        title: 'Provider is a config change',
        text: 'Because the OpenAI SDK talks to Gemini through a base URL, switching model or provider means changing configuration, not rewriting the message code.',
      },
    ],
    links: [
      { label: 'Live demo', href: 'https://ai-chatbot-five-kappa-39.vercel.app/' },
      { label: 'Source code', href: 'https://github.com/codewith-sneha/AiChatbot' },
    ],
  },
  {
    id: 'shopingo',
    title: 'Shopingo',
    tagline: 'Customer storefront, admin panel and API',
    flow: [
      { label: 'Two front ends', text: 'A customer storefront and a separate admin panel, both React apps calling one Express API.' },
      { label: 'Login', text: 'Customers register and log in with bcrypt-hashed passwords and a JWT. The admin has a separate login.' },
      { label: 'Admin guard', text: 'Middleware checks the admin token before products can be added or deleted.' },
      { label: 'Add product', text: 'Multer takes up to four images, which are uploaded to Cloudinary. The URLs are saved with the product in MongoDB.' },
      { label: 'Browse', text: 'The storefront loads products from /api/product/list and keeps the cart in the React app.' },
    ],
    decisions: [
      {
        title: 'Admin is separate from customers',
        text: 'Admin routes use their own middleware and token check, so a customer token cannot add or delete products.',
      },
    ],
    links: [
      { label: 'Live demo', href: 'https://shopingo-six.vercel.app/' },
      { label: 'Source code', href: 'https://github.com/codewith-sneha/shopingo' },
    ],
  },
]
