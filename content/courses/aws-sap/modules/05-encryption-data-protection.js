module.exports = {
  id: 'sap-m5',
  title: 'Encryption & Data Protection',
  icon: '🔐',
  blurb: 'Key management, secrets, certificates and compliance controls.',
  lessons: [
    {
      id: 'sap-m5l1',
      title: 'AWS KMS',
      links: [{ label: 'AWS KMS concepts', url: 'https://docs.aws.amazon.com/kms/latest/developerguide/overview.html' }],
      points: [
        '**Envelope encryption**: a data key encrypts the data, and a KMS key encrypts the data key.',
        'Access to a KMS key is governed by its **key policy**, optionally delegating to IAM policies and grants.',
        '**Customer managed keys** give control of policy, rotation and cross-account use; AWS managed keys do not.',
        '**Multi-Region keys** share key material across Regions, so data encrypted in one can be decrypted in another.',
      ],
      terms: [
        { t: 'Envelope encryption', d: 'Encrypting data with a data key that is itself encrypted by a KMS key.' },
        { t: 'Key policy', d: 'Resource policy that is the primary access control for a KMS key.' },
      ],
      deeper: [{ title: 'When you need more control', points: [
        '**AWS CloudHSM** gives single-tenant hardware security modules that you control.',
        'KMS **custom key stores** can keep key material in CloudHSM or in an external key manager.',
        '**S3 Bucket Keys** reduce KMS request volume and cost for SSE-KMS.',
      ] }],
    },
    {
      id: 'sap-m5l2',
      title: 'Secrets and certificates',
      points: [
        '**Secrets Manager** stores credentials with **automatic rotation** and cross-Region replication.',
        '**Systems Manager Parameter Store** is cheaper for configuration and simple secure strings, without built-in rotation.',
        '**AWS Certificate Manager** issues and renews TLS certificates. For CloudFront the certificate must be in **us-east-1**.',
        'Encrypt in transit as well: enforce TLS with listener settings and bucket policy conditions.',
      ],
      terms: [
        { t: 'Secrets Manager', d: 'Stores and automatically rotates credentials.' },
        { t: 'ACM', d: 'Provisions and renews TLS certificates for AWS services.' },
      ],
    },
    {
      id: 'sap-m5l3',
      title: 'Compliance and immutability',
      points: [
        '**S3 Object Lock** makes object versions write-once. In **compliance mode** nobody, including root, can shorten retention.',
        '**AWS Backup Vault Lock** protects backups from deletion in the same way.',
        '**Macie** discovers sensitive data in S3.',
        '**AWS Artifact** provides AWS compliance reports; meeting your own obligations remains your part of the shared responsibility model.',
      ],
      terms: [
        { t: 'Object Lock', d: 'Write-once-read-many protection for S3 object versions.' },
        { t: 'Macie', d: 'Finds and reports sensitive data such as PII in S3.' },
      ],
    },
  ],
  quiz: [
    { id: 'sap-m5q1', q: 'Records must be impossible to delete for seven years, even by the root user. What do you configure?', options: ['S3 versioning with MFA delete', 'S3 Object Lock in governance mode', 'S3 Object Lock in compliance mode', 'A deny statement in an IAM policy'], answer: 2, explain: 'Compliance mode retention cannot be overridden by anyone.' },
    { id: 'sap-m5q2', q: 'Database passwords must rotate every 30 days without code deployments. Best service?', options: ['Secrets Manager', 'Environment variables', 'A private S3 object', 'Parameter Store plain string'], answer: 0, explain: 'Secrets Manager has built-in rotation and applications fetch at runtime.' },
    { id: 'sap-m5q3', q: 'Another account cannot copy an EBS snapshot encrypted with the default aws/ebs key. What is the fix?', options: ['Make the snapshot public', 'Edit the aws/ebs key policy', 'Disable CloudTrail', 'Copy it with a customer managed key and share that key and snapshot'], answer: 3, explain: 'AWS managed key policies cannot be edited for cross-account use.' },
    { id: 'sap-m5q4', q: 'Data encrypted client-side in one Region must be decrypted in the DR Region without calling the primary. What do you use?', options: ['Two unrelated KMS keys', 'KMS multi-Region keys', 'An AWS managed key', 'A certificate from ACM'], answer: 1, explain: 'Replica keys share key material.' },
    { id: 'sap-m5q5', q: 'A company needs to find which S3 buckets contain personal data across many accounts. What helps most?', options: ['AWS Shield', 'Amazon Macie with delegated administration', 'AWS WAF', 'Cost Explorer'], answer: 1, explain: 'Macie classifies sensitive data organization-wide.' },
    { id: 'sap-m5q6', q: 'Where must an ACM certificate be requested to use it on a CloudFront distribution?', options: ['The Region of the origin', 'Any Region', 'Each edge location', 'us-east-1'], answer: 3, explain: 'CloudFront reads viewer certificates from us-east-1.' },
  ],
};
