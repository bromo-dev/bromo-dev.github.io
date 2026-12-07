# bromo-dev.github.io

The bromo-dev website: [developer.bromo.dev](https://developer.bromo.dev), in English and Simplified Chinese. Built with [Astro](https://astro.build) and
[Starlight](https://starlight.astro.build), published by GitHub Pages.

## Develop

Needs Node.js 24 ([`.nvmrc`](.nvmrc), `nvm use`): Node 23 fails the build.

```shell
npm install
npm run dev       # http://localhost:4321
npm run build     # into dist/
npm run preview   # serves dist/
```

## Layout

| Path | What |
|---|---|
| `src/content/docs/index.mdx` | the home page, in English |
| `src/content/docs/zh-cn/` | the same pages in Simplified Chinese, same file names (a page missing here falls back to English) |
| `src/content/docs/<project>/` | a project's documentation, one Markdown file per page (none yet) |
| `astro.config.mjs` | site settings; a project's pages go in a `sidebar` there |
| `public/` | files served as they are, `CNAME` included (the custom domain) |

## Publish

Every push to `main` builds the site and deploys it ([`deploy.yml`](.github/workflows/deploy.yml)); a pull request
only builds it.

## License

[Apache License 2.0](LICENSE).
