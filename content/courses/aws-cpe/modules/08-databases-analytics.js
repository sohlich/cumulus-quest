module.exports = {
  id: 'm8',
  title: 'Databases & Analytics',
  icon: '🧮',
  blurb: 'Relational, NoSQL, in-memory, warehouses and migrating it all.',
  lessons: [
    {
      id: 'm8l1',
      title: 'Relational databases',
      points: [
        'Relational databases store data in tables with relationships and are queried with **SQL**.',
        '**Amazon RDS (Relational Database Service)**: managed relational databases — AWS automates hardware provisioning, patching, backups; supports **Multi-AZ** deployments and read replicas.',
        'RDS engines: **Amazon Aurora, PostgreSQL, MySQL, MariaDB, Oracle, Microsoft SQL Server, Db2**.',
        '**Amazon Aurora**: enterprise-class relational DB compatible with **MySQL and PostgreSQL** — up to 5x faster than standard MySQL and 3x faster than standard PostgreSQL; keeps **six copies of data across three AZs**.',
      ],
      terms: [
        { t: 'Amazon RDS', d: 'Managed relational databases with automated patching and backups.' },
        { t: 'Amazon Aurora', d: 'High-performance MySQL/PostgreSQL-compatible relational database.' },
      ],
    },
    {
      id: 'm8l2',
      title: 'NoSQL and purpose-built databases',
      points: [
        '**Amazon DynamoDB**: **serverless key-value** (and document) database with single-digit millisecond performance at any scale; scales automatically.',
        '**Amazon DocumentDB**: document database with **MongoDB** compatibility.',
        '**Amazon Neptune**: **graph** database — social networks, recommendation engines, fraud detection.',
        '**Amazon ElastiCache**: **in-memory caching** (Valkey, Redis OSS, Memcached) to speed up read-heavy apps; **Amazon MemoryDB** is a durable in-memory database.',
        '**Amazon Keyspaces** (Cassandra-compatible) and **Amazon Timestream** (time series) round out the purpose-built family.',
      ],
      terms: [
        { t: 'Amazon DynamoDB', d: 'Serverless key-value NoSQL database with millisecond latency.' },
        { t: 'Amazon Neptune', d: 'Managed graph database.' },
        { t: 'Amazon ElastiCache', d: 'Managed in-memory cache (Valkey/Redis OSS/Memcached).' },
      ],
    },
    {
      id: 'm8l3',
      title: 'Analytics and database migration',
      points: [
        '**Amazon Redshift**: **data warehouse** for big-data analytics (OLAP) with SQL.',
        '**Amazon Athena**: query data in S3 with SQL, serverless. **AWS Glue**: serverless data integration (ETL) and data catalog. **Amazon EMR**: big-data frameworks like Spark and Hadoop.',
        '**Amazon Kinesis**: collect and process streaming data in real time. **Amazon QuickSight**: BI dashboards and visualizations.',
        '**AWS DMS (Database Migration Service)**: migrate databases to AWS with the source staying operational. Supports **homogeneous** (Oracle→Oracle) and **heterogeneous** (Oracle→Aurora) migrations; schema conversion handles engine differences.',
      ],
      terms: [
        { t: 'Amazon Redshift', d: 'Cloud data warehouse for analytics.' },
        { t: 'AWS DMS', d: 'Migrates databases with minimal downtime; homogeneous or heterogeneous.' },
        { t: 'Amazon Athena', d: 'Serverless SQL queries over data in S3.' },
      ],
    },
  ],
  quiz: [
    { id: 'm8q1', q: 'Which service is a serverless key-value database delivering single-digit millisecond performance at any scale?', options: ['Amazon RDS', 'Amazon DynamoDB', 'Amazon Redshift', 'Amazon Neptune'], answer: 1, explain: 'DynamoDB is AWS’s serverless key-value NoSQL database.' },
    { id: 'm8q2', q: 'Which database is MySQL- and PostgreSQL-compatible and keeps six copies of data across three AZs?', options: ['Amazon Aurora', 'Amazon DocumentDB', 'Amazon ElastiCache', 'Amazon Keyspaces'], answer: 0, explain: 'Aurora replicates six copies across three AZs.' },
    { id: 'm8q3', q: 'A company wants to run complex analytical SQL queries over petabytes of historical data. Which service?', options: ['Amazon DynamoDB', 'Amazon Redshift', 'Amazon ElastiCache', 'Amazon RDS for MariaDB'], answer: 1, explain: 'Redshift is the data warehouse.' },
    { id: 'm8q4', q: 'Which service helps migrate an Oracle database to Amazon Aurora while the source stays operational?', options: ['AWS DataSync', 'AWS Database Migration Service', 'AWS Storage Gateway', 'AWS Backup'], answer: 1, explain: 'DMS supports heterogeneous migrations like Oracle→Aurora.' },
    { id: 'm8q5', q: 'A social network needs to model and query relationships between users. Which database is purpose-built for this?', options: ['Amazon Neptune', 'Amazon Timestream', 'Amazon Redshift', 'Amazon RDS for SQL Server'], answer: 0, explain: 'Neptune is a graph database.' },
    { id: 'm8q6', q: 'Which service adds an in-memory caching layer in front of a database to reduce read latency?', options: ['Amazon ElastiCache', 'Amazon EBS', 'Amazon Athena', 'AWS Glue'], answer: 0, explain: 'ElastiCache provides managed in-memory caching.' },
    { id: 'm8q7', q: 'Which service lets you run SQL queries directly against data stored in Amazon S3 without managing servers?', options: ['Amazon EMR', 'Amazon Athena', 'Amazon Aurora', 'Amazon Kinesis'], answer: 1, explain: 'Athena is serverless SQL over S3.' },
  ],
};
