module.exports = {
  id: 'm11',
  title: 'Pricing & Support',
  icon: '💰',
  blurb: 'How AWS charges, the tools to keep costs in check, and where to get help.',
  lessons: [
    {
      id: 'm11l1',
      title: 'Pricing concepts and the Free Tier',
      points: [
        'Three pricing principles: **pay for what you use**, **pay less when you reserve** (Savings Plans/RIs), and **pay less with volume** (tiered pricing).',
        'Inbound data transfer to AWS is generally free; you usually pay for data transferred **out**.',
        '**AWS Free Tier**: **Always Free** offers (e.g., AWS Lambda 1 million free requests per month) plus short-term **free trials**.',
        'Accounts created since mid-2025 get a **credit-based Free plan** instead of the old "12 months free" offers — check the current Free Tier page for details.',
      ],
      terms: [
        { t: 'Always Free', d: 'Free Tier offers that do not expire, e.g., Lambda monthly free requests.' },
        { t: 'Tiered pricing', d: 'The more you use, the less you pay per unit (e.g., S3).' },
      ],
    },
    {
      id: 'm11l2',
      title: 'Billing and cost management tools',
      points: [
        '**AWS Pricing Calculator**: estimate the cost of a planned architecture before you build it.',
        '**AWS Billing and Cost Management console**: view bills, pay, and see month-to-date spend.',
        '**AWS Cost Explorer**: visualize, understand and **forecast** costs and usage over time (up to 12 months back).',
        '**AWS Budgets**: set custom budgets and get **alerts** when cost or usage exceeds (or is forecasted to exceed) your threshold.',
        '**AWS Cost and Usage Report / Data Exports**: the most detailed cost and usage data. **Cost Anomaly Detection** flags unusual spend.',
        '**Consolidated billing** (AWS Organizations): one bill for all accounts, and usage is combined for **volume discounts**. **Cost allocation tags** attribute spend to teams or projects.',
      ],
      terms: [
        { t: 'AWS Pricing Calculator', d: 'Estimate costs for planned AWS solutions.' },
        { t: 'AWS Budgets', d: 'Set custom budgets and get alerts on actual or forecasted spend.' },
        { t: 'AWS Cost Explorer', d: 'Visualize and forecast AWS costs and usage.' },
        { t: 'Consolidated billing', d: 'One bill across Organizations accounts with combined volume discounts.' },
      ],
    },
    {
      id: 'm11l3',
      title: 'Support plans and resources',
      points: [
        '**Basic Support** (free, every account): 24/7 customer service for account and billing questions, documentation, AWS re:Post, the AWS Health Dashboard and core Trusted Advisor checks. No technical support cases.',
        '**Business Support+** (from $29/month): AI-powered assistance plus AWS experts; critical cases answered within 30 minutes.',
        '**Enterprise Support** (from $5,000/month): adds a designated **Technical Account Manager (TAM)** and proactive guidance; critical cases within 15 minutes.',
        '**Unified Operations** (from $50,000/month): a dedicated team of AWS experts for mission-critical workloads; critical cases within 5 minutes.',
        'Heads-up: the legacy **Developer, Business and Enterprise On-Ramp** plans are discontinued on **January 1, 2027**. The CLF-C02 exam may still ask about them — remember that a **TAM** has always been an Enterprise-level feature.',
        'Other help: **AWS Marketplace** (third-party software catalog), **AWS Partner Network**, **AWS Professional Services**, **AWS re:Post** (community Q&A) and **AWS Knowledge Center**.',
      ],
      terms: [
        { t: 'Technical Account Manager', d: 'Designated AWS technical contact — an Enterprise-level support feature.' },
        { t: 'AWS Marketplace', d: 'Digital catalog of third-party software that runs on AWS.' },
        { t: 'AWS re:Post', d: 'Community-driven Q&A service for AWS questions.' },
      ],
    },
  ],
  quiz: [
    { id: 'm11q1', q: 'Which tool estimates the cost of an architecture BEFORE you deploy it?', options: ['AWS Cost Explorer', 'AWS Pricing Calculator', 'AWS Budgets', 'Cost and Usage Report'], answer: 1, explain: 'The Pricing Calculator is for planning estimates.' },
    { id: 'm11q2', q: 'Which service alerts you when your spend is forecasted to exceed a threshold you set?', options: ['AWS Budgets', 'AWS Trusted Advisor', 'AWS Artifact', 'Amazon CloudWatch Logs'], answer: 0, explain: 'AWS Budgets alerts on actual or forecasted cost and usage.' },
    { id: 'm11q3', q: 'Which tool lets you visualize past costs and forecast future spend?', options: ['AWS Cost Explorer', 'AWS Pricing Calculator', 'AWS Organizations', 'AWS Marketplace'], answer: 0, explain: 'Cost Explorer visualizes and forecasts costs.' },
    { id: 'm11q4', q: 'Which benefit does consolidated billing in AWS Organizations provide?', options: ['Free Enterprise Support', 'Combined usage across accounts for volume pricing discounts', 'Automatic Reserved Instance purchases', 'Unlimited Free Tier'], answer: 1, explain: 'Usage is aggregated across accounts, unlocking volume discounts.' },
    { id: 'm11q5', q: 'Which support feature provides a designated technical point of contact who proactively guides your architecture?', options: ['AWS re:Post', 'Technical Account Manager (Enterprise-level)', 'AWS Health Dashboard', 'Basic Support customer service'], answer: 1, explain: 'A TAM is included at the Enterprise level.' },
    { id: 'm11q6', q: 'Which is a digital catalog of third-party software you can buy and run on AWS?', options: ['AWS Marketplace', 'AWS Artifact', 'AWS Partner Network', 'AWS Service Catalog'], answer: 0, explain: 'AWS Marketplace lists third-party software.' },
    { id: 'm11q7', q: 'Which statement reflects AWS pricing principles?', options: ['Pay more as you use more per unit', 'Pay for what you use, pay less when you reserve, pay less with volume', 'All data transfer is always free', 'Prices are fixed monthly regardless of usage'], answer: 1, explain: 'Those are the three AWS pricing principles.' },
  ],
};
