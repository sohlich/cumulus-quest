module.exports = {
  id: 'm1',
  title: 'Cloud Basics',
  icon: '☁️',
  blurb: 'What cloud computing is, how it is deployed and why teams move to it.',
  lessons: [
    {
      id: 'm1l1',
      title: 'What is cloud computing?',
      points: [
        'Cloud computing is the **on-demand delivery of IT resources over the internet with pay-as-you-go pricing**.',
        'It builds on the **client–server model**: a client (browser, app) sends requests, a server processes them and responds.',
        'Instead of buying and running data centers, you **rent** compute, storage and databases and pay only for what you use.',
        'AWS takes on the **undifferentiated heavy lifting** (racking servers, power, cooling) so you can focus on what makes your business different.',
      ],
      terms: [
        { t: 'Pay-as-you-go', d: 'Paying only for the resources you actually consume, with no long-term contract required.' },
        { t: 'Undifferentiated heavy lifting', d: 'Common IT work (hardware, data centers) that does not make your product unique.' },
      ],
    },
    {
      id: 'm1l2',
      title: 'Deployment models',
      points: [
        '**Cloud-based (all-in cloud)**: run every part of the application in the cloud — migrate existing apps or build new ones there.',
        '**On-premises (private cloud)**: resources are deployed in your own data center using virtualization and resource-management tools.',
        '**Hybrid**: connect cloud resources to on-premises infrastructure — common when legacy apps must stay on-prem or regulations require it.',
      ],
      terms: [
        { t: 'Hybrid deployment', d: 'Cloud resources connected to on-premises infrastructure.' },
        { t: 'Private cloud', d: 'On-premises deployment using virtualization; also called on-premises deployment.' },
      ],
    },
    {
      id: 'm1l3',
      title: 'Six advantages of cloud computing',
      points: [
        '**Trade upfront expense for variable expense** — no big capital purchases, pay for what you consume.',
        '**Benefit from massive economies of scale** — AWS aggregates usage from many customers, which lowers pay-as-you-go prices.',
        '**Stop guessing capacity** — scale in and out as demand changes instead of over- or under-provisioning.',
        '**Increase speed and agility** — new resources are minutes away, so experiments are cheap.',
        '**Stop spending money running and maintaining data centers** — focus on customers, not infrastructure.',
        '**Go global in minutes** — deploy to Regions around the world with a few clicks.',
      ],
      terms: [
        { t: 'Variable expense', d: 'Spending that scales with usage, as opposed to upfront capital expense (CapEx).' },
        { t: 'Economies of scale', d: 'Lower unit cost achieved because AWS operates at enormous scale.' },
      ],
    },
    {
      id: 'm1l4',
      title: 'Service models: IaaS, PaaS, SaaS',
      points: [
        '**IaaS (Infrastructure as a Service)**: the building blocks — virtual machines, networking, storage. Most control. Example: Amazon EC2.',
        '**PaaS (Platform as a Service)**: AWS manages the underlying infrastructure; you deploy and manage your application. Example: AWS Elastic Beanstalk.',
        '**SaaS (Software as a Service)**: a complete product run and managed by the provider; you just use it.',
        'Moving from IaaS → PaaS → SaaS, you manage less and AWS (or the vendor) manages more.',
      ],
      terms: [
        { t: 'IaaS', d: 'Infrastructure building blocks with the highest level of control (e.g., EC2).' },
        { t: 'PaaS', d: 'Provider manages infrastructure; you focus on deploying your app (e.g., Elastic Beanstalk).' },
        { t: 'SaaS', d: 'Complete application run and managed by the provider.' },
      ],
    },
  ],
  quiz: [
    { id: 'm1q1', q: 'Which statement best describes cloud computing?', options: ['Buying servers and hosting them in a colocation facility', 'On-demand delivery of IT resources over the internet with pay-as-you-go pricing', 'A long-term lease of physical hardware', 'Software installed only on employee laptops'], answer: 1, explain: 'That is the AWS definition of cloud computing.' },
    { id: 'm1q2', q: 'A company keeps a legacy app in its own data center but connects it to new services running on AWS. Which deployment model is this?', options: ['Cloud-based', 'On-premises', 'Hybrid', 'Private cloud'], answer: 2, explain: 'Connecting cloud resources with on-premises infrastructure is a hybrid deployment.' },
    { id: 'm1q3', q: 'Which advantage of cloud computing means you no longer have to predict exactly how much infrastructure you will need?', options: ['Go global in minutes', 'Stop guessing capacity', 'Benefit from massive economies of scale', 'Increase speed and agility'], answer: 1, explain: 'You scale with demand instead of provisioning for a forecast.' },
    { id: 'm1q4', q: 'Lower pay-as-you-go prices thanks to usage aggregated from hundreds of thousands of customers is an example of…', options: ['Trading variable expense for upfront expense', 'Economies of scale', 'Elasticity', 'High availability'], answer: 1, explain: 'Aggregated usage = massive economies of scale.' },
    { id: 'm1q5', q: 'Which service model gives you the MOST control over the operating system and networking?', options: ['SaaS', 'PaaS', 'IaaS', 'FaaS'], answer: 2, explain: 'IaaS (e.g., EC2) provides the infrastructure building blocks with the most control.' },
    { id: 'm1q6', q: 'AWS Elastic Beanstalk, where you upload code and AWS handles provisioning, is an example of…', options: ['IaaS', 'PaaS', 'SaaS', 'On-premises deployment'], answer: 1, explain: 'Elastic Beanstalk is a platform service — you manage the app, AWS the platform.' },
  ],
};
