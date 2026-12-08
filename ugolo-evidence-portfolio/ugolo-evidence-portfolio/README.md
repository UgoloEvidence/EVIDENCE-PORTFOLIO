# Ugolo Evidence — Portfolio Website

A responsive, single-page portfolio built with HTML, CSS and JavaScript.

## Project structure

```text
ugolo-evidence-portfolio/
├── index.html
├── README.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    ├── images/ugolo-evidence.webp
    └── videos/
```

## Run locally

1. Extract the ZIP file.
2. Open the extracted `ugolo-evidence-portfolio` folder in VS Code.
3. Open `index.html` in your browser, or use the VS Code Live Server extension.

## Add your recorded project videos permanently

The Videos section currently lets you select video files from your computer for a local preview. Those previews are not uploaded to GitHub or Vercel.

To make a recording visible to everyone:

1. Copy the video file (preferably MP4) into `assets/videos/`.
2. Open `index.html` and find the `video-grid` section.
3. Add a video card using this example, replacing the filename and title:

```html
<article class="video-card">
  <video controls preload="metadata">
    <source src="assets/videos/my-html-css-project.mp4" type="video/mp4">
    Your browser does not support video playback.
  </video>
  <h4>My HTML & CSS Project</h4>
</article>
```

4. Save, test locally, then commit and push the video and updated HTML to GitHub.

Large video files can make a Git repository and deployment slower. Consider compressing recordings before adding them.

## Update project links

- Math4Kids currently has no confirmed public URL in this package. Add its URL to the Math4Kids card when ready.
- The Map Finder is shown as in progress because a localhost address is not accessible to public visitors. Replace its status and add its deployed URL after publishing it.
- Kigo, PMA, Ventro and Talkora are labelled with the statuses supplied for this portfolio update.

## Deploy

This is a static website. Put the contents of this folder in the root of your existing GitHub repository, then commit and push to the `main` branch. If that repository is connected to Vercel, the push should trigger a new deployment.
