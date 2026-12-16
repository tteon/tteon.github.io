# Publishing the portfolio

Publish to `https://tteon.github.io` under the name Yitae Jeong. Follow the content and privacy rules in [AGENTS.md](AGENTS.md).

## Local validation

Run `npm ci` during setup. The safety gate uses Python 3.10 or newer and PyYAML. If PyYAML is missing, set up a local virtual environment outside the checkout.

```bash
python3 -m venv ~/.venvs/tteon-publishing
source ~/.venvs/tteon-publishing/bin/activate
python3 -m pip install PyYAML==6.0.3
```

Run `npm run check` before every commit or push. It builds the site, validates internal links, and checks privacy, draft exclusion, and SEO assets. Use `npm run preview` to inspect the built site.

## Publish an experiment

1. For an experiment cleared for public development, add an MDX entry under `src/content/experiments/` with `draft: true`. Keep AUP-restricted drafts and figures in gitignored `drafts/`.
2. Verify publication clearance, data and metrics against the source artifacts, and the experiment narrative and manifest against [AGENTS.md](AGENTS.md). Inspect approved figures before adding them to `public/figures/`. The first listed figure supplies the social image unless the post sets `ogImage` to another approved local asset.
3. After verification, change the entry to `draft: false`, run `npm run check`, and preview the rendered post and its social image.

## Publish a GraphUserGroup interview synthesis

Start a `draft: true` MDX entry under `src/content/writing/`. Link to the public interview and relevant materials. Verify quotations, attribution, and technical claims against the source. Summarize the practitioner’s insights and their limits, and use an approved local `ogImage` if a custom social image is needed. Once verified, change to `draft: false`, run `npm run check`, and preview the post.

## Update talks and refresh Home

Update accepted, public talks and verified artifact links in `src/lib/talks.ts`. Projects & Talks and the printable CV use that list. During the quarterly Home refresh, update the selected projects and talks in `src/pages/index.astro` and check that the featured copy, dates, and links match the current portfolio. Preview changes on desktop and mobile.

## Enable optional analytics

The default build ships with zero analytics scripts. Each provider can be enabled independently.

1. In the GitHub repository, go to **Settings → Secrets and variables → Actions → Variables** and add a repository variable. Set `PUBLIC_CF_BEACON_TOKEN` to the public [Cloudflare Web Analytics site token](https://developers.cloudflare.com/web-analytics/faq/) or set `PUBLIC_GOATCOUNTER_URL` to the full [GoatCounter endpoint](https://www.goatcounter.com/help/start), such as `https://MYCODE.goatcounter.com/count`. These values appear in the generated HTML.
2. Run the **Deploy Portfolio & Experiment Blog** workflow from the Actions tab to rebuild and deploy with the new settings. Delete the variable and run the workflow again to disable its provider.

## Pre-push review

1. **Codex** runs `npm run check` and verifies reported metrics against the source artifacts.
2. **Claude** independently reviews the copy and assets for public clearance, privacy, and editorial accuracy.
3. **Neon** reviews the built preview for desktop and mobile layout, figure legibility, and social image selection.
4. Resolve review findings and rerun `npm run check` before committing and pushing.

## 빠른 참고

- 새 글은 `draft: true`로 시작하고, AUP 제한 원고와 그림은 gitignored `drafts/`에 보관합니다.
- 근거 자료와 공개 범위를 확인한 뒤 `draft: false`로 바꾸고 `npm run check`를 실행합니다.
- Codex가 빌드와 수치를 확인하고, Claude가 공개 범위와 문안을 독립 검토한 뒤, Neon이 화면을 확인합니다. 검토를 마치고 커밋·푸시합니다.
