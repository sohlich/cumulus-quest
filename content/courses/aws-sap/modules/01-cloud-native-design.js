module.exports = {
  id: 'sap-m1',
  title: 'Cloud-Native & AI Architectures',
  icon: '🧬',
  blurb: 'Decoupled, event-driven and serverless designs, and where AI services fit.',
  lessons: [
    {
      id: 'sap-m1l1',
      title: 'Decoupling and event-driven design',
      links: [{ label: 'AWS Prescriptive Guidance: saga pattern', url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-patterns.html' }],
      points: [
        '**Amazon SQS** buffers work and lets consumers scale on queue depth; **SNS** fans one message out to many subscribers; **EventBridge** routes events by content across services and accounts.',
        'Use **SQS FIFO** when order and deduplication matter. Order is kept per **message group ID**, so more groups mean more parallelism.',
        '**Step Functions** coordinates multi-step workflows with retries and error handling, so that logic does not hide inside functions.',
        'Delivery is usually **at least once**, so make consumers **idempotent** and send repeated failures to a **dead-letter queue**.',
      ],
      terms: [
        { t: 'Idempotency', d: 'Processing the same request twice has the same effect as processing it once.' },
        { t: 'Dead-letter queue', d: 'Holds messages that repeatedly failed processing, for later inspection.' },
      ],
      deeper: [{ title: 'Orchestration or choreography?', points: [
        '**Orchestration** (Step Functions) gives one place to see state, timeouts and compensation. Prefer it for business transactions.',
        '**Choreography** (EventBridge) keeps producers unaware of consumers. Prefer it when teams must add consumers independently.',
        'The **saga pattern** undoes completed steps with compensating actions when a later step fails, because there is no distributed rollback.',
      ] }],
    },
    {
      id: 'sap-m1l2',
      title: 'Choosing compute',
      points: [
        '**Lambda** suits short, spiky, event-driven work. One invocation runs at most **15 minutes**.',
        '**ECS or EKS on Fargate** runs containers without managing hosts. Choose EKS when you need the Kubernetes API and ecosystem.',
        '**EC2** fits special hardware, kernel control or licences tied to hosts. **AWS Batch** schedules queued batch jobs.',
        'Pick the option with the **least operational overhead** that still meets the constraints in the scenario.',
      ],
      terms: [
        { t: 'Fargate', d: 'Serverless compute engine for containers on ECS and EKS.' },
        { t: 'Provisioned concurrency', d: 'Pre-initialized Lambda environments that avoid cold-start delay.' },
      ],
    },
    {
      id: 'sap-m1l3',
      title: 'Integrating AI and ML',
      points: [
        '**Amazon Bedrock** gives API access to foundation models without managing infrastructure; **SageMaker AI** is for building, training and hosting your own models.',
        '**Retrieval augmented generation (RAG)** adds your documents to the prompt at query time. **Bedrock Knowledge Bases** manages ingestion, embeddings and retrieval.',
        'Prefer a purpose-built service for a standard task: **Textract** (documents), **Comprehend** (text), **Transcribe** (speech), **Rekognition** (images).',
        'Put slow or bursty inference **behind a queue** and handle throttling with retries and backoff.',
      ],
      terms: [
        { t: 'RAG', d: 'Retrieving relevant data and passing it to a model so answers are grounded in it.' },
        { t: 'Foundation model', d: 'A large pre-trained model that can be adapted to many tasks.' },
      ],
    },
  ],
  quiz: [
    { id: 'sap-m1q1', q: 'Order events must be processed strictly in sequence for each customer, while different customers are processed in parallel. What fits best?', options: ['SQS standard queue with a long visibility timeout', 'SNS standard topic with one subscription per customer', 'SQS FIFO queue using the customer ID as message group ID', 'One SQS FIFO message group for all orders'], answer: 2, explain: 'FIFO keeps order within a message group and processes groups in parallel.' },
    { id: 'sap-m1q2', q: 'A payment workflow has five steps. If step four fails, earlier steps must be reversed, and auditors want to see each execution. What should you use?', options: ['Step Functions with compensating actions (saga pattern)', 'Lambda functions that call each other synchronously', 'An SNS topic that notifies all five steps at once', 'A cron job that reconciles the database nightly'], answer: 0, explain: 'Step Functions records execution history and implements compensation explicitly.' },
    { id: 'sap-m1q3', q: 'A containerized job runs for 40 minutes a few times a day. The team does not want to manage servers. Best choice?', options: ['A Lambda function with maximum memory', 'An always-on EC2 Auto Scaling group', 'EKS with self-managed nodes', 'ECS tasks on Fargate'], answer: 3, explain: 'The job exceeds the Lambda limit; Fargate runs it without hosts.' },
    { id: 'sap-m1q4', q: 'A chatbot must answer from internal policy documents that change daily, with the least engineering effort. What should you design?', options: ['Retrain a custom model every night on SageMaker AI', 'Amazon Bedrock Knowledge Bases (RAG) over the documents', 'Paste all documents into every prompt', 'Amazon Comprehend custom classification'], answer: 1, explain: 'Managed RAG reflects document updates after re-ingestion, without retraining.' },
    { id: 'sap-m1q5', q: 'A new analytics team must receive existing order events without any change to the producer. The producer publishes to EventBridge. What do you do?', options: ['Change the producer to call the analytics API', 'Add a rule with the analytics service as target', 'Share the producer’s database', 'Replace EventBridge with a point-to-point SQS queue'], answer: 1, explain: 'Rules add consumers without the producer knowing about them.' },
    { id: 'sap-m1q6', q: 'Some messages in an SQS queue fail every time and keep being retried, slowing the consumers. Best fix?', options: ['Increase the number of consumers', 'Shorten the message retention period to one minute', 'Switch to SNS', 'Configure a dead-letter queue with a redrive policy'], answer: 3, explain: 'After the maximum receive count, poison messages move aside for inspection.' },
  ],
};
