const articles = [
  {
    title: 'Can You File a Patent Without a Lawyer?',
    summary: 'Yes, here is how to do it quickly and safely.',
    category: 'Process',
    type: 'Beginner',
    readTime: '8 min read',
    keywords: ['provisional', 'lawyer', 'filing', 'process'],
    link: 'articles/can-you-file-patent-without-lawyer.html',
    image: 'assets/Article 1 Image.png'
  },
  {
    title: 'What Is a Provisional Patent? A Beginner\'s Guide to Protecting Your Idea',
    summary: 'A quick primer on PPAs, timelines, and why they matter.',
    category: 'Process',
    type: 'Beginner',
    readTime: '7 min read',
    keywords: ['provisional', 'patent pending', 'ppa', 'beginner', 'timeline'],
    link: 'articles/what-is-provisional-patent.html',
    image: 'assets/Article 2 Image.png'
  },
  {
    title: 'How to Turn Your Idea Into a Patent Sketch (Without Being an Artist)',
    summary: 'Simple ways to create clear drawings, with or without AI.',
    category: 'Process',
    type: 'Beginner',
    readTime: '7 min read',
    keywords: ['drawings', 'sketch', 'ai', 'provisional', 'uspto', 'design'],
    link: 'articles/how-to-turn-idea-into-patent-sketch.html',
    image: 'assets/Article 3 Image.png'
  },
  {
    title: 'From Napkin Sketch to Provisional Patent: A 7-Day Action Plan',
    summary: 'A day-by-day plan to reach Patent Pending in one week.',
    category: 'Process',
    type: 'Beginner',
    readTime: '8 min read',
    keywords: ['plan', 'seven day', 'provisional', 'steps', 'patent pending'],
    link: 'articles/napkin-sketch-to-provisional-patent-7-day-plan.html',
    image: 'assets/Article 5 Image.png'
  },
  {
    title: 'Can I File a Patent on AI, Software, or Digital Products?',
    summary: 'What makes software patentable and how to frame it.',
    category: 'Strategy',
    type: 'Intermediate',
    readTime: '8 min read',
    keywords: ['ai', 'software', 'saas', 'algorithm', 'patent', 'uspto'],
    link: 'articles/can-i-file-patent-on-ai-software-digital-products.html',
    image: 'assets/Article 6 Image.png'
  },
  {
    title: 'Do You Really Need a Patent for Your Startup?',
    summary: 'When patents matter most and when they might not.',
    category: 'Strategy',
    type: 'Beginner',
    readTime: '8 min read',
    keywords: ['startup', 'patent', 'ip', 'strategy', 'provisional'],
    link: 'articles/do-you-need-patent-for-startup.html',
    image: 'assets/Article 9 Image.png'
  },
  {
    title: 'Do I Own My Idea If I Haven\'t Filed a Patent Yet?',
    summary: 'What you own before filing and how IP actually works.',
    category: 'Strategy',
    type: 'Beginner',
    readTime: '8 min read',
    keywords: ['idea', 'ownership', 'patent', 'trade secret', 'copyright'],
    link: 'articles/do-i-own-my-idea-without-patent.html',
    image: 'assets/Article 11 Image.png'
  },
  {
    title: 'How Filing a Provisional Patent Can Help You Pitch Investors',
    summary: 'Use Patent Pending to strengthen your pitch and de-risk IP.',
    category: 'Funding',
    type: 'Beginner',
    readTime: '7 min read',
    keywords: ['investors', 'pitch', 'patent pending', 'provisional', 'moat'],
    link: 'articles/how-provisional-patent-helps-pitch-investors.html',
    image: 'assets/Article 14 Image.png'
  },
  {
    title: 'USPTO Filing Process Step-by-Step (Provisional Patent)',
    summary: 'A startup-friendly walkthrough of filing in Patent Center.',
    category: 'Process',
    type: 'Beginner',
    readTime: '9 min read',
    keywords: ['uspto', 'patent center', 'provisional', 'filing', 'steps'],
    link: 'articles/uspto-filing-process-step-by-step.html',
    image: 'assets/Article 18 Image.png'
  },
  {
    title: 'What Happens After You File a Provisional Patent?',
    summary: 'Your 12-month plan from validation to a utility filing.',
    category: 'Strategy',
    type: 'Beginner',
    readTime: '9 min read',
    keywords: ['provisional', 'patent pending', 'timeline', 'non-provisional', 'utility', 'deadline', 'planning'],
    link: 'articles/what-happens-after-filing-provisional-patent.html',
    image: 'assets/Article 10 Image.png'
  },
  {
    title: '5 Mistakes First-Time Founders Make When Filing Provisional Patents',
    summary: 'Avoid the PPA pitfalls that can weaken your protection.',
    category: 'Process',
    type: 'Beginner',
    readTime: '9 min read',
    keywords: ['provisional', 'mistakes', 'founder', 'disclosure', 'deadline', 'detail', 'patent pending'],
    link: 'articles/5-mistakes-first-time-founders-provisional-patents.html',
    image: 'assets/Article 12 Image.png'
  },
  {
    title: 'The Lean Founder\'s Guide to Protecting Your Idea for Under $100',
    summary: 'A lean, founder-friendly path to Patent Pending.',
    category: 'Strategy',
    type: 'Beginner',
    readTime: '8 min read',
    keywords: ['lean', 'budget', 'provisional', 'micro entity', 'patent pending', 'cost'],
    link: 'articles/lean-founders-guide-protect-idea-under-100.html',
    image: 'assets/Article 15 Image.png'
  },
  {
    title: 'Top 10 Patent Filing Tips for Inventors',
    summary: 'Ten practical tips plus quick bonus advice for stronger filings.',
    category: 'Process',
    type: 'Intermediate',
    readTime: '10 min read',
    keywords: ['tips', 'patent filing', 'prior art', 'drawings', 'embodiments', 'trade secret', 'public disclosure', 'budget', 'strategy', 'uspto'],
    link: 'articles/top-10-patent-filing-tips-inventors.html',
    image: 'assets/Article 17 Image.png'
  },
  {
    title: 'How to Write an Effective Patent Specification',
    summary: 'A clear structure for specs that support strong claims.',
    category: 'Process',
    type: 'Intermediate',
    readTime: '10 min read',
    keywords: ['specification', 'claims', 'enablement', 'drawings', 'embodiments', 'patent writing', 'uspto'],
    link: 'articles/how-to-write-effective-patent-specification.html',
    image: 'assets/Article 20 Image.png'
  },
  {
    title: 'How to Use a Provisional Patent to Validate and Launch Your Product',
    summary: 'Use a PPA to build, test, and launch with less risk.',
    category: 'Strategy',
    type: 'Beginner',
    readTime: '9 min read',
    keywords: ['provisional', 'validate', 'launch', 'mvp', 'beta', 'patent pending', 'timeline', 'product'],
    link: 'articles/how-to-use-provisional-patent-validate-launch-product.html',
    image: 'assets/Article 13 Image.png'
  },
  {
    title: 'Micro Entity Status and Cost Savings',
    summary: 'How to qualify for the lowest USPTO fees and cut costs.',
    category: 'Process',
    type: 'Beginner',
    readTime: '8 min read',
    keywords: ['micro entity', 'fees', 'uspto', 'small entity', 'cost savings', 'certification'],
    link: 'articles/micro-entity-status-cost-savings.html',
    image: 'assets/Article 16 Image.png'
  },
  {
    title: 'Patent Timeline and Key Deadlines: What to Expect (and Not Miss)',
    summary: 'A founder-friendly map of deadlines from provisional to issuance.',
    category: 'Process',
    type: 'Intermediate',
    readTime: '10 min read',
    keywords: ['timeline', 'deadlines', 'provisional', 'non-provisional', 'office action', 'pct', 'foreign filing', 'maintenance'],
    link: 'articles/patent-timeline-key-deadlines.html',
    image: 'assets/Article 19 Image.png'
  },
  {
    title: 'Provisional vs. Utility Patents: What\'s the Difference and Which Do You Need?',
    summary: 'Compare the two filings and choose the right first move.',
    category: 'Strategy',
    type: 'Beginner',
    readTime: '9 min read',
    keywords: ['provisional', 'utility', 'non-provisional', 'comparison', 'strategy'],
    link: 'articles/provisional-vs-utility-patents.html',
    image: 'assets/Article 4 Image.png'
  },
  {
    title: 'How to Find Abandoned Patents You Can Improve and Refile',
    summary: 'Mine expired ideas and patent modern improvements.',
    category: 'Strategy',
    type: 'Intermediate',
    readTime: '9 min read',
    keywords: ['abandoned', 'expired', 'patent', 'improvement', 'prior art', 'uspto'],
    link: 'articles/how-to-find-abandoned-patents-improve-refile.html',
    image: 'assets/Article 7 Image.png'
  },
  {
    title: 'Can Students File Patents? Yes -- And Here\'s Why You Should',
    summary: 'A student-focused guide to owning, filing, and protecting class projects.',
    category: 'Process',
    type: 'Beginner',
    readTime: '8 min read',
    keywords: ['students', 'student', 'university', 'micro entity', 'provisional', 'patent pending', 'ip policy', 'class project'],
    link: 'articles/can-students-file-patents.html',
    image: 'assets/Article 8 Image.png'
  }
];

// Pagination settings
const ARTICLES_PER_PAGE = 6;
let currentPage = 1;

const articleGrid = document.querySelector('#article-grid');
const searchInput = document.querySelector('#article-search');
const categoryFilter = document.querySelector('#category-filter');
const typeFilter = document.querySelector('#type-filter');
const articleCount = document.querySelector('#article-count');
const articleTotal = document.querySelector('#article-total');
const paginationContainer = document.querySelector('.learn-pagination');

const matchesQuery = (article, query) => {
  if (!query) {
    return true;
  }
  const normalizedQuery = query.toLowerCase();
  const titleMatch = article.title.toLowerCase().includes(normalizedQuery);
  const summaryMatch = article.summary.toLowerCase().includes(normalizedQuery);
  const keywordMatch = article.keywords.some(keyword => keyword.toLowerCase().includes(normalizedQuery));
  return titleMatch || summaryMatch || keywordMatch;
};

const renderArticles = (list, page = 1) => {
  if (!articleGrid) {
    return;
  }

  if (!list.length) {
    articleGrid.innerHTML = '<div class="article-empty">No articles match your search yet.</div>';
    return;
  }

  // Calculate pagination
  const totalPages = Math.ceil(list.length / ARTICLES_PER_PAGE);
  const startIndex = (page - 1) * ARTICLES_PER_PAGE;
  const endIndex = startIndex + ARTICLES_PER_PAGE;
  const paginatedList = list.slice(startIndex, endIndex);

  articleGrid.innerHTML = paginatedList
    .map(article => {
      const imageMarkup = article.image
        ? `<img src="${article.image}" alt="${article.title}" loading="lazy">`
        : '';

      const cardContent = `
        <div class="article-card__thumb">${imageMarkup}</div>
        <div class="article-card__body">
          <div class="article-card__tags">
            <span class="article-card__tag article-card__tag--primary">${article.category}</span>
            <span class="article-card__tag article-card__tag--secondary">${article.type}</span>
          </div>
          <h3 class="article-card__title">${article.title}</h3>
          <p class="article-card__summary">${article.summary}</p>
          <div class="article-card__meta">
            <span class="article-card__time">${article.readTime}</span>
            <span class="article-card__cta">Read<span aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 8h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M9 4l3 4-3 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span>
          </div>
        </div>
      `;

      if (article.link) {
        return `<a href="${article.link}" class="article-card article-card--clickable">${cardContent}</a>`;
      }
      return `<article class="article-card">${cardContent}</article>`;
    })
    .join('');

  // Update pagination UI
  renderPagination(totalPages, page);
};

const renderPagination = (totalPages, currentPage) => {
  if (!paginationContainer) return;

  if (totalPages <= 1) {
    paginationContainer.style.display = 'none';
    return;
  }

  paginationContainer.style.display = 'flex';

  let dotsHtml = '';
  for (let i = 1; i <= totalPages; i++) {
    dotsHtml += `<span class="pagination-dot${i === currentPage ? ' active' : ''}" data-page="${i}"></span>`;
  }

  paginationContainer.innerHTML = `
    <button class="pagination-prev${currentPage === 1 ? ' disabled' : ''}" ${currentPage === 1 ? 'disabled' : ''} aria-label="Previous page">
      <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 8H4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M7 12l-3-4 3-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
    <div class="pagination-track">${dotsHtml}</div>
    <button class="pagination-next${currentPage === totalPages ? ' disabled' : ''}" ${currentPage === totalPages ? 'disabled' : ''} aria-label="Next page">
      <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 8h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M9 4l3 4-3 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
  `;

  // Add event listeners
  const prevBtn = paginationContainer.querySelector('.pagination-prev');
  const nextBtn = paginationContainer.querySelector('.pagination-next');
  const dots = paginationContainer.querySelectorAll('.pagination-dot');

  prevBtn?.addEventListener('click', () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  });

  nextBtn?.addEventListener('click', () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const page = parseInt(dot.dataset.page, 10);
      goToPage(page);
    });
  });
};

const goToPage = (page) => {
  currentPage = page;
  updateResults();
  // Scroll to top of articles section
  const articlesSection = document.querySelector('.learn-articles');
  if (articlesSection) {
    articlesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

const getFilteredArticles = () => {
  const query = searchInput ? searchInput.value.trim() : '';
  const categoryValue = categoryFilter ? categoryFilter.value : 'all';
  const typeValue = typeFilter ? typeFilter.value : 'all';

  return articles.filter(article => {
    const matchesCategory = categoryValue === 'all' || article.category === categoryValue;
    const matchesType = typeValue === 'all' || article.type === typeValue;
    return matchesQuery(article, query) && matchesCategory && matchesType;
  });
};

const updateResults = () => {
  if (!articleGrid) {
    return;
  }

  const filtered = getFilteredArticles();

  if (articleCount) {
    const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;
    const endIndex = Math.min(startIndex + ARTICLES_PER_PAGE, filtered.length);
    articleCount.textContent = filtered.length > 0 ? `${startIndex + 1}-${endIndex}` : '0';
  }
  if (articleTotal) {
    articleTotal.textContent = filtered.length;
  }

  renderArticles(filtered, currentPage);
};

const resetPagination = () => {
  currentPage = 1;
  updateResults();
};

if (articleGrid) {
  updateResults();

  if (searchInput) {
    searchInput.addEventListener('input', resetPagination);
  }
  if (categoryFilter) {
    categoryFilter.addEventListener('change', resetPagination);
  }
  if (typeFilter) {
    typeFilter.addEventListener('change', resetPagination);
  }
}

// Scroll to articles section when "Get Expert Insights" button is clicked
const scrollToArticlesBtn = document.getElementById('scroll-to-articles');
if (scrollToArticlesBtn) {
  scrollToArticlesBtn.addEventListener('click', () => {
    const articlesSection = document.querySelector('.learn-search');
    if (articlesSection) {
      articlesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}
