# PBLC:RP main website

The public website. Cloudflare builds it from this repository and rebuilds it after every change, including each save in the admin panel.

## 1. Put this folder on GitHub

**With GitHub Desktop**

1. Choose **File**, then **Add local repository**, and pick this folder.
2. It says the folder is not a repository yet. Choose **create a repository**, then **Create repository**.
3. Choose **Publish repository**. Keep the name `pblc-rp-website` and keep it private.

**In the browser**

1. Make a new private repository called `pblc-rp-website` on github.com.
2. Choose **uploading an existing file**. GitHub takes 100 files at a time, so do this twice: first drag in everything except the `public` folder and commit, then drag in the `public` folder and commit.

`package.json` and `src` must be at the top level of the repository, not inside another folder.

## 2. Connect Cloudflare

1. In the Cloudflare dashboard, open **Workers & Pages**, choose **Create application**, then **GitHub**, and pick this repository.
2. Use these settings, then choose **Save and Deploy**:

| Setting | Value |
| --- | --- |
| Project name | `pblc-rp-website` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

The website opens at an address ending in `workers.dev`. You can add your own domain in the project's settings.

If you use another project name, change `name` in `wrangler.jsonc` to match it.

## 3. Set the website address

In the admin panel, open **Logo and links** and enter the address under **Website address**. Google, link previews and the admin panel's links to the website use it.

## On your own computer

Needs Node.js 22.22 or newer. Run `npm install`, then `npm run dev`. `npm run build` followed by `npm run check` tests every link and picture.
