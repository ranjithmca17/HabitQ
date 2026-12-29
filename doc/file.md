# HABITQ – PROJECT RULE BOOK

**Document:** HABITQ_PROJECT_RULEBOOK.md
**Project:** HabitQ – Personal Life Management System
**Version:** 1.0.0
**Status:** Approved
**Enforcement:** Strict
**Architecture:** Modular Monolith

---

# 1. Project Overview

HabitQ is a Personal Life Management System designed to manage daily activities, routines, goals, habits, learning progress, personal notes, expenses, mood, and personal development in one application.

## 1.1 Main Objectives

- Manage daily activities and routines.
- Track personal and professional goals.
- Build and maintain healthy habits.
- Monitor learning progress.
- Manage personal finances.
- Maintain daily reflections and mood records.
- Track productivity through analytics.
- Provide reminders and notifications.

## 1.2 Core Principles

1. Clean and maintainable code.
2. Reusable components and services.
3. Consistent UI/UX.
4. Secure authentication and data handling.
5. Type safety.
6. Proper validation and error handling.
7. Testable architecture.
8. Performance optimization.
9. Mobile-responsive design.
10. No unnecessary complexity.

---

# 2. Technology Stack

## 2.1 Frontend

| Technology            | Responsibility    |
| --------------------- | ----------------- |
| React                 | UI development    |
| TypeScript            | Type safety       |
| Vite                  | Build tool        |
| React Router          | Routing           |
| TanStack Query        | Server state      |
| Zustand               | Client state      |
| Axios                 | API communication |
| React Hook Form       | Form management   |
| Zod                   | Validation        |
| CSS                   | Styling           |
| Recharts              | Analytics charts  |
| Lucide React          | Icons             |
| Vitest                | Unit testing      |
| React Testing Library | Component testing |

## 2.2 Backend

| Technology    | Responsibility             |
| ------------- | -------------------------- |
| Node.js       | Runtime                    |
| Express 5     | Backend framework          |
| TypeScript    | Type safety                |
| MongoDB       | Database                   |
| Mongoose      | ODM                        |
| Zod           | Request validation         |
| JWT           | Authentication             |
| bcrypt        | Password hashing           |
| Helmet        | Security headers           |
| CORS          | Cross-origin configuration |
| Cookie Parser | Cookie handling            |
| Vitest        | Unit testing               |
| Supertest     | API integration testing    |

## 2.3 Development Tools

- Git
- GitHub
- ESLint
- Prettier
- Husky
- lint-staged
- Commitlint
- npm
- Postman / Thunder Client

## 2.4 Hosting

| Service        | Purpose                      |
| -------------- | ---------------------------- |
| Render         | Frontend and backend hosting |
| MongoDB Atlas  | Cloud database               |
| GitHub Private | Source code repository       |

Only use additional dependencies when there is a clear technical requirement.

---

# 3. Color System & Design Tokens

## 3.1 Brand Identity

Primary brand: Indigo
Secondary brand: Violet

The application must maintain a consistent visual identity across all modules.

### Brand Colors

| Token           | Hex Code | Usage                     |
| --------------- | -------- | ------------------------- |
| Primary         | #4F46E5  | Primary buttons and links |
| Primary Hover   | #4338CA  | Hover states              |
| Primary Light   | #EEF2FF  | Light backgrounds         |
| Secondary       | #7C3AED  | Secondary highlights      |
| Secondary Light | #F5F3FF  | Secondary backgrounds     |

### Status Colors

| Token         | Hex Code | Usage                   |
| ------------- | -------- | ----------------------- |
| Success       | #16A34A  | Successful operations   |
| Success Light | #DCFCE7  | Success backgrounds     |
| Error         | #DC2626  | Error messages          |
| Error Light   | #FEE2E2  | Error backgrounds       |
| Warning       | #D97706  | Warnings                |
| Warning Light | #FEF3C7  | Warning backgrounds     |
| Info          | #0284C7  | Informational messages  |
| Info Light    | #E0F2FE  | Information backgrounds |

## 3.2 Light Theme

| Token             | Hex Code |
| ----------------- | -------- |
| Background        | #F8FAFC  |
| Surface           | #FFFFFF  |
| Surface Secondary | #F1F5F9  |
| Text Primary      | #0F172A  |
| Text Secondary    | #475569  |
| Text Muted        | #64748B  |
| Border            | #E2E8F0  |
| Divider           | #E2E8F0  |

## 3.3 Dark Theme

| Token             | Hex Code |
| ----------------- | -------- |
| Background        | #0B1120  |
| Surface           | #111827  |
| Surface Secondary | #1F2937  |
| Text Primary      | #F1F5F9  |
| Text Secondary    | #CBD5E1  |
| Text Muted        | #94A3B8  |
| Border            | #273449  |
| Divider           | #273449  |

## 3.4 Color Rules

- Never use random colors directly inside components.
- Use centralized design tokens.
- Maintain consistent status colors.
- Maintain readable text contrast.
- Do not use color alone to communicate status.
- Primary brand colors must remain consistent across modules.
- Dark and light themes must use the same semantic tokens.

---

# 4. Typography Standards

## 4.1 Font Family

**Primary font: Inter**

Use Inter consistently across the application.

Fallback:

`Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`

## 4.2 Font Sizes

| Element         | Size |
| --------------- | ---- |
| Page Heading    | 28px |
| Section Heading | 22px |
| Card Heading    | 18px |
| Body Large      | 16px |
| Body Default    | 14px |
| Body Small      | 13px |
| Caption         | 12px |

## 4.3 Font Weights

| Weight | Usage                |
| ------ | -------------------- |
| 400    | Regular text         |
| 500    | Labels               |
| 600    | Headings and buttons |
| 700    | Important headings   |

Rules:

- Avoid unnecessary font variations.
- Maintain consistent line heights.
- Use readable text sizes.
- Avoid excessive bold text.
- Maintain typography consistency across pages.

---

# 5. Spacing & Layout Standards

Use a consistent 4px spacing system.

| Token    | Value |
| -------- | ----- |
| space-1  | 4px   |
| space-2  | 8px   |
| space-3  | 12px  |
| space-4  | 16px  |
| space-5  | 20px  |
| space-6  | 24px  |
| space-8  | 32px  |
| space-10 | 40px  |
| space-12 | 48px  |

## Layout Rules

- Maintain consistent page padding.
- Use reusable layout components.
- Avoid unnecessary nested containers.
- Maintain consistent card spacing.
- Use consistent border radius.
- Avoid horizontal overflow.
- Maintain consistent alignment.

## Border Radius

| Component | Radius |
| --------- | ------ |
| Buttons   | 8px    |
| Inputs    | 8px    |
| Cards     | 12px   |
| Modals    | 16px   |
| Badges    | 6px    |

---

# 6. UI Component Standards

Create reusable components.

## Required Components

- Button
- Input
- Textarea
- Select
- Checkbox
- Radio
- DatePicker
- Modal
- Dropdown
- Tooltip
- Badge
- Card
- Table
- Pagination
- SearchBar
- Tabs
- Toast
- Alert
- Skeleton
- EmptyState
- ErrorState
- LoadingState

## Component Rules

1. Components must have a single clear responsibility.
2. Avoid duplicate UI implementations.
3. Use TypeScript interfaces for component props.
4. Provide appropriate default values.
5. Support disabled and loading states.
6. Use accessible labels.
7. Avoid oversized components.
8. Keep business logic outside reusable presentation components.

---

# 7. Theme System

HabitQ must support:

- Light mode.
- Dark mode.
- System preference.

Rules:

- Use centralized theme tokens.
- Persist user theme preference.
- Avoid hardcoded theme-specific styles in components.
- Prevent theme flashing during initial application load.
- Maintain consistent contrast in both themes.

---

# 8. Responsive Design

The application must support:

| Device        | Width            |
| ------------- | ---------------- |
| Mobile        | 320px–767px      |
| Tablet        | 768px–1023px     |
| Desktop       | 1024px–1439px    |
| Large Desktop | 1440px and above |

Rules:

- Mobile-first development.
- Sidebar must become mobile-friendly navigation.
- Tables must support responsive layouts.
- Cards must adapt to available width.
- Forms must remain usable on mobile.
- No horizontal overflow.
- Test important pages at mobile, tablet and desktop sizes.

---

# 9. Frontend Architecture

Use feature-oriented architecture.

```text
client/
├── public/
├── src/
│   ├── app/
│   │   ├── router/
│   │   └── providers/
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   └── ui/
│   │
│   ├── features/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── activities/
│   │   ├── routines/
│   │   ├── goals/
│   │   ├── habits/
│   │   ├── learning/
│   │   ├── notes/
│   │   ├── expenses/
│   │   ├── budgets/
│   │   ├── moods/
│   │   ├── reflections/
│   │   ├── calendar/
│   │   ├── reminders/
│   │   ├── analytics/
│   │   ├── achievements/
│   │   └── users/
│   │
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── stores/
│   ├── types/
│   ├── utils/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
│
└── package.json
```

Rules:

- Keep feature-related files inside their feature folder.
- Reuse shared components from common folders.
- Avoid circular dependencies.
- Do not mix unrelated features.
- Keep API calls in service modules.
- Keep route configuration centralized.

---

# 10. Component & Custom Hooks Standards

## Component Rules

- Use functional components.
- Use TypeScript.
- Keep components small and maintainable.
- Avoid unnecessary prop drilling.
- Extract reusable business logic into hooks or services.
- Avoid unnecessary re-renders.

## Custom Hooks

Examples:

- useAuth
- useDebounce
- usePagination
- useTheme
- useDisclosure
- useCurrentUser

Rules:

- Custom hooks must start with `use`.
- Hooks must have a single responsibility.
- Avoid duplicating existing hooks.
- Do not call hooks conditionally.

---

# 11. State Management Standards

Use TanStack Query and Zustand.

## TanStack Query

Responsible for server state:

- API data.
- Caching.
- Query invalidation.
- Background refetching.
- Loading and error states.
- Mutations.

## Zustand

Responsible for client-side UI state:

- Theme.
- Sidebar state.
- Modal state.
- Temporary UI preferences.

## React Local State

Use React state for:

- Simple form interactions.
- Component-level toggles.
- Temporary component state.

Rules:

- Do not duplicate server data in Zustand.
- Avoid unnecessary global state.
- Use proper query keys.
- Invalidate affected queries after successful mutations.

---

# 12. Forms & Validation

Use:

- React Hook Form.
- Zod.

Rules:

1. Every form must have validation.
2. Client-side validation is mandatory.
3. Server-side validation is mandatory.
4. Display field-specific error messages.
5. Disable submission while submitting.
6. Prevent duplicate submissions.
7. Maintain consistent form components.
8. Never trust frontend validation alone.

---

# 13. API Integration Standards

Use Axios.

Create a centralized API client.

Responsibilities:

- Base URL configuration.
- Request interceptors.
- Response interceptors.
- Access token handling.
- Error normalization.
- Refresh token handling.

Rules:

- Avoid direct Axios calls inside presentation components.
- Keep API logic inside service modules.
- Use environment variables for API URLs.
- Handle network errors.
- Handle expired sessions.
- Avoid unnecessary API calls.
- Use consistent API response types.

---

# 14. Backend Architecture

Use Modular Monolith architecture.

```text
server/
├── src/
│   ├── config/
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── activities/
│   │   ├── routines/
│   │   ├── goals/
│   │   ├── habits/
│   │   ├── learning/
│   │   ├── notes/
│   │   ├── expenses/
│   │   ├── budgets/
│   │   ├── moods/
│   │   ├── reflections/
│   │   ├── calendar/
│   │   ├── reminders/
│   │   ├── analytics/
│   │   └── achievements/
│   │
│   ├── middleware/
│   ├── utils/
│   ├── types/
│   ├── app.ts
│   └── server.ts
│
├── tests/
├── .env
├── .env.example
└── package.json
```

## Module Structure

Each module should follow:

```text
module-name/
├── module.controller.ts
├── module.service.ts
├── module.model.ts
├── module.routes.ts
├── module.validator.ts
└── module.types.ts
```

Rules:

- Routes handle endpoint definitions.
- Controllers handle HTTP request and response.
- Services handle business logic.
- Models define database schemas.
- Validators handle input validation.
- Types define shared TypeScript contracts.

Avoid placing all business logic inside controllers.

---

# 15. Controller & Service Standards

## Controller

- Validate incoming requests.
- Call the relevant service.
- Return standardized responses.
- Forward unexpected errors to centralized error handling.
- Avoid database business logic.

## Service

- Implement business rules.
- Interact with models.
- Handle ownership checks.
- Handle transactions where necessary.
- Return predictable results.
- Avoid Express request and response objects.

---

# 16. Database Standards

Database: MongoDB
ODM: Mongoose

## Main Collections

- users
- refreshTokens
- activities
- routines
- goals
- habits
- habitLogs
- learningItems
- learningSessions
- notes
- transactions
- budgets
- moods
- reflections
- reminders
- achievements
- notifications

## Database Rules

1. Use TypeScript interfaces and Mongoose schemas.
2. Use timestamps where appropriate.
3. Add indexes for frequently queried fields.
4. Use unique indexes for unique business requirements.
5. Avoid unnecessary duplicate data.
6. Use pagination for large datasets.
7. Validate data before persistence.
8. Protect user-owned records.
9. Never expose sensitive database fields.
10. Use appropriate schema validation.

## Ownership Rule

Every user-owned record must contain a user reference.

Example:

```typescript
userId: {
  type: Schema.Types.ObjectId,
  ref: "User",
  required: true,
  index: true
}
```

All user-specific reads, updates and deletes must enforce ownership.

---

# 17. API Naming & Response Standards

## API Versioning

Use:

`/api/v1/`

Example:

- POST `/api/v1/auth/register`
- POST `/api/v1/auth/login`
- POST `/api/v1/auth/refresh`
- POST `/api/v1/auth/logout`
- GET `/api/v1/users/me`
- GET `/api/v1/habits`
- POST `/api/v1/habits`

## HTTP Methods

| Method | Purpose                     |
| ------ | --------------------------- |
| GET    | Read                        |
| POST   | Create or execute an action |
| PATCH  | Partial update              |
| PUT    | Full replacement            |
| DELETE | Delete                      |

## Standard Success Response

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

## Standard Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": []
}
```

## HTTP Status Codes

| Code | Meaning               |
| ---- | --------------------- |
| 200  | Success               |
| 201  | Created               |
| 204  | No Content            |
| 400  | Bad Request           |
| 401  | Unauthorized          |
| 403  | Forbidden             |
| 404  | Not Found             |
| 409  | Conflict              |
| 422  | Validation Error      |
| 429  | Too Many Requests     |
| 500  | Internal Server Error |
| 503  | Service Unavailable   |

---

# 18. Authentication & Authorization

Authentication strategy:

- JWT Access Token.
- JWT Refresh Token.
- HTTP-only refresh cookie.
- bcrypt password hashing.
- Token rotation.

## Token Configuration

| Token         | Expiry     |
| ------------- | ---------- |
| Access Token  | 15 minutes |
| Refresh Token | 7 days     |

## Security Rules

1. Never store passwords in plain text.
2. Never expose refresh tokens in API responses.
3. Store refresh tokens as hashes in the database.
4. Implement refresh token rotation.
5. Detect refresh token reuse.
6. Invalidate tokens during logout.
7. Verify access tokens on protected routes.
8. Apply secure cookie settings.
9. Do not expose authentication secrets.
10. Protect user data with authorization checks.

Access tokens should be kept in frontend memory rather than localStorage.

---

# 19. Security Standards

Mandatory security practices:

- Helmet.
- CORS allowlist.
- Zod validation.
- Authentication middleware.
- Authorization checks.
- Rate limiting.
- Secure cookies.
- Environment variable protection.
- Password hashing.
- Safe error responses.
- Request size limits.
- Dependency updates.
- Protection against NoSQL injection.
- Secure production configuration.

Never:

- Commit `.env`.
- Expose JWT secrets.
- Return password hashes.
- Trust user-supplied user IDs for ownership.
- Expose internal stack traces in production.
- Disable security checks for convenience.

---

# 20. Error Handling Standards

Use centralized error handling.

## Frontend

Handle:

- Loading errors.
- Validation errors.
- Network failures.
- Unauthorized errors.
- Empty states.
- Unexpected errors.

## Backend

Use:

- Centralized error middleware.
- Consistent error response format.
- Appropriate HTTP status codes.
- Structured logging.
- Safe production error messages.

Never silently ignore unexpected errors.

---

# 21. Naming Conventions

## Files

| Type        | Convention           | Example             |
| ----------- | -------------------- | ------------------- |
| Components  | PascalCase           | HabitCard.tsx       |
| Hooks       | camelCase            | useHabits.ts        |
| Services    | camelCase            | habit.service.ts    |
| Controllers | camelCase            | habit.controller.ts |
| Models      | camelCase            | habit.model.ts      |
| Types       | camelCase            | habit.types.ts      |
| Constants   | camelCase            | app.constants.ts    |
| Tests       | Original name + test | HabitCard.test.tsx  |

## Variables

Use camelCase.

```typescript
const userName = 'Ranjith'
const totalExpenses = 5000
```

## Constants

Use UPPER_SNAKE_CASE for true global constants.

```typescript
const MAX_LOGIN_ATTEMPTS = 5
```

## Interfaces and Types

Use PascalCase.

```typescript
interface IUser {}
type HabitStatus = 'completed' | 'pending'
```

---

# 22. Folder Structure Standards

- Keep related files together.
- Avoid unnecessary folders.
- Avoid deeply nested directories.
- Separate frontend and backend responsibilities.
- Maintain consistent module structure.
- Do not create duplicate utilities.
- Keep shared code in appropriate shared locations.

Folder structure changes require architectural justification.

---

# 23. Testing Standards

Testing tools:

- Vitest.
- React Testing Library.
- Supertest.

## Frontend Testing

Test:

- Component rendering.
- User interactions.
- Form validation.
- Loading states.
- Error states.
- Conditional rendering.
- API integration behavior.

## Backend Testing

Test:

- API endpoints.
- Validation.
- Authentication.
- Authorization.
- Database operations.
- Error handling.
- Business logic.

## Testing Rules

1. Every important business feature must have tests.
2. Test success and failure scenarios.
3. Test invalid inputs.
4. Test unauthorized access.
5. Test user ownership restrictions.
6. Do not mark a feature complete when required tests fail.

---

# 24. Code Quality Standards

Mandatory tools:

- TypeScript strict mode.
- ESLint.
- Prettier.
- Husky.
- lint-staged.
- Commitlint.

Rules:

- Avoid `any`.
- Avoid unused variables.
- Avoid duplicated logic.
- Avoid unnecessary dependencies.
- Use explicit types for public interfaces.
- Prefer small, readable functions.
- Use async/await consistently.
- Handle promises properly.
- Remove debugging code before committing.

A feature must pass lint and TypeScript checks before completion.

---

# 25. Performance Optimization

Frontend:

- Lazy load routes.
- Avoid unnecessary re-renders.
- Use pagination.
- Optimize images.
- Use TanStack Query caching.
- Debounce search requests where appropriate.

Backend:

- Add database indexes.
- Use pagination.
- Select only required fields.
- Avoid unnecessary database queries.
- Use efficient aggregation pipelines.
- Avoid blocking operations.

Redis and advanced caching are optional future enhancements, not initial requirements.

---

# 26. Accessibility Standards

- Use semantic HTML.
- Provide accessible labels.
- Support keyboard navigation.
- Maintain readable contrast.
- Add focus indicators.
- Provide meaningful button labels.
- Do not use color as the only status indicator.
- Support screen reader-friendly controls.

---

# 27. Date & Time Standards

- Store timestamps in UTC.
- Display dates in the user's configured timezone.
- Default application timezone: Asia/Kolkata.
- Use consistent date formatting.
- Avoid manual timezone conversions in individual components.
- Handle recurring schedules correctly.
- Avoid date-only values being unintentionally shifted by timezone conversion.

---

# 28. Git & Commit Standards

## Branch Naming

Examples:

- `main`
- `develop`
- `feature/authentication`
- `feature/habit-tracker`
- `fix/login-validation`
- `chore/project-setup`

## Commit Convention

Use Conventional Commits.

| Prefix   | Purpose          |
| -------- | ---------------- |
| feat     | New feature      |
| fix      | Bug fix          |
| docs     | Documentation    |
| refactor | Code refactoring |
| test     | Testing          |
| chore    | Maintenance      |
| style    | Formatting       |

Examples:

```bash
git commit -m "feat(auth): add user registration"
git commit -m "fix(auth): handle invalid credentials"
git commit -m "docs: update project rulebook"
```

Rules:

- Write meaningful commit messages.
- Avoid committing broken code.
- Never commit secrets.
- Keep commits focused.
- Review changes before pushing.

---

# 29. Deployment & Environment Standards

## Environments

- Development.
- Production.

## Environment Variables

Use `.env` for local configuration.

Use `.env.example` to document required variables without real secrets.

Example:

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=
JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=
```

Rules:

- Never commit real credentials.
- Never hardcode production URLs.
- Keep frontend and backend environment configurations separate.
- Configure production environment variables in Render.
- Verify production CORS configuration.
- Test production APIs after deployment.

## Deployment Strategy

- GitHub Private Repository.
- Render Frontend Static Site.
- Render Backend Web Service.
- MongoDB Atlas.
- Manual deployment.

---

# 30. Prohibited Practices & Change Management

## 30.1 Strictly Prohibited

- Duplicate components.
- Duplicate business logic.
- Hardcoded credentials.
- Plain-text password storage.
- Plain-text refresh token storage.
- Unnecessary `any` usage.
- Direct database logic inside controllers.
- API calls scattered across UI components.
- Unhandled promise rejections.
- Silent error suppression.
- Unvalidated request bodies.
- Missing ownership checks.
- Unnecessary dependencies.
- Unnecessary architecture changes.
- Unnecessary global state.
- Unnecessary inline styles replacing design tokens.
- Production debugging statements.
- Committing untested critical features.

## 30.2 Change Management

Before introducing a new dependency, architecture change, database collection, or major feature:

1. Identify the requirement.
2. Explain why the change is needed.
3. Evaluate its impact.
4. Check existing alternatives.
5. Document the decision.
6. Implement after approval.

## 30.3 Rule Exception Policy

These standards are strict.

An exception is allowed only when:

- There is a valid technical reason.
- The impact is understood.
- The reason is documented.
- The change is explicitly approved.

Temporary exceptions must have a resolution plan.

---

# 31. Definition of Done

A feature is complete only when all applicable requirements are satisfied.

## Frontend Checklist

- [ ] UI follows the design system.
- [ ] Responsive design works.
- [ ] Loading state implemented.
- [ ] Error state implemented.
- [ ] Empty state implemented.
- [ ] Form validation implemented.
- [ ] API integration completed.
- [ ] TypeScript errors resolved.
- [ ] ESLint passes.
- [ ] Required tests pass.

## Backend Checklist

- [ ] API implemented.
- [ ] Request validation implemented.
- [ ] Business logic separated.
- [ ] Database operations verified.
- [ ] Authentication and authorization checked.
- [ ] Error handling implemented.
- [ ] Appropriate HTTP status codes used.
- [ ] Security checks completed.
- [ ] TypeScript errors resolved.
- [ ] ESLint passes.
- [ ] Required tests pass.

## Final Checklist

- [ ] Feature works end to end.
- [ ] No critical security issues.
- [ ] Documentation updated.
- [ ] Changes reviewed.
- [ ] Git commit created.

---

# 32. Final Project Rules

These rules apply to every future HabitQ development task.

1. Follow this Rule Book for all new features.
2. Do not introduce unnecessary technologies.
3. Do not change the approved architecture without justification and approval.
4. Maintain consistent UI and UX.
5. Prefer reusable and maintainable implementations.
6. Validate all user inputs.
7. Protect all user-specific data.
8. Write tests for important functionality.
9. Keep documentation updated.
10. Complete one development task before moving to the next.
11. Verify code before declaring a task complete.
12. Do not compromise security for development convenience.

---

**END OF DOCUMENT**

Project: HabitQ
Document: Project Rule Book
Version: 1.0.0
Status: Approved
