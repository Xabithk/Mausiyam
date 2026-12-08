# Mausiyam: deploy on Vercel (free)

1. Put these files in a new GitHub repository (index.html, package.json, api/, README.md).
2. Go to vercel.com, choose Add New > Project, import the repo, name the project "mausiyam", and click Deploy.
   Your site will be at https://mausiyam.vercel.app if that name is free.
3. In the Vercel project open the Storage tab, create a Blob store (public) and connect it to the project.
   This adds the BLOB_READ_WRITE_TOKEN variable. Then redeploy once.
4. Share the link with your guests. Anyone with the link can view, upload, download and delete files.
