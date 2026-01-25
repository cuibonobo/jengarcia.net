# Deployment Guide

## GitHub Pages Setup

### 1. Enable GitHub Pages in Repository Settings

1. Go to your GitHub repository
2. Click **Settings** → **Pages**
3. Under **Build and deployment**:
   - **Source**: Select "GitHub Actions"
4. Click **Save**

The site will automatically deploy when you push to the `main` branch.

### 2. Verify Deployment

After pushing your code:
1. Go to the **Actions** tab in your repository
2. You should see the "Deploy to GitHub Pages" workflow running
3. Once complete, your site will be live at the URL shown in the workflow

## DNS Configuration for jengarcia.net

To point your custom domain to GitHub Pages, configure your DNS provider with these settings:

### Option A: Apex Domain (jengarcia.net)

Add the following **A records** for `@` (or your apex domain):

```
Type: A
Name: @
Value: 185.199.108.153

Type: A
Name: @
Value: 185.199.109.153

Type: A
Name: @
Value: 185.199.110.153

Type: A
Name: @
Value: 185.199.111.153
```

### Option B: www Subdomain (recommended to add alongside apex)

Add a **CNAME record** for www:

```
Type: CNAME
Name: www
Value: jengarcia.net
```

### Complete Setup (Recommended)

Add both the apex domain A records AND the www CNAME. This ensures both `jengarcia.net` and `www.jengarcia.net` work.

**Note**: Each repository with a custom domain has its own `CNAME` file pointing to its specific domain. The DNS for each domain points to GitHub's servers, and GitHub routes requests based on the `CNAME` file in each repo.

### DNS Propagation

- DNS changes can take 24-48 hours to fully propagate
- You can check status at: https://www.whatsmydns.net/
- Test with: `dig jengarcia.net` or `nslookup jengarcia.net`

## GitHub Pages Custom Domain Configuration

After DNS is configured:

1. Go to **Settings** → **Pages** in your GitHub repository
2. Under **Custom domain**, enter: `jengarcia.net`
3. Click **Save**
4. Wait for DNS check to complete (may take a few minutes)
5. Once verified, check **Enforce HTTPS** (recommended)

The `CNAME` file in the repository root tells GitHub Pages to use your custom domain.

## Troubleshooting

### Site not loading after deployment
- Check the Actions tab for any build errors
- Verify the workflow completed successfully
- Check DNS propagation status

### Custom domain not working
- Verify DNS records are correct
- Wait for DNS propagation (up to 48 hours)
- Check that CNAME file exists in repository
- Ensure custom domain is set in GitHub Pages settings

### HTTPS certificate error
- GitHub automatically provisions SSL certificates
- Can take a few minutes after DNS verification
- Ensure "Enforce HTTPS" is enabled

## Deployment Workflow

The GitHub Actions workflow (`.github/workflows/deploy.yml`) automatically:
1. Checks out the code
2. Sets up Node.js 22
3. Installs dependencies with `npm ci`
4. Builds the site with `npm run build`
5. Deploys the `_site` folder to GitHub Pages

Every push to `main` triggers a new deployment.
