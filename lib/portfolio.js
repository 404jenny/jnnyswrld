// Public portfolio content. Edit freely: this file is the only source for /work.
// Keep anything confidential to an employer out of here.

export const about = {
  name: 'Jenny',
  title: 'AI engineer',
  blurb:
    'I taught myself AI the hands-on way: labeling data for computer vision at Tesla, working with language data at Carvana, training multimodal agents at Adept and reviewing AI data quality at Meta. The more I worked with AI, the more curious I got. That curiosity took me to AI events, where I learned a ton and wanted to start building with it myself. Now I build AI tools at work and my own AI systems at home, and I’m always looking for smarter, more efficient ways to get things done.',
  links: [{ label: 'GitHub', href: 'https://github.com/404jenny' }]
};

// Quick summary shown under the intro.
export const summary = [
  { label: 'Now', text: 'Building internal AI tools and agents for operations teams.' },
  { label: 'Focus', text: 'Agents, RAG, evals, and helping teams adopt AI safely.' },
  { label: 'Background', text: 'Data and model work at Tesla, Carvana, Adept and Meta.' },
  { label: 'Every day', text: 'I run my own AI systems: a news feed, a command center and interview prep.' }
];

export const experience = [
  {
    org: 'ATS Automation, Building Control Solutions',
    role: 'AI & Systems Development Intern',
    summary:
      'Built an advisory agent on ChatGPT Enterprise that screens incoming bid opportunities for a building automation integrator. Learned RAG and role-based access with SharePoint as the source of truth, and moderated the company’s AI Hub channel in Microsoft Teams: answered AI questions, handled concerns, shared tips and ran workshops.'
  },
  {
    org: 'Meta',
    role: 'Pre-production quality governance',
    summary: 'Quality governance for AI data before it reached production.'
  },
  {
    org: 'Adept',
    role: 'Multimodal agent training',
    summary: 'Trained multimodal agents and coordinated a 25-person vendor team.'
  },
  {
    org: 'Carvana',
    role: 'NLP / SQL',
    summary: 'NLP data work and SQL analysis.'
  },
  {
    org: 'Tesla',
    role: 'Computer vision annotation',
    summary: 'Labeled data for computer vision models.'
  }
];

export const projects = [
  {
    name: 'SharePoint as a source of truth for AI',
    tag: 'Work',
    href: '/rag',
    summary:
      'Learned to build RAG with company SharePoint as the source of truth: an agent that helps each person based on their role, using role-based access (RBAC). First I sorted content into approved, restricted and off-limits tiers, then tested a SharePoint GPT against real questions.',
    stack: ['RAG', 'SharePoint', 'RBAC', 'Entra ID', 'AI governance']
  },
  {
    name: 'AI Hub, a Teams channel for AI help',
    tag: 'Work',
    summary:
      'I moderated the company’s AI Hub channel in Microsoft Teams: answering coworkers’ AI questions, handling safety and privacy concerns, sharing tips and updates, and running hands-on workshops.',
    stack: ['Microsoft Teams', 'ChatGPT Enterprise', 'Workshops']
  },
  {
    name: 'Bid Opportunity Reviewer',
    tag: 'Work',
    href: '/bids',
    summary:
      'Built on ChatGPT Enterprise: skims a shared Outlook inbox, filters out the noise, and ranks the best bid opportunities with a bid/no-bid call and advice for sales. Tested on a 10-bid set.',
    stack: ['Agents', 'Skills', 'Evals']
  },
  {
    name: 'AI Talk, my AI news feed',
    tag: 'Daily',
    href: '/news',
    summary: 'Scheduled pulls fill my Notion with the day’s AI news three times a day, and I read it in a Claude app that looks like a newspaper front page. Try the live demo.',
    stack: ['Notion', 'Claude artifacts', 'Scheduled tasks']
  },
  {
    name: 'jnnyswrld, my command center',
    tag: 'Daily',
    href: '/command',
    summary: 'The planner I run my life from: day planning, calendar, habits, a scrapbook diary, money and more, built as a Claude app on my Notion. Try the live demo.',
    stack: ['Notion', 'Claude artifacts', 'Two-way sync']
  },
  {
    name: 'Interview Coach, my rehearsal app',
    tag: 'Daily',
    href: '/prep',
    summary: 'Learn answers step by step, quiz myself, and rehearse STAR stories until they sound like me.',
    stack: ['Notion', 'Claude']
  },
  {
    name: 'Events Journal',
    tag: 'Public',
    href: '/events',
    summary: 'Notes from AI meetups that become public write-ups when I flip one switch in Notion.',
    stack: ['Notion API', 'Next.js', 'Vercel']
  },
  {
    name: 'PERSEI',
    tag: 'Side project',
    summary: 'Multi-agent orchestration hub where you plug in your own API keys.',
    stack: ['Agents']
  },
  {
    name: 'Volt',
    tag: 'Side project',
    summary: 'Productivity app built with React Native and Expo.',
    stack: ['React Native', 'Expo']
  }
];
