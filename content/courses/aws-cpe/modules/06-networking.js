module.exports = {
  id: 'm6',
  title: 'Networking',
  icon: '🛰️',
  blurb: 'VPCs, subnets, gateways, firewalls and DNS.',
  lessons: [
    {
      id: 'm6l1',
      title: 'Amazon VPC and connectivity',
      points: [
        '**Amazon VPC (Virtual Private Cloud)**: a logically isolated network where you launch resources.',
        '**Subnets** are ranges of IP addresses inside a VPC. **Public subnets** hold resources that should be reachable from the internet (e.g., web servers); **private subnets** hold internal resources (e.g., databases).',
        'An **internet gateway** connects a VPC to the internet. A **NAT gateway** lets private-subnet resources reach out to the internet without being reachable from it.',
        'A **virtual private gateway** enables an encrypted **Site-to-Site VPN** connection to your on-premises network over the internet.',
        '**AWS Direct Connect** is a **dedicated private connection** from your data center to AWS — lower latency, consistent bandwidth, not over the public internet.',
      ],
      terms: [
        { t: 'Amazon VPC', d: 'Logically isolated virtual network in AWS.' },
        { t: 'Internet gateway', d: 'Allows communication between a VPC and the internet.' },
        { t: 'AWS Direct Connect', d: 'Dedicated private network connection from on-premises to AWS.' },
      ],
    },
    {
      id: 'm6l2',
      title: 'Security groups vs. network ACLs',
      points: [
        '**Network ACLs** control traffic at the **subnet** level. They are **stateless** — return traffic must be explicitly allowed. Support **allow and deny** rules. The default NACL allows all traffic.',
        '**Security groups** control traffic at the **instance (resource)** level. They are **stateful** — return traffic is automatically allowed. **Allow rules only**. By default they deny all inbound and allow all outbound.',
        'Think: NACL = passport control at the border (subnet), security group = doorman at the building (instance).',
      ],
      terms: [
        { t: 'Security group', d: 'Stateful, instance-level virtual firewall with allow rules only.' },
        { t: 'Network ACL', d: 'Stateless, subnet-level firewall with allow and deny rules.' },
      ],
    },
    {
      id: 'm6l3',
      title: 'DNS and global networking',
      points: [
        '**Amazon Route 53**: highly available, scalable **DNS** web service. Also registers domain names and runs health checks.',
        'Route 53 routing policies include **simple, weighted, latency-based, failover, geolocation, geoproximity** and **multivalue**.',
        '**AWS Global Accelerator** improves availability and performance using the AWS global network and anycast IPs.',
        '**VPC peering** connects two VPCs; **AWS Transit Gateway** is a hub that connects many VPCs and on-premises networks.',
      ],
      terms: [
        { t: 'Amazon Route 53', d: 'Managed DNS service with domain registration and routing policies.' },
        { t: 'AWS Transit Gateway', d: 'Central hub connecting VPCs and on-premises networks.' },
      ],
    },
  ],
  quiz: [
    { id: 'm6q1', q: 'Which statement about security groups is correct?', options: ['They are stateless and work at the subnet level', 'They are stateful and work at the instance level', 'They support explicit deny rules', 'By default they allow all inbound traffic'], answer: 1, explain: 'Security groups are stateful, instance-level, allow-only, deny inbound by default.' },
    { id: 'm6q2', q: 'Which statement about network ACLs is correct?', options: ['They are stateless and evaluate traffic at the subnet boundary', 'They only support allow rules', 'They are attached to individual EC2 instances', 'They remember return traffic automatically'], answer: 0, explain: 'NACLs are stateless, subnet-level, with allow and deny rules.' },
    { id: 'm6q3', q: 'A company needs a dedicated, private network connection from its data center to AWS that does not traverse the public internet. Which service?', options: ['AWS Site-to-Site VPN', 'AWS Direct Connect', 'Amazon CloudFront', 'Internet gateway'], answer: 1, explain: 'Direct Connect is a dedicated private connection.' },
    { id: 'm6q4', q: 'Which component allows resources in a VPC public subnet to communicate with the internet?', options: ['Virtual private gateway', 'Internet gateway', 'Network ACL', 'Transit Gateway'], answer: 1, explain: 'An internet gateway connects the VPC to the internet.' },
    { id: 'm6q5', q: 'Which service provides DNS and domain registration?', options: ['Amazon Route 53', 'AWS Global Accelerator', 'Amazon VPC', 'Elastic Load Balancing'], answer: 0, explain: 'Route 53 is AWS’s DNS service.' },
    { id: 'm6q6', q: 'Where should a database that must not be reachable from the internet be placed?', options: ['A public subnet', 'A private subnet', 'An edge location', 'An internet gateway'], answer: 1, explain: 'Private subnets hold internal resources such as databases.' },
  ],
};
