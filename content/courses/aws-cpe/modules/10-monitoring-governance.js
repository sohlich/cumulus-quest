module.exports = {
  id: 'm10',
  title: 'Monitoring & Governance',
  icon: '🔭',
  blurb: 'Know what happens in your account: metrics, audit trails and best-practice checks.',
  lessons: [
    {
      id: 'm10l1',
      title: 'Amazon CloudWatch',
      points: [
        '**Amazon CloudWatch** monitors AWS resources and applications in real time using **metrics**.',
        '**CloudWatch alarms** trigger actions (e.g., SNS notification, Auto Scaling) when a metric crosses a threshold.',
        '**CloudWatch dashboards** visualize metrics in one place; **CloudWatch Logs** collects and searches log data.',
        'Use it to reduce MTTR (mean time to resolution) and optimize resources.',
      ],
      terms: [
        { t: 'Amazon CloudWatch', d: 'Metrics, logs, alarms and dashboards for monitoring.' },
        { t: 'CloudWatch alarm', d: 'Performs actions when a metric crosses a threshold.' },
      ],
    },
    {
      id: 'm10l2',
      title: 'AWS CloudTrail',
      points: [
        '**AWS CloudTrail** records **API calls** made in your account — **who** made the request, **what**, **when**, and **from where** (IP address).',
        'It is your **audit trail** for compliance and security investigations.',
        '**CloudTrail Insights** automatically detects unusual API activity.',
      ],
      terms: [
        { t: 'AWS CloudTrail', d: 'Records API activity for auditing: who, what, when, where.' },
      ],
    },
    {
      id: 'm10l3',
      title: 'Trusted Advisor, Config & friends',
      points: [
        '**AWS Trusted Advisor** inspects your environment and recommends best practices in categories: **cost optimization, performance, security, fault tolerance, service quotas** (and operational excellence).',
        'Trusted Advisor results are color coded: green (no problem), orange (investigate), red (action recommended).',
        '**AWS Config** records resource configurations over time and evaluates them against compliance rules.',
        '**AWS Health Dashboard** shows events that may affect your resources. **AWS Systems Manager** gives operational control (patching, run commands) across fleets.',
      ],
      terms: [
        { t: 'AWS Trusted Advisor', d: 'Best-practice checks across cost, performance, security, fault tolerance and quotas.' },
        { t: 'AWS Config', d: 'Records resource configuration history and evaluates compliance rules.' },
      ],
    },
  ],
  quiz: [
    { id: 'm10q1', q: 'Which service can tell you WHO terminated an EC2 instance yesterday and from which IP address?', options: ['Amazon CloudWatch', 'AWS CloudTrail', 'AWS Trusted Advisor', 'Amazon Inspector'], answer: 1, explain: 'CloudTrail records API calls with identity, time and source IP.' },
    { id: 'm10q2', q: 'Which service sends a notification when CPU utilization on an instance exceeds 80%?', options: ['AWS CloudTrail', 'Amazon CloudWatch alarms', 'AWS Artifact', 'AWS Config'], answer: 1, explain: 'CloudWatch alarms act on metric thresholds.' },
    { id: 'm10q3', q: 'Which service provides real-time recommendations in cost optimization, performance, security, fault tolerance and service quotas?', options: ['AWS Trusted Advisor', 'AWS Budgets', 'Amazon GuardDuty', 'AWS Health Dashboard'], answer: 0, explain: 'Those are the Trusted Advisor categories.' },
    { id: 'm10q4', q: 'Which service records how resource configurations change over time and checks them against compliance rules?', options: ['AWS Config', 'AWS CloudFormation', 'Amazon CloudWatch Logs', 'AWS Systems Manager'], answer: 0, explain: 'AWS Config tracks configuration history and compliance.' },
    { id: 'm10q5', q: 'Which feature automatically detects unusual API activity in your account?', options: ['CloudWatch dashboards', 'CloudTrail Insights', 'Trusted Advisor', 'S3 access logs'], answer: 1, explain: 'CloudTrail Insights spots anomalous API activity.' },
    { id: 'm10q6', q: 'In Trusted Advisor, a RED check means…', options: ['No problems detected', 'Investigation recommended', 'Action recommended', 'The check is disabled'], answer: 2, explain: 'Red = action recommended; orange = investigate; green = OK.' },
  ],
};
