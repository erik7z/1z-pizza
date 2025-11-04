# Contributing to 1z.pizza

Thank you for your interest in contributing to 1z.pizza! This document provides guidelines and instructions for contributing.

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for everyone.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/yourusername/1z-pizza/issues)
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Environment details (OS, browser, Node version)

### Suggesting Features

1. Check existing [Issues](https://github.com/yourusername/1z-pizza/issues) for similar suggestions
2. Create a new issue with:
   - Clear feature description
   - Use case and benefits
   - Possible implementation approach

### Pull Requests

1. **Fork** the repository
2. **Clone** your fork:
   ```bash
   git clone https://github.com/your-username/1z-pizza.git
   cd 1z-pizza
   ```

3. **Create a branch** for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **Install dependencies**:
   ```bash
   pnpm install
   ```

5. **Make your changes** following our coding standards

6. **Test your changes**:
   ```bash
   pnpm lint
   pnpm type-check
   pnpm test
   ```

7. **Commit** with a clear message:
   ```bash
   git commit -m "feat: add new feature"
   ```

8. **Push** to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

9. **Open a Pull Request** with:
   - Clear title and description
   - Reference to related issues
   - Screenshots/videos if UI changes
   - Test results

## Development Guidelines

### Code Style

- Use TypeScript for type safety
- Follow ESLint configuration
- Use Prettier for formatting
- Write meaningful variable and function names
- Add comments for complex logic

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

Examples:
```
feat: add price filter to restaurant search
fix: resolve geocoding timeout issue
docs: update API endpoint documentation
```

### Testing

- Write tests for new features
- Ensure existing tests pass
- Aim for good code coverage
- Test edge cases

### Documentation

- Update README.md if needed
- Add JSDoc comments for functions
- Update API documentation
- Include inline comments for complex code

## Project Structure

```
1z-pizza/
├── client/              # Frontend React application
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── hooks/       # Custom React hooks
│   │   └── lib/         # Utility functions
├── server/              # Backend Node.js application
│   ├── routers.ts       # tRPC API endpoints
│   ├── db.ts            # Database queries
│   └── googlePlaces.ts  # External API integration
├── drizzle/             # Database schema
└── shared/              # Shared types and constants
```

## Setting Up Development Environment

1. **Prerequisites**:
   - Node.js 18+
   - pnpm
   - MySQL 8.0+
   - Google Places API key
   - OpenAI API key

2. **Environment Variables**:
   Copy `.env.example` to `.env` and fill in your API keys

3. **Database Setup**:
   ```bash
   mysql -u root -p -e "CREATE DATABASE 1z_pizza;"
   pnpm db:push
   ```

4. **Start Development Server**:
   ```bash
   pnpm dev
   ```

## Areas for Contribution

### High Priority
- [ ] Add unit tests for core functions
- [ ] Improve error handling
- [ ] Add loading states
- [ ] Optimize API caching
- [ ] Improve accessibility (a11y)

### Feature Ideas
- [ ] User accounts and saved favorites
- [ ] Restaurant reviews and ratings
- [ ] Social sharing features
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Advanced filters (cuisine types, dietary restrictions)

### Documentation
- [ ] API endpoint examples
- [ ] Deployment guides
- [ ] Architecture diagrams
- [ ] Video tutorials

## Questions?

Feel free to:
- Open an issue for discussion
- Join our community chat
- Email the maintainers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to 1z.pizza! 🍕
