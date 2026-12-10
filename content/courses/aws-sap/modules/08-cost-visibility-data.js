module.exports = {
  id: 'sap-m8',
  title: 'Data Transfer, Storage Cost & Visibility',
  icon: '📊',
  blurb: 'Where hidden costs live and how to allocate them.',
  lessons: [
    {
      id: 'sap-m8l1',
      title: 'Network costs',
      points: [
        '**NAT gateways** charge per hour and per GB processed.',
        '**Gateway VPC endpoints** for S3 and DynamoDB have no charge and avoid NAT processing in the same Region.',
        'Traffic **between Availability Zones and Regions** is often charged; chatty services should be zone-aware.',
        '**CloudFront** reduces origin data transfer by caching.',
      ],
      terms: [
        { t: 'Gateway endpoint', d: 'Free route-table-based private access to S3 or DynamoDB.' },
        { t: 'Interface endpoint', d: 'Billed network interface giving private access to a service.' },
      ],
    },
    {
      id: 'sap-m8l2',
      title: 'Storage and database costs',
      points: [
        '**S3 Intelligent-Tiering** moves objects automatically when access patterns are unknown.',
        '**Lifecycle rules** transition and expire data with predictable age patterns. Colder classes have minimum durations and retrieval costs.',
        '**gp3** EBS volumes let you set IOPS and throughput independently of size.',
        'Use **Aurora Serverless v2** or DynamoDB on-demand for spiky load; provisioned capacity for steady load.',
      ],
      terms: [
        { t: 'Intelligent-Tiering', d: 'S3 class that moves objects between access tiers automatically.' },
        { t: 'Lifecycle rule', d: 'Policy that transitions or deletes objects by age.' },
      ],
      deeper: [{ title: 'Small objects and hidden charges', points: [
        'Millions of tiny objects can cost more to transition than they save. **Aggregate** them first or filter by size.',
        'Abort **incomplete multipart uploads** and expire **noncurrent versions** with lifecycle rules.',
      ] }],
    },
    {
      id: 'sap-m8l3',
      title: 'Allocation and visibility',
      links: [{ label: 'Cost allocation tags', url: 'https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html' }],
      points: [
        '**Cost allocation tags** must be **activated** before they appear in billing reports. Tag policies keep values consistent.',
        '**Cost Explorer** analyzes trends; **AWS Budgets** alerts or acts on thresholds; **Cost Anomaly Detection** finds unusual spend.',
        '**Data Exports (CUR)** delivers detailed line items to S3 for Athena queries.',
        '**Cost Categories** group costs by your business structure.',
      ],
      terms: [
        { t: 'Cost allocation tag', d: 'Activated tag used to break down the bill.' },
        { t: 'Cost Anomaly Detection', d: 'Machine-learning alerts on unusual spending.' },
      ],
    },
  ],
  quiz: [
    { id: 'sap-m8q1', q: 'Private instances send terabytes to S3 in the same Region through a NAT gateway. Cheapest fix?', options: ['A bigger NAT gateway', 'Public IPs on all instances', 'Direct Connect', 'An S3 gateway endpoint'], answer: 3, explain: 'The gateway endpoint is free and bypasses NAT charges.' },
    { id: 'sap-m8q2', q: 'Access to a large dataset is unpredictable, and objects must be readable immediately. Which S3 option?', options: ['Glacier Deep Archive', 'Intelligent-Tiering', 'One Zone-IA', 'Glacier Flexible Retrieval'], answer: 1, explain: 'It optimizes automatically while keeping millisecond access in its default tiers.' },
    { id: 'sap-m8q3', q: 'Resources are tagged “team”, but the tag is missing from cost reports. What was forgotten?', options: ['Enabling Shield', 'Activating it as a cost allocation tag', 'Adding an SCP', 'Creating a trail'], answer: 1, explain: 'User tags must be activated in the billing console.' },
    { id: 'sap-m8q4', q: 'Finance wants SQL analysis of every billing line item. What do you set up?', options: ['Budgets alerts', 'CloudWatch dashboards', 'Trusted Advisor', 'Data Exports of cost and usage to S3 queried with Athena'], answer: 3, explain: 'The export holds the most granular billing data.' },
    { id: 'sap-m8q5', q: 'A bucket’s bill grows although the visible objects do not. Likely cause?', options: ['Noncurrent versions and incomplete multipart uploads', 'Too many IAM users', 'DNS queries', 'Encryption at rest'], answer: 0, explain: 'Both consume storage without appearing as current objects.' },
    { id: 'sap-m8q6', q: 'A team should be warned when forecast monthly spend will exceed a limit. Which tool?', options: ['AWS Config', 'AWS Artifact', 'AWS Budgets', 'X-Ray'], answer: 2, explain: 'Budgets alerts on actual and forecast values.' },
  ],
};
