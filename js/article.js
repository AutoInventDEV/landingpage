// Article data for related and more articles sections
const allArticles = [
  {
    id: 1,
    title: 'Can You File a Patent Without a Lawyer?',
    summary: 'Yes, here is how to do it quickly and safely.',
    category: 'Process',
    type: 'Beginner',
    readTime: '8 min read',
    link: '/articles/can-you-file-patent-without-lawyer',
    image: '../assets/Article 1 Image.png'
  },
  {
    id: 2,
    title: 'What Is a Provisional Patent? A Beginner\'s Guide',
    summary: 'A quick primer on PPAs, timelines, and why they matter.',
    category: 'Process',
    type: 'Beginner',
    readTime: '7 min read',
    link: '/articles/what-is-provisional-patent',
    image: '../assets/Article 2 Image.png'
  },
  {
    id: 3,
    title: 'How to Turn Your Idea Into a Patent Sketch',
    summary: 'Simple ways to create clear drawings, with or without AI.',
    category: 'Process',
    type: 'Beginner',
    readTime: '7 min read',
    link: '/articles/how-to-turn-idea-into-patent-sketch',
    image: '../assets/Article 3 Image.png'
  },
  {
    id: 4,
    title: 'Provisional vs. Utility Patents: What\'s the Difference?',
    summary: 'Compare the two filings and choose the right first move.',
    category: 'Strategy',
    type: 'Beginner',
    readTime: '9 min read',
    link: '/articles/provisional-vs-utility-patents',
    image: '../assets/Article 4 Image.png'
  },
  {
    id: 5,
    title: 'From Napkin Sketch to Provisional Patent: A 7-Day Plan',
    summary: 'A day-by-day plan to reach Patent Pending in one week.',
    category: 'Process',
    type: 'Beginner',
    readTime: '8 min read',
    link: '/articles/napkin-sketch-to-provisional-patent-7-day-plan',
    image: '../assets/Article 5 Image.png'
  },
  {
    id: 6,
    title: 'Can I File a Patent on AI, Software, or Digital Products?',
    summary: 'What makes software patentable and how to frame it.',
    category: 'Strategy',
    type: 'Intermediate',
    readTime: '8 min read',
    link: '/articles/can-i-file-patent-on-ai-software-digital-products',
    image: '../assets/Article 6 Image.png'
  },
  {
    id: 7,
    title: 'How to Find Abandoned Patents You Can Improve',
    summary: 'Mine expired ideas and patent modern improvements.',
    category: 'Strategy',
    type: 'Intermediate',
    readTime: '9 min read',
    link: '/articles/how-to-find-abandoned-patents-improve-refile',
    image: '../assets/Article 7 Image.png'
  },
  {
    id: 8,
    title: 'Can Students File Patents? Yes -- Here\'s Why',
    summary: 'A student-focused guide to filing and protecting class projects.',
    category: 'Process',
    type: 'Beginner',
    readTime: '8 min read',
    link: '/articles/can-students-file-patents',
    image: '../assets/Article 8 Image.png'
  },
  {
    id: 9,
    title: 'Do You Really Need a Patent for Your Startup?',
    summary: 'When patents matter most and when they might not.',
    category: 'Strategy',
    type: 'Beginner',
    readTime: '8 min read',
    link: '/articles/do-you-need-patent-for-startup',
    image: '../assets/Article 9 Image.png'
  },
  {
    id: 10,
    title: 'What Happens After You File a Provisional Patent?',
    summary: 'Your 12-month plan from validation to a utility filing.',
    category: 'Strategy',
    type: 'Beginner',
    readTime: '9 min read',
    link: '/articles/what-happens-after-filing-provisional-patent',
    image: '../assets/Article 10 Image.png'
  },
  {
    id: 11,
    title: 'Do I Own My Idea If I Haven\'t Filed a Patent Yet?',
    summary: 'What you own before filing and how IP actually works.',
    category: 'Strategy',
    type: 'Beginner',
    readTime: '8 min read',
    link: '/articles/do-i-own-my-idea-without-patent',
    image: '../assets/Article 11 Image.png'
  },
  {
    id: 12,
    title: '5 Mistakes First-Time Founders Make Filing Patents',
    summary: 'Avoid the PPA pitfalls that can weaken your protection.',
    category: 'Process',
    type: 'Beginner',
    readTime: '9 min read',
    link: '/articles/5-mistakes-first-time-founders-provisional-patents',
    image: '../assets/Article 12 Image.png'
  },
  {
    id: 13,
    title: 'How to Use a Provisional Patent to Launch Your Product',
    summary: 'Use a PPA to build, test, and launch with less risk.',
    category: 'Strategy',
    type: 'Beginner',
    readTime: '9 min read',
    link: '/articles/how-to-use-provisional-patent-validate-launch-product',
    image: '../assets/Article 13 Image.png'
  },
  {
    id: 14,
    title: 'How Filing a Provisional Patent Helps You Pitch Investors',
    summary: 'Use Patent Pending to strengthen your pitch and de-risk IP.',
    category: 'Funding',
    type: 'Beginner',
    readTime: '7 min read',
    link: '/articles/how-provisional-patent-helps-pitch-investors',
    image: '../assets/Article 14 Image.png'
  },
  {
    id: 15,
    title: 'The Lean Founder\'s Guide to Protecting Your Idea',
    summary: 'A lean, founder-friendly path to Patent Pending.',
    category: 'Strategy',
    type: 'Beginner',
    readTime: '8 min read',
    link: '/articles/lean-founders-guide-protect-idea-under-100',
    image: '../assets/Article 15 Image.png'
  },
  {
    id: 16,
    title: 'Micro Entity Status and Cost Savings',
    summary: 'How to qualify for the lowest USPTO fees and cut costs.',
    category: 'Process',
    type: 'Beginner',
    readTime: '8 min read',
    link: '/articles/micro-entity-status-cost-savings',
    image: '../assets/Article 16 Image.png'
  },
  {
    id: 17,
    title: 'Top 10 Patent Filing Tips for Inventors',
    summary: 'Ten practical tips plus quick bonus advice for stronger filings.',
    category: 'Process',
    type: 'Intermediate',
    readTime: '10 min read',
    link: '/articles/top-10-patent-filing-tips-inventors',
    image: '../assets/Article 17 Image.png'
  },
  {
    id: 18,
    title: 'USPTO Filing Process Step-by-Step',
    summary: 'A startup-friendly walkthrough of filing in Patent Center.',
    category: 'Process',
    type: 'Beginner',
    readTime: '9 min read',
    link: '/articles/uspto-filing-process-step-by-step',
    image: '../assets/Article 18 Image.png'
  },
  {
    id: 19,
    title: 'Patent Timeline and Key Deadlines',
    summary: 'A founder-friendly map of deadlines from provisional to issuance.',
    category: 'Process',
    type: 'Intermediate',
    readTime: '10 min read',
    link: '/articles/patent-timeline-key-deadlines',
    image: '../assets/Article 19 Image.png'
  },
  {
    id: 20,
    title: 'How to Write an Effective Patent Specification',
    summary: 'A clear structure for specs that support strong claims.',
    category: 'Process',
    type: 'Intermediate',
    readTime: '10 min read',
    link: '/articles/how-to-write-effective-patent-specification',
    image: '../assets/Article 20 Image.png'
  }
];

// Map the clean URL slug back to the article entry for related resources.
const getCurrentArticleId = () => {
  const slug = window.location.pathname.replace(/\/$/, '').split('/').pop()?.replace(/\.html$/, '');
  const currentArticle = allArticles.find(article => article.link.split('/').pop() === slug);
  return currentArticle?.id ?? 1;
};

// Get related articles (different from current, same category preferred)
const getRelatedArticles = (currentId, count = 3) => {
  const currentArticle = allArticles.find(a => a.id === currentId);
  const others = allArticles.filter(a => a.id !== currentId);

  // Prefer same category
  const sameCategory = others.filter(a => a.category === currentArticle?.category);
  const differentCategory = others.filter(a => a.category !== currentArticle?.category);

  // Shuffle and combine
  const shuffled = [...sameCategory.sort(() => Math.random() - 0.5), ...differentCategory.sort(() => Math.random() - 0.5)];
  return shuffled.slice(0, count);
};

// Get more articles (different from current and related)
const getMoreArticles = (currentId, relatedIds, count = 3) => {
  const excludeIds = [currentId, ...relatedIds];
  const others = allArticles.filter(a => !excludeIds.includes(a.id));
  const shuffled = others.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

// Render related articles in sidebar
const renderRelatedArticles = () => {
  const sidebar = document.querySelector('.article-sidebar');
  if (!sidebar) return;

  const currentId = getCurrentArticleId();
  const related = getRelatedArticles(currentId, 3);

  let html = `
    <div class="related-header">
      <h2>Related Resources</h2>
      <button class="related-info-btn" aria-label="About related resources" type="button">
        <span class="related-icon">i</span>
        <div class="related-tooltip">
          <p><strong>Related Resources</strong></p>
          <p>Articles selected based on similar topics and categories to help you learn more about patent filing and IP strategy.</p>
        </div>
      </button>
    </div>
  `;

  related.forEach((article, index) => {
    const compactClass = index > 0 ? ' related-card--compact' : '';
    const categoryClass = `article-tag--${article.category.toLowerCase()}`;
    const typeClass = `article-tag--${article.type.toLowerCase()}`;
    html += `
      <a href="${article.link}" class="related-card${compactClass}">
        <div class="related-card__image">
          <img src="${article.image}" alt="${article.title}" loading="lazy">
        </div>
        <div class="related-card__body">
          <div class="article-meta">
            <span class="article-tag ${categoryClass}">${article.category}</span>
            <span class="article-tag ${typeClass}">${article.type}</span>
          </div>
          <h3>${article.title}</h3>
        </div>
      </a>
    `;
  });

  sidebar.innerHTML = html;
};

// Render more articles section
const renderMoreArticles = () => {
  const moreSection = document.querySelector('.article-more .article-grid');
  if (!moreSection) return;

  const currentId = getCurrentArticleId();
  const related = getRelatedArticles(currentId, 3);
  const relatedIds = related.map(a => a.id);
  const more = getMoreArticles(currentId, relatedIds, 3);

  let html = '';

  more.forEach(article => {
    html += `
      <a href="${article.link}" class="article-card article-card--compact article-card--clickable">
        <div class="article-card__thumb">
          <img src="${article.image}" alt="${article.title}" loading="lazy">
        </div>
        <div class="article-card__body">
          <div class="article-card__tags">
            <span class="article-card__tag article-card__tag--primary">${article.category}</span>
            <span class="article-card__tag article-card__tag--secondary">${article.type}</span>
          </div>
          <h3 class="article-card__title">${article.title}</h3>
          <p class="article-card__summary">${article.summary}</p>
          <div class="article-card__meta">
            <span class="article-card__time">${article.readTime}</span>
            <span class="article-card__cta">Read
              <span aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 8h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                  <path d="M9 4l3 4-3 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
            </span>
          </div>
        </div>
      </a>
    `;
  });

  moreSection.innerHTML = html;

  // Update "See more" button to go to learn page
  const seeMoreBtn = document.querySelector('.article-more__cta');
  if (seeMoreBtn) {
    seeMoreBtn.addEventListener('click', () => {
      window.location.href = '/learn';
    });
  }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  renderRelatedArticles();
  renderMoreArticles();
});
