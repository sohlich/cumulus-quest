module.exports = {
  id: 'sap-m12',
  title: 'Observability & Operations',
  icon: '🔭',
  blurb: 'Seeing what happens and automating the response.',
  lessons: [
    {
      id: 'sap-m12l1',
      title: 'Metrics, logs and traces',
      links: [{ label: 'CloudWatch cross-account observability', url: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html' }],
      points: [
        '**CloudWatch** collects metrics, logs and alarms; **Logs Insights** queries logs.',
        '**X-Ray** and OpenTelemetry trace a request across services to find latency.',
        '**Cross-account observability** gives one monitoring account a view of many source accounts.',
        'Alarm on **user-facing symptoms** (errors, latency), not only on CPU.',
      ],
      terms: [
        { t: 'Distributed tracing', d: 'Following one request across all the services it touches.' },
        { t: 'Composite alarm', d: 'Alarm combining other alarms to reduce noise.' },
      ],
    },
    {
      id: 'sap-m12l2',
      title: 'Operational automation',
      points: [
        '**Systems Manager** offers Session Manager (shell without SSH ports), Patch Manager and Automation runbooks.',
        '**EventBridge** rules can trigger remediation when events occur.',
        '**AWS Config remediation** runs a runbook for noncompliant resources.',
        'Replace failed instances automatically with **Auto Scaling health checks**.',
      ],
      terms: [
        { t: 'Session Manager', d: 'Audited shell access with no inbound ports or SSH keys.' },
        { t: 'Runbook', d: 'Defined procedure that can be executed automatically.' },
      ],
    },
    {
      id: 'sap-m12l3',
      title: 'Continuous improvement',
      points: [
        'Define **service level objectives** and use the error budget to balance speed and stability.',
        'The **Well-Architected Tool** records risks and tracks improvements.',
        'Run **blameless post-incident reviews** and turn findings into automation.',
        'Check **Service Quotas** before they limit scaling or failover.',
      ],
      terms: [
        { t: 'SLO', d: 'Target level of reliability or performance for a service.' },
        { t: 'Error budget', d: 'Amount of unreliability allowed within an SLO.' },
      ],
      deeper: [{ title: 'Alarm quality', points: [
        'Use **percentiles** such as p99 for latency; averages hide slow requests.',
        'Decide how **missing data** is treated, so a silent failure does not look healthy.',
      ] }],
    },
  ],
  quiz: [
    { id: 'sap-m12q1', q: 'Admins need shell access to private instances with full audit and no open port 22. What do you use?', options: ['Systems Manager Session Manager', 'A bastion host with a public IP', 'A shared SSH key', 'RDP over the internet'], answer: 0, explain: 'Session Manager needs no inbound ports and logs sessions.' },
    { id: 'sap-m12q2', q: 'A request crosses eight services and is sometimes slow. How do you find where?', options: ['Cost allocation tags', 'CloudTrail management events', 'VPC peering', 'Distributed tracing with X-Ray'], answer: 3, explain: 'Traces show time spent in each segment.' },
    { id: 'sap-m12q3', q: 'Average latency looks fine but some users complain. Which metric helps most?', options: ['Average CPU', 'p99 latency', 'Instance count', 'Monthly cost'], answer: 1, explain: 'High percentiles expose the slow tail.' },
    { id: 'sap-m12q4', q: 'Public S3 access must be reverted automatically whenever it appears. What design fits?', options: ['Quarterly audit', 'AWS Config rule with automatic remediation (and S3 Block Public Access to prevent it)', 'An email policy', 'A larger bucket'], answer: 1, explain: 'Config detects and remediates; Block Public Access prevents.' },
    { id: 'sap-m12q5', q: 'A failover test fails because the recovery Region cannot launch enough instances. What was probably missed?', options: ['A cost category', 'A CloudFront certificate', 'Tag activation', 'Service quota increases in that Region'], answer: 3, explain: 'Quotas are per Region and must be raised in advance.' },
    { id: 'sap-m12q6', q: 'An on-call team is flooded with alarms for one underlying fault. What reduces the noise?', options: ['Composite alarms', 'Deleting all alarms', 'More email recipients', 'Shorter log retention'], answer: 0, explain: 'Composite alarms notify on a meaningful combination.' },
  ],
};
