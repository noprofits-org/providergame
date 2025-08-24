# Build Scenario Library

Create a comprehensive library of realistic FCS scenarios for interactive learning games.

## Scenario Categories:

### Housing Scenarios:
- Emergency housing placement
- Lease negotiation support
- Landlord communication issues
- Housing stability maintenance
- Move-in/move-out assistance
- Budget management for housing costs
- Roommate conflict resolution

### Employment Scenarios:
- Job search assistance
- Interview preparation
- Workplace conflict resolution
- Skills training documentation
- Employer relationship building
- Job retention support
- Career advancement planning

## Scenario Structure:
```javascript
{
  id: "scenario_001",
  title: "Emergency Housing Placement",
  serviceType: "housing", // or "employment"
  clientContext: "Brief background on client situation",
  situation: "Current issue/need requiring documentation",
  options: [
    {
      id: "option_a",
      darpNote: { description: "...", assessment: "...", response: "...", plan: "..." },
      isCorrect: true,
      feedback: "Why this is the best choice"
    },
    {
      id: "option_b", 
      darpNote: { description: "...", assessment: "...", response: "...", plan: "..." },
      isCorrect: false,
      feedback: "What's wrong with this approach"
    }
  ],
  learningPoints: ["Key compliance requirements", "Documentation best practices"]
}
```

Create 20+ scenarios covering common provider situations.