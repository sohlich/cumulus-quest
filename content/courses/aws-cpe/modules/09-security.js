module.exports = {
  id: 'm9',
  title: 'Security',
  icon: '🛡️',
  blurb: 'Shared responsibility, IAM, Organizations and the services that protect you. (~30% of the exam!)',
  lessons: [
    {
      id: 'm9l1',
      title: 'The shared responsibility model',
      points: [
        '**AWS is responsible for security OF the cloud**: physical data centers, hardware, global network infrastructure, and the virtualization/managed-service software.',
        '**Customers are responsible for security IN the cloud**: their data, IAM users and permissions, guest OS patching on EC2, application security, security group and network configuration, encryption choices.',
        'The split shifts with the service: on EC2 you patch the OS; on managed services like RDS, Lambda or S3, AWS handles more.',
      ],
      terms: [
        { t: 'Security OF the cloud', d: 'AWS responsibility: physical infrastructure, hardware, network, hypervisor.' },
        { t: 'Security IN the cloud', d: 'Customer responsibility: data, IAM, OS patches on EC2, configuration.' },
      ],
    },
    {
      id: 'm9l2',
      title: 'AWS Identity and Access Management',
      points: [
        'The **root user** has complete access to the account. **Enable MFA** on it and **do not use it for everyday tasks** — create other identities instead.',
        '**IAM users** represent people or apps; **IAM groups** are collections of users sharing permissions; **IAM roles** grant **temporary credentials** to users, apps or services.',
        '**IAM policies** are JSON documents that allow or deny actions on resources. Follow the **principle of least privilege**.',
        '**Multi-factor authentication (MFA)** adds a second factor to sign-ins.',
        '**AWS IAM Identity Center** gives workforce users single sign-on across accounts and apps.',
      ],
      terms: [
        { t: 'Least privilege', d: 'Grant only the permissions required to perform a task.' },
        { t: 'IAM role', d: 'Identity assumed for temporary credentials — for users, apps or AWS services.' },
        { t: 'IAM policy', d: 'JSON document allowing or denying actions on AWS resources.' },
      ],
    },
    {
      id: 'm9l3',
      title: 'AWS Organizations',
      points: [
        '**AWS Organizations** centrally manages multiple AWS accounts.',
        'Group accounts into **organizational units (OUs)** and get **consolidated billing** with combined volume discounts.',
        '**Service control policies (SCPs)** set the **maximum permissions** for member accounts — applied to the root, OUs or individual accounts.',
        '**AWS Control Tower** sets up and governs a secure multi-account environment (landing zone) using best practices.',
      ],
      terms: [
        { t: 'AWS Organizations', d: 'Centrally manage accounts, OUs, SCPs and consolidated billing.' },
        { t: 'Service control policy', d: 'Organization policy that limits the maximum permissions of accounts.' },
      ],
    },
    {
      id: 'm9l4',
      title: 'Compliance and protection services',
      points: [
        '**AWS Artifact**: on-demand access to AWS **compliance reports** (SOC, ISO, PCI) and **agreements** (e.g., BAA).',
        '**AWS Shield Standard** protects every AWS customer from common **DDoS** attacks at no cost. **Shield Advanced** is paid and adds detailed diagnostics and 24/7 access to a response team.',
        '**AWS WAF**: web application firewall — filter requests with web ACL rules (e.g., block IP addresses, SQL injection).',
        '**AWS KMS (Key Management Service)**: create and manage encryption keys. **AWS Secrets Manager**: store and rotate credentials.',
        '**Amazon Inspector**: automated **vulnerability** scanning of EC2, containers and Lambda. **Amazon GuardDuty**: intelligent **threat detection** analyzing logs (CloudTrail, VPC Flow Logs, DNS).',
        '**Amazon Macie** discovers sensitive data (PII) in S3; **AWS Security Hub** aggregates security findings; **Amazon Detective** investigates root causes.',
      ],
      terms: [
        { t: 'AWS Artifact', d: 'Self-service portal for AWS compliance reports and agreements.' },
        { t: 'AWS Shield', d: 'DDoS protection — Standard (free) and Advanced (paid).' },
        { t: 'Amazon GuardDuty', d: 'Threat detection that continuously analyzes account and network activity.' },
        { t: 'Amazon Inspector', d: 'Automated vulnerability management for workloads.' },
      ],
    },
  ],
  quiz: [
    { id: 'm9q1', q: 'Under the shared responsibility model, which is the CUSTOMER’s responsibility?', options: ['Physical security of data centers', 'Patching the guest operating system on EC2 instances', 'Maintaining the hypervisor', 'Replacing failed hard drives'], answer: 1, explain: 'Guest OS patching on EC2 is security IN the cloud.' },
    { id: 'm9q2', q: 'Which is a best practice for the AWS account root user?', options: ['Use it for daily administration', 'Share its credentials with the team', 'Enable MFA and use it only for tasks that require it', 'Delete it after creating the account'], answer: 2, explain: 'Protect root with MFA and avoid everyday use.' },
    { id: 'm9q3', q: 'Which IAM identity provides temporary credentials and can be assumed by an EC2 instance?', options: ['IAM user', 'IAM group', 'IAM role', 'Root user'], answer: 2, explain: 'Roles grant temporary credentials.' },
    { id: 'm9q4', q: 'Where can you download AWS SOC and ISO compliance reports?', options: ['AWS Artifact', 'AWS Trusted Advisor', 'Amazon Inspector', 'AWS Config'], answer: 0, explain: 'Artifact provides compliance reports and agreements.' },
    { id: 'm9q5', q: 'Which policy type sets the maximum available permissions for accounts in an organization?', options: ['IAM identity policies', 'Service control policies', 'S3 bucket policies', 'Security groups'], answer: 1, explain: 'SCPs set permission guardrails in AWS Organizations.' },
    { id: 'm9q6', q: 'Which service provides DDoS protection to all AWS customers at no additional cost?', options: ['AWS WAF', 'AWS Shield Standard', 'AWS Shield Advanced', 'Amazon GuardDuty'], answer: 1, explain: 'Shield Standard is automatic and free.' },
    { id: 'm9q7', q: 'Which service uses machine learning and log analysis to detect threats such as unusual API calls or compromised instances?', options: ['Amazon Inspector', 'Amazon GuardDuty', 'AWS Artifact', 'AWS KMS'], answer: 1, explain: 'GuardDuty performs intelligent threat detection.' },
    { id: 'm9q8', q: 'The principle of least privilege means…', options: ['Giving everyone admin access to avoid blockers', 'Granting only the permissions needed to perform a task', 'Using the root user sparingly', 'Rotating passwords every day'], answer: 1, explain: 'Grant only what is required.' },
  ],
};
