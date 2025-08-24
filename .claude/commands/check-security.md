# Check Security

Audit the FCS Provider Game for security vulnerabilities and compliance issues.

## Security Audit Areas:

### 1. Firebase Security:
- Review Firestore security rules in `firestore.rules`
- Check if rules are too permissive (allow all read/write)
- Verify API keys are properly scoped (no admin privileges)
- Confirm Firebase config doesn't expose sensitive data
- Check for production vs development rule differences

### 2. Data Privacy Compliance:
- Ensure no PHI (Protected Health Information) is collected
- Verify no client-specific data is stored or transmitted
- Check that analytics data is anonymized
- Confirm HIPAA compliance for educational content
- Review any user input handling

### 3. Client-Side Security:
- Check for exposed sensitive configuration
- Validate all user inputs are sanitized
- Ensure no eval() or dangerous DOM manipulation
- Check for XSS vulnerabilities in dynamic content
- Verify HTTPS is enforced in production

### 4. Content Security:
- Ensure educational content doesn't expose real client data
- Verify example scenarios use fictional information only
- Check that DARP examples don't contain actual PHI
- Confirm compliance with healthcare education standards

### 5. Access Controls:
- Review if authentication is needed for sensitive content
- Check for proper session management
- Verify no unauthorized data access paths

## Output Report:
- Security issues found (High/Medium/Low priority)
- Specific fixes recommended
- Compliance gaps identified
- Production deployment security checklist

## Immediate Actions:
- Flag any PHI exposure risks
- Identify overly permissive Firebase rules
- Check for client-side data exposure
- Validate educational content privacy

Focus on healthcare privacy requirements given the FCS context.
