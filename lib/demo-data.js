// Sample data for the public demos. None of it comes from Jenny's Notion.

export const news = [
  {
    id: 'n1', topic: 'Models', time: 'Morning pull', hot: true,
    title: 'An open-weight coding model closes the gap with closed models',
    plain: 'A free model you can run yourself now writes code nearly as well as the paid ones. Small teams get strong coding help without sending code to a vendor.',
    tech: 'Reported pass rates on a public software-engineering benchmark land within a few points of frontier closed models, at a size that fits on one high-memory GPU node.',
    why: 'Self-hosting becomes realistic for companies with strict data rules.',
    sources: 2
  },
  {
    id: 'n2', topic: 'Agents', time: 'Morning pull',
    title: 'Agent frameworks converge on a shared tool protocol',
    plain: 'AI assistants are starting to plug into apps the same way, like USB for AI. Build a connector once and many assistants can use it.',
    tech: 'Major frameworks now ship native client support for a common tool and context protocol, replacing per-vendor function-calling adapters.',
    why: 'Internal tools built once can serve every assistant a team uses.',
    sources: 3
  },
  {
    id: 'n3', topic: 'Policy', time: 'Midday pull',
    title: 'New guidance asks companies to label AI-generated customer messages',
    plain: 'Businesses may need to say when a chatbot, not a person, is writing to you.',
    tech: 'Draft rules require disclosure on automated outbound messages and retention of the prompts used to generate them.',
    why: 'Support and sales teams using AI drafting need disclosure flows.',
    sources: 2
  },
  {
    id: 'n4', topic: 'Research', time: 'Midday pull',
    title: 'Study: smaller models plus retrieval beat larger models on company Q&A',
    plain: 'Giving a small AI the right documents works better than using a giant AI that guesses.',
    tech: 'On enterprise QA sets, an 8B model with tuned retrieval outscored a much larger model without retrieval, at a fraction of the inference cost.',
    why: 'Supports investing in search and data quality over bigger models.',
    sources: 1
  },
  {
    id: 'n5', topic: 'Tools', time: 'Evening pull',
    title: 'Spreadsheet apps add built-in agents that edit across tabs',
    plain: 'You can ask your spreadsheet to clean, merge and summarize data in plain English.',
    tech: 'Agents get read and write access to workbook ranges with an undo log, and can call formulas and pivots as tools.',
    why: 'A big chunk of ops reporting work becomes one prompt.',
    sources: 2
  },
  {
    id: 'n6', topic: 'Agents', time: 'Evening pull',
    title: 'Security researchers show prompt injection through shared calendar invites',
    plain: 'A hidden message in a meeting invite tricked an AI assistant into doing things the user never asked for.',
    tech: 'Instructions embedded in event descriptions were followed by assistants with calendar and email tool access; mitigations include tool-call confirmation and content provenance tagging.',
    why: 'Any agent reading outside content needs guardrails before it can act.',
    sources: 3
  }
];

export const models = [
  { name: 'Frontier model A', type: 'Closed', note: 'Best for long agent tasks' },
  { name: 'Open coding model', type: 'Open weight', note: 'Self-hostable, strong at code' },
  { name: 'Small fast model', type: 'Closed', note: 'Cheap routing and classification' }
];

export const talkingPoints = [
  'Retrieval quality matters more than model size for internal Q&A.',
  'Agents that read outside content need confirmation before acting.',
  'A shared tool protocol means building connectors once.'
];

export const command = {
  goals: [
    { name: 'Ship the JNNYSWRLD showcase', area: 'Career', progress: 70 },
    { name: 'Strength training 3x a week', area: 'Health', progress: 55 },
    { name: 'Read 12 books', area: 'Growth', progress: 40 },
    { name: 'Build a 6-month savings buffer', area: 'Money', progress: 30 }
  ],
  tasks: [
    { id: 't1', text: 'Publish one event write-up', goal: 'Career', done: true },
    { id: 't2', text: 'Add demo pages to the site', goal: 'Career', done: false },
    { id: 't3', text: 'Leg day', goal: 'Health', done: false },
    { id: 't4', text: '30 minutes of reading', goal: 'Growth', done: false },
    { id: 't5', text: 'Review weekly budget', goal: 'Money', done: false }
  ],
  habits: ['Gym', 'Walk the dog', 'Read', 'Journal'],
  // 7 days, Mon to Sun, true = done
  habitLog: [
    [true, false, true, false, true, false, false],
    [true, true, true, true, true, true, false],
    [true, true, false, true, true, false, false],
    [true, false, true, true, false, true, false]
  ],
  review: {
    wins: ['Site went live on Vercel', 'Hit every gym session'],
    lessons: ['Batch admin tasks into one block'],
    next: ['Finish demo pages', 'Draft two event write-ups']
  }
};

export const prep = {
  categories: ['Behavioral', 'AI & ML', 'System design', 'Role fit'],
  questions: [
    { id: 'q1', cat: 'Behavioral', q: 'Tell me about a time you led without formal authority.',
      outline: ['Situation: coordinating a large vendor team on agent training', 'Task: keep quality high across shifting guidelines', 'Action: coordinated a 25-person vendor team without being their manager', 'Result: consistent quality across the team'] },
    { id: 'q2', cat: 'Behavioral', q: 'Describe a project where you had to learn something fast.',
      outline: ['Situation: new internship, no prior enterprise auth experience', 'Task: build access control for an AI hub', 'Action: learned Entra ID and Microsoft Graph, prototyped, reviewed with mentor', 'Result: per-team access enforced on the server'] },
    { id: 'q3', cat: 'AI & ML', q: 'When would you use retrieval instead of fine-tuning?',
      outline: ['Facts change often → retrieval', 'Need citations and access control → retrieval', 'Need a style or format → fine-tuning', 'Often both: fine-tune format, retrieve facts'] },
    { id: 'q4', cat: 'AI & ML', q: 'How do you evaluate an agent before shipping it?',
      outline: ['Define success per task', 'Build a labeled test set, including adversarial cases', 'Track accuracy, refusals and cost', 'Keep a human in the loop for actions'] },
    { id: 'q5', cat: 'System design', q: 'Design an internal assistant over company documents.',
      outline: ['Ingest and chunk sources with permissions attached', 'Retrieve with the user’s identity as a filter', 'Answer with citations', 'Log, evaluate and collect feedback'] },
    { id: 'q6', cat: 'System design', q: 'How would you stop prompt injection in a tool-using agent?',
      outline: ['Treat outside content as data', 'Least-privilege tools', 'Confirm before irreversible actions', 'Monitor and red-team'] },
    { id: 'q7', cat: 'Role fit', q: 'Why do you want to work on AI enablement?',
      outline: ['I already do it daily: news feed, command center', 'I like turning repeat work into tools', 'Non-traditional path = I explain AI plainly', 'Want to scale that across a company'] },
    { id: 'q8', cat: 'Role fit', q: 'What would you do in your first 90 days?',
      outline: ['Listen: map workflows and pain points', 'Ship one quick win', 'Set up evals and guardrails', 'Teach: office hours and docs'] }
  ]
};
