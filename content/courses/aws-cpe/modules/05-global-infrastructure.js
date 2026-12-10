module.exports = {
  id: 'm5',
  title: 'Global Infrastructure',
  icon: '🌍',
  blurb: 'Regions, Availability Zones, edge locations — and how you provision it all.',
  lessons: [
    {
      id: 'm5l1',
      title: 'Regions',
      points: [
        'An **AWS Region** is a geographic area containing multiple isolated Availability Zones.',
        'Data does **not leave a Region** unless you explicitly move it.',
        'Four factors for choosing a Region: **compliance with data governance and legal requirements**, **proximity to customers** (latency), **feature availability**, and **pricing**.',
      ],
      terms: [
        { t: 'Region', d: 'Geographic area with multiple isolated Availability Zones.' },
      ],
    },
    {
      id: 'm5l2',
      title: 'Availability Zones',
      points: [
        'An **Availability Zone (AZ)** is one or more discrete data centers with redundant power, networking and connectivity.',
        'AZs within a Region are tens of miles apart and connected by low-latency links.',
        'Best practice: run across **at least two AZs** for high availability — if one AZ fails, the app keeps running.',
        'Many services (S3, DynamoDB, ELB) are Regional and replicate across AZs for you.',
      ],
      terms: [
        { t: 'Availability Zone', d: 'One or more data centers in a Region with redundant power and networking.' },
        { t: 'High availability', d: 'Designing to keep running when a component or AZ fails.' },
      ],
    },
    {
      id: 'm5l3',
      title: 'Edge locations and beyond',
      points: [
        '**Edge locations** are sites that cache content closer to users to reduce latency.',
        '**Amazon CloudFront** is the content delivery network (CDN) that uses edge locations.',
        '**Amazon Route 53** DNS also runs at edge locations.',
        '**AWS Local Zones** extend Regions into metro areas; **AWS Wavelength** embeds compute in 5G networks; **AWS Outposts** brings AWS on-premises.',
      ],
      terms: [
        { t: 'Edge location', d: 'Site used by CloudFront/Route 53 to serve content close to users.' },
        { t: 'Amazon CloudFront', d: 'Global content delivery network (CDN).' },
      ],
    },
    {
      id: 'm5l4',
      title: 'Ways to interact with AWS',
      points: [
        'Everything in AWS is an **API call**.',
        '**AWS Management Console**: browser-based UI — great for learning and one-off tasks.',
        '**AWS CLI**: script and automate API calls from the terminal.',
        '**AWS SDKs**: call AWS from your code (Python, Go, JavaScript, Java…).',
        '**Infrastructure as Code**: **AWS CloudFormation** provisions resources from JSON/YAML templates; the **AWS CDK** lets you define them in programming languages.',
      ],
      terms: [
        { t: 'AWS CloudFormation', d: 'Infrastructure as code using declarative JSON/YAML templates.' },
        { t: 'AWS CLI', d: 'Command-line tool for calling AWS APIs.' },
      ],
    },
  ],
  quiz: [
    { id: 'm5q1', q: 'Which is NOT one of the main factors when choosing an AWS Region?', options: ['Compliance requirements', 'Proximity to customers', 'Number of IAM users in the account', 'Service availability and pricing'], answer: 2, explain: 'IAM is global; the four factors are compliance, proximity, feature availability and pricing.' },
    { id: 'm5q2', q: 'What is an Availability Zone?', options: ['A single server rack', 'One or more discrete data centers with redundant power and networking within a Region', 'A collection of Regions', 'A CloudFront cache'], answer: 1, explain: 'That is the AWS definition of an AZ.' },
    { id: 'm5q3', q: 'Which service uses edge locations to cache content close to users?', options: ['Amazon CloudFront', 'AWS Outposts', 'Amazon EBS', 'AWS Direct Connect'], answer: 0, explain: 'CloudFront is the CDN built on edge locations.' },
    { id: 'm5q4', q: 'Which service lets you provision infrastructure from templates (infrastructure as code)?', options: ['AWS CloudTrail', 'AWS CloudFormation', 'AWS Config', 'Amazon CloudWatch'], answer: 1, explain: 'CloudFormation provisions resources from JSON/YAML templates.' },
    { id: 'm5q5', q: 'What is the recommended minimum number of AZs for a highly available application?', options: ['One', 'Two', 'Three Regions', 'Every AZ in the world'], answer: 1, explain: 'Deploy across at least two AZs.' },
    { id: 'm5q6', q: 'Which statement about data in an AWS Region is true?', options: ['AWS replicates it to every Region automatically', 'It stays in the Region unless you explicitly move it', 'It is always stored in us-east-1', 'It is copied to edge locations by default'], answer: 1, explain: 'Data residency: data does not leave a Region without your action.' },
  ],
};
