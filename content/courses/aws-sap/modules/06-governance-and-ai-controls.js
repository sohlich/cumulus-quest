module.exports = {
  id: 'sap-m6',
  title: 'Multi-Account Governance & AI Controls',
  icon: '🏢',
  blurb: 'Organizations, guardrails, threat detection and responsible AI.',
  lessons: [
    {
      id: 'sap-m6l1',
      title: 'Organizing accounts',
      links: [{ label: 'Organizing your environment with multiple accounts', url: 'https://docs.aws.amazon.com/whitepapers/latest/organizing-your-aws-environment/organizing-your-aws-environment.html' }],
      points: [
        '**AWS Organizations** groups accounts into organizational units and gives consolidated billing. Accounts are strong isolation boundaries.',
        '**Control Tower** sets up a landing zone with controls and automated account provisioning.',
        'Keep **log archive** and **security tooling** in dedicated accounts, and use **delegated administrators** instead of the management account.',
        '**CloudFormation StackSets** deploys baseline resources across accounts and Regions.',
      ],
      terms: [
        { t: 'Landing zone', d: 'A governed multi-account starting environment.' },
        { t: 'Delegated administrator', d: 'Member account allowed to manage a service for the whole organization.' },
      ],
    },
    {
      id: 'sap-m6l2',
      title: 'Detect and protect',
      points: [
        'Controls are **preventive** (SCP, RCP), **detective** (AWS Config rules) or **proactive** (checks before provisioning).',
        'An **organization trail** in CloudTrail records API activity of all accounts to one place.',
        '**GuardDuty** detects threats, **Inspector** finds vulnerabilities, **Security Hub** aggregates findings.',
        '**Firewall Manager** applies WAF, Shield Advanced and security group policies centrally.',
      ],
      terms: [
        { t: 'GuardDuty', d: 'Continuous threat detection from account, network and workload signals.' },
        { t: 'Conformance pack', d: 'A bundle of AWS Config rules and remediations deployed together.' },
      ],
    },
    {
      id: 'sap-m6l3',
      title: 'Responsible AI controls',
      points: [
        '**Bedrock Guardrails** filters harmful content, blocks denied topics and masks sensitive information in prompts and responses.',
        'Give AI agents **least-privilege roles**; treat model output and retrieved text as **untrusted input**.',
        'Reach Bedrock privately through **VPC endpoints** and enable **model invocation logging** for audit.',
        'Require **human approval** for high-impact actions.',
      ],
      terms: [
        { t: 'Bedrock Guardrails', d: 'Configurable safety and privacy filters for model inputs and outputs.' },
        { t: 'Prompt injection', d: 'Malicious text that tries to override a model’s instructions.' },
      ],
    },
  ],
  quiz: [
    { id: 'sap-m6q1', q: 'No account in the Sandbox OU may use Regions outside the EU. What is the right control?', options: ['An SCP on the OU denying other Regions, with exceptions for global services', 'An IAM policy per user', 'A weekly Cost Explorer review', 'A Config rule only'], answer: 0, explain: 'An SCP prevents the action across all accounts in the OU.' },
    { id: 'sap-m6q2', q: 'Security wants every new account to get the same logging and guardrails automatically. Best foundation?', options: ['A manual runbook', 'Copying IAM users', 'AWS Control Tower with account provisioning', 'One big account with tags'], answer: 2, explain: 'Control Tower applies the baseline when accounts are enrolled.' },
    { id: 'sap-m6q3', q: 'Which design best protects audit logs from workload administrators?', options: ['Store them in each workload account', 'Keep them on instance disks', 'An organization trail to a locked-down log archive account', 'Email daily summaries'], answer: 2, explain: 'A separate account removes workload admins’ control over the logs.' },
    { id: 'sap-m6q4', q: 'A customer-facing assistant must not reveal personal data or discuss forbidden topics. What adds this with least effort?', options: ['Amazon Bedrock Guardrails', 'A WAF rate limit', 'A larger model', 'S3 Object Lock'], answer: 0, explain: 'Guardrails provides topic and sensitive-information filters.' },
    { id: 'sap-m6q5', q: 'Compromised-credential activity should be detected across all accounts. What do you enable?', options: ['Trusted Advisor in one account', 'AWS Budgets', 'VPC peering', 'GuardDuty with a delegated administrator and auto-enable'], answer: 3, explain: 'GuardDuty analyzes activity for threats organization-wide.' },
    { id: 'sap-m6q6', q: 'An AI agent can call a refund API. Which control most limits damage from prompt injection?', options: ['A longer system prompt asking it to behave', 'Least-privilege permissions and human approval above a threshold', 'Higher temperature', 'Logging only'], answer: 1, explain: 'Enforced limits outside the model hold even if its instructions are subverted.' },
  ],
};
