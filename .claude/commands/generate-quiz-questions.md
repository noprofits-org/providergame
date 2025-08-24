# Generate Quiz Questions

Create comprehensive quiz questions testing FCS documentation knowledge.

## Question Types:

### True/False Questions:
- DARP format requirements
- Time documentation rules
- Billing code usage
- Service authorization limits

### Multiple Choice:
- Best practice scenarios
- Compliance requirements
- Service type identification
- Documentation standards

### Classification Questions:
- "Is this Housing or Employment service?"
- "Which DARP component is this?"
- "What's wrong with this documentation?"

## Question Structure:
```javascript
{
  id: "q001",
  type: "multiple_choice", // "true_false", "classification", "drag_drop"
  category: "darp_format",
  question: "Which DARP component should include exact start and end times?",
  options: [
    { id: "a", text: "Description", isCorrect: true },
    { id: "b", text: "Assessment", isCorrect: false },
    { id: "c", text: "Response", isCorrect: false },
    { id: "d", text: "Plan", isCorrect: false }
  ],
  explanation: "The Description component must include objective, factual information including exact service times.",
  difficulty: "basic", // "intermediate", "advanced"
  references: ["FCS Manual Section 3.2", "Billing Guidelines p.15"]
}
```

Generate 100+ questions across all difficulty levels.