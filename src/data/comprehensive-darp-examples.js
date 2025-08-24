// FCS Provider Game - Comprehensive DARP Examples for Housing and Employment Services

export const comprehensiveDarpExamples = {
  housing: {
    good: [
      {
        id: "housing_good_01",
        serviceType: "housing",
        quality: "good",
        serviceCode: "H0043",
        scenario: "Client facing eviction due to job loss, seeking emergency rental assistance",
        darpNote: {
          description: "10:30 AM - 11:45 AM (1.25 hours) - Met with client Robert Martinez at FCS office for housing crisis intervention. Client brought 3-day eviction notice dated 03/21/2024 for non-payment of rent ($1,200 for March). Client lost warehouse job on 02/15/2024, has been actively job searching but no income since. Lives in 2BR apartment with wife and 2 children (ages 6 and 9).",
          assessment: "Client presents as anxious but cooperative, making steady eye contact and actively engaged in problem-solving. Has strong rental history (5 years current residence, no prior evictions). Shows documentation of 15 job applications submitted. Family at immediate risk of homelessness within 72 hours. Client has $400 saved, needs $800 additional for rent. Qualifies for Emergency Rental Assistance Program (ERAP) based on COVID-19 related job loss. No substance abuse indicators observed.",
          response: "Client expressed visible relief when informed about ERAP eligibility, stating 'I've been so worried about my kids.' Asked detailed questions about required documentation and timeline. Became emotional when discussing children's stability, demonstrated strong motivation to maintain housing. Agreed to all action steps and understood urgency. Wife called during session expressing support for plan.",
          plan: "1. Called landlord during session - negotiated 7-day extension pending ERAP application (confirmed via email). 2. Completed ERAP application online with client - confirmation #ERA2024-0321 received. 3. Provided letter for landlord confirming application submitted. 4. Scheduled follow-up for 03/23/2024 at 9 AM to check application status. 5. Gave client food bank referral for immediate needs. 6. Client will bring bank statements and lease to next appointment. 7. Backup plan: If ERAP denied, will refer to St. Mary's emergency fund."
        },
        explanation: "This is a high-quality DARP note because it includes specific times, objective observations, detailed assessment of housing crisis, client quotes, and concrete action steps with timeline. All interventions are clearly documented with outcomes.",
        keyPoints: [
          "Specific time documentation (start, end, duration)",
          "Objective description of situation with relevant details",
          "Comprehensive assessment including risk factors",
          "Direct client quotes showing engagement",
          "Numbered action plan with immediate and follow-up steps",
          "Confirmation numbers and specific next appointment",
          "Backup plan included"
        ]
      },
      {
        id: "housing_good_02",
        serviceType: "housing",
        quality: "good",
        serviceCode: "H0043",
        scenario: "Homeless client seeking permanent supportive housing placement",
        darpNote: {
          description: "2:00 PM - 3:30 PM (1.5 hours) - Outreach visit with client Lisa Thompson at downtown library where she spends days. Client has been homeless for 4 months following domestic violence situation. Currently sleeping in car with 16-year-old daughter. Has been on Coordinated Entry list for 2 months, vulnerability score 12.",
          assessment: "Client appears tired but well-groomed, maintains appropriate boundaries. Shows signs of trauma (startles easily, seats herself facing door) but engages openly about housing needs. Protective of daughter's education - daughter still attending Jefferson High regularly. Client works part-time at McDonald's (20 hrs/week, $12/hr), insufficient for market rent. Has no criminal history, good rental references from before DV situation. Ready for permanent housing with appropriate supports.",
          response: "Client became tearful when discussing daughter's resilience: 'She still makes honor roll sleeping in our car.' Expressed frustration with wait times but understanding of process. Very interested in permanent supportive housing option at Riverside Commons. Asked about pet policy (has emotional support cat). Demonstrated strong motivation: 'I'll do whatever it takes to get us housed.'",
          plan: "1. Updated Coordinated Entry assessment - vulnerability score increased to 14 due to minor child. 2. Submitted referral to Riverside Commons PSH (2 current openings) - will hear within 48 hours. 3. Provided Safe Parking Program information for tonight forward. 4. Made appointment with DV advocate for 03/24 at 1 PM for counseling and legal support. 5. Client will gather documents: birth certificates, pay stubs, and school enrollment. 6. Follow-up call scheduled for 03/23 at 4 PM regarding housing referral status. 7. Provided emergency motel voucher (2 nights) due to forecast storms."
        },
        explanation: "Excellent documentation showing trauma-informed approach, specific observations about client presentation, appropriate vulnerability assessment, and comprehensive intervention including immediate safety needs and longer-term housing plan.",
        keyPoints: [
          "Detailed time and location documentation",
          "Trauma-informed observations",
          "Specific vulnerability scoring update",
          "Client voice included through quotes",
          "Multiple interventions addressing immediate and long-term needs",
          "Clear follow-up timeline",
          "Emergency response to weather safety concern"
        ]
      },
      {
        id: "housing_good_03",
        serviceType: "housing",
        quality: "good",
        serviceCode: "H0043",
        scenario: "Client transitioning from transitional housing to independent living",
        darpNote: {
          description: "9:00 AM - 10:15 AM (1.25 hours) - Monthly housing stability check-in with client Marcus Johnson at FCS office. Client has been in transitional housing for 11 months, preparing for move to independent apartment next month. Has maintained employment at Amazon warehouse for 8 months, saved $2,100 for move-in costs.",
          assessment: "Client presents as confident and prepared for transition. Has consistently met all transitional housing requirements: attending life skills groups, maintaining employment, saving money. Credit score improved from 520 to 640. Has been pre-approved for apartment at Valley View complex ($875/month, income $2,400/month). Shows good understanding of tenant responsibilities. Some anxiety about living independently after 2 years in programs.",
          response: "Client expressed mix of excitement and nervousness: 'I can't believe I'm really doing this.' Asked practical questions about utility setup and renters insurance. Proudly showed bank statement with savings. Requested continued support after move: 'Can I still call you if I have questions?' Engaged actively in creating moving checklist.",
          plan: "1. Reviewed and signed Valley View lease together - move-in date 04/01/2024. 2. Created utility connection checklist with contact numbers and deposit amounts. 3. Calculated detailed budget showing $325 monthly remainder after all expenses. 4. Scheduled furniture bank appointment for 03/28 to select basics. 5. Enrolled in 6-month aftercare program with monthly check-ins. 6. Provided renters insurance quotes from 3 companies. 7. Next appointment 03/30 at 2 PM for final move preparation. 8. Client will practice independent living skills this week: meal prep and cleaning schedule."
        },
        explanation: "Strong example showing progression through housing continuum, specific financial details, acknowledgment of client concerns, and structured transition plan with aftercare support.",
        keyPoints: [
          "Clear documentation of progress metrics",
          "Specific financial information",
          "Client emotional response captured",
          "Detailed transition planning",
          "Aftercare support included",
          "Concrete next steps with dates",
          "Skills practice assignment"
        ]
      }
    ],
    bad: [
      {
        id: "housing_bad_01",
        serviceType: "housing",
        quality: "bad",
        serviceCode: "H0043",
        scenario: "Client facing eviction due to job loss, seeking emergency rental assistance",
        darpNote: {
          description: "Met with client about housing issues.",
          assessment: "Client needs help with rent.",
          response: "Client was upset.",
          plan: "Will help client."
        },
        explanation: "This note lacks all essential elements: no time documentation, no specific details about the housing crisis, vague descriptions, no clear interventions or outcomes, and no concrete next steps.",
        keyPoints: [
          "Missing time documentation",
          "No specific details about eviction or amount needed",
          "Vague assessment without eligibility determination",
          "No client quotes or specific responses",
          "Plan lacks any actionable steps",
          "No follow-up scheduled",
          "No documentation of actual help provided"
        ]
      },
      {
        id: "housing_bad_02",
        serviceType: "housing",
        quality: "bad",
        serviceCode: "H0043",
        scenario: "Homeless client seeking permanent supportive housing placement",
        darpNote: {
          description: "Saw homeless client Lisa at library. She's been on the streets for a while and has a kid.",
          assessment: "Client seems like she really needs housing. I think she'd do well in a program. She seems nice and motivated.",
          response: "Client was grateful for help and said thank you many times. She cried a little bit.",
          plan: "Put her on some housing lists. Told her to call me next week."
        },
        explanation: "This note is severely deficient: uses judgmental language ('seems nice'), lacks objective assessment, no time documentation, no specific housing interventions, vague plan with no concrete actions taken.",
        keyPoints: [
          "No time or duration recorded",
          "Subjective judgments instead of objective observations",
          "Missing vulnerability assessment or scoring",
          "No specific housing referrals documented",
          "Vague emotional description without context",
          "Plan puts burden on client to follow up",
          "No immediate safety interventions for homeless minor"
        ]
      },
      {
        id: "housing_bad_03",
        serviceType: "housing",
        quality: "bad",
        serviceCode: "H0043",
        scenario: "Client transitioning from transitional housing to independent living",
        darpNote: {
          description: "Marcus came in to talk about moving out of transitional housing soon. He's been doing good.",
          assessment: "Client is ready to move. Has a job and some money saved up. Should be fine on his own.",
          response: "Client is happy about moving and wants to get his own place. Seemed confident.",
          plan: "Help him find apartment. Check in after he moves."
        },
        explanation: "Poor documentation missing critical transition details: no specific financial information, no concrete moving plan, subjective assessments ('doing good', 'should be fine'), no dates or timelines.",
        keyPoints: [
          "No time documentation",
          "Vague progress description",
          "Missing specific financial details",
          "No concrete apartment or move-in information",
          "Subjective assessment without evidence",
          "Plan lacks specific actions or dates",
          "No aftercare program details"
        ]
      }
    ]
  },
  employment: {
    good: [
      {
        id: "employment_good_01",
        serviceType: "employment",
        quality: "good",
        serviceCode: "H2023",
        scenario: "Job coaching session with client starting new retail position",
        darpNote: {
          description: "8:00 AM - 10:30 AM (2.5 hours) - On-site job coaching at Target Store #1847 with client Diana Chen, her first day as cashier. Met client at employee entrance, accompanied through new hire orientation led by HR Manager Jennifer Smith. Coaching focused on workplace navigation, communication strategies, and register training support.",
          assessment: "Client demonstrated excellent punctuality (arrived 15 minutes early), professionally dressed in required red shirt and khaki pants. Initially showed anxiety through rapid speech and fidgeting during orientation. Calmed significantly after practicing deep breathing techniques. Successfully completed register training modules with 88% accuracy on first attempt. Interacted appropriately with 3 coworkers during break, initiating one conversation about schedule preferences.",
          response: "Client whispered 'I'm so nervous' when entering building but confidence grew throughout shift. During break stated: 'The register isn't as scary as I thought.' Requested coach stay nearby during first customer interactions. Successfully processed 12 transactions with decreasing support needs. When shift ended, client smiled broadly: 'I actually did it! When do I come back?'",
          plan: "1. Client scheduled for 3 more training shifts: 03/24 (4 hrs), 03/26 (6 hrs), 03/28 (6 hrs). 2. Job coach will provide 2 hours support on 03/24, then fade to check-ins only. 3. Created cue card for register problem-solving steps, laminated and attached to lanyard. 4. Taught client to set 3 phone alarms for shift times. 5. Manager agrees to pair client with peer mentor 'Sarah' for next shift. 6. Follow-up call evening of 03/24 to process second day. 7. Contacted VR counselor with positive update, authorized continued coaching."
        },
        explanation: "Exemplary job coaching documentation with specific workplace details, measurable outcomes (transaction counts, accuracy rates), fading support plan, and collaboration with employer. Shows both challenges and successes.",
        keyPoints: [
          "Precise time and location documentation",
          "Specific workplace and supervisor names",
          "Measurable performance data",
          "Documents anxiety and coping strategies used",
          "Client quotes showing emotional journey",
          "Systematic fading plan for independence",
          "Employer collaboration documented",
          "VR counselor communication noted"
        ]
      },
      {
        id: "employment_good_02",
        serviceType: "employment",
        quality: "good",
        serviceCode: "H2025",
        scenario: "Resume development and job search planning session",
        darpNote: {
          description: "1:00 PM - 2:45 PM (1.75 hours) - Career counseling session with client Timothy Walker at FCS Employment Center. Focus on updating resume for warehouse positions and creating targeted job search plan. Client brought previous resume from 2019 and list of work history. Has CDL Class A license (expired, needs renewal).",
          assessment: "Client engaged actively, taking notes throughout session. Shows 15 years relevant warehouse experience including forklift operation and inventory management. Gap in employment (2020-2023) due to caring for ill parent - demonstrates reliability and commitment. Computer skills basic but adequate for online applications. Motivated by need to support two teenagers. Primary barriers: expired CDL ($89 renewal) and limited interview clothing.",
          response: "Client leaned forward studying resume format: 'I didn't know I should list forklift certification separately.' Expressed frustration about employment gap: 'How do I explain taking care of my mom without looking bad?' Became animated discussing warehouse efficiency improvements he implemented at previous job. Asked specific questions about ATS keywords. Practiced elevator pitch 4 times, improving each time.",
          plan: "1. Completed professional chronological resume highlighting warehouse achievements - saved in 3 formats (PDF, Word, text). 2. Created master application with employment details for quick form filling. 3. Identified 8 warehouse positions on Indeed matching his experience level - applied to 3 during session. 4. Scheduled CDL renewal for 03/26 at DMV (2 PM appointment made). 5. Referral to Dress for Success for interview attire - appointment 03/25 at 10 AM. 6. Client will apply to 2 jobs daily using library computer. 7. Interview skills practice scheduled for 03/28 at 1 PM. 8. Created email account for professional use: twalker.employment@gmail.com"
        },
        explanation: "Comprehensive employment service documentation showing skill assessment, barrier identification and resolution, specific job search actions taken, and measurable goals. Includes both immediate actions and follow-up plan.",
        keyPoints: [
          "Detailed time and service documentation",
          "Specific skills and certifications noted",
          "Barriers identified with solutions",
          "Client engagement documented through quotes",
          "Concrete deliverables created",
          "Multiple referrals with appointments made",
          "Measurable job search goals",
          "Professional email creation documented"
        ]
      },
      {
        id: "employment_good_03",
        serviceType: "employment",
        quality: "good",
        serviceCode: "H2023",
        scenario: "Workplace conflict resolution and job retention support",
        darpNote: {
          description: "3:30 PM - 5:00 PM (1.5 hours) - Emergency job coaching session at Subway Restaurant #4521 with client Angela Rodriguez. Manager Carlos Mendez called reporting client had verbal conflict with coworker during lunch rush. Met privately with client, then facilitated meeting with manager and coworker Destiny Williams.",
          assessment: "Client initially defensive, arms crossed, avoided eye contact. Calmed when using active listening. Conflict stemmed from miscommunication about sandwich preparation sequence during rush. Client felt criticized publicly, responded with raised voice (confirmed by manager). Client shows insight: recognizes reaction was inappropriate but felt overwhelmed. No pattern of conflicts - first incident in 3 months employment. Manager wants to retain client, calls her 'usually excellent worker.'",
          response: "Client tearful at session start: 'I don't want to lose this job, but she embarrassed me.' Used conflict resolution worksheet, identified her trigger as public criticism. During mediated discussion, client apologized: 'I shouldn't have yelled. I was stressed but that's no excuse.' Shook hands with coworker. When manager offered fresh start, client smiled with relief: 'Thank you for giving me another chance.'",
          plan: "1. Developed workplace communication plan: client will ask for private feedback when needed. 2. Taught 'STOP' technique for managing frustration (Stop, Take breath, Observe, Proceed). 3. Manager agreed to provide feedback privately going forward. 4. Client and coworker agreed to prep station assignments to avoid confusion. 5. Created stress signal system - client can take 2-minute break when overwhelmed. 6. Follow-up job coaching scheduled for 03/26 during shift to observe implementation. 7. Client will practice STOP technique at home with teenage daughter (role-play scenarios). 8. Provided wallet card with coping strategies."
        },
        explanation: "Excellent crisis intervention documentation showing immediate response, conflict resolution process, involvement of all parties, and concrete strategies to prevent recurrence. Documents both client accountability and employer support.",
        keyPoints: [
          "Immediate response to employer concern",
          "Objective description of conflict",
          "Documents all parties involved",
          "Shows de-escalation process",
          "Client accountability and insight noted",
          "Specific workplace accommodations created",
          "Coping strategies taught and practiced",
          "Follow-up plan ensures implementation"
        ]
      }
    ],
    bad: [
      {
        id: "employment_bad_01",
        serviceType: "employment",
        quality: "bad",
        serviceCode: "H2023",
        scenario: "Job coaching session with client starting new retail position",
        darpNote: {
          description: "Went to Target with Diana for her first day.",
          assessment: "Client did okay. Manager seemed happy.",
          response: "Client was nervous but got through it.",
          plan: "Come back tomorrow to help more."
        },
        explanation: "Lacks all professional job coaching documentation: no times, no specific job tasks covered, no performance metrics, no employer interaction details, no systematic fading plan.",
        keyPoints: [
          "No time documentation",
          "Missing location details and supervisor name",
          "Vague performance description",
          "No specific job tasks or skills documented",
          "No coaching techniques described",
          "Plan lacks structure or independence goals",
          "No employer collaboration noted"
        ]
      },
      {
        id: "employment_bad_02",
        serviceType: "employment",
        quality: "bad",
        serviceCode: "H2025",
        scenario: "Resume development and job search planning session",
        darpNote: {
          description: "Timothy came in needing help with job stuff. We worked on his resume.",
          assessment: "Client has done warehouse work before. Needs a job to pay bills. Seems motivated enough.",
          response: "Client appreciated the help and said he'd start looking for work.",
          plan: "Told him to apply online and come back if he needs more help."
        },
        explanation: "Fails to document any specific employment services provided, no concrete deliverables, puts responsibility on client without support structure, no barrier resolution.",
        keyPoints: [
          "No time or duration",
          "Vague service description",
          "No specific skills or experience documented",
          "No barriers identified or addressed",
          "No resume details or job targets",
          "Plan shifts burden to client",
          "No follow-up scheduled"
        ]
      },
      {
        id: "employment_bad_03",
        serviceType: "employment",
        quality: "bad",
        serviceCode: "H2023",
        scenario: "Workplace conflict resolution and job retention support",
        darpNote: {
          description: "Angela had drama at work with another employee. Manager called upset.",
          assessment: "Client got in argument with coworker. She can be difficult sometimes. Manager is giving her another chance.",
          response: "Client was upset and crying. Said it wasn't her fault.",
          plan: "Told her to avoid the coworker and not argue anymore. Will check in later."
        },
        explanation: "Judgmental language ('drama', 'difficult'), no conflict resolution process, no specific strategies, blames client without addressing workplace dynamics.",
        keyPoints: [
          "No time documentation",
          "Judgmental and unprofessional language",
          "No objective conflict description",
          "Missing mediation process",
          "No coping strategies provided",
          "Unrealistic avoidance plan",
          "No employer collaboration",
          "Vague follow-up"
        ]
      }
    ]
  }
};

// Export function to get examples by criteria
export function getDarpExamples(serviceType = null, quality = null) {
  let examples = [];
  
  if (!serviceType) {
    // Return all examples
    examples = [
      ...comprehensiveDarpExamples.housing.good,
      ...comprehensiveDarpExamples.housing.bad,
      ...comprehensiveDarpExamples.employment.good,
      ...comprehensiveDarpExamples.employment.bad
    ];
  } else if (!quality) {
    // Return all examples for a service type
    examples = [
      ...comprehensiveDarpExamples[serviceType].good,
      ...comprehensiveDarpExamples[serviceType].bad
    ];
  } else {
    // Return specific quality examples for a service type
    examples = comprehensiveDarpExamples[serviceType][quality];
  }
  
  return examples;
}

// Export function to get random example
export function getRandomDarpExample(serviceType = null, quality = null) {
  const examples = getDarpExamples(serviceType, quality);
  return examples[Math.floor(Math.random() * examples.length)];
}

// Export function to create practice scenarios from examples
export function createPracticeScenario(example) {
  if (example.quality === 'bad') {
    return {
      id: `practice_${example.id}`,
      title: 'Fix This DARP Note',
      description: `Review this DARP note and identify what needs improvement`,
      scenario: example.scenario,
      darpNote: example.darpNote,
      question: 'What are the main problems with this DARP note?',
      correctIssues: example.keyPoints,
      explanation: example.explanation
    };
  } else {
    return {
      id: `practice_${example.id}`,
      title: 'Analyze This DARP Note',
      description: `Review this well-written DARP note and identify what makes it effective`,
      scenario: example.scenario,
      darpNote: example.darpNote,
      question: 'What makes this an effective DARP note?',
      correctElements: example.keyPoints,
      explanation: example.explanation
    };
  }
}