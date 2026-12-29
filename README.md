# DemoStore

A small web shop, built step by step in one video. All products, customers and orders are invented.

- **Store**: search, cart with discount, wishlist, checkout, orders, live stock
- **Admin**: stock and orders for the shop team
- **Shared**: types, data services, a design system with Storybook
- **Quality**: unit tests, browser tests, a size budget, checks on every pull request

See it online: https://ui-mumtaz.github.io/demostore/

## Start

You need Node 24.

```bash
npm ci
npm run api      # the fake server, port 4510
npm start        # the store, http://localhost:4200
npm run admin    # the admin app, http://localhost:4300
```

## Check

```bash
npm run lint
npm test
npm run build
npm run build:online && npm run e2e
```

## Where to look

| Folder          | What is inside                                    |
| --------------- | ------------------------------------------------- |
| `apps/store`    | the shop                                          |
| `apps/admin`    | the app for the shop team                         |
| `apps/examples` | small lessons that are not part of the shop       |
| `libs/shared`   | types, data services and the design system        |
| `api`           | the fake server, also used inside the online demo |
| `.github`       | the pipeline: checks, then GitHub Pages           |

Every chapter of the video has two tags, for example `chapter-08-start` and `chapter-08-end`.

## Put your own copy online

1. In your repository, open Settings, then Pages, and choose **GitHub Actions** as the source.
2. If your repository has another name, change `/demostore/` in `.github/workflows/ci.yml`.
3. Push to `main`. After the checks, the pipeline publishes the demo.

GitHub Pages is right for this demo. GitHub does not allow it for a real shop.

## Decisions

- Signals and small services hold the state. NgRx SignalStore is used for orders, because two apps change them.
- One repository instead of micro frontends, because one team releases both apps. The branch `chapter-14-federation` shows the other way.
- The online demo has no server. The same rules run in the browser, so orders are gone after a refresh.
