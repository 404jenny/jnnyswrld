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
      'Built an advisory agent on ChatGPT Enterprise that screens incoming bid opportunities for a building automation integrator. Shipped a company-wide ChatGPT agent that answers from SharePoint by role, after auditing every site for AI safety and tuning role-based access. Also moderated the company’s AI Hub channel in Microsoft Teams: answered AI questions, handled concerns, shared tips and ran workshops.'
  },
  {
    org: 'Meta',
    role: 'Quality auditor, video annotation',
    summary:
      'Worked on Meta FAIR’s Segment Anything video project, which teaches a model to recognize and track moving objects in video. Each day I audited 100 to 200 video annotation jobs from third-party vendors, passing or failing each with specific feedback (like a box drifting off the object, or a missing annotation in the next frame). I tracked trends in Google Sheets, escalated patterns to my project lead, and helped refine and build the guidelines.'
  },
  {
    org: 'Adept',
    role: 'Agent training and data operations',
    summary:
      'Part of a new five-person team building Adept’s browser agent, a Chrome extension that helps knowledge workers with everyday tasks. I owned the Shopify workflow: studied how people shop, wrote the guidelines and test prompts, and led about 25 vendor annotators collecting interaction data. We also dogfooded the agent with a screen recorder that captured every click and keystroke, and engineers used that data to teach the model to use real websites.'
  },
  {
    org: 'Carvana',
    role: 'Chatbot training data, NLP and SQL',
    summary:
      'Improved Carvana’s customer chatbot by curating its intent data. For each intent, like making a payment, I queried real conversations in BigQuery, reviewed how confidently each message matched the intent, removed the ones that didn’t fit, and wrote new example sentences when an intent was short on data, so the chatbot got better at understanding what people asked. We tracked each intent’s scores on a metrics dashboard and reviewed them weekly with product and engineering to decide what to improve next.'
  },
  {
    org: 'Tesla',
    role: 'Data annotator, Autopilot',
    summary:
      'Annotated driving data for the Autopilot team to help improve Full Self-Driving. Each day I reviewed clips frame by frame and annotated at least 50 images with tight, accurate bounding boxes, kept only frames worth labeling, joined guideline syncs to stay aligned, and gave feedback to my team lead. It’s where my AI path started.'
  }
];

export const projects = [
  {
    name: 'Role-aware SharePoint agent',
    tag: 'Work',
    href: '/rag',
    summary:
      'Shipped company-wide: a ChatGPT agent that answers from SharePoint based on each person’s role. I audited every SharePoint site I could access, mapped which roles can see what, and marked each site AI-approved, restricted or off-limits so nothing confidential reaches the AI. Then I tuned role-based access (RBAC), trained the agent, added Microsoft Copilot’s new role-aware security layer when it launched, and tested every layer before launch. Two months, start to finish.',
    stack: ['ChatGPT Enterprise', 'Microsoft Copilot', 'SharePoint', 'RAG', 'RBAC']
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
