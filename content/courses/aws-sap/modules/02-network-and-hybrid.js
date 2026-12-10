module.exports = {
  id: 'sap-m2',
  title: 'Network & Hybrid Design',
  icon: '🕸️',
  blurb: 'Connecting many VPCs, accounts and data centers.',
  lessons: [
    {
      id: 'sap-m2l1',
      title: 'Connecting VPCs',
      links: [{ label: 'Transit Gateway guide', url: 'https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html' }],
      points: [
        '**VPC peering** is one-to-one and **not transitive**; it is simple and cheap for a few VPCs.',
        '**AWS Transit Gateway** is a regional hub for many VPCs and on-premises links, with route tables for segmentation. Gateways in different Regions can be peered.',
        '**AWS PrivateLink** exposes one service privately to consumers without routing between networks, so **overlapping CIDRs** are fine.',
        '**VPC Lattice** connects services across VPCs and accounts at the application layer with IAM-based auth. **Cloud WAN** manages a global network from a central policy.',
      ],
      terms: [
        { t: 'Transit Gateway', d: 'Regional hub that routes between many VPCs, VPNs and Direct Connect.' },
        { t: 'PrivateLink', d: 'Private access to a single service through interface endpoints.' },
      ],
    },
    {
      id: 'sap-m2l2',
      title: 'Hybrid connectivity',
      points: [
        '**Site-to-Site VPN** is encrypted IPsec over the internet and quick to set up. **Direct Connect** is a dedicated link with consistent latency, and takes longer to provision.',
        'Direct Connect is **not encrypted by default**. Use **MACsec** where supported, or run an IPsec VPN over it.',
        'A **Direct Connect gateway** reaches VPCs in multiple Regions. Use a transit virtual interface to reach Transit Gateways.',
        'For resilience use **separate Direct Connect locations**; a VPN is a cheaper backup with less bandwidth.',
      ],
      terms: [
        { t: 'Direct Connect gateway', d: 'Global resource linking Direct Connect to VPCs or transit gateways in many Regions.' },
        { t: 'MACsec', d: 'Layer 2 encryption available on supported dedicated Direct Connect connections.' },
      ],
      deeper: [{ title: 'Hybrid DNS', points: [
        '**Route 53 Resolver inbound endpoints** let on-premises resolvers query private hosted zones.',
        '**Outbound endpoints** with forwarding rules send queries for corporate domains from VPCs to on-premises DNS.',
        'Share forwarding rules across accounts with **AWS RAM** instead of recreating them.',
      ] }],
    },
    {
      id: 'sap-m2l3',
      title: 'Edge and global traffic',
      points: [
        '**CloudFront** caches HTTP content at the edge and protects origins. Use **origin access control** to keep an S3 origin private.',
        '**Global Accelerator** provides static anycast IPs and moves TCP or UDP traffic onto the AWS network, with fast regional failover.',
        '**Route 53** routing policies (latency, failover, weighted, geolocation) steer clients by DNS, so changes are subject to caching.',
        '**Centralized egress** or inspection through a shared VPC reduces duplicated firewalls, at the cost of data processing charges.',
      ],
      terms: [
        { t: 'Global Accelerator', d: 'Static anycast IPs routing traffic over the AWS backbone to healthy endpoints.' },
        { t: 'Resolver endpoint', d: 'Network interface that forwards DNS queries between a VPC and other networks.' },
      ],
    },
  ],
  quiz: [
    { id: 'sap-m2q1', q: 'Eighty VPCs and two data centers need to communicate, with production isolated from development. What is the most manageable design?', options: ['Transit Gateway with separate route tables per environment', 'A full mesh of VPC peering', 'A VPN from every VPC to each data center', 'One shared VPC with no segmentation'], answer: 0, explain: 'A hub with multiple route tables scales and segments traffic.' },
    { id: 'sap-m2q2', q: 'A SaaS provider must offer its service privately to customer VPCs whose IP ranges overlap with its own. What should it use?', options: ['VPC peering', 'Transit Gateway attachment sharing', 'AWS PrivateLink with a Network Load Balancer', 'Internet gateway with security groups'], answer: 2, explain: 'PrivateLink does not route between networks, so overlap does not matter.' },
    { id: 'sap-m2q3', q: 'A bank requires consistent latency to AWS and encryption of all traffic on the link. What meets both?', options: ['Direct Connect alone', 'Site-to-Site VPN over the internet', 'Direct Connect with MACsec or IPsec VPN over it', 'CloudFront with HTTPS'], answer: 2, explain: 'Direct Connect gives consistency; encryption must be added.' },
    { id: 'sap-m2q4', q: 'On-premises servers must resolve names in a Route 53 private hosted zone. What is required?', options: ['A Resolver inbound endpoint and conditional forwarding on-premises', 'A Resolver outbound endpoint only', 'A public hosted zone copy', 'A NAT gateway'], answer: 0, explain: 'Inbound endpoints accept queries coming into the VPC resolver.' },
    { id: 'sap-m2q5', q: 'A multiplayer game uses UDP, needs fixed IP addresses and quick failover between two Regions. Best front door?', options: ['CloudFront', 'Route 53 weighted records', 'Application Load Balancer', 'AWS Global Accelerator'], answer: 3, explain: 'Global Accelerator supports UDP and gives static anycast IPs.' },
    { id: 'sap-m2q6', q: 'VPC A is peered with B, and B with C. Hosts in A cannot reach C. Why?', options: ['Security groups cannot span VPCs', 'VPC peering is not transitive', 'Peering only works across Regions', 'A NAT gateway is missing in B'], answer: 1, explain: 'A needs its own connection to C, or a transit hub.' },
  ],
};
