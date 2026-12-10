module.exports = {
  id: 'sap-m4',
  title: 'Identity Security',
  icon: '🪪',
  blurb: 'Federation, cross-account access and how policies combine.',
  lessons: [
    {
      id: 'sap-m4l1',
      title: 'Workforce and customer identity',
      points: [
        '**IAM Identity Center** gives employees single sign-on to many accounts, usually federated to an existing identity provider.',
        '**Amazon Cognito** handles sign-up and sign-in for your application’s end users.',
        'Prefer **temporary credentials from roles** over long-lived access keys, for people and workloads.',
        'External workloads can use **OIDC federation** or **IAM Roles Anywhere** (X.509 certificates) instead of stored keys.',
      ],
      terms: [
        { t: 'IAM Identity Center', d: 'Central single sign-on and permission sets across AWS accounts.' },
        { t: 'IAM Roles Anywhere', d: 'Temporary AWS credentials for outside workloads using certificates.' },
      ],
    },
    {
      id: 'sap-m4l2',
      title: 'Policy evaluation',
      links: [{ label: 'IAM policy evaluation logic', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html' }],
      points: [
        'An **explicit deny** always wins; otherwise a request needs an allow, and every applicable guardrail must permit it.',
        '**Service control policies (SCPs)** cap what principals in member accounts can do. They **grant nothing**.',
        '**Resource control policies (RCPs)** cap access to resources in your accounts, including by outside principals, for supported services.',
        '**Permissions boundaries** cap what an identity can get, which makes delegating role creation safe.',
      ],
      terms: [
        { t: 'SCP', d: 'Organization policy setting the maximum permissions for principals in accounts.' },
        { t: 'Permissions boundary', d: 'Upper limit on the permissions an IAM user or role can be granted.' },
      ],
      deeper: [{ title: 'Cross-account details', points: [
        'Cross-account access needs permission on **both sides**: the caller’s identity policy and the resource or trust policy.',
        'Require an **external ID** when a third party assumes your role, to prevent the **confused deputy** problem.',
        'Management account principals are **not restricted by SCPs**, so keep workloads out of that account.',
      ] }],
    },
    {
      id: 'sap-m4l3',
      title: 'Fine-grained access',
      points: [
        '**Attribute-based access control** matches principal tags to resource tags, so policies need not grow with every project.',
        'Condition keys such as **aws:PrincipalOrgID** limit access to your organization.',
        '**IAM Access Analyzer** finds resources shared externally and unused access.',
        '**Amazon Verified Permissions** externalizes authorization inside your own applications.',
      ],
      terms: [
        { t: 'ABAC', d: 'Authorization based on tags or attributes of the principal and resource.' },
        { t: 'Confused deputy', d: 'A trusted party tricked into using its access for someone else.' },
      ],
    },
  ],
  quiz: [
    { id: 'sap-m4q1', q: 'An SCP allows all actions, but a user in a member account still cannot read S3. The user has no IAM policy. Why?', options: ['S3 ignores IAM', 'SCPs apply only to the management account', 'The bucket must be public', 'SCPs do not grant permissions'], answer: 3, explain: 'SCPs only set limits; an identity or resource policy must allow.' },
    { id: 'sap-m4q2', q: 'A monitoring vendor must assume a role in your account. How do you protect against the confused deputy problem?', options: ['Give the vendor an IAM user', 'Require a unique external ID in the trust policy', 'Allow any principal and rely on CloudTrail', 'Rotate the role name monthly'], answer: 1, explain: 'The external ID ties the assumption to your relationship with the vendor.' },
    { id: 'sap-m4q3', q: 'Developers may create IAM roles but must never exceed a set of permissions. What enforces this?', options: ['A tagging convention', 'Permissions boundaries required by a condition on role creation', 'CloudTrail alerts', 'Security groups'], answer: 1, explain: 'The boundary caps every role the developers create.' },
    { id: 'sap-m4q4', q: 'Employees in a corporate directory need access to 60 AWS accounts. Best approach?', options: ['IAM users in each account', 'One shared administrator user', 'Cognito user pools', 'IAM Identity Center federated to the identity provider'], answer: 3, explain: 'Identity Center centralizes workforce access with permission sets.' },
    { id: 'sap-m4q5', q: 'You must stop principals outside your organization from accessing S3 data in any account, even if someone writes a permissive bucket policy. What fits?', options: ['A resource control policy using the organization ID condition', 'An IAM group policy', 'A permissions boundary on admins', 'VPC flow logs'], answer: 0, explain: 'RCPs limit access to resources regardless of their own policies.' },
    { id: 'sap-m4q6', q: 'A GitHub Actions pipeline deploys to AWS with stored access keys. What is the better design?', options: ['Encrypt the keys in the repository', 'Use the root user with MFA', 'OIDC federation to an IAM role with a restricted trust policy', 'Share one key between all repositories'], answer: 2, explain: 'Federation issues short-lived credentials and removes stored secrets.' },
  ],
};
