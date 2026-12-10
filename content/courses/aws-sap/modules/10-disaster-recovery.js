module.exports = {
  id: 'sap-m10',
  title: 'Resilience & Disaster Recovery',
  icon: '🛟',
  blurb: 'RTO, RPO and designs that survive failure.',
  lessons: [
    {
      id: 'sap-m10l1',
      title: 'DR strategies',
      links: [{ label: 'Disaster recovery options in the cloud', url: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html' }],
      points: [
        '**RTO** is how long recovery may take; **RPO** is how much data loss, measured in time, is acceptable.',
        'In rising cost and falling recovery time: **backup and restore**, **pilot light**, **warm standby**, **multi-site active/active**.',
        'Pilot light keeps data replicated with compute off; warm standby runs a **scaled-down working copy**.',
        '**Elastic Disaster Recovery** continuously replicates servers for fast recovery.',
      ],
      terms: [
        { t: 'RPO', d: 'Maximum acceptable data loss, expressed as time.' },
        { t: 'RTO', d: 'Maximum acceptable time to restore service.' },
        { t: 'Pilot light', d: 'Data live in the recovery Region while application compute stays off.' },
      ],
    },
    {
      id: 'sap-m10l2',
      title: 'High availability patterns',
      points: [
        'Use several **Availability Zones** first; add Regions when requirements demand it.',
        '**Static stability**: keep enough capacity running to survive a zone loss without having to launch anything.',
        'Use **timeouts, retries with exponential backoff and jitter**, and circuit breakers.',
        '**Cell-based architecture** and shuffle sharding limit the blast radius of a failure.',
      ],
      terms: [
        { t: 'Static stability', d: 'Continuing to work through a failure without needing to make changes.' },
        { t: 'Blast radius', d: 'The share of users or resources affected by one failure.' },
      ],
    },
    {
      id: 'sap-m10l3',
      title: 'Backup and failover',
      points: [
        '**AWS Backup** centralizes policies and copies backups **across Regions and accounts**.',
        'Replication is not backup: it copies **corruption and deletions** too. Keep point-in-time recovery.',
        '**Application Recovery Controller** helps shift traffic away from an impaired zone or Region.',
        '**Test recovery regularly**, for example with controlled faults from **AWS Fault Injection Service**.',
      ],
      terms: [
        { t: 'Point-in-time recovery', d: 'Restoring data to a chosen moment before a problem.' },
        { t: 'Fault Injection Service', d: 'Runs controlled experiments that break things on purpose.' },
      ],
      deeper: [{ title: 'Control plane and data plane', points: [
        'Failover that relies on **creating or editing resources** depends on control planes, which may be impaired during an event.',
        'Prefer **data plane** mechanisms such as health checks and pre-provisioned capacity.',
      ] }],
    },
  ],
  quiz: [
    { id: 'sap-m10q1', q: 'A workload needs RPO of minutes and RTO under an hour at moderate cost; data replicates continuously and servers may be started during recovery. Which strategy?', options: ['Pilot light', 'Backup and restore', 'Multi-site active/active', 'No DR'], answer: 0, explain: 'Pilot light keeps data current and starts compute on demand.' },
    { id: 'sap-m10q2', q: 'Ransomware deleted records, and the deletion replicated to the standby. What would have helped?', options: ['More read replicas', 'A faster network', 'Immutable, point-in-time backups in a separate account', 'Larger instances'], answer: 2, explain: 'Replication copies damage; isolated backups preserve earlier state.' },
    { id: 'sap-m10q3', q: 'A service needs 6 instances at peak across 3 zones and must survive losing a zone without scaling. How many should run?', options: ['6', '7', '9', '18'], answer: 2, explain: 'Three per zone leaves six after one zone fails.' },
    { id: 'sap-m10q4', q: 'Clients retry immediately after errors and overwhelm a recovering API. Best remedy?', options: ['Remove timeouts', 'Retry in a tight loop with more threads', 'Exponential backoff with jitter', 'Disable health checks'], answer: 2, explain: 'Backoff and jitter spread retries out.' },
    { id: 'sap-m10q5', q: 'Near-zero RTO is required and users are served from two Regions all the time. What is this?', options: ['Multi-site active/active', 'Warm standby', 'Pilot light', 'Backup and restore'], answer: 0, explain: 'Both Regions serve production traffic.' },
    { id: 'sap-m10q6', q: 'How do you gain confidence that failover really works?', options: ['Write a longer document', 'Wait for a real outage', 'Check the invoice', 'Run regular exercises, including fault injection'], answer: 3, explain: 'Untested recovery is an assumption.' },
  ],
};
