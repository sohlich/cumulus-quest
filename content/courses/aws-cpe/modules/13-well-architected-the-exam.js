module.exports = {
  id: 'm13',
  title: 'Well-Architected & the Exam',
  icon: '🏛️',
  blurb: 'The six pillars, cloud design principles and what the CLF-C02 exam looks like.',
  lessons: [
    {
      id: 'm13l1',
      title: 'The AWS Well-Architected Framework',
      points: [
        'The **Well-Architected Framework** helps you build secure, high-performing, resilient and efficient workloads. It has **six pillars**:',
        '**Operational Excellence** — run and monitor systems, continually improve processes (e.g., infrastructure as code, small reversible changes).',
        '**Security** — protect data, systems and assets (identity foundation, traceability, encryption).',
        '**Reliability** — recover from failures and meet demand (automatic recovery, scale horizontally, test recovery).',
        '**Performance Efficiency** — use computing resources efficiently as demand and technology change.',
        '**Cost Optimization** — deliver business value at the lowest price point.',
        '**Sustainability** — minimize the environmental impact of running workloads.',
        'The **AWS Well-Architected Tool** reviews your workloads against these pillars at no cost.',
      ],
      terms: [
        { t: 'Reliability pillar', d: 'Ability of a workload to recover from failure and meet demand.' },
        { t: 'Sustainability pillar', d: 'Minimizing environmental impact of cloud workloads.' },
        { t: 'Operational Excellence', d: 'Running and monitoring systems and improving processes.' },
      ],
    },
    {
      id: 'm13l2',
      title: 'Cloud design principles',
      points: [
        '**Design for failure** — assume things break; remove single points of failure.',
        '**Decouple components** — loose coupling with queues and events.',
        '**Implement elasticity** — scale automatically with demand; stop guessing capacity.',
        '**Think parallel** and **automate** — infrastructure as code, automated deployments, test at production scale.',
        '**Use managed and serverless services** to reduce operational burden.',
      ],
      terms: [
        { t: 'Single point of failure', d: 'A component whose failure takes down the whole system.' },
      ],
    },
    {
      id: 'm13l3',
      title: 'The CLF-C02 exam',
      points: [
        '**65 questions** (50 scored, 15 unscored), multiple choice and multiple response, **90 minutes**.',
        'Scored from 100–1000; **700 to pass**. No penalty for guessing — answer everything.',
        'Domains: **Cloud Concepts 24%**, **Security and Compliance 30%**, **Cloud Technology and Services 34%**, **Billing, Pricing, and Support 12%**.',
        'Tips: eliminate obviously wrong options, watch for keywords like "MOST cost-effective" or "LEAST operational overhead", and flag questions to revisit.',
      ],
      terms: [
        { t: 'CLF-C02', d: 'AWS Certified Cloud Practitioner exam code.' },
      ],
    },
  ],
  quiz: [
    { id: 'm13q1', q: 'Which Well-Architected pillar focuses on recovering from failures and meeting demand?', options: ['Performance Efficiency', 'Reliability', 'Operational Excellence', 'Security'], answer: 1, explain: 'Reliability is about recovery and meeting demand.' },
    { id: 'm13q2', q: 'Which pillar was added most recently and focuses on environmental impact?', options: ['Cost Optimization', 'Sustainability', 'Operational Excellence', 'Performance Efficiency'], answer: 1, explain: 'Sustainability is the sixth pillar.' },
    { id: 'm13q3', q: 'Running operations as code and making small, frequent, reversible changes belongs to which pillar?', options: ['Operational Excellence', 'Cost Optimization', 'Reliability', 'Sustainability'], answer: 0, explain: 'These are Operational Excellence design principles.' },
    { id: 'm13q4', q: 'Which free tool reviews your workloads against the Well-Architected pillars?', options: ['AWS Trusted Advisor', 'AWS Well-Architected Tool', 'AWS Config', 'AWS Artifact'], answer: 1, explain: 'The Well-Architected Tool reviews workloads against the framework.' },
    { id: 'm13q5', q: 'Which exam domain carries the largest weight on CLF-C02?', options: ['Cloud Concepts', 'Security and Compliance', 'Cloud Technology and Services', 'Billing, Pricing, and Support'], answer: 2, explain: 'Cloud Technology and Services is 34%.' },
    { id: 'm13q6', q: 'Using the cheapest resources that still meet requirements and avoiding unneeded spend is which pillar?', options: ['Cost Optimization', 'Performance Efficiency', 'Security', 'Reliability'], answer: 0, explain: 'That is Cost Optimization.' },
  ],
};
