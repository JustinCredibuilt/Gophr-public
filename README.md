# Gophr public website

A static landing page for Gophr, with no build step, analytics, or hosted fonts. A small local script adds buttons and keyboard controls to the swipeable screenshot gallery. The App Store support and privacy URLs point to the existing Markdown documents on GitHub; leave those paths intact.

## Preview locally

Run `python3 -m http.server 8000` from the repository root and open `http://localhost:8000/`.

## Publish to www.gowithgophr.com

1. Merge the reviewed website changes into the deployed `website/gophr-landing` branch only when the matching app release is publicly available. In **Settings → Pages**, retain **Deploy from a branch**, `website/gophr-landing`, and `/(root)`.
2. In the GitHub account's Pages settings, verify ownership of `gowithgophr.com` with the specific TXT record GitHub provides. Leave that record in DNS.
3. In the repository's Pages settings, save `www.gowithgophr.com` as the custom domain. GitHub writes the `CNAME` file for branch deployments.
4. In Cloudflare DNS, add or update only the `www` record: **CNAME** to `justincredibuilt.github.io`, **DNS only**. Do not include a repository path. Leave apex, mail and other records alone unless deliberately configuring them.
5. Once Pages reports a successful DNS check and certificate, enable **Enforce HTTPS**. Check the homepage and both footer links on mobile.

See [GitHub's custom domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

The App Store download links target `https://apps.apple.com/app/id6805318083`. Do not add a public TestFlight link unless intended.

Publish the release-matched support and privacy documentation to `main` before directing App Store customers to new features. The website links to these Markdown files on `main`; keep the published URLs unchanged. The website uses system fonts and local assets.
