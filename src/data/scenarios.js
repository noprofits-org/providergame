// FCS Provider Game - DARP Scenarios

export const darpScenarios = [
  {
    id: 'scenario1',
    title: 'Missing Information',
    description: 'Review this DARP note and identify what\'s missing',
    difficulty: 'Easy',
    points: 10,
    darpNote: {
      date: '03/21/2024',
      action: 'Met with client.',
      response: 'Client was happy.',
      plan: 'Meet again next week.'
    },
    question: 'What is the main problem with this DARP note?',
    options: [
      {
        text: 'The date format is incorrect',
        correct: false,
        feedback: 'The date format is fine. Look at the content detail level.'
      },
      {
        text: 'It lacks specific details about what was discussed and done',
        correct: true,
        feedback: 'Correct! DARP notes must include specific details about services provided, topics discussed, and concrete next steps.'
      },
      {
        text: 'The plan section is too long',
        correct: false,
        feedback: 'Actually, the plan section needs more detail, not less.'
      },
      {
        text: 'It should be written in third person',
        correct: false,
        feedback: 'DARP notes can be written in first or third person. The issue is lack of detail.'
      }
    ]
  },
  {
    id: 'scenario2',
    title: 'Identifying Action Items',
    description: 'Determine the appropriate plan based on the client situation',
    difficulty: 'Medium',
    points: 15,
    darpNote: {
      date: '03/22/2024',
      action: 'Conducted intake assessment with new client Rosa Martinez regarding food insecurity. Completed SNAP pre-screening which showed likely eligibility.',
      response: 'Client tearful when discussing having to skip meals so her children can eat. Has been unemployed for 2 months after factory closure. Eager to apply for benefits but worried about documentation as some papers were lost in recent move.',
      plan: '[What should the plan include?]'
    },
    question: 'What should be included in the plan section?',
    options: [
      {
        text: 'Tell client to come back when she finds all her documents',
        correct: false,
        feedback: 'This creates unnecessary barriers. We should help clients obtain missing documents.'
      },
      {
        text: 'Submit SNAP application today, help obtain missing documents, refer to food bank for immediate needs, schedule follow-up in 3 days',
        correct: true,
        feedback: 'Excellent! This addresses immediate needs, begins the application process, and helps overcome barriers.'
      },
      {
        text: 'Just submit the SNAP application and wait',
        correct: false,
        feedback: 'This ignores the immediate food needs and documentation barriers.'
      },
      {
        text: 'Refer to food bank only',
        correct: false,
        feedback: 'While food bank referral is important, we should also pursue long-term solutions through SNAP.'
      }
    ]
  },
  {
    id: 'scenario3',
    title: 'Professional Response Documentation',
    description: 'How should you document a difficult client interaction?',
    difficulty: 'Hard',
    points: 20,
    darpNote: {
      date: '03/23/2024',
      action: 'Attempted to conduct required monthly review with client James Murphy regarding TANF compliance. Client arrived 30 minutes late without calling.',
      response: '[How would you document this professionally?]',
      plan: 'Review program requirements, document non-compliance, schedule makeup appointment within 5 business days, send written notice of requirements.'
    },
    question: 'How should you document the client\'s response professionally?',
    options: [
      {
        text: 'Client was rude and uncooperative. Didn\'t care about being late.',
        correct: false,
        feedback: 'This is judgmental and unprofessional. Stick to observable facts.'
      },
      {
        text: 'Client arrived 30 minutes late, appeared frustrated, raised voice when discussing requirements. Stated "these appointments are hard to make with my work schedule."',
        correct: true,
        feedback: 'Perfect! This documents facts objectively and includes the client\'s perspective.'
      },
      {
        text: 'Client was late.',
        correct: false,
        feedback: 'Too vague. We need more detail about the interaction.'
      },
      {
        text: 'Client obviously doesn\'t value this program and will probably be sanctioned.',
        correct: false,
        feedback: 'This makes assumptions and predictions. Document only what actually happened.'
      }
    ]
  },
  {
    id: 'scenario4',
    title: 'Crisis Documentation',
    description: 'Document a crisis intervention appropriately',
    difficulty: 'Hard',
    points: 20,
    darpNote: {
      date: '03/24/2024 2:45 PM',
      action: '[What action was taken?]',
      response: 'Client extremely distraught, crying uncontrollably, stating "I can\'t do this anymore." Disclosed domestic violence incident last night. Visible bruising on left arm. Agreed to safety planning but refused shelter referral saying "he\'ll find me."',
      plan: 'Complete safety plan, provide DV hotline number, schedule follow-up tomorrow, document injuries with client consent, warm handoff to DV advocate.'
    },
    question: 'What should be documented in the Action section?',
    options: [
      {
        text: 'Client came in upset about home situation.',
        correct: false,
        feedback: 'Too vague for a crisis situation. Specific actions must be documented.'
      },
      {
        text: 'Responded to client walk-in crisis. Conducted immediate safety assessment, provided crisis counseling for 45 minutes, assessed for suicidal ideation (denied), offered emergency shelter resources.',
        correct: true,
        feedback: 'Correct! This documents specific crisis intervention actions taken.'
      },
      {
        text: 'Met with client about domestic violence.',
        correct: false,
        feedback: 'Insufficient detail for crisis documentation. What specific actions were taken?'
      },
      {
        text: 'Told client to leave her abuser and go to shelter.',
        correct: false,
        feedback: 'This is directive and doesn\'t reflect client-centered crisis intervention.'
      }
    ]
  },
  {
    id: 'scenario5',
    title: 'Strengths-Based Documentation',
    description: 'Practice writing strengths-based DARP notes',
    difficulty: 'Medium',
    points: 15,
    darpNote: {
      date: '03/25/2024',
      action: 'Conducted job readiness assessment with client Patricia Brown who has been unemployed for 8 months.',
      response: '[How would you document this using strengths-based approach?]',
      plan: 'Update resume highlighting transferable skills, register for job fair next Friday, practice interview skills next session, connect with vocational rehabilitation for additional support.'
    },
    question: 'Which response best reflects strengths-based documentation?',
    options: [
      {
        text: 'Client has no recent work history and lacks confidence. Seems unmotivated and made excuses about why previous jobs didn\'t work out.',
        correct: false,
        feedback: 'This focuses entirely on deficits. Look for client strengths.'
      },
      {
        text: 'Client identified strong organizational skills from managing household and volunteering at school. Expressed determination to find stable employment to support family. Has maintained positive attitude despite challenges.',
        correct: true,
        feedback: 'Excellent! This highlights client strengths while acknowledging challenges.'
      },
      {
        text: 'Client was okay. Needs help with job search.',
        correct: false,
        feedback: 'Too vague and doesn\'t identify any client strengths.'
      },
      {
        text: 'Client has been unemployed for 8 months and struggles with job searching.',
        correct: false,
        feedback: 'This only states problems without recognizing any strengths or assets.'
      }
    ]
  },
  {
    id: 'scenario6',
    title: 'Measurable Plans',
    description: 'Create specific, measurable plan objectives',
    difficulty: 'Medium',
    points: 15,
    darpNote: {
      date: '03/26/2024',
      action: 'Discussed housing stability with client Robert Lee who is currently staying with friends and needs permanent housing.',
      response: 'Client motivated to find housing but overwhelmed by application processes. Has saved $800 for deposit. Credit score is 580. Eligible for subsidized housing but waitlists are long.',
      plan: '[Which plan is most appropriate?]'
    },
    question: 'Which plan includes specific, measurable objectives?',
    options: [
      {
        text: 'Help client find housing soon.',
        correct: false,
        feedback: 'Too vague. When? What specific actions?'
      },
      {
        text: 'Work on housing stuff at next appointment.',
        correct: false,
        feedback: 'Not specific or measurable. What exactly will be done?'
      },
      {
        text: 'Complete 3 housing applications by Friday, register for credit repair workshop on 4/2, add name to Housing Authority waitlist today, research 5 landlords who accept lower credit scores by next meeting.',
        correct: true,
        feedback: 'Perfect! Specific actions with clear deadlines and measurable outcomes.'
      },
      {
        text: 'Client will work on improving situation.',
        correct: false,
        feedback: 'Places all responsibility on client without specific support or timeline.'
      }
    ]
  }
];

// Additional scenario templates for variety
export const scenarioTemplates = {
  ethical: {
    title: 'Ethical Dilemma Documentation',
    description: 'Document situations involving ethical considerations',
    focus: 'Maintaining professional boundaries while showing empathy'
  },
  multiFamily: {
    title: 'Multi-Family Member Session',
    description: 'Document sessions involving multiple family members',
    focus: 'Capturing different perspectives while maintaining confidentiality'
  },
  mandatedReporter: {
    title: 'Mandated Reporter Situation',
    description: 'Document when mandated reporting may be required',
    focus: 'Balancing documentation requirements with client rapport'
  }
};