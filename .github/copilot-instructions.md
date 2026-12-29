# DemoStore

Read these files before you write code: `copilot-context/project-map.md`, `copilot-context/rules.md` and `copilot-context/testing.md`.

The most important rules:

- Keep state in signals, and never change data in place.
- Components never call `HttpClient`. Use a service in `libs/shared/data`.
- Use the parts from `@demostore/ui`, and Signal Forms for forms.
- Show loading, error, empty and data. Write a test for the error too.
- Do not add packages.
