module.exports = {
  id: 'sap-m11',
  title: 'Infrastructure as Code & CI/CD',
  icon: '🏗️',
  blurb: 'Repeatable infrastructure and safe, secure delivery.',
  lessons: [
    {
      id: 'sap-m11l1',
      title: 'Infrastructure as code',
      links: [{ label: 'CloudFormation user guide', url: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html' }],
      points: [
        '**CloudFormation** declares resources in templates; the **CDK** generates them from programming languages.',
        '**Change sets** preview what an update will do; **drift detection** finds manual changes.',
        '**StackSets** deploys the same stack to many accounts and Regions.',
        'Protect stateful resources with **DeletionPolicy** and termination protection.',
      ],
      terms: [
        { t: 'Change set', d: 'Preview of the changes a stack update would make.' },
        { t: 'Drift', d: 'Difference between deployed resources and their template.' },
      ],
    },
    {
      id: 'sap-m11l2',
      title: 'Deployment strategies',
      points: [
        '**Rolling** updates replace capacity in batches. **Blue/green** switches traffic between two environments with fast rollback.',
        '**Canary** and **linear** releases expose a small share of traffic first.',
        '**CodeDeploy** can roll back automatically when CloudWatch alarms fire.',
        'Database changes should be **backward compatible** so old and new code can run together.',
      ],
      terms: [
        { t: 'Blue/green', d: 'Two environments with traffic switched from old to new.' },
        { t: 'Canary release', d: 'Sending a small portion of traffic to a new version first.' },
      ],
    },
    {
      id: 'sap-m11l3',
      title: 'DevSecOps',
      points: [
        '**CodePipeline** orchestrates stages; **CodeBuild** builds and tests.',
        'Scan **code, dependencies and images** in the pipeline, for example with **Amazon Inspector**.',
        'Deploy across accounts using **roles**, never copied keys.',
        'Build once and **promote the same artifact** through environments.',
      ],
      terms: [
        { t: 'CodePipeline', d: 'Managed continuous delivery orchestration.' },
        { t: 'Artifact promotion', d: 'Moving one built output unchanged through environments.' },
      ],
      deeper: [{ title: 'Policy as code', points: [
        '**CloudFormation Guard** validates templates against rules before deployment.',
        'Use **immutable image tags** so a deployment always refers to a known build.',
      ] }],
    },
  ],
  quiz: [
    { id: 'sap-m11q1', q: 'A release must reach 10% of users first and roll back automatically on errors. What do you choose?', options: ['All-at-once deployment', 'Canary deployment with CloudWatch alarm rollback', 'Manual SSH updates', 'Recreate the stack'], answer: 1, explain: 'Canary limits exposure and alarms trigger rollback.' },
    { id: 'sap-m11q2', q: 'Before updating a production stack you must know whether the database will be replaced. What do you use?', options: ['Drift detection', 'A change set', 'CloudTrail', 'A budget'], answer: 1, explain: 'Change sets show replacements before execution.' },
    { id: 'sap-m11q3', q: 'Someone edits security groups by hand and they no longer match the template. How do you find this?', options: ['Change sets', 'Cost Explorer', 'DataSync', 'Drift detection'], answer: 3, explain: 'Drift detection compares actual state with the template.' },
    { id: 'sap-m11q4', q: 'A baseline IAM role must exist in every current and future account of an OU. Best mechanism?', options: ['StackSets with service-managed permissions and automatic deployment', 'Manual creation', 'One stack in the management account', 'An SNS email'], answer: 0, explain: 'StackSets can deploy automatically to new accounts in an OU.' },
    { id: 'sap-m11q5', q: 'Which practice ensures what was tested is exactly what reaches production?', options: ['Rebuild in each environment', 'Use the latest tag everywhere', 'Promote one immutable artifact through the stages', 'Edit files on production hosts'], answer: 2, explain: 'Rebuilding can produce a different result.' },
    { id: 'sap-m11q6', q: 'A release needs instant rollback with the old version kept fully intact. Which strategy?', options: ['In-place rolling', 'All-at-once', 'Blue/green', 'Hotfix by SSH'], answer: 2, explain: 'Traffic can return to the untouched blue environment.' },
  ],
};
