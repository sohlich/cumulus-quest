module.exports = {
  id: 'm4',
  title: 'Serverless & Containers',
  icon: '⚡',
  blurb: 'Lambda, container orchestration and the "just give me a platform" services.',
  lessons: [
    {
      id: 'm4l1',
      title: 'Serverless with AWS Lambda',
      points: [
        '**Serverless** means you cannot see or access the underlying infrastructure — AWS handles provisioning, scaling and patching.',
        '**AWS Lambda** runs your code in response to **events** (an S3 upload, an API call, a queue message, a schedule).',
        'You pay only for **requests and compute time** — nothing when the code is not running.',
        'A Lambda invocation can run for up to **15 minutes**; long-running processes belong elsewhere.',
      ],
      terms: [
        { t: 'AWS Lambda', d: 'Event-driven serverless compute; pay per request and compute time.' },
        { t: 'Serverless', d: 'No servers for you to provision or manage; scaling is automatic.' },
      ],
    },
    {
      id: 'm4l2',
      title: 'Containers on AWS',
      points: [
        'A **container** packages code and its dependencies so it runs consistently anywhere.',
        '**Amazon ECS (Elastic Container Service)**: AWS-native, highly scalable container orchestration.',
        '**Amazon EKS (Elastic Kubernetes Service)**: managed **Kubernetes**.',
        '**AWS Fargate**: **serverless compute engine for containers** — works with ECS and EKS, no servers to manage.',
        '**Amazon ECR (Elastic Container Registry)**: store and share container images.',
      ],
      terms: [
        { t: 'Amazon ECS', d: 'AWS-native container orchestration service.' },
        { t: 'Amazon EKS', d: 'Managed Kubernetes service.' },
        { t: 'AWS Fargate', d: 'Serverless compute engine for containers (ECS/EKS).' },
      ],
    },
    {
      id: 'm4l3',
      title: 'Other compute services',
      points: [
        '**AWS Elastic Beanstalk**: upload your code and it handles capacity, load balancing, scaling and health monitoring — you keep control of the resources.',
        '**Amazon Lightsail**: simple virtual private servers with bundled pricing — great for simple websites and small projects.',
        '**AWS Batch**: run batch computing jobs at any scale.',
        '**AWS Outposts**: AWS infrastructure and services running in **your own data center** for low-latency or data-residency needs.',
      ],
      terms: [
        { t: 'Elastic Beanstalk', d: 'Deploy code; AWS provisions and manages the environment.' },
        { t: 'Amazon Lightsail', d: 'Easy VPS with predictable monthly pricing.' },
        { t: 'AWS Outposts', d: 'Fully managed AWS racks running on-premises.' },
      ],
    },
  ],
  quiz: [
    { id: 'm4q1', q: 'Which service runs code in response to events without provisioning servers and bills only for compute time used?', options: ['Amazon EC2', 'AWS Lambda', 'Amazon Lightsail', 'AWS Outposts'], answer: 1, explain: 'Lambda is event-driven serverless compute.' },
    { id: 'm4q2', q: 'Which service is a serverless compute engine for containers?', options: ['Amazon ECR', 'Amazon EKS', 'AWS Fargate', 'AWS Batch'], answer: 2, explain: 'Fargate runs containers without managing servers.' },
    { id: 'm4q3', q: 'A team wants to run Kubernetes on AWS without managing the control plane. Which service?', options: ['Amazon ECS', 'Amazon EKS', 'AWS Elastic Beanstalk', 'Amazon EC2 Auto Scaling'], answer: 1, explain: 'EKS is managed Kubernetes.' },
    { id: 'm4q4', q: 'A developer wants to upload a web app and let AWS handle capacity provisioning, load balancing and health monitoring. Which service?', options: ['AWS Elastic Beanstalk', 'AWS CloudFormation', 'Amazon Lightsail', 'AWS Fargate'], answer: 0, explain: 'Elastic Beanstalk deploys and manages the environment for your code.' },
    { id: 'm4q5', q: 'What is the maximum run time of a single AWS Lambda invocation?', options: ['1 minute', '5 minutes', '15 minutes', '24 hours'], answer: 2, explain: 'Lambda functions can run up to 15 minutes.' },
    { id: 'm4q6', q: 'Which service brings AWS infrastructure into a customer’s own data center?', options: ['AWS Local Zones', 'AWS Outposts', 'AWS Wavelength', 'AWS Direct Connect'], answer: 1, explain: 'Outposts installs AWS-managed racks on-premises.' },
  ],
};
