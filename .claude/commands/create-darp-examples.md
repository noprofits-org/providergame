# Create DARP Examples

Generate a comprehensive library of good and bad DARP note examples for both Housing and Employment services.

## Examples needed:

### Housing Service Examples (H0043):
- **Good examples**: Proper time documentation, objective descriptions, clear assessments, specific interventions, goal-linked plans
- **Bad examples**: Vague language, missing times, subjective descriptions, no clear interventions, generic plans

### Employment Service Examples (H2023/H2025):
- **Good examples**: Job coaching activities, skill development, employer communication, progress toward employment goals
- **Bad examples**: Missing job-specific details, unclear interventions, no employer involvement documented

## Format for each example:
```javascript
{
  id: "housing_good_01",
  serviceType: "housing", // or "employment"
  quality: "good", // or "bad"
  scenario: "Brief client situation context",
  darpNote: {
    description: "...",
    assessment: "...", 
    response: "...",
    plan: "..."
  },
  explanation: "Why this is good/bad and what makes it compliant/non-compliant",
  keyPoints: ["Time documentation", "Objective language", etc.]
}