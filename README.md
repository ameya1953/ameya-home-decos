# Ameya Home Decos

A responsive, static website for Ameya Home Decos, a home interiors and renovation business serving Navi Mumbai. Built with plain HTML, CSS, and vanilla JavaScript; there is no build step.

## Pages and features

- `index.html` — home, featured services, project gallery with lightbox, company introduction, testimonial, map and contact links.
- `about.html` — company story and service area.
- `interiordesign.html` — interior design projects.
- `carpentry.html` — custom furniture and cabinetry projects with testimonials.
- `interiorsolution.html` — renovation, bathroom, kitchen, leakage and electrical project descriptions.
- `contact.html` — Web3Forms enquiry form, WhatsApp chat link and Navi Mumbai map.
- Responsive navigation, keyboard focus states, skip link, reduced-motion support, image alt text and page metadata.

## Run locally

Open `index.html` in a browser. For a local web server, open PowerShell in this folder and run:

```powershell
py -m http.server 8000
```

Then visit <http://localhost:8000>. Stop the server with Ctrl+C.

## Publish on GitHub Pages

1. Sign in to GitHub and create a new repository. For a project site, choose a repository name such as `ameya-home-decos`. Do not initialize with a README if you already have this project folder.
2. Open PowerShell in this project folder. If it is not already a Git repository, run:

   ```powershell
   git init
   git add .
   git commit -m "Prepare Ameya Home Decos website"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPOSITORY.git
   git push -u origin main
   ```

   Replace `USERNAME` and `REPOSITORY` with your GitHub account and repository. If `git remote add origin` says the remote already exists, use `git remote set-url origin https://github.com/USERNAME/REPOSITORY.git` instead.
3. In GitHub, open the repository, then **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/(root)`, then click **Save**.
5. Wait for the Pages deployment to finish. The project site URL is usually `https://USERNAME.github.io/REPOSITORY/`.
6. After future changes, publish them with `git add .`, `git commit -m "Describe your changes"`, and `git push`.

All site pages and local assets use relative paths, so the project works from a repository subpath. Google Fonts, Google Maps and Web3Forms require internet access.

## Optional custom domain

Buy or use a domain from a registrar. In **Settings → Pages → Custom domain**, enter the domain and save. At the registrar, configure the DNS records GitHub Pages currently lists for your domain: typically A records for an apex/root domain, or a CNAME for a subdomain such as `www`. Follow GitHub's current DNS instructions, allow time for DNS to update, then enable **Enforce HTTPS** in Pages settings when available. A custom domain is optional; the default `github.io` URL works without it.

## Contact form and business links

The form currently posts to Web3Forms using the access key present in the original site. The existing key has been confirmed working. Rotate it in Web3Forms if you believe it has been exposed. If you prefer another form provider, replace the form endpoint and provider-specific hidden fields with the values from that service. WhatsApp currently opens a prefilled generic chat link because no business phone number was supplied. Replace `https://wa.me/?text=...` in `index.html`, `about.html`, and `contact.html` with `https://wa.me/COUNTRYCODEPHONENUMBER?text=...` (digits only). Add social profile links once the official URLs are available.

## Image optimization

Keep original files backed up. Before uploading, resize photos to the maximum display size needed (about 1600–2000 px on the long edge for large portfolio images), export photographs as WebP or optimized JPEG, and use PNG only where transparency is needed. Aim for roughly 200–400 KB per large image where quality allows. Preserve aspect ratio and check visual quality after compression. This project currently retains the supplied images as-is; its two MP4 videos are not embedded in the new pages.

## Notes

Existing project descriptions and client testimonials were retained. The testimonials are published as supplied, so verify their wording and permission before deployment. The map is centered on Navi Mumbai because no street address was provided. Add real social profile links and the business WhatsApp number when available.
