# Official references
Reviewed 2026-12-26; re-check against exact installed versions before implementation.
- Next static export: https://nextjs.org/docs/app/guides/static-exports
- Next basePath: https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath
- Next layouts: https://nextjs.org/docs/app/api-reference/file-conventions/layout
- Next route groups: https://nextjs.org/docs/app/api-reference/file-conventions/route-groups
- Next dynamic routes: https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes
- Decap local proxy: https://decapcms.org/docs/decap-proxy/
- Decap manual initialization: https://decapcms.org/docs/manual-initialization/
- Decap configuration options: https://decapcms.org/docs/configuration-options/
- Decap folder collections: https://decapcms.org/docs/collection-types/
- Decap fixed files: https://decapcms.org/docs/collection-file/
- GitHub Pages overview: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- Pages limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Custom Actions workflows: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- Domain verification: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages
- Domain troubleshooting: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/troubleshooting-custom-domains-and-github-pages
- Actions billing: https://docs.github.com/en/actions/concepts/billing-and-usage
- Actions token workflow behavior: https://docs.github.com/en/actions/concepts/security/github_token
- GitHub browser editor: https://docs.github.com/en/codespaces/the-githubdev-web-based-editor

Critical facts: Pages is static; Next export does not support request-time services; Decap fs mode saves files only, proxy has no authentication, fs mode excludes editorial_workflow, and git mode may commit unrelated files. These are the reasons for separate local-only CMS, explicit Git publication and static CI pipeline. No code or live deployment tested in this document package.
