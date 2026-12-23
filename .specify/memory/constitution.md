<!--
Sync Impact Report
Version change: unversioned placeholder scaffold -> 1.0.0
Modified principles: placeholder slots -> I. Brand Consistency and Visual Clarity; II. Reusable Components and Focused Scope; III. Responsive and Accessible Experience; IV. Performance and External Media; V. Verifiable Changes
Added sections: Additional Constraints; Development Workflow
Removed sections: none
Deferred: Confirm original ratification date; mobile stacking behavior remains a feature-specific requirement for /speckit-clarify.
-->

# Hanz Visuals Constitution

## Core Principles

### I. Brand Consistency and Visual Clarity

User-facing changes MUST preserve Hanz Visuals' established visual identity, including its
typography, colors, and presentation style. A feature MUST NOT introduce unrelated visual
redesigns. New content MUST remain clear and legible against its background.

### II. Reusable Components and Focused Scope

Repeated interface behavior MUST use shared components when doing so reduces duplication and
keeps behavior consistent. Components MUST have a clear purpose and MUST NOT add abstraction
without a demonstrated reuse or maintenance benefit. Changes MUST remain within the requested
feature scope.

### III. Responsive and Accessible Experience

User-facing interfaces MUST remain usable across supported viewport sizes and MUST use semantic
HTML for content and controls. Informative images MUST have meaningful alternative text; decorative
images MUST use empty alternative text. Interactive controls MUST be operable by keyboard.
Specific responsive arrangements, including whether content stacks or remains side-by-side, MUST
be defined by the relevant feature requirements rather than inferred from this principle.

### IV. Performance and External Media

Pages MUST reserve layout space for images to avoid avoidable content shifts. Remote media MUST
come from intentional, restricted sources and MUST NOT rely on transient random-image endpoints.
Loading priority MUST be limited to content that is prominent in the initial view.

### V. Verifiable Changes

Each user-visible feature MUST have observable acceptance criteria. Contributors MUST run the
most relevant available checks, including build, lint, type-check, or manual browser validation
as applicable. Existing baseline failures MUST be reported distinctly from failures introduced
by the change; unrelated issues MUST NOT be silently treated as passing.

## Additional Constraints

- The application uses Next.js App Router, React, TypeScript, and Tailwind CSS. Changes MUST
  follow existing project patterns and MUST justify new dependencies.
- Remote images used with the framework image optimizer MUST be limited to explicitly configured
  trusted hosts.
- The site has no general-purpose test runner configured. Feature plans MUST identify an
  appropriate validation path rather than assuming an unavailable test command.

## Development Workflow

- Feature specifications MUST state user-facing behavior and acceptance scenarios before
  implementation planning.
- Implementation tasks MUST be ordered by prerequisite and user story, and MUST identify the
  files they change.
- User-interface changes MUST be reviewed at relevant viewport sizes and checked for semantic
  structure and image alternatives where applicable.
- Documentation that defines behavior or validation MUST be updated when the corresponding
  behavior changes.

## Governance

This constitution defines the project's cross-feature engineering principles. Feature-specific
requirements MAY add detail but MUST NOT contradict these principles. Contributors and reviewers
MUST identify and resolve conflicts before merging a change.

Amendments MUST include a rationale and update the version and amendment date. Use semantic
versioning: PATCH for non-semantic clarification, MINOR for compatible additions or material
expansion, and MAJOR for removing or redefining an existing principle. Reviews MUST check
compliance with this constitution. When a principle cannot be met, the deviation and its
justification MUST be recorded in the feature plan.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): confirm original adoption date | **Last Amended**: 2026-12-12
