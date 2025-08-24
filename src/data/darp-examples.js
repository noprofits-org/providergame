// FCS Provider Game - DARP Examples Data

import { comprehensiveDarpExamples, getDarpExamples, getRandomDarpExample, createPracticeScenario } from './comprehensive-darp-examples.js';

export const darpExamples = [
  {
    id: 'example1',
    title: 'Initial Assessment',
    category: 'Assessment',
    date: '03/15/2024',
    action: 'Conducted initial FCS assessment with client John Smith regarding childcare needs for his 3-year-old daughter while he attends job training.',
    response: 'Client expressed relief at learning about available childcare options. He was concerned about costs and asked detailed questions about eligibility requirements. Client seemed motivated but worried about paperwork.',
    plan: 'Schedule follow-up appointment for next week to complete childcare subsidy application. Provide client with required documents list. Research additional resources for transportation to childcare facility.',
    learningPoints: [
      'Always document client concerns and questions',
      'Include specific next steps with timeframes',
      'Note client emotional state and motivation level'
    ]
  },
  {
    id: 'example2',
    title: 'Crisis Intervention',
    category: 'Emergency',
    date: '03/16/2024',
    action: 'Received call from client Maria Rodriguez stating she received eviction notice giving her 3 days to vacate. Immediately scheduled same-day appointment.',
    response: 'Client was extremely distressed and crying. After calming techniques, she was able to provide eviction notice details. She had missed two months rent due to reduced work hours. Has two children ages 5 and 8.',
    plan: 'Contact landlord today to negotiate payment plan. Submit emergency rental assistance application by COB. Refer to legal aid for tenant rights consultation tomorrow at 2 PM. Follow up daily until housing is stabilized.',
    learningPoints: [
      'Crisis situations require immediate action items',
      'Document emotional state and use of de-escalation',
      'Multiple interventions may be needed simultaneously'
    ]
  },
  {
    id: 'example3',
    title: 'Service Coordination',
    category: 'Coordination',
    date: '03/17/2024',
    action: 'Coordinated services between TANF, SNAP, and childcare subsidy programs for client Sarah Johnson who was confused about multiple applications.',
    response: 'Client expressed frustration with "having to tell my story over and over." She appreciated having one person help coordinate everything. Brought all her documents in a folder as requested.',
    plan: 'Complete TANF application together today. Schedule SNAP interview for Monday 10 AM. Submit childcare subsidy application by Wednesday. Create tracking sheet for client to monitor application statuses.',
    learningPoints: [
      'Service coordination reduces client burden',
      'Acknowledge client frustrations in documentation',
      'Provide tools for clients to track their progress'
    ]
  },
  {
    id: 'example4',
    title: 'Barrier Resolution',
    category: 'Problem-Solving',
    date: '03/18/2024',
    action: 'Met with client David Chen who has been unable to attend job training due to lack of transportation. Explored various transportation options.',
    response: 'Client was discouraged, saying "I really want this job training but I just can\'t get there." Lives 15 miles from training site with no public transit. Has valid license but no vehicle.',
    plan: 'Apply for transportation voucher program today. Connect with faith-based organization that provides free car repairs - client\'s brother has non-working vehicle. Explore carpool options with other training participants. Backup: negotiate remote learning options with training provider.',
    learningPoints: [
      'Document direct quotes when significant',
      'Explore multiple solutions for barriers',
      'Include backup plans in case primary solution fails'
    ]
  },
  {
    id: 'example5',
    title: 'Progress Review',
    category: 'Follow-up',
    date: '03/19/2024',
    action: 'Conducted 30-day progress review with client Jennifer Williams who started new job through supported employment program.',
    response: 'Client beaming with pride, reported "I never thought I could do this." Has been on time every day, receiving positive feedback from supervisor. Still anxious about first paycheck and budgeting.',
    plan: 'Celebrate success and reinforce positive behaviors. Schedule financial literacy workshop for next Tuesday. Connect with benefits counselor to ensure smooth transition off TANF. Continue weekly check-ins for first 90 days of employment.',
    learningPoints: [
      'Document and celebrate client successes',
      'Anticipate upcoming challenges during transitions',
      'Gradual reduction of support promotes independence'
    ]
  },
  {
    id: 'example6',
    title: 'Cultural Consideration',
    category: 'Cultural Competency',
    date: '03/20/2024',
    action: 'Met with Somali refugee family regarding children\'s educational support needs. Used interpreter services for accurate communication.',
    response: 'Parents concerned about maintaining cultural values while children adapt to US schools. Mother asked many questions about girls\' dress code and PE requirements. Father focused on academic performance and college preparation.',
    plan: 'Schedule meeting with school cultural liaison next week. Provide information about Saturday Somali language classes. Connect with Somali community organization for peer support. Follow up after school meeting to address any remaining concerns.',
    learningPoints: [
      'Document use of interpreter services',
      'Note cultural concerns respectfully',
      'Connect with culturally-specific resources'
    ]
  }
];

export const darpTemplates = {
  standard: {
    date: '[Enter date]',
    action: '[What did you do? Be specific about services provided, discussions held, or actions taken]',
    response: '[How did the client respond? Include verbal and non-verbal reactions, concerns raised, or progress noted]',
    plan: '[What are the next steps? Include specific timeframes and responsible parties]'
  },
  crisis: {
    date: '[Enter date and time]',
    action: '[Describe immediate crisis and intervention provided. Include safety assessment]',
    response: '[Document client\'s emotional state, immediate needs expressed, and cooperation level]',
    plan: '[List immediate actions taken and follow-up required within 24-48 hours]'
  },
  group: {
    date: '[Enter date]',
    action: '[Describe group session topic, activities, and your facilitation role]',
    response: '[Note overall group dynamics, participation level, and any significant individual responses]',
    plan: '[Include plans for next session and any individual follow-ups needed]'
  }
};

// Export comprehensive examples and utility functions
export { comprehensiveDarpExamples, getDarpExamples, getRandomDarpExample, createPracticeScenario };