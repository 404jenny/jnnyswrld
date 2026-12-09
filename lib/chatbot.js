// Everything the "Ask about Jenny" chat knows. It answers ONLY from this file.
// To teach it something new: add an entry with an id, keywords, a few sample questions and an answer.
// Keywords are matched loosely (plural/ing endings are ignored). Longer phrases count more.

export const starters = [
  'Who is Jenny?',
  'What has she built?',
  'Tell me about her experience',
  'What are her skills?'
];

export const EMAIL = 'Jenny.truong14@gmail.com';

export const fallback =
  'I don’t have an answer for that one yet. Try asking about Jenny’s experience, projects or skills, or email her directly at Jenny.truong14@gmail.com.';

export const entries = [
  {
    id: 'about',
    keywords: ['who', 'introduce', 'yourself', 'summary', 'overview', 'bio'],
    questions: ['Who is Jenny?', 'Tell me about Jenny', 'Give me a summary'],
    answer:
      'Jenny is a self-taught AI engineer. She started with hands-on data and model work at Tesla, Carvana, Adept and Meta, got curious, started going to AI events, and now builds AI tools and agents at work and her own AI systems at home.',
    next: ['What has she built?', 'Where does she work now?']
  },
  {
    id: 'background',
    keywords: ['self taught', 'background', 'path', 'journey', 'story', 'how did she get', 'start', 'education', 'degree', 'school', 'learn', 'non traditional'],
    questions: ['How did she get into AI?', 'Is she self-taught?', 'What is her education?'],
    answer:
      'Jenny is self-taught. She learned AI on the job, labeling data and training models at Tesla, Carvana, Adept and Meta. The more she worked with AI the more curious she got, which led her to AI events and then to building with it herself.',
    next: ['Tell me about her experience', 'What AI events does she go to?']
  },
  {
    id: 'current',
    keywords: ['now', 'current', 'currently', 'today', 'job', 'work now', 'ats', 'intern', 'internship', 'building automation', 'employer'],
    questions: ['Where does she work now?', 'What is her current role?'],
    answer:
      'Jenny is an AI & Systems Development intern at ATS Automation, a building automation company. She builds internal AI tools there, including a multi-agent knowledge hub and an agent that reviews bid opportunities.',
    next: ['Tell me about the knowledge hub', 'What is the bid reviewer?']
  },
  {
    id: 'experience',
    keywords: ['experience', 'resume', 'cv', 'worked', 'companies', 'previous', 'history', 'career', 'roles', 'past'],
    questions: ['Tell me about her experience', 'Where has she worked?'],
    answer:
      'In order: ATS Automation (AI & Systems Development intern, now), Meta (pre-production quality governance for AI data), Adept (multimodal agent training, coordinating a 25-person vendor team), Carvana (NLP data and SQL) and Tesla (computer vision data).',
    next: ['What did she do at Adept?', 'What did she do at Meta?']
  },
  {
    id: 'knowledge-hub',
    keywords: ['knowledge hub', 'hub', 'multi agent', 'sharepoint', 'entra', 'graph', 'sso', 'access control', 'permissions', 'rag', 'retrieval', 'documents'],
    questions: ['Tell me about the knowledge hub', 'Has she built RAG?'],
    answer:
      'The AI Knowledge Hub is a multi-agent assistant over company documents. Each team only sees its own sources, and that’s enforced on the server through single sign-on. It uses OpenAI, SharePoint, Microsoft Graph and Entra ID.',
    next: ['What is the bid reviewer?', 'What are her skills?']
  },
  {
    id: 'bid-reviewer',
    keywords: ['bid', 'bids', 'reviewer', 'opportunity', 'scam', 'bid email', 'evals', 'evaluation', 'test set'],
    questions: ['What is the bid reviewer?', 'Has she built evals?'],
    answer:
      'The Bid Opportunity Reviewer is a read-only advisory agent that screens bid emails. It checks for scams, reviews the evidence, judges client fit and gives a bid/no-bid recommendation. Jenny tested it against a 10-bid set of fictional bids she built.',
    next: ['Has she built agents?', 'Tell me about the knowledge hub']
  },
  {
    id: 'agents',
    keywords: ['agent', 'agents', 'agentic', 'llm', 'automation', 'tool use', 'orchestration'],
    questions: ['Has she built agents?', 'What agent work has she done?'],
    answer:
      'Yes. At work she built a multi-agent knowledge hub and a bid-screening agent. Before that she trained multimodal agents at Adept. On her own she built PERSEI, a multi-agent orchestration hub where you plug in your own API keys.',
    next: ['What is PERSEI?', 'What are her skills?']
  },
  {
    id: 'adept',
    keywords: ['adept', 'multimodal', 'vendor', 'team', 'lead', 'leadership', 'manage', 'managed', 'coordinate'],
    questions: ['What did she do at Adept?', 'Has she led a team?'],
    answer:
      'At Adept, Jenny worked on multimodal agent training and coordinated a 25-person vendor team, keeping quality consistent as guidelines changed.',
    next: ['What did she do at Meta?', 'Tell me about her experience']
  },
  {
    id: 'meta',
    keywords: ['meta', 'facebook', 'quality', 'governance', 'pre production'],
    questions: ['What did she do at Meta?'],
    answer: 'At Meta, Jenny worked in pre-production quality governance, checking the quality of AI data before it reached production.',
    next: ['What did she do at Adept?', 'What did she do at Tesla?']
  },
  {
    id: 'carvana',
    keywords: ['carvana', 'nlp', 'sql', 'language', 'data analysis'],
    questions: ['What did she do at Carvana?', 'Does she know SQL?'],
    answer: 'At Carvana, Jenny did NLP data work and SQL analysis.',
    next: ['What did she do at Tesla?', 'What are her skills?']
  },
  {
    id: 'tesla',
    keywords: ['tesla', 'computer vision', 'vision', 'annotation', 'labeling', 'autopilot'],
    questions: ['What did she do at Tesla?'],
    answer: 'At Tesla, Jenny labeled data for computer vision models. It’s where her AI path started.',
    next: ['What did she do at Carvana?', 'How did she get into AI?']
  },
  {
    id: 'skills',
    keywords: ['skill', 'skills', 'stack', 'tech', 'tools', 'languages', 'technologies', 'know', 'strengths', 'good at'],
    questions: ['What are her skills?', 'What tools does she use?'],
    answer:
      'AI: agents, retrieval over company data, access control, evals and prompt design. Tools: Claude, OpenAI, Notion, Next.js, React, React Native, Vercel, GitHub, SharePoint, Microsoft Graph and Entra ID. Data: SQL, NLP and computer vision datasets.',
    next: ['Has she built agents?', 'What has she built?']
  },
  {
    id: 'projects',
    keywords: ['project', 'projects', 'built', 'build', 'portfolio', 'made', 'created', 'side project', 'demo'],
    questions: ['What has she built?', 'Show me her projects'],
    answer:
      'At work: an AI Knowledge Hub and a Bid Opportunity Reviewer agent. For herself: an AI News Feed, a Command Center, an Interview Prep tool and an Events Journal, all running on Notion with Claude on top. Side projects: PERSEI and Volt. You can try demos of the daily tools on this site.',
    next: ['Tell me about the AI News Feed', 'How was this website built?']
  },
  {
    id: 'news',
    keywords: ['news', 'feed', 'keep up', 'stay updated', 'ai talk', 'trends', 'current events'],
    questions: ['Tell me about the AI News Feed', 'How does she keep up with AI?'],
    answer:
      'Scheduled pulls three times a day fill Jenny’s Notion with AI stories, each explained in plain terms and technical terms, plus why it matters. It also tracks models and weekly talking points. There’s a demo on the News page.',
    next: ['What is the Command Center?', 'What AI events does she go to?']
  },
  {
    id: 'command',
    keywords: ['command center', 'command', 'productivity', 'goals', 'habits', 'planning', 'organized'],
    questions: ['What is the Command Center?'],
    answer:
      'The Command Center is Jenny’s system for the year: goals break down into daily tasks and habits, with a weekly review. It lives in Notion with a Claude app on top. There’s a demo on the Command page.',
    next: ['Tell me about Interview Prep', 'What has she built?']
  },
  {
    id: 'prep',
    keywords: ['interview prep', 'interview', 'prep', 'star', 'practice'],
    questions: ['Tell me about Interview Prep'],
    answer:
      'Interview Prep is a question bank with STAR outlines that Claude drafts from Jenny’s own experience notes, plus a timed practice mode. Try the demo on the Prep page.',
    next: ['What has she built?', 'What are her skills?']
  },
  {
    id: 'events',
    keywords: ['event', 'events', 'meetup', 'meetups', 'conference', 'community', 'panel', 'networking', 'learned'],
    questions: ['What AI events does she go to?', 'Does she go to meetups?'],
    answer:
      'Jenny regularly goes to AI meetups, demo nights and panels, and writes up what she learns. The write-ups are on the Events page.',
    next: ['How was this website built?', 'How does she keep up with AI?']
  },
  {
    id: 'site',
    keywords: ['website', 'site', 'this', 'built this', 'nextjs', 'next js', 'vercel', 'notion api', 'chatbot', 'bot', 'you'],
    questions: ['How was this website built?', 'How does this chatbot work?'],
    answer:
      'Jenny built this site with Next.js on Vercel, with Notion as the source of truth. Event write-ups are pulled live from Notion, and only posts she marks Public appear. This chat is a scripted bot: it answers only from information Jenny wrote, so it never makes things up.',
    next: ['What has she built?', 'What are her skills?']
  },
  {
    id: 'persei',
    keywords: ['persei', 'orchestration', 'api keys', 'byok'],
    questions: ['What is PERSEI?'],
    answer: 'PERSEI is Jenny’s side project: a multi-agent orchestration hub where you plug in your own API keys.',
    next: ['What is Volt?', 'Has she built agents?']
  },
  {
    id: 'volt',
    keywords: ['volt', 'mobile', 'app', 'react native', 'expo', 'ios', 'android'],
    questions: ['What is Volt?', 'Has she built mobile apps?'],
    answer: 'Volt is a productivity app Jenny built with React Native and Expo.',
    next: ['What is PERSEI?', 'What has she built?']
  },
  {
    id: 'why',
    keywords: ['why hire', 'hire', 'why', 'stand out', 'unique', 'different', 'value', 'strength', 'personality', 'like to work'],
    questions: ['Why should we hire her?', 'What makes her different?'],
    answer:
      'Jenny is curious and practical. She looks for the places where AI can genuinely help, then builds the tool. She also uses her own AI systems every day, so she knows what works in real use, not just in demos. Want to talk? Email her at Jenny.truong14@gmail.com.',
    next: ['What has she built?', 'How can I contact her?']
  },
  {
    id: 'roles',
    keywords: ['looking for', 'open to', 'role', 'roles', 'position', 'opportunity', 'hiring', 'available', 'interested in'],
    questions: ['What roles is she looking for?', 'Is she open to work?'],
    answer:
      'Jenny is interested in AI engineering and AI enablement work: building agents and internal tools, and helping teams find where AI fits. To talk specifics, email her at Jenny.truong14@gmail.com.',
    next: ['How can I contact her?', 'Where is she based?']
  },
  {
    id: 'location',
    keywords: ['where', 'location', 'based', 'live', 'remote', 'relocate', 'seattle', 'city', 'onsite', 'hybrid'],
    questions: ['Where is she based?'],
    answer: 'Jenny is based in the Seattle area.',
    next: ['How can I contact her?', 'What roles is she looking for?']
  },
  {
    id: 'contact',
    keywords: ['contact', 'reach', 'email', 'linkedin', 'github', 'connect', 'talk', 'message', 'get in touch'],
    questions: ['How can I contact her?'],
    answer: 'The best way to reach Jenny is email: Jenny.truong14@gmail.com. You can also see her code on GitHub at github.com/404jenny.',
    next: ['What has she built?', 'Who is Jenny?']
  },
  {
    id: 'hello',
    keywords: ['hi', 'hello', 'hey', 'yo', 'sup', 'good morning', 'good afternoon'],
    questions: ['Hi'],
    answer: 'Hi! Ask me anything about Jenny’s work, projects or experience.',
    next: ['Who is Jenny?', 'What has she built?']
  },
  {
    id: 'thanks',
    keywords: ['thanks', 'thank', 'thank you', 'cool', 'great', 'awesome', 'nice'],
    questions: ['Thanks'],
    answer: 'Glad it helped! Anything else you’d like to know about Jenny?',
    next: ['How can I contact her?', 'What has she built?']
  }
];
