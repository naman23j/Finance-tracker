# Contributing to Finance Tracker Pro

Thank you for your interest in contributing to Finance Tracker Pro! We welcome contributions from the community to help improve this project.

## Code of Conduct

Please be respectful and constructive in all interactions. We are committed to providing a welcoming and inclusive environment for everyone.

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/your-username/Finance_Tracker.git
   ```
3. **Create a new branch** for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```
4. **Set up development environment** by following [DEPLOYMENT.md](DEPLOYMENT.md)

## Making Changes

### Code Style

- **JavaScript:** Use ES6+ features
- **Indentation:** 2 spaces
- **Semicolons:** Always use semicolons
- **Comments:** Add meaningful comments for complex logic

### Backend Changes

1. Install dependencies: `npm install`
2. Follow the existing code structure
3. Add error handling for all operations
4. Use async/await instead of callbacks
5. Add validation for all inputs

### Frontend Changes

1. Use React hooks (useState, useEffect, etc.)
2. Follow component naming conventions (PascalCase)
3. Add PropTypes or TypeScript types
4. Keep components modular and reusable
5. Use Tailwind CSS for styling

### Database Changes

- Always use Mongoose schemas
- Add proper indexing for frequently queried fields
- Include timestamps (createdAt, updatedAt)
- Document complex relationships

## Commit Guidelines

Write clear, descriptive commit messages:

```
type: subject line (50 chars max)

More detailed explanation if needed (72 chars per line)

- Bullet point 1
- Bullet point 2

Fixes #123
```

### Commit Types
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (no logic change)
- `refactor:` - Code refactoring
- `perf:` - Performance improvements
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

## Pull Request Process

1. **Update documentation** if you're adding features
2. **Test your changes** thoroughly
3. **Keep commits clean** - one feature per PR when possible
4. **Write a clear PR description** including:
   - What problem does this solve?
   - How does it solve the problem?
   - Any breaking changes?
   - Screenshots (for UI changes)

## Testing

Before submitting a PR:

1. **Backend testing:**
   ```bash
   cd backend
   npm test
   ```

2. **Manual testing:**
   - Test all affected features
   - Test on mobile devices
   - Check console for errors

## Documentation

- Update README.md if adding features
- Update API_DOCUMENTATION.md for API changes
- Add code comments for complex logic
- Include examples for new features

## Areas for Contribution

- **Bug Fixes** - Report and fix issues
- **Features** - Implement new features from issues
- **Documentation** - Improve docs and examples
- **Testing** - Add unit and integration tests
- **Performance** - Optimize slow operations
- **UI/UX** - Design improvements
- **Translations** - Add multi-language support

## Reporting Issues

Use GitHub Issues to report bugs:

1. **Title:** Brief description of the issue
2. **Description:** 
   - What did you expect to happen?
   - What actually happened?
   - Steps to reproduce
   - Environment (OS, Node version, etc.)
3. **Attachments:** Screenshots, error logs, etc.

## Feature Requests

We'd love to hear your ideas! Please:

1. Check if the feature already exists
2. Describe the use case
3. Provide examples of how it would work
4. Explain why this feature is useful

## Review Process

1. Code review by maintainers
2. Automated tests must pass
3. At least one approval required
4. Merge when all requirements are met

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

- Create a GitHub issue with your question
- Ask on our discussions page
- Email us directly

Thank you for contributing! 🙏

---

## Development Tips

### Useful Commands

**Backend:**
```bash
npm run dev      # Start development server
npm test         # Run tests
npm run lint     # Run linter
npm run build    # Build for production
```

**Frontend:**
```bash
npm run dev      # Start dev server
npm run build    # Create production build
npm run preview  # Preview build locally
npm run lint     # Run linter
```

### Debugging

**Backend:**
```bash
DEBUG=* npm run dev    # Enable all debug logs
node --inspect src/server.js  # Debug with Node inspector
```

**Frontend:**
```bash
VITE_DEBUG=* npm run dev    # Enable debug logs
```

### Database

Access MongoDB:
```bash
mongosh
use finance_tracker
db.users.find()  # View all users
```

---

Happy coding! 🚀
