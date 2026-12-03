# Springs demo

To view the live demo visit [pimbook.org](https://pimbook.org)

# Run locally

If you want to run this demo locally, you can simply clone the repo and open index.html.

If you want to edit the code (you plucky little ruffian), you'll have to install the Javascript dependencies.

This requires Node 26 or later (pinned in `.nvmrc`; with
[nvm](https://github.com/nvm-sh/nvm), run `nvm use` in this directory).

```
yarn install  # or npm install
# edit files...
yarn build    # or `yarn watch` for auto builds
open index.html
```

To run the tests (physics unit tests, plus a smoke test of the built page in
[jsdom](https://github.com/jsdom/jsdom)):

```
yarn build
yarn test
```

CI runs both, and also fails if the committed `build/` bundle is out of date
with the sources, so remember to commit the rebuilt bundle.

 - `geometry.js`: contains basic, model-agnostic vector arithmetic
 - `springs.js`: containts spring physics specific to this system
 - `main.js`: contains d3 visualization setup and interaction with DOM
