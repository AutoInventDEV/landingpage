# AutoInvent Landing Page

AI-Powered Patent Protection landing page with waitlist signup functionality.

## Setup

1. Clone this repository
2. Serve the files using a local web server:
   ```bash
   python3 -m http.server 8001
   ```
3. Open `http://localhost:8001/index.html` in your browser

## Features

- Responsive landing page design
- Email waitlist signup with Viral Loops integration
- Email validation
- Referral system for viral growth
- 20+ educational articles about patent filing
- Legal pages (disclaimer, privacy policy, terms of service)
- Clean folder structure for easy maintenance

## Project Structure

```
/
├── index.html              # Main landing page
├── for-entrepreneurs.html  # Entrepreneurs page
├── learn.html             # Learning resources page
├── assets/                # Images, icons, and static assets
├── css/                   # Stylesheets
│   └── styles.css
├── js/                    # JavaScript files
│   ├── article.js         # Article page logic
│   ├── learn.js           # Learning page article data
│   └── viral-loops-config.js  # Waitlist integration
├── articles/              # 20 educational articles
└── legal/                 # Legal pages (disclaimer, privacy, terms)
```

## Waitlist Integration

This project uses [Viral Loops](https://viral-loops.com/) for waitlist management and referral tracking. The integration is configured in `js/viral-loops-config.js`.
