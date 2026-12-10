module.exports = {
  id: 'sap-m9',
  title: 'Migration Strategies',
  icon: '🚚',
  blurb: 'Choosing how to move each workload, and moving its data.',
  lessons: [
    {
      id: 'sap-m9l1',
      title: 'The seven Rs',
      links: [{ label: 'Migration strategies: the 7 Rs', url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html' }],
      points: [
        '**Rehost** (lift and shift), **relocate** (move the platform), **replatform** (small optimizations), **refactor** (re-architect).',
        '**Repurchase** (switch to SaaS), **retire** (switch off), **retain** (keep for now).',
        'Choose per application using business value, effort, deadline and risk.',
        'The **Cloud Adoption Framework** covers organizational readiness; migration runs through assess, mobilize, and migrate and modernize.',
      ],
      terms: [
        { t: 'Rehost', d: 'Moving a workload as it is, without code changes.' },
        { t: 'Replatform', d: 'Moving with limited optimizations, such as to a managed database.' },
        { t: 'Refactor', d: 'Re-architecting an application to be cloud native.' },
      ],
    },
    {
      id: 'sap-m9l2',
      title: 'Moving servers and databases',
      points: [
        '**Application Migration Service (MGN)** replicates servers block by block for rehosting with a short cutover.',
        '**Database Migration Service (DMS)** migrates data with **change data capture**, keeping the source in use.',
        'Between different engines, convert the schema first with **DMS Schema Conversion** or the Schema Conversion Tool.',
        'Group servers into **waves** based on their dependencies.',
      ],
      terms: [
        { t: 'Change data capture', d: 'Continuously replicating changes made after the initial load.' },
        { t: 'Migration wave', d: 'A set of interdependent applications moved together.' },
      ],
    },
    {
      id: 'sap-m9l3',
      title: 'Moving data',
      points: [
        '**DataSync** transfers files and objects online with scheduling and verification.',
        '**Transfer Family** keeps SFTP, FTPS and FTP workflows while storing in S3 or EFS.',
        'Estimate **transfer time from bandwidth** before choosing online or offline transfer.',
        'Offline transfer devices have restricted availability, so check what AWS currently offers your account.',
      ],
      terms: [
        { t: 'DataSync', d: 'Managed online data transfer with integrity checks.' },
        { t: 'Transfer Family', d: 'Managed SFTP, FTPS and FTP endpoints backed by AWS storage.' },
      ],
      deeper: [{ title: 'Bandwidth arithmetic', points: [
        'At a sustained **1 Gbps**, 100 TB takes roughly **9 to 10 days**.',
        'Real throughput is lower than line rate, and shared links must leave room for production traffic.',
      ] }],
    },
  ],
  quiz: [
    { id: 'sap-m9q1', q: 'A data center lease ends in four months; hundreds of VMs must move with minimal change. Which strategy and tool?', options: ['Refactor to Lambda', 'Repurchase as SaaS', 'Rehost with Application Migration Service', 'Retain'], answer: 2, explain: 'Rehosting meets tight deadlines; MGN automates it.' },
    { id: 'sap-m9q2', q: 'An Oracle database must move to Aurora PostgreSQL with minimal downtime. What do you combine?', options: ['Schema conversion plus DMS with change data capture', 'A weekend export and import only', 'DataSync of the data files', 'Application Migration Service'], answer: 0, explain: 'Heterogeneous migrations need schema conversion; CDC limits downtime.' },
    { id: 'sap-m9q3', q: 'Partners upload files by SFTP and must not change their clients. Files should land in S3. What do you use?', options: ['S3 Transfer Acceleration', 'Storage Gateway tape', 'Kinesis', 'AWS Transfer Family'], answer: 3, explain: 'Transfer Family provides managed SFTP on top of S3.' },
    { id: 'sap-m9q4', q: 'Moving a self-managed MySQL server to Amazon RDS for MySQL with little code change is which strategy?', options: ['Rehost', 'Replatform', 'Refactor', 'Retire'], answer: 1, explain: 'A managed platform with minor changes is replatforming.' },
    { id: 'sap-m9q5', q: 'Discovery shows an application has had no users for a year. What is the best strategy?', options: ['Rehost it anyway', 'Retire it', 'Refactor it', 'Relocate it'], answer: 1, explain: 'Retiring removes cost and migration effort.' },
    { id: 'sap-m9q6', q: 'A 60 TB NFS share must be copied to S3 over an existing 1 Gbps link with verification and scheduling. Best tool?', options: ['Manual copy with a script', 'DMS', 'Route 53', 'AWS DataSync'], answer: 3, explain: 'DataSync handles scheduling, throttling and integrity checks.' },
  ],
};
