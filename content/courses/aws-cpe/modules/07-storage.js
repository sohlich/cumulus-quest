module.exports = {
  id: 'm7',
  title: 'Storage',
  icon: '🗄️',
  blurb: 'Block, object and file storage — and when to use which.',
  lessons: [
    {
      id: 'm7l1',
      title: 'Block storage: instance store & EBS',
      points: [
        '**Instance store** volumes are physically attached to the host. Data is **lost when the instance stops or terminates** — use for temporary data.',
        '**Amazon EBS (Elastic Block Store)**: persistent block volumes attached to an EC2 instance in the **same Availability Zone**. Data survives stop/start.',
        'EBS **snapshots** are **incremental** backups stored durably (in S3-backed storage) — only changed blocks are saved after the first snapshot.',
        'Block storage is ideal when you change small pieces of large files (databases, OS volumes).',
      ],
      terms: [
        { t: 'Amazon EBS', d: 'Persistent block storage volumes for EC2, scoped to one AZ.' },
        { t: 'Instance store', d: 'Temporary block storage physically attached to the host.' },
        { t: 'EBS snapshot', d: 'Incremental point-in-time backup of an EBS volume.' },
      ],
    },
    {
      id: 'm7l2',
      title: 'Amazon S3 and storage classes',
      points: [
        '**Amazon S3 (Simple Storage Service)**: **object storage** in **buckets**; virtually unlimited capacity, max object size **5 TB**, designed for **99.999999999% (11 nines) durability**.',
        'Features: **versioning**, **lifecycle policies** (move/expire objects automatically), static website hosting, fine-grained access control.',
        '**S3 Standard**: frequently accessed data. **S3 Intelligent-Tiering**: unknown or changing access patterns — moves objects between tiers automatically.',
        '**S3 Standard-IA**: infrequently accessed, stored across ≥3 AZs. **S3 One Zone-IA**: infrequent and re-creatable data in a single AZ (cheaper).',
        '**S3 Glacier Instant Retrieval** (archive, milliseconds), **Glacier Flexible Retrieval** (minutes to hours), **Glacier Deep Archive** (lowest cost, retrieval within ~12 hours).',
        '**S3 Express One Zone**: single-digit millisecond access for the most latency-sensitive workloads.',
      ],
      terms: [
        { t: 'Amazon S3', d: 'Object storage with 11 nines durability and many storage classes.' },
        { t: 'S3 Intelligent-Tiering', d: 'Automatically moves objects between access tiers based on usage.' },
        { t: 'S3 Glacier Deep Archive', d: 'Lowest-cost S3 class for long-term archives.' },
        { t: 'Lifecycle policy', d: 'Rules that transition or expire S3 objects automatically.' },
      ],
    },
    {
      id: 'm7l3',
      title: 'File storage and hybrid',
      points: [
        '**Amazon EFS (Elastic File System)**: scalable, managed **NFS file system for Linux** — Regional, many instances across multiple AZs can access it at once, grows and shrinks automatically.',
        '**Amazon FSx**: managed third-party file systems — **FSx for Windows File Server**, **Lustre** (HPC), **NetApp ONTAP**, **OpenZFS**.',
        '**AWS Storage Gateway**: **hybrid** storage that gives on-premises apps access to cloud storage.',
        '**AWS Backup**: centrally manage and automate backups across AWS services.',
      ],
      terms: [
        { t: 'Amazon EFS', d: 'Managed, elastic NFS file system shared across AZs.' },
        { t: 'Amazon FSx', d: 'Managed Windows, Lustre, NetApp ONTAP and OpenZFS file systems.' },
        { t: 'AWS Storage Gateway', d: 'Hybrid cloud storage for on-premises applications.' },
      ],
    },
  ],
  quiz: [
    { id: 'm7q1', q: 'Which storage option loses its data when the EC2 instance is stopped or terminated?', options: ['Amazon EBS', 'Instance store', 'Amazon S3', 'Amazon EFS'], answer: 1, explain: 'Instance store is ephemeral.' },
    { id: 'm7q2', q: 'Which S3 storage class is best when access patterns are unknown or change over time?', options: ['S3 Standard', 'S3 One Zone-IA', 'S3 Intelligent-Tiering', 'S3 Glacier Deep Archive'], answer: 2, explain: 'Intelligent-Tiering automatically moves objects between tiers.' },
    { id: 'm7q3', q: 'Which is the lowest-cost storage class for data that is rarely accessed and can wait about 12 hours for retrieval?', options: ['S3 Glacier Instant Retrieval', 'S3 Standard-IA', 'S3 Glacier Deep Archive', 'S3 Express One Zone'], answer: 2, explain: 'Deep Archive is the cheapest class for long-term archives.' },
    { id: 'm7q4', q: 'Many Linux EC2 instances in several AZs need simultaneous access to the same file system. Which service?', options: ['Amazon EBS', 'Amazon EFS', 'Instance store', 'S3 Glacier'], answer: 1, explain: 'EFS is a shared, Regional NFS file system.' },
    { id: 'm7q5', q: 'What durability is Amazon S3 Standard designed for?', options: ['99.9%', '99.99%', '99.999999999% (11 nines)', '100%'], answer: 2, explain: 'S3 is designed for 11 nines of durability.' },
    { id: 'm7q6', q: 'How do EBS snapshots save space after the first snapshot?', options: ['They compress the volume to ZIP', 'They are incremental — only changed blocks are saved', 'They only store metadata', 'They delete old data automatically'], answer: 1, explain: 'Snapshots are incremental.' },
    { id: 'm7q7', q: 'Which feature automatically moves S3 objects to cheaper classes or deletes them after a set time?', options: ['S3 Versioning', 'S3 Lifecycle policies', 'S3 Transfer Acceleration', 'Bucket policies'], answer: 1, explain: 'Lifecycle policies transition and expire objects.' },
  ],
};
