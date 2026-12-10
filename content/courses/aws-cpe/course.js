// AWS Cloud Practitioner Essentials. Structure follows the AWS Skill Builder course
// and the CLF-C02 exam guide. Modules live in ./modules, ordered by file name.
module.exports = {
  id: 'aws-cpe',
  order: 1,
  icon: '☁️',
  title: 'AWS Cloud Practitioner Essentials',
  blurb: 'CLF-C02 prep: cloud concepts, core AWS services, security and pricing.',
  passPercent: 70,
  // Progress key of the final exam. 'boss' predates multi-course support: do not change it.
  bossKey: 'boss',
  boss: {
    title: 'The Certification Citadel',
    blurb: 'A timed mock exam drawn from every module. 30 questions, 45 minutes, 70% to slay the boss.',
    note: 'Like the real CLF-C02: no feedback until you submit, and you can flag questions to revisit.',
    scaledScore: true, // also show the result on the 100–1000 scale
    questionCount: 30,
    minutes: 45,
  },
  // Course-specific badges, earned by a perfect score on one module check.
  badges: [
    { code: 'security_guard', aceModule: 'm9', name: 'Security Guard', desc: 'Ace the Security module', icon: '🛡️' },
    { code: 'penny_pincher', aceModule: 'm11', name: 'Penny Pincher', desc: 'Ace the Pricing & Support module', icon: '🪙' },
  ],
};
