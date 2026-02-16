# React on Rails Pro RSC Demo (Codex)

Sample Rails application demonstrating React Server Components (RSC) with React on Rails Pro.

## Highlights

- `HelloServer`: minimal async server component + client `LikeButton` island
- `ProductCatalog`: nested async server components with streaming via `<Suspense>`
- Three-bundle setup (client, server, RSC)
- Node Renderer + `stream_react_component` integration

## Prerequisites

- Ruby 3.3+
- Node 22+
- React on Rails Pro license token (`REACT_ON_RAILS_PRO_LICENSE`)

## Setup

```bash
bundle install
npm install

export REACT_ON_RAILS_PRO_LICENSE=your_token_here
bundle exec rails db:prepare
bin/dev
```

## Demo URLs

- `http://localhost:3000/hello_server`
- `http://localhost:3000/products`

## What to Verify

1. `LikeButton` and `AddToCart` are interactive client components.
2. `HelloServer` / `ProductCatalog` render on the server.
3. Reviews in `ProductCatalog` stream in after the main product cards.
4. RSC payload endpoint is enabled (`rsc_payload_route`).

## Key Files

- `config/initializers/react_on_rails.rb`
- `config/initializers/react_on_rails_pro.rb`
- `config/webpack/serverWebpackConfig.js`
- `config/webpack/clientWebpackConfig.js`
- `config/webpack/rscWebpackConfig.js`
- `config/webpack/ServerClientOrBoth.js`
- `client/node-renderer.js`
- `Procfile.dev`

## Notes

- `config/webpack/rscWebpackConfig.js` supports both legacy and modern Pro `serverWebpackConfig` export styles.
- This repository is intended as a runnable reference app for RSC behavior and troubleshooting.
