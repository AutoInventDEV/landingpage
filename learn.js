const articles = [
  {
    title: 'Can You File a Patent Without a Lawyer?',
    summary: 'Yes, here is how to do it quickly and safely.',
    category: 'Process',
    type: 'Beginner',
    readTime: '8 min read',
    keywords: ['provisional', 'lawyer', 'filing', 'process'],
    link: 'learn-article.html'
  },
  {
    title: 'What Is a Provisional Patent? A Beginner\'s Guide to Protecting Your Idea',
    summary: 'A quick primer on PPAs, timelines, and why they matter.',
    category: 'Process',
    type: 'Beginner',
    readTime: '7 min read',
    keywords: ['provisional', 'patent pending', 'ppa', 'beginner', 'timeline'],
    link: 'learn-article-2.html'
  },
  {
    title: 'How to Turn Your Idea Into a Patent Sketch (Without Being an Artist)',
    summary: 'Simple ways to create clear drawings, with or without AI.',
    category: 'Process',
    type: 'Beginner',
    readTime: '7 min read',
    keywords: ['drawings', 'sketch', 'ai', 'provisional', 'uspto', 'design'],
    link: 'learn-article-3.html'
  },
  {
    title: 'From Napkin Sketch to Provisional Patent: A 7-Day Action Plan',
    summary: 'A day-by-day plan to reach Patent Pending in one week.',
    category: 'Process',
    type: 'Beginner',
    readTime: '8 min read',
    keywords: ['plan', 'seven day', 'provisional', 'steps', 'patent pending'],
    link: 'learn-article-5.html'
  },
  {
    title: 'Can I File a Patent on AI, Software, or Digital Products?',
    summary: 'What makes software patentable and how to frame it.',
    category: 'Process',
    type: 'Beginner',
    readTime: '8 min read',
    keywords: ['ai', 'software', 'saas', 'algorithm', 'patent', 'uspto'],
    link: 'learn-article-6.html'
  },
  {
    title: 'Do You Really Need a Patent for Your Startup?',
    summary: 'When patents matter most and when they might not.',
    category: 'Process',
    type: 'Beginner',
    readTime: '8 min read',
    keywords: ['startup', 'patent', 'ip', 'strategy', 'provisional'],
    link: 'learn-article-9.html'
  },
  {
    title: 'Do I Own My Idea If I Haven\'t Filed a Patent Yet?',
    summary: 'What you own before filing and how IP actually works.',
    category: 'Process',
    type: 'Beginner',
    readTime: '8 min read',
    keywords: ['idea', 'ownership', 'patent', 'trade secret', 'copyright'],
    link: 'learn-article-11.html'
  },
  {
    title: 'How Filing a Provisional Patent Can Help You Pitch Investors',
    summary: 'Use Patent Pending to strengthen your pitch and de-risk IP.',
    category: 'Process',
    type: 'Beginner',
    readTime: '7 min read',
    keywords: ['investors', 'pitch', 'patent pending', 'provisional', 'moat'],
    link: 'learn-article-14.html'
  },
  {
    title: 'USPTO Filing Process Step-by-Step (Provisional Patent)',
    summary: 'A startup-friendly walkthrough of filing in Patent Center.',
    category: 'Process',
    type: 'Beginner',
    readTime: '9 min read',
    keywords: ['uspto', 'patent center', 'provisional', 'filing', 'steps'],
    link: 'learn-article-18.html'
  },
  {
    title: 'What Happens After You File a Provisional Patent?',
    summary: 'Your 12-month plan from validation to a utility filing.',
    category: 'Process',
    type: 'Beginner',
    readTime: '9 min read',
    keywords: ['provisional', 'patent pending', 'timeline', 'non-provisional', 'utility', 'deadline', 'planning'],
    link: 'learn-article-10.html'
  },
  {
    title: '5 Mistakes First-Time Founders Make When Filing Provisional Patents',
    summary: 'Avoid the PPA pitfalls that can weaken your protection.',
    category: 'Process',
    type: 'Beginner',
    readTime: '9 min read',
    keywords: ['provisional', 'mistakes', 'founder', 'disclosure', 'deadline', 'detail', 'patent pending'],
    link: 'learn-article-12.html'
  },
  {
    title: 'The Lean Founder\'s Guide to Protecting Your Idea for Under $100',
    summary: 'A lean, founder-friendly path to Patent Pending.',
    category: 'Process',
    type: 'Beginner',
    readTime: '8 min read',
    keywords: ['lean', 'budget', 'provisional', 'micro entity', 'patent pending', 'cost'],
    link: 'learn-article-15.html'
  },
  {
    title: 'Top 10 Patent Filing Tips for Inventors',
    summary: 'Ten practical tips plus quick bonus advice for stronger filings.',
    category: 'Process',
    type: 'Beginner',
    readTime: '10 min read',
    keywords: ['tips', 'patent filing', 'prior art', 'drawings', 'embodiments', 'trade secret', 'public disclosure', 'budget', 'strategy', 'uspto'],
    link: 'learn-article-17.html'
  },
  {
    title: 'How to Write an Effective Patent Specification',
    summary: 'A clear structure for specs that support strong claims.',
    category: 'Process',
    type: 'Beginner',
    readTime: '10 min read',
    keywords: ['specification', 'claims', 'enablement', 'drawings', 'embodiments', 'patent writing', 'uspto'],
    link: 'learn-article-20.html'
  },
  {
    title: 'How to Use a Provisional Patent to Validate and Launch Your Product',
    summary: 'Use a PPA to build, test, and launch with less risk.',
    category: 'Process',
    type: 'Beginner',
    readTime: '9 min read',
    keywords: ['provisional', 'validate', 'launch', 'mvp', 'beta', 'patent pending', 'timeline', 'product'],
    link: 'learn-article-13.html'
  },
  {
    title: 'Micro Entity Status and Cost Savings',
    summary: 'How to qualify for the lowest USPTO fees and cut costs.',
    category: 'Process',
    type: 'Beginner',
    readTime: '8 min read',
    keywords: ['micro entity', 'fees', 'uspto', 'small entity', 'cost savings', 'certification'],
    link: 'learn-article-16.html'
  },
  {
    title: 'Patent Timeline and Key Deadlines: What to Expect (and Not Miss)',
    summary: 'A founder-friendly map of deadlines from provisional to issuance.',
    category: 'Process',
    type: 'Beginner',
    readTime: '10 min read',
    keywords: ['timeline', 'deadlines', 'provisional', 'non-provisional', 'office action', 'pct', 'foreign filing', 'maintenance'],
    link: 'learn-article-19.html'
  },
  {
    title: 'Provisional vs. Utility Patents: What\'s the Difference and Which Do You Need?',
    summary: 'Compare the two filings and choose the right first move.',
    category: 'Process',
    type: 'Beginner',
    readTime: '9 min read',
    keywords: ['provisional', 'utility', 'non-provisional', 'comparison', 'strategy'],
    link: 'learn-article-4.html'
  },
  {
    title: 'How to Find Abandoned Patents You Can Improve and Refile',
    summary: 'Mine expired ideas and patent modern improvements.',
    category: 'Process',
    type: 'Beginner',
    readTime: '9 min read',
    keywords: ['abandoned', 'expired', 'patent', 'improvement', 'prior art', 'uspto'],
    link: 'learn-article-7.html'
  },
  {
    title: 'Can Students File Patents? Yes -- And Here\'s Why You Should',
    summary: 'A student-focused guide to owning, filing, and protecting class projects.',
    category: 'Process',
    type: 'Beginner',
    readTime: '8 min read',
    keywords: ['students', 'student', 'university', 'micro entity', 'provisional', 'patent pending', 'ip policy', 'class project'],
    link: 'learn-article-8.html'
  },
  {
    title: 'The Provisional Patent Checklist',
    summary: 'Everything you need before submitting your application.',
    category: 'Process',
    type: 'Beginner',
    readTime: '6 min read',
    keywords: ['checklist', 'documentation', 'filing', 'process']
  },
  {
    title: 'Protecting Your MVP Before You Launch',
    summary: 'Simple steps to lock in early IP coverage.',
    category: 'Strategy',
    type: 'Beginner',
    readTime: '7 min read',
    keywords: ['mvp', 'launch', 'strategy', 'protection']
  },
  {
    title: 'Patent Strategy for Bootstrapped Founders',
    summary: 'Plan your filings around product milestones.',
    category: 'Strategy',
    type: 'Intermediate',
    readTime: '9 min read',
    keywords: ['bootstrapped', 'strategy', 'founder', 'timing']
  },
  {
    title: 'How Investors Evaluate Your IP',
    summary: 'What VCs look for in early patent coverage.',
    category: 'Funding',
    type: 'Intermediate',
    readTime: '5 min read',
    keywords: ['investors', 'funding', 'ip', 'due diligence']
  },
  {
    title: 'From Idea to Filing in 72 Hours',
    summary: 'A practical timeline for first-time inventors.',
    category: 'Process',
    type: 'Beginner',
    readTime: '10 min read',
    keywords: ['timeline', 'inventor', 'filing', 'process']
  },
  {
    title: 'Avoid These Common Provisional Patent Mistakes',
    summary: 'Small errors that can cost you protection later.',
    category: 'Process',
    type: 'Intermediate',
    readTime: '8 min read',
    keywords: ['mistakes', 'provisional', 'filing', 'tips']
  },
  {
    title: 'Turning IP into a Fundraising Advantage',
    summary: 'How to position your patent in investor decks.',
    category: 'Funding',
    type: 'Expert',
    readTime: '6 min read',
    keywords: ['fundraising', 'pitch', 'investors', 'advantage']
  },
  {
    title: 'When to Upgrade to a Non-Provisional Patent',
    summary: 'Know the right moment to go all in.',
    category: 'Strategy',
    type: 'Expert',
    readTime: '7 min read',
    keywords: ['non-provisional', 'upgrade', 'strategy', 'timeline']
  }
];

const articleGrid = document.querySelector('#article-grid');
const searchInput = document.querySelector('#article-search');
const categoryFilter = document.querySelector('#category-filter');
const typeFilter = document.querySelector('#type-filter');
const articleCount = document.querySelector('#article-count');
const articleTotal = document.querySelector('#article-total');

const matchesQuery = (article, query) => {
  if (!query) {
    return true;
  }
  const normalizedQuery = query.toLowerCase();
  const titleMatch = article.title.toLowerCase().includes(normalizedQuery);
  const keywordMatch = article.keywords.some(keyword => keyword.toLowerCase().includes(normalizedQuery));
  return titleMatch || keywordMatch;
};

const renderArticles = list => {
  if (!articleGrid) {
    return;
  }

  if (!list.length) {
    articleGrid.innerHTML = '<div class="article-empty">No articles match your search yet.</div>';
    return;
  }

  articleGrid.innerHTML = list
    .map(article => {
      const ctaMarkup = article.link
        ? `<a class="article-card__cta" href="${article.link}">Read<span aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 8h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M9 4l3 4-3 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a>`
        : `<button class="article-card__cta" type="button">Read<span aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 8h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M9 4l3 4-3 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>`;
      return `
        <article class="article-card">
          <div class="article-card__thumb"></div>
          <div class="article-card__body">
            <div class="article-card__tags">
              <span class="article-card__tag article-card__tag--primary">${article.category}</span>
              <span class="article-card__tag article-card__tag--secondary">${article.type}</span>
            </div>
            <h3 class="article-card__title">${article.title}</h3>
            <p class="article-card__summary">${article.summary}</p>
            <div class="article-card__meta">
              <span class="article-card__time">${article.readTime}</span>
              ${ctaMarkup}
            </div>
          </div>
        </article>
      `;
    })
    .join('');
};

const updateResults = () => {
  if (!articleGrid) {
    return;
  }

  const query = searchInput ? searchInput.value.trim() : '';
  const categoryValue = categoryFilter ? categoryFilter.value : 'all';
  const typeValue = typeFilter ? typeFilter.value : 'all';

  const filtered = articles.filter(article => {
    const matchesCategory = categoryValue === 'all' || article.category === categoryValue;
    const matchesType = typeValue === 'all' || article.type === typeValue;
    return matchesQuery(article, query) && matchesCategory && matchesType;
  });

  if (articleCount) {
    articleCount.textContent = filtered.length;
  }
  if (articleTotal) {
    articleTotal.textContent = articles.length;
  }

  renderArticles(filtered);
};

if (articleGrid) {
  updateResults();

  if (searchInput) {
    searchInput.addEventListener('input', updateResults);
  }
  if (categoryFilter) {
    categoryFilter.addEventListener('change', updateResults);
  }
  if (typeFilter) {
    typeFilter.addEventListener('change', updateResults);
  }
}
