# Tests

- Unit tests sit next to the code: `name.spec.ts`. Run them with `npx nx test store`.
- Test what a customer sees and does. No CSS classes, no private fields.
- Use `HttpTestingController` for the server. Test the error case too.
- Never wait for real time. Use a fake clock or wait for the result.
- Before you say "done", run `npx nx run-many -t lint test build`.
