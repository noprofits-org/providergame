// FCS Provider Game - DARP Flashcards Data

import { comprehensiveDarpExamples } from './comprehensive-darp-examples.js';

export const darpFlashcards = [
  // DARP Component Definitions
  {
    id: 'darp_def_1',
    category: 'DARP Basics',
    type: 'definition',
    front: 'What does DARP stand for?',
    back: 'Description (or Date), Assessment, Response, Plan - The four required components of every FCS progress note.',
    keyPoints: ['Description/Date: What happened and when', 'Assessment: Your professional evaluation', 'Response: How the client reacted', 'Plan: Next steps with timelines']
  },
  {
    id: 'darp_def_2',
    category: 'DARP Basics',
    type: 'definition',
    front: 'What must be included in the Description section?',
    back: 'Date, start/end times, duration, location, type of contact (face-to-face, phone, etc.), specific services provided, and objective description of what occurred.',
    keyPoints: ['Specific date and times', 'Duration of service', 'Location of service', 'Type of contact', 'Objective facts only']
  },
  {
    id: 'darp_def_3',
    category: 'DARP Basics',
    type: 'definition',
    front: 'What belongs in the Assessment section?',
    back: 'Your professional evaluation of the client\'s situation, progress, barriers, strengths, and needs. Include observations about presentation, engagement, and risk factors.',
    keyPoints: ['Professional judgment', 'Client strengths and barriers', 'Progress toward goals', 'Risk assessment', 'Objective observations']
  },
  {
    id: 'darp_def_4',
    category: 'DARP Basics',
    type: 'definition',
    front: 'What should the Response section document?',
    back: 'The client\'s verbal and non-verbal reactions, direct quotes when significant, emotional responses, level of engagement, and any concerns or questions raised.',
    keyPoints: ['Client\'s actual words (quotes)', 'Emotional reactions', 'Body language', 'Level of cooperation', 'Questions or concerns expressed']
  },
  {
    id: 'darp_def_5',
    category: 'DARP Basics',
    type: 'definition',
    front: 'What makes an effective Plan section?',
    back: 'Specific, measurable action steps with clear timelines, responsible parties identified, follow-up dates scheduled, and backup plans when appropriate.',
    keyPoints: ['Specific action items', 'Clear deadlines', 'Who is responsible', 'Next appointment date/time', 'Contingency plans']
  },

  // Time Documentation Requirements
  {
    id: 'time_req_1',
    category: 'Requirements',
    type: 'requirement',
    front: 'What time documentation is required for billable FCS services?',
    back: 'Must include: Date of service, start time, end time, and total duration in hours/minutes. This is required for both H0043 (Housing) and H2023/H2025 (Employment) services.',
    keyPoints: ['Exact date', 'Start time (e.g., 2:00 PM)', 'End time (e.g., 3:15 PM)', 'Duration (e.g., 1.25 hours)', 'Required for billing compliance']
  },
  {
    id: 'time_req_2',
    category: 'Requirements',
    type: 'requirement',
    front: 'What constitutes face-to-face contact for FCS billing?',
    back: 'Direct in-person interaction with the client. Video calls may count if pre-approved. Phone calls typically don\'t qualify unless specifically authorized. Document the type of contact clearly.',
    keyPoints: ['In-person meetings preferred', 'Video calls with approval', 'Phone calls need authorization', 'Must specify contact type', 'Location should be documented']
  },

  // Housing Service Examples
  {
    id: 'housing_good_1',
    category: 'Housing H0043',
    type: 'example',
    quality: 'good',
    front: 'Housing Crisis Intervention\n\nClient facing eviction needs emergency assistance. How would you document the time and service?',
    back: '10:30 AM - 11:45 AM (1.25 hours) - Met with client Robert Martinez at FCS office for housing crisis intervention. Client brought 3-day eviction notice dated 03/21/2024 for non-payment of rent ($1,200).',
    keyPoints: ['Specific times documented', 'Duration calculated', 'Location specified', 'Service type clear', 'Relevant details included']
  },
  {
    id: 'housing_bad_1',
    category: 'Housing H0043',
    type: 'example',
    quality: 'bad',
    front: 'What\'s wrong with this documentation?\n\n"Met with client about housing issues."',
    back: 'Missing: Date, times, duration, location, specific housing issue, what services were provided. Too vague for billing or clinical purposes.',
    keyPoints: ['No time documentation', 'No service location', 'Vague description', 'No specific issue identified', 'Not billable as written']
  },

  // Employment Service Examples
  {
    id: 'employment_good_1',
    category: 'Employment H2023',
    type: 'example',
    quality: 'good',
    front: 'Job Coaching Documentation\n\nFirst day on-site support at new job. What details are essential?',
    back: '8:00 AM - 10:30 AM (2.5 hours) - On-site job coaching at Target Store #1847 with client Diana Chen, first day as cashier. Accompanied through orientation with HR Manager Jennifer Smith.',
    keyPoints: ['Exact times and duration', 'Specific workplace location', 'Service type identified', 'Key personnel noted', 'Purpose clearly stated']
  },
  {
    id: 'employment_bad_1',
    category: 'Employment H2023',
    type: 'example',
    quality: 'bad',
    front: 'Why is this inadequate?\n\n"Went to Target with Diana for her first day."',
    back: 'Missing: Times, duration, specific store location, job coaching activities, supervisor interactions. Too informal and lacks professional documentation standards.',
    keyPoints: ['No time tracking', 'Vague location', 'Informal language', 'No service activities', 'Missing key details']
  },

  // Good vs Bad Comparisons
  {
    id: 'compare_1',
    category: 'Compare Examples',
    type: 'comparison',
    front: 'Client Emotional Response\n\nBAD: "Client was upset."\n\nHow would you improve this?',
    back: 'GOOD: "Client became tearful when discussing daughter\'s education, stating \'She still makes honor roll sleeping in our car.\' Expressed frustration with wait times but remained engaged in planning."',
    keyPoints: ['Use specific descriptions', 'Include direct quotes', 'Describe behaviors observed', 'Note both emotions and engagement', 'Avoid vague terms']
  },
  {
    id: 'compare_2',
    category: 'Compare Examples',
    type: 'comparison',
    front: 'Action Plan Documentation\n\nBAD: "Will help client find housing."\n\nWhat\'s missing?',
    back: 'GOOD: "1. Updated Coordinated Entry assessment - score increased to 14. 2. Submitted referral to Riverside Commons PSH - response within 48 hours. 3. Scheduled follow-up for 03/23 at 4 PM."',
    keyPoints: ['Number action items', 'Include specific deadlines', 'Name programs/resources', 'Set clear follow-up', 'Document what was actually done']
  },

  // Key Requirements Cards
  {
    id: 'billing_1',
    category: 'Billing Requirements',
    type: 'requirement',
    front: 'What makes a DARP note billable for H0043 (Housing Support)?',
    back: 'Must have: Face-to-face contact, specific times/duration, housing-related service documented, client participation noted, and clear intervention provided. Cannot bill for phone calls unless pre-approved.',
    keyPoints: ['Face-to-face required', 'Complete time documentation', 'Housing focus clear', 'Active client participation', 'Specific intervention documented']
  },
  {
    id: 'billing_2',
    category: 'Billing Requirements',
    type: 'requirement',
    front: 'What makes a DARP note billable for H2023/H2025 (Employment Services)?',
    back: 'Must include: Direct service time, employment-related activities (job coaching, skill building, employer contact), specific workplace or training details, and measurable progress or outcomes.',
    keyPoints: ['Employment focus required', 'Specific job-related activities', 'Workplace details when applicable', 'Skill development documented', 'Progress tracking included']
  },

  // Common Mistakes
  {
    id: 'mistake_1',
    category: 'Common Mistakes',
    type: 'mistake',
    front: 'What\'s wrong with subjective language?\n\n"Client seems motivated and should do well."',
    back: 'Subjective predictions and judgments aren\'t appropriate. Instead: "Client arrived 15 minutes early, brought all requested documents, asked specific questions about next steps, and scheduled follow-up independently."',
    keyPoints: ['Avoid "seems," "should," "probably"', 'Document observable behaviors', 'Use specific examples', 'Let facts speak for themselves', 'Professional objectivity required']
  },
  {
    id: 'mistake_2',
    category: 'Common Mistakes',
    type: 'mistake',
    front: 'Why avoid vague time descriptions?\n\n"Met with client for a while this morning."',
    back: 'Specific times are required for billing and legal documentation. Correct: "9:00 AM - 10:15 AM (1.25 hours)." Vague descriptions can result in denied claims and compliance issues.',
    keyPoints: ['Exact times required', 'Duration must be specific', 'Billing compliance depends on it', 'Legal record requirements', 'Protects both client and agency']
  },

  // Crisis Documentation
  {
    id: 'crisis_1',
    category: 'Crisis Documentation',
    type: 'specialized',
    front: 'What additional elements are required when documenting a crisis intervention?',
    back: 'Include: Safety assessment, immediate interventions, risk factors identified, crisis plan developed, resources provided, follow-up within 24-48 hours, and any mandated reporting considerations.',
    keyPoints: ['Safety assessment first', 'Document immediate actions', 'Risk factors identified', 'Crisis plan specifics', 'Quick follow-up scheduled']
  },

  // Strengths-Based Documentation
  {
    id: 'strengths_1',
    category: 'Best Practices',
    type: 'practice',
    front: 'How do you document using a strengths-based approach?',
    back: 'Focus on: Client assets and abilities, positive coping strategies, support systems, progress made, and resilience shown. Balance challenges with strengths without minimizing real barriers.',
    keyPoints: ['Identify client strengths', 'Note positive coping', 'Recognize progress', 'Include support systems', 'Balance with honest assessment']
  }
];

// Function to get flashcards by category
export function getFlashcardsByCategory(category) {
  return darpFlashcards.filter(card => card.category === category);
}

// Function to get flashcards by type
export function getFlashcardsByType(type) {
  return darpFlashcards.filter(card => card.type === type);
}

// Function to create dynamic flashcards from comprehensive examples
export function createDynamicFlashcards() {
  const dynamicCards = [];
  
  // Convert good examples to flashcards
  const goodExamples = comprehensiveDarpExamples.housing.good.concat(comprehensiveDarpExamples.employment.good);
  goodExamples.forEach((example, index) => {
    dynamicCards.push({
      id: `dynamic_good_${example.id}`,
      category: example.serviceType === 'housing' ? 'Housing H0043' : 'Employment H2023/H2025',
      type: 'example',
      quality: 'good',
      front: `${example.scenario}\n\nWhat makes this a well-written DARP note?`,
      back: example.explanation,
      keyPoints: example.keyPoints,
      fullExample: example.darpNote
    });
  });
  
  // Convert bad examples to flashcards
  const badExamples = comprehensiveDarpExamples.housing.bad.concat(comprehensiveDarpExamples.employment.bad);
  badExamples.forEach((example, index) => {
    dynamicCards.push({
      id: `dynamic_bad_${example.id}`,
      category: example.serviceType === 'housing' ? 'Housing H0043' : 'Employment H2023/H2025',
      type: 'example',
      quality: 'bad',
      front: `${example.scenario}\n\nWhat problems can you identify in this DARP note?`,
      back: example.explanation,
      keyPoints: example.keyPoints,
      fullExample: example.darpNote
    });
  });
  
  return dynamicCards;
}

// Combine all flashcards
export function getAllFlashcards() {
  console.log('=== GET ALL FLASHCARDS DEBUG ===');
  console.log('Static flashcards count:', darpFlashcards.length);
  console.log('First static flashcard:', darpFlashcards[0]);
  
  const dynamicCards = createDynamicFlashcards();
  console.log('Dynamic flashcards count:', dynamicCards.length);
  
  const allCards = [...darpFlashcards, ...dynamicCards];
  console.log('Total flashcards:', allCards.length);
  console.log('Sample card structure:', allCards[0]);
  console.log('================================');
  
  return allCards;
}