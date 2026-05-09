# CLAUDE.md

## Project Overview

Vibe Design (mui) - A React component library based on Ant Design, developed by vibe-design. This is a monorepo managed with pnpm workspaces.

## Key Technologies

- **Framework**: React 19 with TypeScript 5.9
- **UI Library**: Ant Design 6.x
- **Styling**: antd-style (CSS-in-JS)
- **Build**: father (bundless mode), dumi for documentation
- **Package Manager**: pnpm 10.11.0
- **Versioning**: changesets

## Monorepo Structure

```
gc-ui-fe/
├── packages/
│   ├── core/        # Core component library (@vibe-design/react-pro)
│   ├── custom/      # Custom components (@vibe-design/react)
│   ├── ms-cloud/    # Cloud-specific components
│   └── ms-devops/   # DevOps-specific components
├── atoms/           # Independent atomic packages
│   ├── ms-editor/   # Code/rich text editors
│   ├── ms-flow/     # Flow/diagram components
│   ├── ms-gantt/    # Gantt chart components
│   ├── ms-icons/    # Icon library
│   ├── ms-request/  # Request utilities
│   └── schema-render/ # Schema-based rendering
├── docs/            # Documentation
└── scripts/         # Build and utility scripts
```

## Development Commands

```bash
pnpm start           # Start documentation site
pnpm start:core      # Start docs for core package
pnpm start:custom    # Start docs for custom package
pnpm lint            # Run linting (type check + prettier)
pnpm lint:type       # TypeScript type checking
pnpm build:core      # Build core package
pnpm build:custom    # Build custom package
pnpm test:coverage   # Run tests with coverage
pnpm commit          # Interactive commit with commitizen
```

## Naming Conventions

- **Components**: Must start with `Ms` prefix, use UpperCamelCase (e.g., `MsSelect`, `MsTable`)
- **Hooks**: Must start with `use` prefix, use lowerCamelCase (e.g., `useRequest`)
- **Files**: Use kebab-case for demo files (e.g., `basic.md`, `select-request.md`)
- **Branch naming**: Use `dev-` prefix for feature branches (e.g., `dev-ms-select`)

## Component Structure

```
MsComponent/
├── __demo__/        # Demo files for documentation
│   ├── basic.md
│   └── advanced.md
├── __test__/        # Unit tests
│   ├── index.test.tsx
│   └── demo.test.tsx
├── components/      # Sub-components (optional, for complex components)
├── index.ts         # Export entry point
├── component.tsx    # Main component code
├── types.ts         # TypeScript types (optional)
└── index.md         # Component documentation
```

## Git Commit Convention

Follow conventional commits:

```
feat(ms-component): description
fix(ms-component): description
docs(ms-component): description
style(ms-component): description
refactor(ms-component): description
test(ms-component): description
chore(ms-component): description
```

Use `pnpm commit` for interactive commit message creation.

## Code Style

- ESLint and Prettier configured via `@umijs/fabric`
- Uses husky for git hooks
- lint-staged runs on pre-commit
- Run `pnpm lint` before committing to fix style issues

## API Design Guidelines

Follow Ant Design's API naming rules: https://github.com/ant-design/ant-design/wiki/API-Naming-rules

## Path Aliases

Configured in tsconfig.json:
- `@vibe-design/react/*` → `./packages/custom/src/*`
- `@vibe-design/react-pro/*` → `./packages/core/src/*`
- `@msxf/antd-ms-cloud/*` → `./packages/ms-cloud/src/*`
- `@msxf/antd-ms-devops/*` → `./packages/ms-devops/src/*`

## Release Process

### Beta Release
```bash
pnpm ch:beta              # Enter beta mode
pnpm release:beta         # Publish beta version
pnpm ch:exit              # Exit beta mode
```

### Final Release
```bash
pnpm release:final        # Version and publish
```

## Key Dependencies

- `antd` - Base UI components
- `antd-style` - CSS-in-JS styling solution
- `ahooks` - React hooks library
- `dayjs` - Date manipulation
- `lodash-es` - Utility functions
- `classnames` - CSS class composition
- `rc-*` - React components from Ant Design team
