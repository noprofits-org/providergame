// FCS Provider Game - DARP Comparison Scenarios

export const darpComparisonScenarios = [
  // Housing Stability Situations
  {
    id: 'housing_stability_01',
    category: 'Housing Stability',
    difficulty: 'Medium',
    points: 15,
    scenario: {
      title: 'Eviction Prevention Crisis',
      situation: 'Maria Gonzalez, a single mother of three, arrives at your office in tears. She just received a 5-day eviction notice for non-payment of rent. She lost her job at the restaurant 6 weeks ago due to reduced hours. She owes $1,800 in rent and has $450 saved. Her children are ages 8, 10, and 14. She has been at her current apartment for 3 years with no prior issues.',
      context: 'Client is seeking emergency rental assistance and needs immediate intervention to prevent homelessness.'
    },
    darpOptions: [
      {
        id: 'A',
        note: {
          description: 'Met with Maria about eviction.',
          assessment: 'Client needs help with rent.',
          response: 'Client was upset and crying.',
          plan: 'Will try to help her stay housed.'
        }
      },
      {
        id: 'B',
        note: {
          description: '2:00 PM - 3:30 PM (1.5 hours) - Emergency housing stability session with Maria Gonzalez at FCS office. Client presented 5-day eviction notice dated 03/25/24 for $1,800 past due rent (2 months). Job loss 6 weeks ago from El Ranchero Restaurant.',
          assessment: 'Client at imminent risk of homelessness with 3 minor children. Strong rental history (3 years, no prior issues) improves negotiation position. Has partial payment ability ($450 saved). Qualifies for Emergency Rental Assistance based on COVID-related job loss. No other housing barriers identified.',
          response: 'Client initially tearful but engaged actively in problem-solving. Asked detailed questions about assistance timeline: "How fast can we get help? I can\'t have my kids on the street." Expressed willingness to do "whatever it takes" to maintain housing. Relieved when informed about eviction moratorium for families with children.',
          plan: '1. Called landlord during session - negotiated 10-day extension pending assistance (confirmed via email). 2. Completed ERAP application online - confirmation #ERA-2024-3521. 3. Scheduled appointment with Legal Aid tomorrow 10 AM for eviction defense. 4. Provided food bank referral for immediate needs. 5. Client to bring lease, pay stubs, and termination letter to 03/27 appointment at 9 AM. 6. Backup: St. Vincent de Paul emergency fund if ERAP delayed.'
        }
      },
      {
        id: 'C',
        note: {
          description: 'Helped Maria with her eviction notice today at the office. She has three kids and lost her job recently.',
          assessment: 'Maria seems like a good tenant who just hit hard times. She\'s really motivated and should qualify for assistance. I think we can help her avoid eviction.',
          response: 'Maria cried a lot but felt better after we talked. She wants to keep her apartment for her kids. Said she would do whatever we need.',
          plan: 'Apply for rental assistance, call landlord, get legal help, follow up later this week.'
        }
      }
    ],
    correctAnswer: 'B',
    feedback: {
      correct: 'Excellent choice! Option B provides comprehensive documentation with specific times, amounts, and concrete actions taken. It includes objective assessment, direct quotes, and a numbered action plan with confirmation numbers and backup options.',
      incorrect: {
        A: 'This note is severely lacking. No time documentation, vague descriptions, no specific amounts or actions taken, and no concrete plan. This would not meet documentation standards or support billing.',
        C: 'While better than A, this note still lacks essential elements: no specific times/duration, uses subjective language ("seems like"), missing critical details (amounts, dates), and has a vague plan without specific appointments or deadlines.'
      }
    },
    keyLearningPoints: [
      'Always document specific times and duration',
      'Include concrete numbers (amounts owed, saved, etc.)',
      'Document actual actions taken during the session',
      'Use direct quotes to capture client voice',
      'Create numbered action plans with specific deadlines'
    ],
    manualReference: 'Section 4.2: Crisis Intervention Documentation Standards'
  },

  {
    id: 'housing_stability_02',
    category: 'Housing Stability',
    difficulty: 'Easy',
    points: 10,
    scenario: {
      title: 'Housing Search Assistance',
      situation: 'James Thompson has been living in transitional housing for 8 months and is ready to move to permanent housing. He has maintained employment at the warehouse for 6 months, earning $15/hour full-time. His credit score is 580. He needs a 2-bedroom apartment for himself and his 12-year-old son. Budget is $900/month maximum.',
      context: 'Regular housing search assistance appointment to help client transition from transitional to permanent housing.'
    },
    darpOptions: [
      {
        id: 'A',
        note: {
          description: '10:00 AM - 11:15 AM (1.25 hours) - Housing search session with James Thompson at FCS computer lab. Reviewed affordable housing options within $900 budget for 2BR units in school district for son.',
          assessment: 'Client ready for independent housing: stable income ($2,400/month gross), 6 months employment history, completing transitional program successfully. Credit score (580) limits options but improving. Motivated by son\'s education needs - wants to stay in Jefferson school district.',
          response: 'Client focused and engaged, took detailed notes on each property. "I want something stable for my boy," he stated. Expressed concern about application fees but understood necessity. Asked about credit score impact: "Will they really look past my credit if I explain?"',
          plan: '1. Identified 5 properties accepting 580+ credit scores with explanation letters. 2. Drafted credit explanation letter highlighting recent stability. 3. Scheduled viewings: Parkview Apts (3/28 2PM), Riverside Commons (3/29 10AM). 4. Applied online to 2 properties during session. 5. Client will gather pay stubs and references tonight. 6. Follow-up appointment 3/30 to review responses and apply to additional properties.'
        }
      },
      {
        id: 'B',
        note: {
          description: 'Met with James to look for apartments.',
          assessment: 'He is ready to move out of transitional housing.',
          response: 'James wants a good place for his son.',
          plan: 'Keep looking for apartments.'
        }
      },
      {
        id: 'C',
        note: {
          description: 'Housing appointment with James Thompson - spent about an hour searching for apartments online. He needs a 2-bedroom place.',
          assessment: 'Client has a job and some credit issues but seems ready to move. Looking for places that will accept his credit score. Focused on son\'s school district.',
          response: 'Client was engaged and interested in the properties we found. Worried about credit but hopeful.',
          plan: 'Found some options, will apply to apartments and meet again next week to follow up on applications.'
        }
      }
    ],
    correctAnswer: 'A',
    feedback: {
      correct: 'Perfect! Option A includes all required elements: specific times, location, concrete search criteria, detailed assessment of readiness, client quotes, and a specific numbered plan with scheduled viewings and follow-up.',
      incorrect: {
        B: 'Completely inadequate documentation. Missing time, duration, location, specific actions taken, and any meaningful plan. This note provides no useful information about the service provided.',
        C: 'While showing some improvement over B, still missing critical elements: exact times, specific property details, credit score number, income verification, and concrete next steps with dates/times.'
      }
    },
    keyLearningPoints: [
      'Document specific search criteria and budget',
      'Include readiness indicators (income, employment history)',
      'Capture client priorities and concerns',
      'List specific properties and actions taken',
      'Schedule concrete follow-up steps'
    ],
    manualReference: 'Section 5.1: Housing Search and Placement Services'
  },

  // Employment Coaching Situations
  {
    id: 'employment_coaching_01',
    category: 'Employment Coaching',
    difficulty: 'Hard',
    points: 20,
    scenario: {
      title: 'First Day Job Coaching',
      situation: 'You are providing job coaching for Sarah Chen on her first day as a hotel housekeeper at the Marriott Downtown. Sarah has autism spectrum disorder and this is her first competitive employment. She is anxious about remembering the cleaning sequence and interacting with guests. The supervisor, Linda Martinez, has agreed to natural supports but needs guidance.',
      context: 'On-site job coaching for supported employment client with developmental disability starting new position.'
    },
    darpOptions: [
      {
        id: 'A',
        note: {
          description: 'Went to Marriott with Sarah for her first day of work. Helped her learn the job.',
          assessment: 'Sarah did okay but was nervous. Supervisor seems nice.',
          response: 'Sarah was anxious but got through the day.',
          plan: 'Come back tomorrow to help more.'
        }
      },
      {
        id: 'B',
        note: {
          description: 'Job coaching at hotel with Sarah Chen. Spent the morning teaching her housekeeping duties and helping with anxiety.',
          assessment: 'Sarah shows good attention to detail but needs support with sequencing tasks and guest interactions. Can do the job with some accommodations. Supervisor willing to help.',
          response: 'Client very anxious at first: "What if I forget the steps?" Calmed down after creating visual checklist. Did well with cleaning but avoided guest interactions.',
          plan: 'Continue job coaching support, create more visual aids, practice guest greetings, fade support gradually over next two weeks.'
        }
      },
      {
        id: 'C',
        note: {
          description: '7:00 AM - 12:00 PM (5 hours) - On-site job coaching at Marriott Downtown (1234 Main St) with Sarah Chen, first day as housekeeper. Met with supervisor Linda Martinez for 30 minutes to review natural support strategies. Accompanied Sarah through orientation and first 3 room cleanings.',
          assessment: 'Client demonstrates strong attention to detail and work ethic. Anxiety manifests as repetitive questions about task sequence. Successfully completed room cleaning with 95% accuracy using visual checklist. Guest interaction remains challenging - client became non-verbal when guest asked question. Supervisor supportive, willing to implement accommodations.',
          response: 'Initial anxiety high: "What if I forget the steps? What if I do it wrong?" (asked 6 times in first hour). Visibly relaxed after creating laminated checklist with photos. By third room, stated "I can do this with my list." When guest approached, client froze and looked to job coach. After guest left: "I don\'t know what to say to them."',
          plan: '1. Created visual checklist with 12 steps including photos - laminated and attached to cart. 2. Taught supervisor how to prompt using checklist rather than verbal instructions. 3. Developed 3 scripted responses for common guest interactions, practiced twice. 4. Tomorrow: 4-hour coaching focusing on independence with checklist and guest interaction practice. 5. Scheduled fade plan: 5 hrs day 2, 3 hrs day 3-4, 2 hrs day 5, check-ins week 2. 6. Supervisor agreed to daily 5-min check-ins using provided support strategies.'
        }
      }
    ],
    correctAnswer: 'C',
    feedback: {
      correct: 'Outstanding documentation! Option C provides comprehensive job coaching documentation with exact times, specific location, detailed observations of performance, quantified outcomes (95% accuracy), specific accommodations created, and a systematic fading plan.',
      incorrect: {
        A: 'Completely inadequate for job coaching documentation. No times, no specific job tasks taught, no accommodation details, no collaboration with supervisor documented, no systematic plan.',
        B: 'Better but still insufficient. Missing specific times/duration, location details, specific accommodations created, measurable outcomes, and systematic fading plan. Too general for billable job coaching services.'
      }
    },
    keyLearningPoints: [
      'Document exact hours for job coaching billing',
      'Include specific workplace location',
      'Detail accommodations created and implemented',
      'Quantify performance when possible',
      'Include systematic fading plan',
      'Document supervisor collaboration'
    ],
    manualReference: 'Section 6.3: Supported Employment Documentation Requirements'
  },

  {
    id: 'employment_coaching_02',
    category: 'Employment Coaching',
    difficulty: 'Medium',
    points: 15,
    scenario: {
      title: 'Resume Development Session',
      situation: 'Marcus Williams, age 28, is seeking help updating his resume. He has been out of work for 18 months after being laid off from his manufacturing job. During this time, he completed a forklift certification and has been caring for his elderly mother. He has spotty work history before the manufacturing job due to past substance abuse issues (now 3 years clean).',
      context: 'Career counseling session focused on resume development and addressing employment gaps.'
    },
    darpOptions: [
      {
        id: 'A',
        note: {
          description: '1:00 PM - 2:30 PM (1.5 hours) - Career counseling session with Marcus Williams at FCS office, focus on resume development. Reviewed work history, new certifications, and strategies for addressing employment gap.',
          assessment: 'Client has solid manufacturing experience (3 years) and new forklift certification enhancing employability. 18-month gap explained by family caregiving and skill development. Recovery stable (3 years clean) but concerned about background checks. Shows good insight into transferable skills. Ready for active job search with updated marketing materials.',
          response: 'Client engaged throughout, asked: "How do I explain the gap without oversharing?" Expressed pride in forklift certification: "I studied hard for that test." Some anxiety about history: "Will my past mistakes always hold me back?" Took notes on suggested phrasing, practiced elevator pitch 3 times with improvement.',
          plan: '1. Completed professional chronological resume emphasizing recent stability and skills - saved in 3 formats. 2. Crafted gap explanation: "Provided family caregiving while completing professional development." 3. Identified 6 manufacturing positions matching qualifications on Indeed. 4. Applied to 2 positions during session. 5. Created skills-based LinkedIn profile. 6. Scheduled mock interview for 3/30 at 10 AM. 7. Client will apply to 2 positions daily using library computer.'
        }
      },
      {
        id: 'B',
        note: {
          description: 'Resume help with Marcus Williams.',
          assessment: 'Needs updated resume for manufacturing jobs.',
          response: 'Client worried about work gap.',
          plan: 'Made resume, will apply for jobs.'
        }
      },
      {
        id: 'C',
        note: {
          description: 'Met with Marcus Williams for resume assistance - worked on it for about an hour and a half.',
          assessment: 'Client has been out of work caring for mother but recently got forklift certified. Has past issues but seems motivated now. Resume needed updating to highlight recent skills.',
          response: 'Marcus was engaged and asked good questions about how to handle his work gap. Seemed proud of his certification and hopeful about finding work.',
          plan: 'Updated resume, found some job leads online, will practice interviewing next time we meet.'
        }
      }
    ],
    correctAnswer: 'A',
    feedback: {
      correct: 'Excellent! Option A provides complete documentation with times, specific services provided, detailed assessment including assets and barriers, direct quotes showing engagement, and concrete action steps with measurable goals.',
      incorrect: {
        B: 'Severely inadequate. No time documentation, no specific services described, no details about client situation, and no concrete plan or outcomes documented.',
        C: 'Improved but still lacking. Missing exact times, vague about specific resume changes, no mention of job applications submitted, and plan lacks specific dates or measurable goals.'
      }
    },
    keyLearningPoints: [
      'Document specific employment services provided',
      'Include client assets and barriers assessment',
      'Capture client concerns with direct quotes',
      'List concrete deliverables created',
      'Set measurable job search goals',
      'Schedule specific follow-up services'
    ],
    manualReference: 'Section 6.1: Employment and Training Services Documentation'
  },

  // Crisis Intervention Documentation
  {
    id: 'crisis_intervention_01',
    category: 'Crisis Intervention',
    difficulty: 'Hard',
    points: 20,
    scenario: {
      title: 'Domestic Violence Crisis',
      situation: 'Rachel Adams arrives at your office without an appointment, visibly shaken with a bruised face. She discloses that her boyfriend hit her last night after drinking. They live together with her 2-year-old daughter. She says "I can\'t take it anymore" but also states "I have nowhere to go and no money." She refuses to call police, fearing child protective services involvement.',
      context: 'Walk-in crisis intervention for domestic violence situation requiring immediate safety planning.'
    },
    darpOptions: [
      {
        id: 'A',
        note: {
          description: 'Rachel came in with bruises from boyfriend. DV situation.',
          assessment: 'Unsafe at home, needs shelter.',
          response: 'Client upset and scared.',
          plan: 'Gave her DV hotline number.'
        }
      },
      {
        id: 'B',
        note: {
          description: '2:15 PM - 4:00 PM (1.75 hours) - Crisis intervention with walk-in client Rachel Adams. Visible facial bruising (left cheek, purple/blue, approximately 2 inches). Reports DV incident last night with live-in boyfriend. 2-year-old daughter in home.',
          assessment: 'Client in immediate danger - boyfriend has history of violence when drinking (per client). No current safety plan. Barriers: financial dependence, housing tied to abuser, fear of CPS. Protective factors: recognizes danger ("can\'t take it anymore"), seeking help, wants safety for daughter. Lethality assessment score: 14 (high risk). Client alert, oriented, denies suicidal ideation.',
          response: 'Initially guarded: "I shouldn\'t have come, he\'ll be mad." Tearful when discussing daughter: "She was crying in her crib while he yelled." Expressed ambivalence: "Maybe it\'s my fault, I knew he was drinking." After safety planning, showed relief: "I didn\'t know there were options." Declined shelter tonight: "I need to think about it" but accepted safety plan.',
          plan: '1. Completed danger assessment - high risk indicators documented. 2. Developed detailed safety plan including code word with neighbor, important documents list, emergency bag location. 3. Warm handoff to DV advocate Maria Santos (spoke 10 mins). 4. Provided DV hotline (1-800-799-7233) programmed in phone. 5. Offered emergency shelter - client declined today but has information. 6. Took photos of injuries with consent for documentation. 7. Scheduled follow-up tomorrow 10 AM - will call if no-show. 8. Gave $40 emergency gas cards in case of quick exit need. 9. Mandatory report NOT required currently per client request and no immediate danger to child witnessed.'
        }
      },
      {
        id: 'C',
        note: {
          description: 'Crisis session with Rachel who was abused by boyfriend. Spent time safety planning and providing resources.',
          assessment: 'Rachel is in an abusive relationship and at risk. Has a young daughter which complicates leaving. Financially dependent on abuser. Scared but recognizing she needs help.',
          response: 'Client was emotional and conflicted. Doesn\'t want to break up family but knows it\'s getting worse. Worried about daughter but also about being homeless. Grateful for help but not ready to leave yet.',
          plan: 'Gave DV resources and hotline, made safety plan, offered shelter (declined), will follow up tomorrow to check on her. Documented injuries.'
        }
      }
    ],
    correctAnswer: 'B',
    feedback: {
      correct: 'Excellent crisis documentation! Option B includes all critical elements: specific injury description, lethality assessment, safety planning details, direct quotes showing ambivalence, warm handoff to specialist, and clear documentation of mandatory reporting decision.',
      incorrect: {
        A: 'Dangerously inadequate for crisis documentation. No safety assessment, no safety plan details, no follow-up, no consideration of child safety. This could liability issues.',
        C: 'Better but still insufficient for crisis. Missing specific times, injury description, lethality assessment score, safety plan details, and mandatory reporting consideration documentation.'
      }
    },
    keyLearningPoints: [
      'Document injuries specifically and objectively',
      'Include formal danger/lethality assessment',
      'Detail safety plan components',
      'Document mandatory reporting decisions',
      'Capture ambivalence and readiness',
      'Ensure immediate follow-up plan',
      'Document resources provided specifically'
    ],
    manualReference: 'Section 7.2: Crisis Intervention and Safety Planning, Section 7.4: Mandatory Reporting Guidelines'
  },

  // Routine Check-in Notes
  {
    id: 'routine_checkin_01',
    category: 'Routine Check-in',
    difficulty: 'Easy',
    points: 10,
    scenario: {
      title: 'Monthly TANF Check-in',
      situation: 'Regular monthly check-in with Jennifer Brown, who has been receiving TANF for 4 months. She is participating in required work activities (20 hours/week job search, 15 hours/week vocational training). She reports completing all requirements and has an interview scheduled next week at Target.',
      context: 'Routine monthly check-in to verify TANF compliance and provide ongoing support.'
    },
    darpOptions: [
      {
        id: 'A',
        note: {
          description: '11:00 AM - 11:45 AM (45 minutes) - Monthly TANF check-in with Jennifer Brown at FCS office. Reviewed work participation requirements and job search progress.',
          assessment: 'Client meeting all TANF requirements: documented 20 hrs/week job search activities, attending vocational training (15 hrs/week) with 90% attendance per school report. Making progress toward self-sufficiency. Interview scheduled demonstrates active engagement. No compliance issues.',
          response: 'Client upbeat about upcoming interview: "I practiced with my sister and feel ready." Brought organized folder with all job search logs. Asked: "If I get the job, how does it affect my benefits?" Expressed appreciation: "This program is really helping me get back on my feet."',
          plan: '1. Verified work participation hours - all requirements met for month. 2. Provided benefits calculation worksheet for potential employment. 3. Scheduled interview prep session for 4/2 at 2 PM (day before Target interview). 4. Updated career plan to reflect retail focus. 5. Next mandatory check-in: 4/28 at 11 AM. 6. Client will email outcome of interview.'
        }
      },
      {
        id: 'B',
        note: {
          description: 'Monthly meeting with Jennifer Brown.',
          assessment: 'Doing fine with TANF requirements.',
          response: 'Has interview next week.',
          plan: 'See her next month.'
        }
      },
      {
        id: 'C',
        note: {
          description: 'TANF check-in with Jennifer Brown today. She\'s doing all her required activities.',
          assessment: 'Jennifer is compliant with program requirements and actively looking for work. Has been doing her job search and going to training. Seems motivated.',
          response: 'Client happy about interview opportunity at Target next week. Wanted to know about how work affects benefits.',
          plan: 'Answered her questions, will help with interview prep, scheduled next month\'s appointment.'
        }
      }
    ],
    correctAnswer: 'A',
    feedback: {
      correct: 'Perfect routine check-in documentation! Option A includes specific times, verification of all requirements with numbers, client engagement evidence, and concrete next steps including interview preparation support.',
      incorrect: {
        B: 'Completely inadequate. No times, no verification of specific requirements, no meaningful assessment or plan. This wouldn\'t support continued TANF eligibility.',
        C: 'Better but still lacking. No specific times, vague verification of requirements, missing specific hours/attendance data, no concrete dates for follow-up.'
      }
    },
    keyLearningPoints: [
      'Document verification of program requirements',
      'Include specific hours and attendance data',
      'Note progress toward goals',
      'Capture client engagement and questions',
      'Schedule concrete next steps',
      'Update service plans as needed'
    ],
    manualReference: 'Section 5.3: TANF Case Management Documentation'
  },

  // Service Plan Updates
  {
    id: 'service_plan_01',
    category: 'Service Plan Update',
    difficulty: 'Medium',
    points: 15,
    scenario: {
      title: 'Quarterly Service Plan Review',
      situation: 'Quarterly review with David Martinez, who has been receiving comprehensive services for 6 months. Original goals: stable housing (achieved - moved to permanent housing 2 months ago), employment (in progress - completing CNA training), and family reunification (in progress - supervised visits with children increased to twice weekly).',
      context: 'Comprehensive service plan review to assess progress and update goals for next quarter.'
    },
    darpOptions: [
      {
        id: 'A',
        note: {
          description: '9:00 AM - 10:30 AM (1.5 hours) - Quarterly service plan review with David Martinez at FCS office. Comprehensive review of progress on housing, employment, and family reunification goals.',
          assessment: 'Significant progress across all domains. Housing: stable for 2 months, paying rent on time, no issues per landlord. Employment: 75% through CNA training, maintaining 3.4 GPA, instructor reports excellent progress. Family: visits increased from weekly to twice-weekly, children engaged positively per CPS report. Ready for updated goals focusing on sustainability and increased independence.',
          response: 'Client proud of progress: "I never thought I\'d have my own place again." Emotional discussing children: "They run to hug me now instead of hiding behind the worker." Motivated for CNA completion: "Just 6 more weeks and I can work at the hospital." Requested addition of driver\'s license goal: "I need to be able to get to work and see my kids easier."',
          plan: '1. Updated Goal 1: Maintain housing stability - continue monthly check-ins, start building emergency savings ($25/month). 2. Updated Goal 2: Complete CNA certification by 5/15, secure employment within 30 days of certification. 3. Updated Goal 3: Work toward unsupervised visits - complete remaining parenting classes (3 sessions), maintain visit consistency. 4. New Goal 4: Obtain driver\'s license - enroll in driver\'s ed by 4/15, save for fees. 5. Next review scheduled: 6/28 at 9 AM. 6. Celebrated successes with certificate of progress.'
        }
      },
      {
        id: 'B',
        note: {
          description: 'Service plan review with David Martinez.',
          assessment: 'Making good progress on goals.',
          response: 'Client happy with progress.',
          plan: 'Updated goals for next quarter.'
        }
      },
      {
        id: 'C',
        note: {
          description: 'Quarterly review with David - went over his progress on housing, job training, and seeing his kids.',
          assessment: 'David has done well - got housed 2 months ago, almost done with CNA school, seeing kids more often. Ready for some new goals.',
          response: 'David was proud of how far he\'s come, especially with housing and seeing his children more. Wants to add getting his driver\'s license as a new goal.',
          plan: 'Updated his service plan with new goals for maintaining housing, finishing CNA training, working toward unsupervised visits, and getting license. Will review again in 3 months.'
        }
      }
    ],
    correctAnswer: 'A',
    feedback: {
      correct: 'Excellent service plan documentation! Option A provides comprehensive review with specific progress metrics, client quotes showing engagement, detailed updated goals with timelines, and celebration of achievements.',
      incorrect: {
        B: 'Completely inadequate for service plan review. No specific progress documented, no updated goals detailed, no client voice, no timeline. This wouldn\'t meet audit requirements.',
        C: 'Better but insufficient. Missing specific times, lacks measurable progress indicators (GPA, landlord feedback), vague goal updates without specific timelines or action steps.'
      }
    },
    keyLearningPoints: [
      'Document specific progress on each goal',
      'Include measurable outcomes and metrics',
      'Capture client voice about achievements',
      'Create SMART updated goals',
      'Set clear review timeline',
      'Celebrate successes formally'
    ],
    manualReference: 'Section 4.5: Service Planning and Review Documentation'
  },

  // Additional Complex Scenarios
  {
    id: 'complex_01',
    category: 'Crisis Intervention',
    difficulty: 'Hard',
    points: 20,
    scenario: {
      title: 'Mental Health Crisis with Housing Impact',
      situation: 'You receive a call from the landlord of your client, Michael Torres, stating he has been "acting strange" and other tenants are complaining about loud talking at night. When you arrive for a welfare check, Michael answers the door disheveled, speaking rapidly about government surveillance. His apartment has newspapers covering all windows. He has been stable on medication for 2 years but admits he stopped taking it 3 weeks ago because "they were poisoning me."',
      context: 'Mental health crisis intervention with potential housing stability impact.'
    },
    darpOptions: [
      {
        id: 'A',
        note: {
          description: 'Welfare check on Michael Torres who is having mental health issues. Landlord complained about his behavior.',
          assessment: 'Client is paranoid and stopped taking medication. Might lose housing if behavior continues.',
          response: 'Michael was talking about conspiracy theories and seemed agitated.',
          plan: 'Told him to take his medication and will check on him tomorrow.'
        }
      },
      {
        id: 'B',
        note: {
          description: '3:00 PM - 5:30 PM (2.5 hours) - Crisis welfare check at Michael Torres\' apartment (Apt 205, 123 Oak St) following landlord concern. Found client disheveled, newspapers covering windows, speaking rapidly about surveillance. Client disclosed medication non-compliance x3 weeks.',
          assessment: 'Client experiencing acute paranoid episode likely due to medication non-compliance. Decompensation evident: poor hygiene, environmental changes, paranoid ideation. Housing at risk due to neighbor complaints. Not immediate danger to self/others but needs urgent psychiatric intervention. Strengths: allowed me entry, some insight re: medication, no aggressive behavior, trusts case manager relationship.',
          response: 'Initially suspicious: "Did they send you to check on me?" Calmed with familiar rapport. When asked about meds: "The pills were making me sick, they\'re poisoning me." Became tearful: "I don\'t want to lose my apartment but I can\'t help what I know is true." Agreed to support: "You\'ve always helped me before." Reluctantly accepted mobile crisis evaluation.',
          plan: '1. Called Mobile Crisis Team - arrived 4:15 PM, assessed, determined voluntary intervention appropriate. 2. Accompanied client to Community Mental Health for urgent psychiatric eval - seen by Dr. Chen. 3. Medication restart plan: injectable option to address compliance concerns. 4. Contacted landlord (with ROI) - negotiated 2-week grace period for behavior improvement. 5. Arranged daily check-ins for medication monitoring. 6. Tomorrow: 10 AM home visit for medication administration. 7. Referred to ACT team for intensive support. 8. Safety plan: client has crisis line number, agreed to call if paranoia worsens.'
        }
      },
      {
        id: 'C',
        note: {
          description: 'Visited Michael Torres after landlord called about problems. He\'s having a mental health crisis - stopped taking meds and is paranoid.',
          assessment: 'Michael is decompensating without medication. Has paranoid thoughts about government surveillance and covered his windows with newspapers. Risk of eviction if behavior doesn\'t improve. Needs to get back on medication quickly.',
          response: 'Client was paranoid at first but trusted me enough to talk. Admitted he stopped meds because he thought they were poison. Worried about losing apartment. Agreed to get help.',
          plan: 'Got mobile crisis to evaluate him, took him to mental health center, he\'ll restart meds, talked to landlord to buy time, will check on him daily until stable.'
        }
      }
    ],
    correctAnswer: 'B',
    feedback: {
      correct: 'Excellent crisis documentation! Option B provides comprehensive mental health crisis intervention with specific observations, risk assessment, collaborative intervention with mobile crisis, housing preservation efforts, and intensive follow-up plan.',
      incorrect: {
        A: 'Dangerously inadequate. No proper assessment, no crisis intervention, telling someone in psychosis to "take medication" is ineffective, no safety planning or housing preservation efforts.',
        C: 'Better but insufficient detail. Missing specific times, lacks detailed mental status observations, vague about mobile crisis outcome and medication plan, missing specific follow-up times.'
      }
    },
    keyLearningPoints: [
      'Document specific mental status observations',
      'Include both risks and client strengths',
      'Detail collaborative interventions',
      'Address both immediate crisis and housing stability',
      'Create intensive follow-up plan',
      'Document safety planning'
    ],
    manualReference: 'Section 7.3: Mental Health Crisis Response, Section 5.4: Housing Retention Services'
  }
];

// Function to get scenarios by category
export function getScenariosByCategory(category) {
  return darpComparisonScenarios.filter(scenario => scenario.category === category);
}

// Function to get scenarios by difficulty
export function getScenariosByDifficulty(difficulty) {
  return darpComparisonScenarios.filter(scenario => scenario.difficulty === difficulty);
}

// Function to randomize DARP options order
export function randomizeOptions(scenario) {
  const shuffled = [...scenario.darpOptions].sort(() => Math.random() - 0.5);
  return {
    ...scenario,
    darpOptions: shuffled
  };
}

// Function to calculate score based on attempt
export function calculateScore(scenario, selectedAnswer, attemptNumber) {
  if (selectedAnswer === scenario.correctAnswer) {
    const basePoints = scenario.points;
    const attemptPenalty = (attemptNumber - 1) * 5;
    return Math.max(basePoints - attemptPenalty, 5);
  }
  return 0;
}

// Function to get hint for scenario
export function getHint(scenario) {
  const hints = {
    'Easy': 'Look for specific times, concrete actions, and clear next steps.',
    'Medium': 'Focus on objective assessment, client quotes, and measurable outcomes.',
    'Hard': 'Consider crisis elements, safety planning, and collaborative interventions.'
  };
  return hints[scenario.difficulty] || 'Compare the level of detail and professional documentation standards.';
}