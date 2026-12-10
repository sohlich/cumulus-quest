module.exports = {
  id: 'm2',
  title: 'Compute with Amazon EC2',
  icon: '🖥️',
  blurb: 'Virtual servers, instance families and the many ways to pay for them.',
  lessons: [
    {
      id: 'm2l1',
      title: 'Amazon EC2 fundamentals',
      points: [
        '**Amazon Elastic Compute Cloud (EC2)** provides secure, resizable compute capacity — virtual servers called **instances**.',
        'Instances run on physical hosts shared via **multi-tenancy**; the **hypervisor** isolates instances from each other.',
        'You launch from an **Amazon Machine Image (AMI)** and choose the OS, software and configuration. You control the OS — so patching it is your job.',
        'Instances can be **resized** (vertical scaling) and you pay only for running time.',
      ],
      terms: [
        { t: 'Amazon EC2', d: 'Resizable virtual servers (instances) in the cloud.' },
        { t: 'AMI', d: 'Amazon Machine Image — template used to launch an EC2 instance.' },
        { t: 'Multi-tenancy', d: 'Several customers’ instances sharing physical hardware, isolated by the hypervisor.' },
      ],
    },
    {
      id: 'm2l2',
      title: 'Instance families',
      points: [
        '**General purpose**: balanced compute, memory and networking — web servers, code repositories.',
        '**Compute optimized**: high-performance processors — batch processing, gaming servers, HPC, scientific modeling.',
        '**Memory optimized**: fast performance for workloads that process large datasets in memory — in-memory databases, real-time analytics.',
        '**Accelerated computing**: hardware accelerators (GPUs, custom chips) — machine learning, graphics, floating-point math.',
        '**Storage optimized**: high, sequential read/write to local storage — data warehousing, OLTP, distributed file systems.',
      ],
      terms: [
        { t: 'Compute optimized', d: 'Instance family for compute-bound workloads such as batch processing and game servers.' },
        { t: 'Memory optimized', d: 'Instance family for processing large datasets in memory.' },
        { t: 'Storage optimized', d: 'Instance family for high IOPS against locally attached storage.' },
      ],
    },
    {
      id: 'm2l3',
      title: 'EC2 pricing options',
      points: [
        '**On-Demand**: pay by the second/hour with no commitment — ideal for short-term, spiky or unpredictable workloads and testing.',
        '**Savings Plans**: commit to a consistent amount of usage ($/hour) for 1 or 3 years — up to 72% savings, flexible across instance types (Compute Savings Plans also cover Lambda and Fargate).',
        '**Reserved Instances**: billing discount for a 1- or 3-year term on a specific instance configuration (Standard or Convertible) — up to 72% off.',
        '**Spot Instances**: spare EC2 capacity at up to 90% off — AWS can reclaim them with a **two-minute warning**. Great for flexible, fault-tolerant jobs.',
        '**Dedicated Hosts**: a physical server fully dedicated to you — use for **server-bound software licenses** or compliance. Most expensive option.',
        '**Dedicated Instances** run on hardware dedicated to one customer; **Capacity Reservations** guarantee capacity in a specific AZ.',
      ],
      terms: [
        { t: 'Spot Instances', d: 'Up to 90% off spare capacity; can be interrupted with a 2-minute warning.' },
        { t: 'Savings Plans', d: '1- or 3-year $/hour usage commitment for up to 72% savings.' },
        { t: 'Dedicated Hosts', d: 'Physical server dedicated to you — good for per-socket/per-core licensing.' },
      ],
    },
  ],
  quiz: [
    { id: 'm2q1', q: 'Which EC2 purchasing option is best for a short, unpredictable workload that cannot be interrupted?', options: ['Spot Instances', 'On-Demand Instances', '3-year Reserved Instances', 'Dedicated Hosts'], answer: 1, explain: 'On-Demand has no commitment and is not interruptible.' },
    { id: 'm2q2', q: 'A batch job can start and stop at any time without harm. Which option is MOST cost-effective?', options: ['On-Demand', 'Dedicated Instances', 'Spot Instances', 'Capacity Reservations'], answer: 2, explain: 'Spot is up to 90% cheaper and fits interruptible, flexible workloads.' },
    { id: 'm2q3', q: 'Which option helps meet licensing terms tied to physical sockets or cores?', options: ['Dedicated Hosts', 'Spot Instances', 'Savings Plans', 'On-Demand'], answer: 0, explain: 'Dedicated Hosts give visibility of the physical server for server-bound licenses.' },
    { id: 'm2q4', q: 'Which instance family fits a high-performance game server or scientific modeling?', options: ['Memory optimized', 'Storage optimized', 'Compute optimized', 'General purpose'], answer: 2, explain: 'Compute optimized instances have high-performance processors.' },
    { id: 'm2q5', q: 'A workload runs an in-memory database over large datasets. Which family fits best?', options: ['Accelerated computing', 'Memory optimized', 'Compute optimized', 'Storage optimized'], answer: 1, explain: 'Memory optimized instances are built for large in-memory datasets.' },
    { id: 'm2q6', q: 'What separates EC2 instances of different customers on the same physical host?', options: ['Security groups', 'The hypervisor', 'Availability Zones', 'IAM policies'], answer: 1, explain: 'The hypervisor provides isolation in a multi-tenant host.' },
    { id: 'm2q7', q: 'Which pricing model offers savings for a commitment to a consistent $/hour of compute usage across instance families and even Lambda and Fargate?', options: ['Standard Reserved Instances', 'Compute Savings Plans', 'Spot Instances', 'Dedicated Instances'], answer: 1, explain: 'Compute Savings Plans apply across EC2 families, Lambda and Fargate.' },
  ],
};
