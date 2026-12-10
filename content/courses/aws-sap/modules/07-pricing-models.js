module.exports = {
  id: 'sap-m7',
  title: 'Pricing Models & Compute Cost',
  icon: '💰',
  blurb: 'Commitments, Spot, rightsizing and serverless economics.',
  lessons: [
    {
      id: 'sap-m7l1',
      title: 'Commitment discounts',
      links: [{ label: 'What are Savings Plans?', url: 'https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html' }],
      points: [
        '**Compute Savings Plans** are the most flexible: any instance family and Region, plus Fargate and Lambda.',
        '**EC2 Instance Savings Plans** discount more but fix the instance family and Region.',
        '**Reserved capacity** still matters for services such as RDS, ElastiCache and Redshift.',
        'A discount does not guarantee capacity. Use **On-Demand Capacity Reservations** or Capacity Blocks for that.',
      ],
      terms: [
        { t: 'Savings Plan', d: 'Discount for committing to a spend per hour over one or three years.' },
        { t: 'Capacity Reservation', d: 'Holds EC2 capacity in a specific Availability Zone.' },
      ],
    },
    {
      id: 'sap-m7l2',
      title: 'Spot and elasticity',
      points: [
        '**Spot Instances** are spare capacity at a large discount that can be reclaimed with a **two-minute notice**.',
        'Use many instance types and zones with the **price-capacity-optimized** allocation strategy.',
        'Keep a stable baseline on commitments and put **interruptible** work on Spot.',
        'Scheduled and target-tracking scaling remove idle capacity; stop non-production outside working hours.',
      ],
      terms: [
        { t: 'Spot Instance', d: 'Discounted spare EC2 capacity that AWS can interrupt.' },
        { t: 'Price-capacity-optimized', d: 'Spot strategy balancing low price with low interruption risk.' },
      ],
    },
    {
      id: 'sap-m7l3',
      title: 'Rightsizing',
      points: [
        '**Compute Optimizer** recommends sizes for EC2, EBS, Lambda and more from usage metrics.',
        '**Graviton** (Arm) instances often give better price performance if software supports Arm.',
        'For Lambda, more memory means more CPU, so a bigger setting can finish faster and cost less.',
        'Rightsize **before** committing, or you lock in waste.',
      ],
      terms: [
        { t: 'Compute Optimizer', d: 'Recommends resource sizes based on observed utilization.' },
        { t: 'Graviton', d: 'AWS-designed Arm processors.' },
      ],
      deeper: [{ title: 'Order of optimization', points: [
        'First **remove** what is unused, then **rightsize**, then **modernize**, and only then **commit**.',
        'Track Savings Plans **coverage** (how much eligible use is discounted) separately from **utilization** (how much of the commitment is used).',
      ] }],
    },
  ],
  quiz: [
    { id: 'sap-m7q1', q: 'A company expects to move from EC2 to Fargate and Lambda over two years but wants discounts now. Which commitment?', options: ['Standard Reserved Instances', 'Compute Savings Plans', 'EC2 Instance Savings Plans', 'Dedicated Hosts'], answer: 1, explain: 'Compute Savings Plans follow usage across EC2, Fargate and Lambda.' },
    { id: 'sap-m7q2', q: 'Nightly rendering can restart from checkpoints and finishes whenever. Cheapest suitable capacity?', options: ['On-Demand', 'Three-year reservations', 'Dedicated Instances', 'Spot with diversified instance types'], answer: 3, explain: 'Interruptible, checkpointed work is ideal for Spot.' },
    { id: 'sap-m7q3', q: 'A DR failover must be able to launch specific instances in a zone with certainty. What guarantees this?', options: ['On-Demand Capacity Reservation', 'Compute Savings Plan', 'Spot Fleet', 'Compute Optimizer'], answer: 0, explain: 'Only a capacity reservation holds capacity.' },
    { id: 'sap-m7q4', q: 'Before buying commitments for an oversized fleet, what should happen first?', options: ['Buy three-year all-upfront', 'Move everything to Spot', 'Rightsize using Compute Optimizer data', 'Disable monitoring'], answer: 2, explain: 'Commitments sized on waste lock in waste.' },
    { id: 'sap-m7q5', q: 'Development environments are used on weekdays, 9 to 17. Biggest simple saving?', options: ['Buy Savings Plans for 24/7 usage', 'Add a load balancer', 'Schedule them to stop outside those hours', 'Enable Multi-AZ'], answer: 2, explain: 'They would otherwise run about four times longer than needed.' },
    { id: 'sap-m7q6', q: 'Savings Plans show 100% utilization but 40% coverage, and usage is steady. What does this suggest?', options: ['More steady usage could be committed', 'The commitment is too large', 'Spot is failing', 'Reports are broken'], answer: 0, explain: 'Full utilization with low coverage leaves eligible steady usage on On-Demand.' },
  ],
};
