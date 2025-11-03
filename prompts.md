# AI Productivity Prompts for Marketplace Backend

This document contains a collection of prompts designed to help you effectively use AI tools (like ChatGPT, Claude, or other AI assistants) to enhance productivity when working on the marketplace backend project.

## General Development Prompts

### Code Review and Optimization
```
Please review this NestJS service code and suggest improvements for:
1. Performance optimization
2. Error handling
3. Code readability
4. TypeScript best practices
5. NestJS conventions

[Paste your code here]
```

### Bug Fixing
```
I'm getting this error in my NestJS application:
[Paste error message]

The error occurs in this code:
[Paste relevant code]

Please help me identify the issue and provide a solution.
```

### Feature Implementation
```
I need to implement [specific feature] in my NestJS marketplace backend. The feature should:
- [List specific requirements]
- Follow NestJS best practices
- Include proper validation
- Have comprehensive tests
- Be documented in Swagger

Current project structure:
[Describe current setup]
```

## Testing Prompts

### Unit Test Generation
```
Generate comprehensive unit tests for this NestJS service:
[Paste service code]

Requirements:
- Test all public methods
- Include edge cases and error scenarios
- Use proper mocking
- Follow Jest best practices
- Achieve high test coverage
```

### Test Case Creation
```
Create test cases for this API endpoint:
[Paste controller method]

Include tests for:
- Valid requests
- Invalid input validation
- Error scenarios
- Edge cases
- Authentication/authorization (if applicable)
```

### Mock Data Generation
```
Generate realistic test data for a marketplace product with these fields:
[List product fields]

Create 10 different products with varied data that would be useful for testing different scenarios.
```

## Documentation Prompts

### API Documentation
```
Generate comprehensive Swagger documentation for this NestJS controller:
[Paste controller code]

Include:
- Detailed descriptions
- Example requests and responses
- Error response documentation
- Parameter descriptions
- Response schemas
```

### Code Documentation
```
Add comprehensive JSDoc comments to this TypeScript code:
[Paste code]

Include:
- Function descriptions
- Parameter documentation
- Return value descriptions
- Example usage
- Error scenarios
```

### README Generation
```
Create a comprehensive README for this NestJS marketplace backend project that includes:
- Project description
- Installation instructions
- API documentation
- Usage examples
- Development setup
- Testing instructions
- Deployment guide
```

## Database and Data Management

### Data Model Design
```
Design a data model for a marketplace with these requirements:
[List requirements]

Consider:
- Relationships between entities
- Data validation rules
- Performance implications
- Scalability concerns
```

### Migration Scripts
```
Create database migration scripts for:
[Describe changes]

Include:
- Up migration
- Down migration
- Data transformation if needed
- Rollback procedures
```

## Performance and Optimization

### Performance Analysis
```
Analyze the performance of this NestJS application and suggest optimizations:
[Describe current setup and performance issues]

Focus on:
- Database queries
- API response times
- Memory usage
- Caching opportunities
- Code optimization
```

### Caching Strategy
```
Design a caching strategy for this marketplace backend that handles:
[Describe data and access patterns]

Consider:
- What to cache
- Cache invalidation
- Cache storage options
- Performance impact
```

## Security Prompts

### Security Audit
```
Perform a security audit of this NestJS application:
[Paste relevant code or describe setup]

Check for:
- Input validation
- Authentication vulnerabilities
- Authorization issues
- Data exposure risks
- Common security pitfalls
```

### Authentication Implementation
```
Implement JWT-based authentication for this NestJS marketplace backend with:
- User registration/login
- Role-based access control
- Token refresh
- Password hashing
- Session management

Current setup:
[Describe current authentication state]
```

## Deployment and DevOps

### Docker Configuration
```
Create Docker configuration for this NestJS marketplace backend including:
- Dockerfile
- docker-compose.yml
- Environment configuration
- Production optimizations
- Health checks
```

### CI/CD Pipeline
```
Design a CI/CD pipeline for this NestJS marketplace backend that includes:
- Automated testing
- Code quality checks
- Security scanning
- Deployment automation
- Rollback procedures
```

## Error Handling and Logging

### Error Handling Strategy
```
Design a comprehensive error handling strategy for this NestJS application that includes:
- Global error handling
- Custom error types
- Logging strategy
- Error monitoring
- User-friendly error messages
```

### Logging Implementation
```
Implement structured logging for this NestJS marketplace backend with:
- Different log levels
- Request/response logging
- Error tracking
- Performance metrics
- Log aggregation
```

## Integration and API Design

### Third-party Integration
```
Help me integrate [third-party service] with this NestJS marketplace backend:
[Describe integration requirements]

Include:
- API client implementation
- Error handling
- Rate limiting
- Data transformation
- Testing strategy
```

### API Versioning
```
Implement API versioning for this NestJS marketplace backend that supports:
- Backward compatibility
- Gradual migration
- Version-specific features
- Documentation per version
```

## Monitoring and Analytics

### Monitoring Setup
```
Set up monitoring and observability for this NestJS marketplace backend including:
- Health checks
- Performance metrics
- Error tracking
- Business metrics
- Alerting
```

### Analytics Implementation
```
Implement analytics tracking for this marketplace backend to monitor:
- User behavior
- Product performance
- API usage
- Business metrics
- Performance indicators
```

## Code Quality and Standards

### Code Style Enforcement
```
Set up code quality tools for this NestJS project including:
- ESLint configuration
- Prettier setup
- Pre-commit hooks
- Code review guidelines
- Style guide documentation
```

### Refactoring Assistance
```
Help me refactor this code to improve:
- Code organization
- Performance
- Maintainability
- Testability
- Readability

[Paste code to refactor]
```

## Troubleshooting Prompts

### Debugging Complex Issues
```
I'm experiencing this complex issue in my NestJS application:
[Describe the problem in detail]

Symptoms:
- [List symptoms]
- [Include error messages]
- [Describe when it occurs]

Please help me debug this systematically.
```

### Performance Debugging
```
My NestJS API is experiencing performance issues:
[Describe performance problems]

Current metrics:
- [Include relevant metrics]
- [Response times]
- [Error rates]

Help me identify and fix the bottlenecks.
```

## Feature Enhancement Prompts

### New Feature Planning
```
Plan the implementation of [new feature] for this marketplace backend:
[Describe the feature requirements]

Include:
- Technical approach
- API design
- Database changes
- Testing strategy
- Documentation updates
- Migration plan
```

### Scalability Planning
```
Design a scalability plan for this marketplace backend to handle:
[Describe growth requirements]

Consider:
- Database scaling
- API scaling
- Caching strategy
- Load balancing
- Microservices architecture
```

## Best Practices and Patterns

### Design Pattern Implementation
```
Implement [design pattern] in this NestJS application for:
[Describe use case]

Include:
- Pattern implementation
- Benefits explanation
- Usage examples
- Testing considerations
```

### Architecture Review
```
Review the architecture of this NestJS marketplace backend and suggest improvements:
[Describe current architecture]

Focus on:
- Separation of concerns
- Scalability
- Maintainability
- Performance
- Security
```

## Usage Tips

### How to Use These Prompts

1. **Be Specific**: Include relevant code, error messages, or context
2. **Provide Context**: Describe your current setup and requirements
3. **Iterate**: Use follow-up prompts to refine solutions
4. **Test**: Always test AI-generated code before using in production
5. **Review**: Review and understand AI suggestions before implementing

### Customizing Prompts

- Replace `[bracketed placeholders]` with your specific information
- Add or remove requirements based on your needs
- Combine multiple prompts for complex scenarios
- Adapt prompts for different AI tools

### Best Practices

- Always validate AI-generated code
- Test thoroughly before deployment
- Keep prompts focused and specific
- Use version control for all changes
- Document decisions and rationale
