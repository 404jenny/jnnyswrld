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
      'Jenny is an AI builder, focused on AI solutions and enablement. She started out labeling and auditing AI training data at Tesla, Carvana, Adept and Meta, got curious, and started building with AI herself. Most recently at ATS Automation she became the company’s go-to person for AI, shipping agents and helping coworkers use AI safely. She’s happiest finding the problem, building the solution, and helping people actually use it.',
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
      'Most recently, Jenny was an Engineering Aide (AI) intern at ATS Automation, a building automation company, from May to August 2026. She became the company’s go-to person for AI: she shipped a role-aware SharePoint agent company-wide, built an agent that finds and ranks bid opportunities, and moderated the AI Hub channel in Teams. She’s now looking for her next AI role.',
    next: ['Tell me about the AI Hub', 'What is the bid reviewer?']
  },
  {
    id: 'experience',
    keywords: ['experience', 'resume', 'cv', 'worked', 'companies', 'previous', 'history', 'career', 'roles', 'past'],
    questions: ['Tell me about her experience', 'Where has she worked?'],
    answer:
      'In order: ATS Automation (Engineering Aide (AI) intern, 2026), Meta (quality auditing for the Segment Anything video project), Adept (a browser agent, where she owned the Shopify workflow and led about 25 vendor annotators), Carvana (chatbot intent data in BigQuery) and Tesla (data annotation for Autopilot and Full Self-Driving).',
    next: ['What did she do at Adept?', 'What did she do at Meta?']
  },
  {
    id: 'knowledge-hub',
    keywords: ['ai hub', 'hub', 'knowledge hub', 'teams', 'channel', 'moderate', 'moderator', 'workshop', 'workshops', 'adoption', 'training', 'coworkers'],
    questions: ['Tell me about the AI Hub', 'How does she help teams adopt AI?'],
    answer:
      'The AI Hub was ATS’s Microsoft Teams channel for AI, and Jenny moderated it. She answered coworkers’ questions about using AI, handled safety and privacy concerns, shared tips and updates, and ran hands-on workshops.',
    next: ['What is the bid reviewer?', 'What are her skills?']
  },
  {
    id: 'sharepoint-rag',
    keywords: ['sharepoint', 'rag', 'retrieval', 'rbac', 'role based', 'roles', 'permissions', 'access control', 'entra', 'governance', 'source of truth', 'documents', 'company data'],
    questions: ['Has she built RAG?', 'Tell me about the SharePoint agent', 'Does she know RBAC?', 'Has she shipped anything?'],
    answer:
      'At ATS, Jenny shipped a ChatGPT Enterprise agent that answers from approved SharePoint sites based on each person’s role, and it went out to the whole company. She audited every SharePoint site she could access and got the approved list signed off by leadership. Then she found a real gap: if someone connected SharePoint directly inside ChatGPT, it exposed everything their account could reach, so IT could pull HR data. She closed it with an agent-owned service account and Microsoft’s Restricted Content Discovery, a new security layer released near the end of the project, then tested with real users in two rounds, including a 10-prompt evaluation. The project took two months, and she ramped up on ChatGPT Enterprise through OpenAI Academy along the way. There’s a concept demo on the RAG page.',
    next: ['How does she evaluate agents?', 'What is the bid reviewer?']
  },
  {
    id: 'bid-reviewer',
    keywords: ['bid', 'bids', 'reviewer', 'bid opportunity', 'scam', 'bid email', 'test set'],
    questions: ['What is the bid reviewer?', 'Has she built evals?'],
    answer:
      'The Bid Opportunity Reviewer is an agent Jenny built on ChatGPT Enterprise for a sales team. It skims Outlook inboxes, filters out the noise, removes duplicate opportunities, checks senders for spoofed links, and ranks the best bids by scope fit, client fit, deadline, value and risk. It recommends which to pursue, with advice for the sales manager, but sales makes the final bid/no-bid call. She tested it on a 10-bid set of fictional bids. Try the demo on the Bids page.',
    next: ['Has she built agents?', 'Tell me about the AI Hub']
  },
  {
    id: 'agents',
    keywords: ['agent', 'agents', 'agentic', 'llm', 'automation', 'tool use', 'orchestration'],
    questions: ['Has she built agents?', 'What agent work has she done?'],
    answer:
      'Yes. At work she built a bid-screening agent on ChatGPT Enterprise. Before that, at Adept, she helped train a browser agent and owned its Shopify workflow. On her own she built PERSEI, a multi-agent orchestration hub where you plug in your own API keys.',
    next: ['What is PERSEI?', 'What are her skills?']
  },
  {
    id: 'adept',
    keywords: ['adept', 'multimodal', 'vendor', 'shopify', 'browser agent', 'chrome extension', 'dogfooding', 'annotators', 'computer use'],
    questions: ['What did she do at Adept?'],
    answer:
      'Adept built a browser agent, a Chrome extension that helps knowledge workers with everyday tasks like booking flights, writing emails and working across tabs. Jenny was part of a new five-person team building up its in-house model, and she owned the Shopify workflow: she studied how people use Shopify, wrote guidelines and test prompts (like “add a shirt with a dog on it to my cart”), and led about 25 vendor annotators collecting interaction data. The team also dogfooded the agent with an in-house screen recorder that captured every click and keystroke, and engineers used that data to teach the model how to use real websites.',
    next: ['What did she do at Meta?', 'Tell me about her experience']
  },
  {
    id: 'meta',
    keywords: ['meta', 'facebook', 'quality', 'governance', 'pre production', 'sam', 'segment anything', 'fair', 'video', 'audit', 'auditing'],
    questions: ['What did she do at Meta?'],
    answer: 'At Meta, Jenny worked on Meta FAIR’s Segment Anything video project, which teaches a model to recognize and track moving objects in video. She audited 100 to 200 video annotation jobs a day from third-party vendors, passing or failing each with specific feedback, tracked trends in Google Sheets, escalated patterns to her project lead, and helped refine the guidelines.',
    next: ['What did she do at Adept?', 'What did she do at Tesla?']
  },
  {
    id: 'carvana',
    keywords: ['carvana', 'dashboard', 'metrics', 'cross functional', 'product team', 'nlp', 'sql', 'language', 'data analysis', 'bigquery', 'chatbot', 'intent', 'intents', 'classification', 'augmentation'],
    questions: ['What did she do at Carvana?', 'Does she know SQL?'],
    answer: 'At Carvana, Jenny improved the customer chatbot by curating its intent data. For each intent, like making a payment, she queried real conversations in BigQuery with SQL, reviewed how confidently each message matched the intent, removed the ones that didn’t fit, and wrote new example sentences when an intent was short on data. That’s data cleaning and augmentation for an intent classifier. The team tracked each intent’s scores on a metrics dashboard, and every week she reviewed them with product and engineering to agree on what had improved and where to focus next.',
    next: ['What did she do at Tesla?', 'What are her skills?']
  },
  {
    id: 'tesla',
    keywords: ['tesla', 'computer vision', 'vision', 'annotation', 'labeling', 'autopilot', 'fsd', 'full self driving', 'self driving', 'bounding box'],
    questions: ['What did she do at Tesla?'],
    answer: 'At Tesla, Jenny was a data annotator on the Autopilot team, helping improve Full Self-Driving. She reviewed driving clips frame by frame and annotated 50 to 100+ images a day with tight, accurate bounding boxes, kept only the frames worth labeling, joined regular guideline syncs, and gave feedback to her team lead. It’s where her AI path started.',
    next: ['What did she do at Carvana?', 'How did she get into AI?']
  },
  {
    id: 'skills',
    keywords: ['skill', 'skills', 'stack', 'tech', 'tools', 'languages', 'technologies', 'know', 'strengths', 'good at'],
    questions: ['What are her skills?', 'What tools does she use?'],
    answer:
      'AI: agents, RAG, role-based access (RBAC), evals, prompt design, and helping teams adopt AI. Tools: Claude, ChatGPT Enterprise, SharePoint, Notion, Next.js, React, React Native, Vercel, GitHub and Microsoft Teams. Data: SQL and BigQuery, NLP intent data, and computer vision datasets.',
    next: ['Has she built agents?', 'What has she built?']
  },
  {
    id: 'projects',
    keywords: ['project', 'projects', 'built', 'build', 'portfolio', 'made', 'created', 'side project', 'demo'],
    questions: ['What has she built?', 'Show me her projects'],
    answer:
      'At work: a Bid Opportunity Reviewer agent, a company-wide SharePoint agent that answers by role, and moderating the company’s AI Hub channel in Teams. For herself: an AI News Feed, a Command Center, an Interview Coach and an Events Journal, all running on Notion with Claude on top. Side project: PERSEI. You can try demos of the daily tools on this site.',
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
    next: ['Tell me about Interview Coach', 'What has she built?']
  },
  {
    id: 'prep',
    keywords: ['interview coach', 'interview prep', 'interview', 'prep', 'star', 'practice'],
    questions: ['Tell me about Interview Coach'],
    answer:
      'Interview Coach is Jenny’s rehearsal app. She learns her answers step by step, quizzes herself, and practices STAR stories until they sound natural, with Claude checking what she covered. Try the demo on the Prep page.',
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
    next: ['Has she built agents?', 'What has she built?']
  },
  {
    id: 'volt',
    keywords: ['volt', 'mobile', 'app', 'react native', 'expo', 'ios', 'android'],
    questions: ['What is Volt?', 'Has she built mobile apps?'],
    answer: 'Jenny built Volt, a React Native productivity app with a real backend and sign-in, going from zero mobile experience to a working app. It’s archived now while she focuses on AI projects.',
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
      'Jenny is interested in AI solutions and AI enablement work: building agents and internal tools, and helping teams find where AI fits. To talk specifics, email her at Jenny.truong14@gmail.com.',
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
  // From the Interview Prep question bank. Facts only; approach answers describe how Jenny works.
  {
    id: 'prep-lead',
    keywords: ['without authority', 'influence', 'led', 'leading', 'leader', 'coordinated', 'vendor team', 'team lead', 'lead a team', 'leadership', 'managed', 'manage people'],
    questions: ['Tell me about a time you led without formal authority.', 'Has she led a team?', 'Does she have leadership experience?'],
    answer:
      'At Adept, Jenny led about 25 vendor annotators on the Shopify workflow for a browser agent. She wrote the guidelines and test prompts, kept the data consistent and high quality as the guidelines changed, and handed it to engineers to train the model.',
    next: ['Describe a project where she had to learn fast', 'What did she do at Adept?']
  },
  {
    id: 'prep-learn',
    keywords: ['learn fast', 'learn quickly', 'quick learner', 'new skill', 'ramp up', 'figure out', 'challenge', 'difficult', 'hard problem'],
    questions: ['Describe a project where you had to learn something fast.', 'Describe a project where she had to learn fast', 'Is she a fast learner?'],
    answer:
      'At ATS, Jenny had used ChatGPT but never in an enterprise setting. She ramped up by researching OpenAI and ChatGPT Enterprise and working through OpenAI Academy tutorials, then audited the company’s SharePoint for AI safety and shipped a role-aware agent to everyone in the company.',
    next: ['Tell me about the AI Hub', 'How did she get into AI?']
  },
  {
    id: 'prep-rag',
    keywords: ['fine tuning', 'fine tune', 'finetune', 'retrieval vs', 'rag vs', 'when to use rag'],
    questions: ['When would you use retrieval instead of fine-tuning?', 'Retrieval or fine-tuning?'],
    answer:
      'Jenny’s take: use retrieval when facts change often or you need citations and access control. Use fine-tuning when you need a consistent style or format. Often the answer is both: fine-tune the format, retrieve the facts.',
    next: ['Tell me about the AI Hub', 'How does she evaluate agents?']
  },
  {
    id: 'prep-evals',
    keywords: ['evaluate', 'evaluation', 'evals', 'test', 'testing', 'test her', 'test their', 'test agent', 'before shipping', 'quality', 'measure', 'accuracy'],
    questions: ['How do you evaluate an agent before shipping it?', 'How does she evaluate agents?'],
    answer:
      'Jenny defines what success looks like for each task, then tests against a labeled set, including tricky cases. For the bid-screening agent at ATS she built a 10-bid test set of fictional bids. She also keeps a human in the loop for anything the agent would act on.',
    next: ['What is the bid reviewer?', 'How would she stop prompt injection?']
  },
  {
    id: 'prep-design',
    keywords: ['design', 'system design', 'architecture', 'architect', 'internal assistant', 'company documents', 'enterprise'],
    questions: ['Design an internal assistant over company documents.', 'How would she design an internal AI assistant?'],
    answer:
      'Jenny’s approach: bring in documents with their permissions attached, search them using the user’s identity as a filter so people only see what they’re allowed to, answer with sources, and log usage to keep improving it.',
    next: ['Tell me about the AI Hub', 'How does she evaluate agents?']
  },
  {
    id: 'prep-injection',
    keywords: ['prompt injection', 'injection', 'security', 'safe', 'safety', 'guardrails', 'jailbreak', 'secure'],
    questions: ['How would you stop prompt injection in a tool-using agent?', 'How would she stop prompt injection?'],
    answer:
      'Treat anything from outside as data, not instructions. Give agents only the tools they need, ask for confirmation before anything irreversible, and keep testing it. Her bid-screening agent at ATS is read-only for that reason.',
    next: ['What is the bid reviewer?', 'How does she evaluate agents?']
  },
  {
    id: 'prep-enablement',
    keywords: ['enablement', 'why ai', 'motivation', 'motivated', 'passion', 'passionate', 'why do you want', 'adoption', 'help teams'],
    questions: ['Why do you want to work on AI enablement?', 'Why does she want to work in AI?'],
    answer:
      'Jenny already does it for herself every day with her news feed, command center and interview prep tools, and she loves turning repetitive work into tools. Coming from a non-traditional path, she’s good at explaining AI in plain language, and she wants to help whole teams find where AI fits.',
    next: ['What would she do in her first 90 days?', 'What roles is she looking for?']
  },
  {
    id: 'prep-90',
    keywords: ['90 days', 'first 90', 'first month', 'onboarding', 'first weeks', 'plan', 'approach', 'start the job'],
    questions: ['What would you do in your first 90 days?', 'What would she do in her first 90 days?'],
    answer:
      'Listen first: map how people work and where the pain points are. Then ship one quick win, set up evaluations and guardrails so AI tools stay trustworthy, and teach through office hours and simple docs.',
    next: ['Why does she want to work in AI?', 'How can I contact her?']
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
