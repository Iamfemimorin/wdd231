CYBERSAFE – WDD 231 INDIVIDUAL WEBSITE PROJECT

Main pages:
- index.html: CyberSafe home page
- threats.html: 15 cybersecurity topics loaded asynchronously from data/threats.json
- safety.html: saved safety checklist, trusted resources, and contact form
- form-action.html: displays submitted form values using URLSearchParams (extra action page)
- attributions.html: acknowledgements and source links

JavaScript:
- scripts/site.js is an ES module. It fetches the local JSON file with Fetch API and try/catch error handling.
- Topic cards are generated dynamically and support search, risk filtering, a native accessible dialog, and saved topics.
- The safety checklist persists in localStorage.
- scripts/form-action.js reads submitted form values from URLSearchParams.

Before submission:
1. Open the wdd231 folder in VS Code and run final/index.html with Live Server.
2. Test all three main pages at 320px, tablet, and desktop widths.
3. Run the W06 audit and Lighthouse mobile/desktop for all three pages; correct any issues reported.
4. Record your required 3–5 minute screen-and-face video. Demonstrate the JSON fetch, try/catch, generated data, and ES module code. Publish it publicly and replace the video note in the footer of all three main pages with the actual public URL.
5. Commit and push the wdd231 folder to your GitHub repository.

GitHub Pages URL:
https://YOUR-GITHUB-USERNAME.github.io/wdd231/final/
