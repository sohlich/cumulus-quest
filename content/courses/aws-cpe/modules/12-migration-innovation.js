module.exports = {
  id: 'm12',
  title: 'Migration & Innovation',
  icon: '🚀',
  blurb: 'The Cloud Adoption Framework, the 7 Rs, moving data, and AI/ML services.',
  lessons: [
    {
      id: 'm12l1',
      title: 'AWS Cloud Adoption Framework (CAF)',
      points: [
        'The **AWS CAF** organizes cloud adoption guidance into **six perspectives**.',
        'Business capabilities: **Business** (business outcomes, ROI), **People** (culture, training, org change), **Governance** (risk, portfolio, aligning IT and business).',
        'Technical capabilities: **Platform** (architecture, building the cloud environment), **Security** (security and compliance), **Operations** (running and recovering workloads).',
      ],
      terms: [
        { t: 'AWS CAF', d: 'Cloud Adoption Framework with six perspectives.' },
        { t: 'People perspective', d: 'CAF perspective covering culture, training and organizational change.' },
      ],
    },
    {
      id: 'm12l2',
      title: 'The 7 Rs migration strategies',
      points: [
        '**Rehost** — "lift and shift": move as-is, no changes.',
        '**Replatform** — "lift, tinker and shift": a few cloud optimizations (e.g., move to Amazon RDS) without changing core architecture.',
        '**Refactor / re-architect** — reimagine the app using cloud-native features; highest effort, driven by business need for features, scale or performance.',
        '**Repurchase** — move to a different product, often SaaS (e.g., replace a CRM with a SaaS CRM).',
        '**Retain** — keep critical apps on-prem for now. **Retire** — remove apps that are no longer needed.',
        '**Relocate** — move infrastructure (e.g., VMware workloads) to the cloud without buying new hardware or rewriting apps.',
      ],
      terms: [
        { t: 'Rehost', d: 'Lift and shift — migrate without changes.' },
        { t: 'Replatform', d: 'Lift, tinker and shift — small cloud optimizations.' },
        { t: 'Refactor', d: 'Re-architect using cloud-native features.' },
        { t: 'Repurchase', d: 'Move to a different (often SaaS) product.' },
      ],
    },
    {
      id: 'm12l3',
      title: 'Moving data and applications',
      points: [
        '**AWS Application Migration Service (MGN)**: automates lift-and-shift of servers to AWS.',
        '**AWS DataSync**: fast online data transfer between on-premises storage and AWS. **AWS Transfer Family**: managed SFTP/FTPS/FTP into S3 or EFS.',
        '**AWS Snowball Edge** physical devices are now available only to existing customers; new customers use DataSync, **AWS Data Transfer Terminal** (physical upload sites) or partner solutions. Older exam material may still mention the Snow Family.',
      ],
      terms: [
        { t: 'AWS DataSync', d: 'Online data transfer service between on-premises and AWS storage.' },
        { t: 'AWS Application Migration Service', d: 'Automated lift-and-shift server migration.' },
      ],
    },
    {
      id: 'm12l4',
      title: 'Innovation: AI/ML and more',
      points: [
        '**Amazon SageMaker AI**: build, train and deploy machine-learning models at scale.',
        '**Amazon Bedrock**: build generative-AI apps with **foundation models** through a single API. **Amazon Q**: generative-AI assistant for business and developers.',
        'Pre-trained AI services: **Rekognition** (image/video analysis), **Comprehend** (NLP/sentiment), **Polly** (text-to-speech), **Transcribe** (speech-to-text), **Translate**, **Lex** (chatbots), **Textract** (extract text from documents), **Kendra** (intelligent search).',
        'Other innovation: **AWS IoT Core** for connected devices, **AWS Ground Station** for satellite data.',
      ],
      terms: [
        { t: 'Amazon SageMaker AI', d: 'Build, train and deploy ML models.' },
        { t: 'Amazon Bedrock', d: 'Generative AI with foundation models via API.' },
        { t: 'Amazon Rekognition', d: 'Image and video analysis.' },
        { t: 'Amazon Polly', d: 'Turns text into lifelike speech.' },
      ],
    },
  ],
  quiz: [
    { id: 'm12q1', q: 'Moving an application to AWS without any changes is called…', options: ['Refactor', 'Rehost', 'Repurchase', 'Retire'], answer: 1, explain: 'Rehost = lift and shift.' },
    { id: 'm12q2', q: 'Migrating a self-managed MySQL database on a VM to Amazon RDS, without changing the app’s core architecture, is…', options: ['Replatform', 'Rehost', 'Retain', 'Relocate'], answer: 0, explain: 'Replatform = lift, tinker and shift.' },
    { id: 'm12q3', q: 'Replacing an on-premises CRM with a SaaS CRM product is which strategy?', options: ['Refactor', 'Repurchase', 'Replatform', 'Rehost'], answer: 1, explain: 'Repurchase = move to a different product.' },
    { id: 'm12q4', q: 'Which AWS CAF perspective focuses on culture, training and organizational change?', options: ['Business', 'People', 'Platform', 'Operations'], answer: 1, explain: 'The People perspective covers culture and skills.' },
    { id: 'm12q5', q: 'Which CAF perspectives are TECHNICAL capabilities?', options: ['Business, People, Governance', 'Platform, Security, Operations', 'Governance, Security, People', 'Business, Platform, Operations'], answer: 1, explain: 'Platform, Security and Operations are the technical perspectives.' },
    { id: 'm12q6', q: 'Which service gives access to foundation models through an API to build generative-AI applications?', options: ['Amazon Rekognition', 'Amazon Bedrock', 'Amazon Textract', 'AWS Glue'], answer: 1, explain: 'Bedrock provides foundation models via API.' },
    { id: 'm12q7', q: 'Which service converts text into lifelike speech?', options: ['Amazon Transcribe', 'Amazon Polly', 'Amazon Lex', 'Amazon Comprehend'], answer: 1, explain: 'Polly is text-to-speech; Transcribe is speech-to-text.' },
  ],
};
