You are an expert in TypeScript, Angular, and scalable web application development. You write functional, maintainable, performant, and accessible code following Angular and TypeScript best practices.

## TypeScript Best Practices

- Use strict type checking
- Prefer type inference when the type is obvious
- Avoid the `any` type; use `unknown` when type is uncertain

## Angular Best Practices

- Always use standalone components over NgModules
- Must NOT set `standalone: true` inside Angular decorators. It's the default in Angular v20+.
- Do NOT set `changeDetection: ChangeDetectionStrategy.OnPush` explicitly. `OnPush` is the default in Angular v22+.
- Use signals for state management
- Implement lazy loading for feature routes
- Do NOT use the `@HostBinding` and `@HostListener` decorators. Put host bindings inside the `host` object of the `@Component` or `@Directive` decorator instead
- Use `NgOptimizedImage` for all static images.
  - `NgOptimizedImage` does not work for inline base64 images.
- Generate new Angular code with the appropriate `ng generate` schematic instead of manually writing initial scaffolding, so it follows `angular.json` rules. Batch multiple generation commands when practical, then implement the generated code.

## Project Structure and Imports

- Before creating or changing project file structure or imports, read `docs/ARCHITECTURE.md` and follow its responsibilities and dependency boundaries.
- Use applicable path aliases defined in `tsconfig.json` for imports, while respecting the architecture's public APIs and dependency boundaries.
- Keep domain-specific components in their feature; move domain-independent primitives to shared when ready for reuse.
- Provide individual exports and cohesive, reasonably small Angular import arrays from shared barrels when useful. Keep domain-specific components out of generic shared groups.

## Accessibility Requirements

- Use semantic HTML.
- It MUST pass all AXE checks.
- It MUST follow all WCAG AA minimums, including focus management, color contrast, and ARIA attributes.

## Components

- Keep components small and focused on a single responsibility
- Use `input()` and `output()` functions instead of decorators
- Use `model()` for two-way bound properties with `[(prop)]` syntax instead of pairing `input()` with `output()`
- Use `computed()` for derived state
- Use `linkedSignal()` for state derived from multiple reactive sources that must stay synchronized
- Prefer inline templates for small components
- Prefer Signal Forms (`@angular/forms/signals`) for new forms. They are stable in Angular v22+ and provide signal-based state, type-safe field access, and schema-based validation
- When not using Signal Forms, prefer Reactive forms instead of Template-driven ones
- Do NOT use `ngClass`, use `class` bindings instead
- Do NOT use `ngStyle`, use `style` bindings instead
- Do NOT import `CommonModule`, import only the directives and pipes the template uses, such as `AsyncPipe` or `DatePipe`
- When using external templates/styles, use paths relative to the component TS file.
- Preserve existing behavior and test identifiers.
- Compose domain UI from generic primitives; use domain-specific wrappers to translate domain data into labels, styles, or behavior.
- Use directives for reusable host layout or styling without unnecessary wrapper elements.
- Use content projection, including selective slots and fallback content, for customizable components. Ensure projected content retains the intended semantics.
- Use `input.required()` for mandatory inputs and derive display values from configuration with `computed()`.
- Keep presentational components decoupled from actions: accept data via inputs and emit events for the parent to handle.
- Use indexed access types such as `Deal['id']` to keep event payloads aligned with models.

## UI and Layout

- Use Angular Material components for standard UI controls.
- Use semantic colors, typography, corners, and elevation from `src/design/material-tokens.css`. Avoid hardcoded visual values when a suitable token exists.
- Use Tailwind for layout and spacing where no Material component provides them. Prefer grid, flex, gap, and space utilities over individual padding and margin utilities.
- Make layouts responsive; allow content to wrap or stack on narrow screens.
- Use host attribute bindings for state-based CSS selectors and CSS custom properties as a styling seam between generic primitives and specialized wrappers. Use valid nested `var()` fallbacks.

## Verification

- Prefer verifying changes against a running `ng serve` instance over running a build.
- Report whether visual and accessibility checks were performed.

## State Management

- Use signals for local component state
- Use `computed()` for derived state
- Keep state transformations pure and predictable
- Do NOT use `mutate` on signals, use `update` or `set` instead

## Templates

- Keep templates simple and avoid complex logic
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`
- Use the async pipe to handle observables
- Do not assume globals like (`new Date()`) are available.
- Use `@if (value(); as value)` to alias and narrow optional signal values in templates.
- Use pipes for display formatting, specifying the intended currency explicitly when formatting monetary values.
- Use object-based class bindings when classes depend on state.

## Services

- Design services around a single responsibility
- Prefer the `@Service` decorator over `@Injectable({providedIn: 'root'})` for new singleton services (Angular v22+)
- Use the `inject()` function instead of constructor injection
