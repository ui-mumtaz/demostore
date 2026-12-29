# Where things are

- `apps/store`: the shop. `apps/admin`: the shop team. `apps/examples`: small lessons, not part of the shop.
- `libs/shared/models`: types. `libs/shared/data`: talks to the server. `libs/shared/ui`: design system.
- `api/shop-api.ts`: all rules of the fake server. It also runs in the browser for the online demo.
- Libraries in `shared` never import from `admin` or from an app. The lint checks this.
