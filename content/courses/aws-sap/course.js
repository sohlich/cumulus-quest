// AWS Solutions Architect - Professional (SAP-C03). Original content structured on the
// official exam guide: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html
// Modules by domain: 1 = 01-03, 2 = 04-06, 3 = 07-08, 4 = 09-10, 5 = 11-12.
module.exports = {
  id: 'aws-sap',
  order: 2,
  icon: '🏛️',
  title: 'AWS Solutions Architect Professional',
  blurb: 'Advanced, scenario-based SAP-C03 prep: architecture, security, cost, resilience and operations.',
  mapTitle: 'The Architect’s Range',
  passPercent: 75,
  boss: {
    title: 'The Architect’s Summit',
    blurb: 'A timed mock exam drawn from every module. 60 scenario questions, 144 minutes, 75% to reach the summit.',
    note: 'The real SAP-C03 has 75 questions in 180 minutes and also includes multiple-response questions; this mock is single choice.',
    questionCount: 60,
    minutes: 144,
  },
  badges: [
    { code: 'sap_gatekeeper', aceModule: 'sap-m4', name: 'Gatekeeper', desc: 'Ace the Identity Security module', icon: '🗝️' },
    { code: 'sap_frugal', aceModule: 'sap-m7', name: 'Frugal Architect', desc: 'Ace the Pricing Models module', icon: '⚖️' },
  ],
};
