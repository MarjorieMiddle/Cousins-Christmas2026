# Christmas Gifts 2026
A static Christmas gift reveal for two couples, ready for GitHub Pages.

## Deploy
1. Create a GitHub repo (e.g. christmas-gifts-2026).
2. Upload the contents of this folder into the root of the repo, including the gifts directory and .nojekyll.
3. Open Settings → Pages → Build and deployment. Choose Deploy from a branch, main, and / (root). Save.
4. Wait for GitHub Pages to provide the HTTPS site URL.
5. Use the separate private links supplied to you outside this repo. Replace the example site URL with your actual Pages URL, preserving the entire # fragment. Send the matching complete link privately to each couple.

The root URL on its own will not unlock either gift. The two binary files contain AES-256-GCM encrypted gift metadata, pictures and original PDFs. The keys are only in the private links, not in this project. Never commit the separate private links file or the original PDFs to GitHub. Anyone who receives a complete private link can unlock its corresponding voucher, so do not post the links publicly.

No build step or third-party libraries are required. Use HTTPS (GitHub Pages) or localhost to preview.
