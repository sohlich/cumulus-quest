module.exports = {
  id: 'm3',
  title: 'Scaling & Decoupling',
  icon: '📈',
  blurb: 'Auto Scaling, load balancing and the messaging services that keep systems loosely coupled.',
  lessons: [
    {
      id: 'm3l1',
      title: 'Amazon EC2 Auto Scaling',
      points: [
        '**Scalability** = start with what you need and grow/shrink with demand. **Elasticity** = doing so automatically.',
        '**EC2 Auto Scaling** adds or removes instances automatically in response to demand.',
        '**Dynamic scaling** reacts to changing demand; **predictive scaling** schedules capacity based on forecasted demand.',
        'An Auto Scaling group has **minimum**, **desired** and **maximum** capacity.',
        'Scaling *out* (more instances) is horizontal scaling; scaling *up* (bigger instance) is vertical scaling.',
      ],
      terms: [
        { t: 'EC2 Auto Scaling', d: 'Automatically adds or removes EC2 instances based on demand.' },
        { t: 'Desired capacity', d: 'The number of instances an Auto Scaling group aims to run.' },
      ],
    },
    {
      id: 'm3l2',
      title: 'Elastic Load Balancing',
      points: [
        '**Elastic Load Balancing (ELB)** automatically distributes incoming traffic across multiple resources such as EC2 instances.',
        'ELB is a **Regional** construct, highly available, and scales automatically — no need to manage it yourself.',
        'Types: **Application Load Balancer** (HTTP/HTTPS, layer 7), **Network Load Balancer** (TCP/UDP, ultra-low latency, layer 4), **Gateway Load Balancer** (third-party virtual appliances).',
        'ELB + Auto Scaling together: new instances register with the load balancer as they launch.',
      ],
      terms: [
        { t: 'Elastic Load Balancing', d: 'Distributes incoming traffic across multiple targets in one or more AZs.' },
        { t: 'Application Load Balancer', d: 'Layer 7 load balancer for HTTP/HTTPS traffic.' },
      ],
    },
    {
      id: 'm3l3',
      title: 'Messaging and queuing',
      points: [
        '**Tightly coupled**: components depend directly on each other — one failure cascades. **Loosely coupled**: a failure in one component does not break the others.',
        '**Amazon SQS (Simple Queue Service)**: send, store and receive messages between components at any volume. Messages wait in a **queue** until processed.',
        '**Amazon SNS (Simple Notification Service)**: **publish/subscribe** — a message published to a **topic** fans out to all subscribers (SQS queues, Lambda, HTTPS, email, SMS).',
        '**Amazon EventBridge**: serverless event bus that routes events between AWS services, your apps and SaaS apps.',
      ],
      terms: [
        { t: 'Amazon SQS', d: 'Managed message queue for decoupling components.' },
        { t: 'Amazon SNS', d: 'Pub/sub service; topics push messages to many subscribers.' },
        { t: 'Loose coupling', d: 'Architecture where one component failing does not cascade to others.' },
      ],
    },
  ],
  quiz: [
    { id: 'm3q1', q: 'Which service automatically distributes incoming application traffic across multiple EC2 instances?', options: ['Amazon Route 53', 'Elastic Load Balancing', 'Amazon CloudFront', 'EC2 Auto Scaling'], answer: 1, explain: 'ELB distributes traffic across targets.' },
    { id: 'm3q2', q: 'Which service lets you send a single message that is delivered to many subscribers such as email, SMS and SQS queues?', options: ['Amazon SQS', 'Amazon SNS', 'AWS Step Functions', 'Amazon Kinesis'], answer: 1, explain: 'SNS topics fan out messages to multiple subscribers.' },
    { id: 'm3q3', q: 'An order system must buffer orders so the processing tier can work through them even if it is temporarily down. Which service fits?', options: ['Amazon SNS', 'Amazon SQS', 'Elastic Load Balancing', 'Amazon CloudWatch'], answer: 1, explain: 'SQS stores messages in a queue until a consumer processes them.' },
    { id: 'm3q4', q: 'What does EC2 Auto Scaling’s predictive scaling do?', options: ['Reacts only to CloudWatch alarms', 'Schedules capacity in advance based on forecasted demand', 'Replaces unhealthy load balancers', 'Moves instances to cheaper Regions'], answer: 1, explain: 'Predictive scaling uses forecasts to provision ahead of demand.' },
    { id: 'm3q5', q: 'An architecture where one component’s failure does NOT cause other components to fail is called…', options: ['Tightly coupled', 'Monolithic', 'Loosely coupled', 'Vertically scaled'], answer: 2, explain: 'Loose coupling isolates failures.' },
    { id: 'm3q6', q: 'Adding more EC2 instances to handle load is an example of…', options: ['Vertical scaling', 'Horizontal scaling', 'Right-sizing', 'Rehosting'], answer: 1, explain: 'Scaling out (more instances) is horizontal scaling.' },
  ],
};
