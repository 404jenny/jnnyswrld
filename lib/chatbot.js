// Everything the "Ask about Jenny" chat knows. It answers ONLY from this file.
// To teach it something new: add an entry with an id, keywords, a few sample questions and an answer.
// Keywords are matched loosely (plural/ing endings are ignored). Longer phrases count more.

export const starters = [
  'Who are you?',
  'What have you built?',
  'What’s your favorite project?',
  'Are you open to work?'
];

export const EMAIL = 'Jenny.truong14@gmail.com';

export const fallback =
  'Hmm, I don’t have an answer for that one yet! Try asking about my experience, projects or skills, or just email me at Jenny.truong14@gmail.com. I’d love to chat.';

export const entries = [
  {
    id: 'about',
    keywords: ['who', 'introduce', 'yourself', 'summary', 'overview', 'bio', 'engineer', 'ai engineer', 'ai builder', 'title'],
    questions: ['Who are you?', 'Who is Jenny?', 'Tell me about yourself', 'Give me a summary'],
    answer:
      'Hi, I’m Jenny! I’m an AI builder, and I focus on AI solutions and enablement. Basically, I love finding the spots where AI can genuinely help, building the thing, and then helping people actually use it. I started out labeling and auditing AI training data at Tesla, Carvana, Adept and Meta, got super curious, and started building myself. Most recently I was the go-to AI person at ATS Automation!',
    next: ['What have you built?', 'Where have you worked?']
  },
  {
    id: 'background',
    keywords: ['self taught', 'background', 'path', 'journey', 'story', 'how did she get', 'start', 'education', 'degree', 'school', 'learn', 'non traditional'],
    questions: ['How did you get into AI?', 'How did she get into AI?', 'Are you self-taught?'],
    answer:
      'Totally self-taught! I learned AI on the job, labeling and reviewing training data at Tesla, Carvana, Adept and Meta. Honestly, the more I worked with AI, the more curious I got, so I started going to AI events, learning everything I could, and building my own tools. That curiosity hasn’t stopped since.',
    next: ['Where have you worked?', 'Do you go to AI events?']
  },
  {
    id: 'current',
    keywords: ['now', 'current', 'currently', 'today', 'job', 'work now', 'ats', 'intern', 'internship', 'building automation', 'employer'],
    questions: ['What did you do at ATS?', 'Where does she work now?', 'What is her current role?'],
    answer:
      'Most recently I was an Engineering Aide (AI) intern at ATS Automation, a building automation company, from May to August 2026. I was their first dedicated AI specialist, which was so fun! I shipped a role-aware SharePoint agent to the whole company, built an agent that helps sales find the right bids, and ran our AI Hub channel. Right now I’m looking for my next AI role!',
    next: ['Tell me about the SharePoint agent', 'What roles are you looking for?']
  },
  {
    id: 'experience',
    keywords: ['experience', 'worked', 'companies', 'previous', 'history', 'career', 'roles', 'past'],
    questions: ['Where have you worked?', 'Tell me about her experience', 'Where has she worked?'],
    answer:
      'Here’s my path! Tesla, where I labeled data for Autopilot. Carvana, where I cleaned up chatbot training data. Adept, where I helped train a browser agent and led about 25 annotators. Meta, where I audited video data for Segment Anything. And ATS Automation, where I finally got to build and ship agents myself. Scroll to the releases section to see each one!',
    next: ['What did you do at Adept?', 'What did you do at ATS?']
  },
  {
    id: 'knowledge-hub',
    names: ['ai hub'],
    keywords: ['ai hub', 'hub', 'knowledge hub', 'teams', 'channel', 'moderate', 'moderator', 'workshop', 'workshops', 'adoption', 'training', 'coworkers'],
    questions: ['Tell me about the AI Hub', 'How do you help teams adopt AI?'],
    answer:
      'So the AI Hub was our Microsoft Teams channel for all things AI at ATS. I created it and moderated it. I answered coworkers’ questions, helped with safety and privacy worries, shared tips and new features, and ran a hands-on Notion workshop. Honestly, watching people go from nervous to actually using AI every day was one of my favorite parts.',
    next: ['How do you explain tech to non-tech people?', 'Tell me about the SharePoint agent']
  },
  {
    id: 'sharepoint-rag',
    names: ['sharepoint agent', 'sharepoint assistant', 'role aware agent', 'rag demo'],
    keywords: ['sharepoint', 'rag', 'retrieval', 'rbac', 'role based', 'roles', 'permissions', 'access control', 'entra', 'governance', 'source of truth', 'documents', 'company data'],
    questions: ['Tell me about the SharePoint agent', 'Have you built RAG?', 'Do you know RBAC?', 'Have you shipped anything?', 'Has she built RAG?'],
    answer:
      'This is the one I’m proudest of! I shipped a ChatGPT Enterprise agent that answers from SharePoint based on your role, and it went out to the whole company. First I went through the 300+ SharePoint sites I could see (the company has over 2,000) to see what was inside and what was safe for AI. Then I found a real gap: connecting SharePoint directly in ChatGPT could expose everything your account can reach, so IT could’ve pulled HR data. I closed it with an agent-owned service account and Microsoft’s Restricted Content Discovery, then tested with real users before launch. It took two months, and I was learning ChatGPT Enterprise through OpenAI Academy the whole time. Try the concept demo on the RAG page!',
    next: ['What’s your favorite project?', 'How do you test an agent?']
  },
  {
    id: 'bid-reviewer',
    names: ['bid opportunity reviewer', 'bid reviewer', 'bid agent'],
    keywords: ['bid', 'bids', 'reviewer', 'bid opportunity', 'scam', 'bid email', 'test set'],
    questions: ['Tell me about the bid reviewer', 'What is the bid reviewer?', 'Has she built evals?'],
    answer:
      'Oh, I love this one! Our sales team was spending hours digging through noisy inboxes for bid opportunities, so I built an agent on ChatGPT Enterprise to do it. It skims the inbox, tosses the noise, removes duplicates, checks for spoofed senders, and ranks the best bids with advice for the sales manager. The sales manager still makes the final call. I tested it on 10 fictional bids first. You can try the demo on the Bids page!',
    next: ['Have you built other agents?', 'How do you test an agent?']
  },
  {
    id: 'agents',
    keywords: ['agent', 'agents', 'agentic', 'llm', 'automation', 'tool use', 'orchestration'],
    questions: ['Have you built agents?', 'Have you built other agents?', 'Has she built agents?'],
    answer:
      'Yes! At ATS I built two: the Bid Opportunity Reviewer for sales, and a role-aware SharePoint agent for the whole company. Before that, at Adept, I helped train a browser agent and owned its Shopify workflow. On my own, I’m building PERSEI, a multi-agent hub where you plug in your own API keys.',
    next: ['What is PERSEI?', 'What did you do at Adept?']
  },
  {
    id: 'adept',
    names: ['adept'],
    keywords: ['adept', 'multimodal', 'vendor', 'shopify', 'browser agent', 'chrome extension', 'dogfooding', 'annotators', 'computer use'],
    questions: ['What did you do at Adept?', 'What did she do at Adept?'],
    answer:
      'Adept was such a cool experience! We were a brand-new team of five building a browser agent, a Chrome extension that could help you book flights, write emails and work across your tabs. I owned the Shopify workflow: I studied how people actually shop, wrote the guidelines and test prompts (like “add a shirt with a dog on it to my cart”), and led about 25 annotators collecting the data. We also dogfooded it with a screen recorder that caught every click, and engineers used all of it to teach the model to use real websites.',
    next: ['What did you do at Meta?', 'Have you led a team?']
  },
  {
    id: 'meta',
    names: ['meta'],
    keywords: ['meta', 'facebook', 'quality', 'governance', 'pre production', 'sam', 'segment anything', 'fair', 'video', 'audit', 'auditing'],
    questions: ['What did you do at Meta?', 'What did she do at Meta?'],
    answer:
      'At Meta, I worked on Meta FAIR’s Segment Anything video project, which teaches a model to track moving objects in video. Every day I audited 100 to 200 video annotation jobs from vendors, passed or failed each one with specific feedback, and flagged patterns to my project lead so we could fix the guidelines. It taught me a ton about data quality at scale!',
    next: ['What did you do at Adept?', 'What did you do at Carvana?']
  },
  {
    id: 'carvana',
    names: ['carvana'],
    keywords: ['carvana', 'dashboard', 'metrics', 'cross functional', 'product team', 'nlp', 'sql', 'language', 'data analysis', 'bigquery', 'chatbot', 'intent', 'intents', 'classification', 'augmentation'],
    questions: ['What did you do at Carvana?', 'What did she do at Carvana?', 'Do you know SQL?'],
    answer:
      'At Carvana, I helped make our customer chatbot smarter! Say someone types “how do I make a payment?” That’s the “make a payment” intent. I’d pull real conversations for each intent from BigQuery, check how well each message matched, remove the ones that didn’t fit, and write new examples when an intent didn’t have enough. Then every week we’d go over the scores with product and engineering to decide what to fix next.',
    next: ['What did you do at Tesla?', 'What are your skills?']
  },
  {
    id: 'tesla',
    names: ['tesla'],
    keywords: ['tesla', 'computer vision', 'vision', 'annotation', 'labeling', 'autopilot', 'fsd', 'full self driving', 'self driving', 'bounding box'],
    questions: ['What did you do at Tesla?', 'What did she do at Tesla?'],
    answer:
      'Tesla is where it all started! I was a data annotator on the Autopilot team, helping improve Full Self-Driving. I went through driving clips frame by frame and annotated 50 to 100+ images a day, making sure every bounding box was tight and accurate. It’s literally why my website has bounding boxes on it, haha.',
    next: ['What did you do at Carvana?', 'How did you get into AI?']
  },
  {
    id: 'skills',
    keywords: ['skill', 'skills', 'stack', 'tech', 'tools', 'languages', 'technologies', 'know', 'strengths', 'good at'],
    questions: ['What are your skills?', 'What are her skills?', 'What tools do you use?'],
    answer:
      'On the AI side: building agents, RAG, role-based access (RBAC), evals, prompt design, and helping teams actually adopt AI. My everyday tools are Claude, ChatGPT Enterprise, Notion, SharePoint, Microsoft Teams, Next.js, React, Vercel and GitHub. And from my data days: SQL, BigQuery, NLP intent data and computer vision datasets.',
    next: ['Have you built agents?', 'What have you built?']
  },
  {
    id: 'projects',
    keywords: ['project', 'projects', 'built', 'build', 'portfolio', 'made', 'created', 'side project', 'demo'],
    questions: ['What have you built?', 'What has she built?', 'Show me your projects'],
    answer:
      'So many things! At work: the Bid Opportunity Reviewer, a company-wide SharePoint agent, and our AI Hub channel. For myself, I built AI Talk (my AI news feed), jnnyswrld (the planner I run my life from), Interview Coach, and an Events Journal. They all run on Notion with Claude on top, and you can try live demos right here on the site!',
    next: ['Tell me about AI Talk', 'How was this website built?']
  },
  {
    id: 'news',
    names: ['ai talk', 'news feed'],
    keywords: ['news', 'feed', 'keep up', 'stay updated', 'ai talk', 'trends', 'current events'],
    questions: ['Tell me about AI Talk', 'Tell me about the AI News Feed', 'How do you keep up with AI?'],
    answer:
      'AI Talk is how I keep up with AI without it becoming a second job! Three times a day, scheduled pulls fill my Notion with AI news, and each story gets a plain-English and a technical breakdown, plus why it matters. I read it all in an app I built that looks like a newspaper front page. Check out the demo on the News page!',
    next: ['What is jnnyswrld?', 'Do you go to AI events?']
  },
  {
    id: 'command',
    names: ['jnnyswrld', 'jennys world', 'jenny s world', 'command center', 'planner', 'life planner'],
    keywords: ['command center', 'command', 'jnnyswrld', 'planner', 'productivity', 'goals', 'habits', 'planning', 'organized'],
    questions: ['What is jnnyswrld?', 'What is the Command Center?'],
    answer:
      'jnnyswrld is the planner I literally run my life from! It’s a Claude app on top of my Notion: my day, calendar, to-dos, habits, a scrapbook diary, a money tracker, and even a bucket list, all synced both ways. I open it every single day. The demo on the Command page uses sample data.',
    next: ['Tell me about Interview Coach', 'What have you built?']
  },
  {
    id: 'prep',
    names: ['interview coach'],
    keywords: ['interview coach', 'interview prep', 'interview', 'prep', 'star', 'practice'],
    questions: ['Tell me about Interview Coach'],
    answer:
      'Interview Coach is my rehearsal app! It helps me learn my answers step by step, quiz myself, and practice my STAR stories until they actually sound like me. You type in the company and role once, and every answer fills them in. Try the demo on the Prep page!',
    next: ['What have you built?', 'What are your skills?']
  },
  {
    id: 'events',
    names: ['camp ai', 'events journal'],
    keywords: ['event', 'events', 'meetup', 'meetups', 'conference', 'community', 'panel', 'networking', 'learned', 'camp', 'ravenna', 'initiative'],
    questions: ['Do you go to AI events?', 'What AI events does she go to?', 'Does she go to meetups?'],
    answer:
      'Yes, I love them! I go to AI meetups and demo nights whenever I can. At Camp AI, a Seattle meetup hosted by Auth0, I learned about Ravenna, an AI service desk tool, and brought it back to my team at ATS as an option while we were evaluating service desk replacements. I emailed the team everything I’d learned. That’s my favorite part: bringing something new back to people who can use it.',
    next: ['How was this website built?', 'How do you keep up with AI?']
  },
  {
    id: 'site',
    keywords: ['website', 'site', 'this', 'built this', 'nextjs', 'next js', 'vercel', 'notion api', 'chatbot', 'bot', 'you'],
    questions: ['How was this website built?', 'How does this chatbot work?'],
    answer:
      'I built this site with Next.js on Vercel, and Notion is my source of truth! The design is inspired by where I started, labeling data, which is why everything has bounding boxes. And this chat? It runs on a free AI model, but it can only answer from things I actually wrote about my work, so it won’t make stuff up about me. If the AI is ever unavailable, it switches to my scripted answers.',
    next: ['What have you built?', 'What are your skills?']
  },
  {
    id: 'game',
    names: ['hundred hearths', 'the hundred hearths', 'emberreach'],
    keywords: ['game', 'games', 'hundred hearths', 'hearths', 'emberreach', 'crowns', 'medieval', 'pixel', 'fun', 'creative', 'hobby', 'hobbies'],
    questions: ['Do you build games?', 'What is The Hundred Hearths?', 'What do you build for fun?'],
    answer:
      'Yes! The Hundred Hearths is my medieval dynasty game, inspired by Crusader Kings and Game of Thrones. I build it with Claude and design the pixel-art characters myself. It’s my favorite way to play while I learn.',
    next: ['What is PERSEI?', 'What have you built?']
  },
  {
    id: 'persei',
    names: ['persei'],
    keywords: ['persei', 'orchestration', 'api keys', 'byok'],
    questions: ['What is PERSEI?'],
    answer:
      'PERSEI is my side project: a multi-agent hub where you plug in your own API keys and run agents together. I’m taking a little break from it right now, but I’ll definitely be back!',
    next: ['Have you built agents?', 'What have you built?']
  },
  {
    id: 'coding',
    keywords: ['code', 'coding', 'coder', 'programming', 'programmer', 'developer', 'how technical', 'technical are you', 'write code', 'learn to code'],
    questions: ['Do you know how to code?', 'How technical are you?', 'Can she code?'],
    answer:
      'Real talk: I’m not a classically trained coder, and I won’t pretend to be! I learn by reverse engineering. I build with Claude, then go through the scripts and code it gives me piece by piece until I understand what each part does and why. That’s how I shipped this whole site, the demos, and my own AI tools. I’m a fast learner when I’m building something real.',
    next: ['What have you built?', 'What are your skills?']
  },
  {
    id: 'why',
    keywords: ['why hire', 'hire', 'why', 'stand out', 'unique', 'different', 'value', 'strength', 'personality', 'like to work'],
    questions: ['Why should we hire her?', 'What makes her different?'],
    answer:
      'Honestly? I’m curious and practical. I love finding the spots where AI can genuinely help, and then actually building the thing. I’ve seen AI from every side: labeling the data, auditing it, training agents, and shipping them to a whole company. I also use my own AI tools every single day, so I know what works in real life, not just in demos. And I care a lot about meaningful work. I love getting people on board with AI, teaching good habits, and making their work faster and less painful. I’d love to chat! Email me at Jenny.truong14@gmail.com.',
    next: ['What have you built?', 'How can I reach you?']
  },
  {
    id: 'roles',
    keywords: ['looking for', 'open to', 'role', 'roles', 'position', 'opportunity', 'hiring', 'available', 'interested in'],
    questions: ['Are you open to work?', 'What roles are you looking for?', 'What roles is she looking for?', 'Is she open to work?'],
    answer:
      'Yes, I’m open to work! I’m looking for AI solutions and AI enablement roles: building agents and internal tools, and helping teams figure out where AI fits. I honestly didn’t know these roles existed until my work led me to them, and I’ve been hooked ever since. If that sounds like your team, email me at Jenny.truong14@gmail.com!',
    next: ['How can I reach you?', 'Where are you based?']
  },
  {
    id: 'location',
    keywords: ['where', 'location', 'based', 'live', 'remote', 'relocate', 'seattle', 'city', 'onsite', 'hybrid'],
    questions: ['Where are you based?', 'Where is she based?'],
    answer:
      'I’m in the Seattle area!',
    next: ['How can I reach you?', 'What roles are you looking for?']
  },
  {
    id: 'resume',
    keywords: ['resume', 'cv', 'résumé', 'download', 'pdf'],
    questions: ['Can I see your resume?', 'Where is her resume?', 'Can I download your resume?'],
    answer:
      'Yes, happy to share it! Just email me at Jenny.truong14@gmail.com or send me a message on LinkedIn at linkedin.com/in/vuong-anh-truong, and I’ll send it right over.',
    next: ['What roles are you looking for?', 'What have you built?']
  },
  {
    id: 'contact',
    keywords: ['contact', 'reach', 'email', 'linkedin', 'github', 'connect', 'talk', 'message', 'get in touch'],
    questions: ['How can I reach you?', 'How can I contact her?'],
    answer:
      'Email is the best way: Jenny.truong14@gmail.com. You can also find me on LinkedIn at linkedin.com/in/vuong-anh-truong, or check out my code on GitHub at github.com/404jenny. I’d love to hear from you!',
    next: ['What have you built?', 'Who are you?']
  },
  // From the Interview Prep question bank. Facts only; approach answers describe how Jenny works.
  {
    id: 'prep-lead',
    keywords: ['without authority', 'influence', 'led', 'leading', 'leader', 'coordinated', 'vendor team', 'team lead', 'lead a team', 'leadership', 'managed', 'manage people'],
    questions: ['Have you led a team?', 'Tell me about a time you led without formal authority.', 'Has she led a team?'],
    answer:
      'At Adept, I led about 25 vendor annotators on our Shopify workflow. I wasn’t their manager, so it was all about clear guidelines, quick feedback, and keeping quality consistent every time the guidelines changed. Then I handed the data to engineers to train the model. It was really fun getting to build a workflow and see a whole team run with it!',
    next: ['Tell me about a time you learned something fast', 'What did you do at Adept?']
  },
  {
    id: 'prep-learn',
    keywords: ['learn fast', 'learn quickly', 'quick learner', 'new skill', 'ramp up', 'figure out', 'challenge', 'difficult', 'hard problem'],
    questions: ['Tell me about a time you learned something fast', 'Describe a project where you had to learn something fast.', 'Is she a fast learner?'],
    answer:
      'ATS is the best example! I’d used ChatGPT before, but never in an enterprise setting. So I dove in: researched OpenAI and ChatGPT Enterprise, worked through OpenAI Academy tutorials, and learned as I built. Two months later, I’d audited the company’s SharePoint and shipped a role-aware agent to everyone in the company.',
    next: ['Tell me about the SharePoint agent', 'How did you get into AI?']
  },
  {
    id: 'prep-rag',
    keywords: ['fine tuning', 'fine tune', 'finetune', 'retrieval vs', 'rag vs', 'when to use rag'],
    questions: ['When would you use retrieval instead of fine-tuning?', 'Retrieval or fine-tuning?'],
    answer:
      'My take: use retrieval when the facts change a lot, or when you need sources and access control, like my SharePoint agent. Use fine-tuning when you need a consistent style or format. A lot of the time it’s both: fine-tune the format, retrieve the facts!',
    next: ['Tell me about the SharePoint agent', 'How do you test an agent?']
  },
  {
    id: 'prep-evals',
    keywords: ['evaluate', 'evaluation', 'evals', 'test', 'testing', 'test her', 'test their', 'test agent', 'before shipping', 'quality', 'measure', 'accuracy'],
    questions: ['How do you test an agent?', 'How do you evaluate an agent before shipping it?', 'How does she evaluate agents?'],
    answer:
      'I always decide what “good” looks like first, then test against a set with the right answers, including the tricky cases. For my bid agent, I wrote 10 fictional bids with an answer key, and when it missed one, I added a rule to fix it. For the SharePoint agent, real users tested it in two rounds before launch. And for anything an agent would act on, a person stays in the loop.',
    next: ['Tell me about the bid reviewer', 'How would you stop prompt injection?']
  },
  {
    id: 'prep-design',
    keywords: ['design', 'system design', 'architecture', 'architect', 'internal assistant', 'company documents', 'enterprise'],
    questions: ['Design an internal assistant over company documents.', 'How would she design an internal AI assistant?'],
    answer:
      'I’d bring in the documents with their permissions attached, search using the person’s identity so they only see what they’re allowed to, answer with sources, and log usage so it keeps improving. It’s pretty much what I did with my SharePoint agent at ATS!',
    next: ['Tell me about the SharePoint agent', 'How do you test an agent?']
  },
  {
    id: 'prep-injection',
    keywords: ['prompt injection', 'injection', 'security', 'safe', 'safety', 'guardrails', 'jailbreak', 'secure'],
    questions: ['How would you stop prompt injection?', 'How would you stop prompt injection in a tool-using agent?'],
    answer:
      'Treat anything from outside as data, not instructions! Give agents only the tools they really need, ask for confirmation before anything you can’t undo, and keep testing. That’s why my bid agent checks senders for spoofed links and only recommends; people make the final call.',
    next: ['Tell me about the bid reviewer', 'How do you test an agent?']
  },
  {
    id: 'prep-enablement',
    keywords: ['enablement', 'why ai', 'motivation', 'motivated', 'passion', 'passionate', 'why do you want', 'adoption', 'help teams'],
    questions: ['Why do you want to work in AI?', 'Why do you want to work on AI enablement?'],
    answer:
      'Because I already do it every day for myself, and I love it! I use AI to run my news, my planner and my interview prep. Coming from a non-traditional path, I’m also really good at explaining AI in plain language. At ATS, watching coworkers go from nervous to confident with AI was the best feeling, and I want to do that for whole teams.',
    next: ['What would you do in your first 90 days?', 'What roles are you looking for?']
  },
  {
    id: 'prep-90',
    keywords: ['90 days', 'first 90', 'first month', 'onboarding', 'first weeks', 'plan', 'approach', 'start the job'],
    questions: ['What would you do in your first 90 days?', 'What would she do in her first 90 days?'],
    answer:
      'Listen first! I’d map how people actually work and where it hurts. Then I’d ship one quick win so people can feel the difference, set up evals and guardrails so the tools stay trustworthy, and teach through office hours and simple guides.',
    next: ['Why do you want to work in AI?', 'How can I reach you?']
  },
  {
    id: 'favorite',
    keywords: ['favorite', 'proud', 'proudest', 'best project', 'fun fact', 'fun'],
    questions: ['What’s your favorite project?', 'What are you proudest of?', 'Tell me a fun fact'],
    answer:
      'Ooh, tough one! For work, it’s my SharePoint agent, because it went out to the whole company and I caught a real security gap before launch. For fun, it’s jnnyswrld, the planner I run my life from. Fun fact: this website has bounding boxes everywhere because my AI journey started with drawing them at Tesla!',
    next: ['Tell me about the SharePoint agent', 'What is jnnyswrld?']
  },
  {
    id: 'explain',
    keywords: ['explain technical', 'explain tech', 'explain ai', 'explain complex', 'explain things', 'non technical', 'nontechnical', 'non-technical', 'communicate', 'communication'],
    questions: ['How do you explain tech to non-tech people?', 'How do you explain technical information to nontechnical users?'],
    answer:
      'I start with why it matters to them, not how it works! Then I use plain words and an everyday comparison, show a quick demo on their own work, and ask them to try it themselves. That’s how I ran my Notion workshop at ATS, and how I answered questions in our AI Hub channel.',
    next: ['Tell me about the AI Hub', 'Why do you want to work in AI?']
  },
  {
    id: 'hello',
    keywords: ['hi', 'hello', 'hey', 'yo', 'sup', 'good morning', 'good afternoon'],
    questions: ['Hi'],
    answer:
      'Hi there! I’m Jenny. Ask me anything about my work, projects or experience!',
    next: ['Who are you?', 'What have you built?']
  },
  {
    id: 'thanks',
    keywords: ['thanks', 'thank', 'thank you', 'cool', 'great', 'awesome', 'nice'],
    questions: ['Thanks'],
    answer:
      'Yay, glad it helped! Anything else you want to know?',
    next: ['How can I reach you?', 'What have you built?']
  }
];
