module.exports = {
  id: 'sap-m3',
  title: 'Data, Storage & Databases',
  icon: '🗄️',
  blurb: 'Matching access patterns to purpose-built data stores.',
  lessons: [
    {
      id: 'sap-m3l1',
      title: 'Storage selection',
      points: [
        '**S3** is object storage; **EBS** is block storage in one Availability Zone; **EFS** is shared NFS across zones.',
        '**FSx** offers managed Windows File Server (SMB), Lustre (HPC), NetApp ONTAP and OpenZFS.',
        '**Storage Gateway** gives on-premises applications file, volume or tape interfaces backed by AWS storage.',
        'Use **S3 multipart upload** for large objects and **Transfer Acceleration** for distant uploaders.',
      ],
      terms: [
        { t: 'FSx for Lustre', d: 'High-performance parallel file system that can link to S3.' },
        { t: 'Storage Gateway', d: 'Hybrid service giving on-premises access to cloud-backed storage.' },
      ],
    },
    {
      id: 'sap-m3l2',
      title: 'Databases at scale',
      links: [{ label: 'DynamoDB global tables', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html' }],
      points: [
        '**Aurora** is MySQL/PostgreSQL compatible with shared storage across three zones. **Aurora Global Database** adds low-lag secondary Regions for reads and recovery.',
        '**DynamoDB** is key-value with single-digit millisecond latency; **global tables** are multi-Region and multi-writer.',
        '**RDS Proxy** pools connections, which protects databases from Lambda connection storms.',
        '**ElastiCache** and **DynamoDB Accelerator (DAX)** serve hot reads from memory.',
      ],
      terms: [
        { t: 'Global tables', d: 'DynamoDB replication that accepts writes in several Regions.' },
        { t: 'RDS Proxy', d: 'Managed connection pool in front of RDS and Aurora.' },
      ],
      deeper: [{ title: 'Partition keys and consistency', points: [
        'A key with few distinct values creates a **hot partition**. Choose high-cardinality keys, or shard the key with a suffix.',
        'Global secondary indexes are **eventually consistent** only.',
        'Global tables default to eventual consistency between Regions with **last writer wins**; a multi-Region strong consistency mode trades latency for zero data loss.',
      ] }],
    },
    {
      id: 'sap-m3l3',
      title: 'Analytics and pipelines',
      points: [
        'A **data lake** on S3 with the **Glue Data Catalog** lets many engines query the same data.',
        '**Athena** runs serverless SQL on S3; **Redshift** is a warehouse for complex, frequent analytics; **EMR** runs Spark and Hadoop.',
        '**Kinesis Data Streams** and **MSK** ingest streams that consumers can replay; **Data Firehose** delivers streams to destinations with no consumers to write.',
        '**Lake Formation** adds table, column and row permissions on the lake.',
      ],
      terms: [
        { t: 'Glue Data Catalog', d: 'Central metadata store of table definitions for analytics engines.' },
        { t: 'Lake Formation', d: 'Fine-grained access control for data lakes.' },
      ],
    },
  ],
  quiz: [
    { id: 'sap-m3q1', q: 'An HPC job needs a very fast shared POSIX file system over data stored in S3, only during the run. What fits?', options: ['EFS One Zone', 'FSx for Lustre linked to the S3 bucket', 'EBS Multi-Attach', 'FSx for Windows File Server'], answer: 1, explain: 'Lustre is built for HPC and integrates with S3.' },
    { id: 'sap-m3q2', q: 'Thousands of concurrent Lambda invocations exhaust connections on an Aurora cluster. Least-effort fix?', options: ['Move to a larger instance only', 'Migrate to Redshift', 'Add a NAT gateway', 'Add RDS Proxy'], answer: 3, explain: 'RDS Proxy pools and reuses connections.' },
    { id: 'sap-m3q3', q: 'Users on three continents must read and write the same key-value data locally, with eventual consistency acceptable. Best choice?', options: ['DynamoDB global tables', 'RDS Multi-AZ', 'Aurora Global Database', 'ElastiCache in one Region'], answer: 0, explain: 'Global tables accept writes in every replica Region.' },
    { id: 'sap-m3q4', q: 'A DynamoDB table keyed on “status” (three values) throttles despite spare total capacity. Cause?', options: ['Missing TTL', 'Too many items', 'A hot partition from a low-cardinality key', 'Encryption overhead'], answer: 2, explain: 'Traffic concentrates on very few partitions.' },
    { id: 'sap-m3q5', q: 'Analysts occasionally run SQL on logs already in S3. They want no infrastructure and pay per query. What do you pick?', options: ['EMR cluster', 'Provisioned Redshift', 'Amazon Athena', 'RDS for PostgreSQL'], answer: 2, explain: 'Athena is serverless and queries S3 directly.' },
    { id: 'sap-m3q6', q: 'Several applications must independently process the same clickstream and be able to reprocess yesterday’s data. What should ingest it?', options: ['Kinesis Data Streams', 'Data Firehose to S3 only', 'SQS standard queue', 'SNS topic'], answer: 0, explain: 'Streams retain records and support multiple replaying consumers.' },
  ],
};
