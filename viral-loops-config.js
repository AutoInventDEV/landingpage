// Viral Loops integration for AutoInvent waitlist
// Public Campaign ID (safe for client-side): jMODKMjKhWZwQr31uGiGiIqSYFE
// NOTE: Never expose your secret API key in client-side code!

const CAMPAIGN_ID = 'jMODKMjKhWZwQr31uGiGiIqSYFE';

// Wait for Viral Loops SDK to load
function waitForViralLoops() {
  return new Promise((resolve) => {
    if (window.ViralLoops && window.ViralLoops.getCampaign) {
      resolve();
      return;
    }

    // Poll for SDK availability
    const checkInterval = setInterval(() => {
      if (window.ViralLoops && window.ViralLoops.getCampaign) {
        clearInterval(checkInterval);
        resolve();
      }
    }, 100);

    // Timeout after 10 seconds
    setTimeout(() => {
      clearInterval(checkInterval);
      resolve();
    }, 10000);
  });
}

// Email validation (keep existing logic)
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Show inline message (keep existing UI pattern)
function showMessage(element, message, isSuccess) {
  const existingMessage = element.parentElement.querySelector('.form-message');
  if (existingMessage) {
    existingMessage.remove();
  }

  const messageDiv = document.createElement('div');
  messageDiv.className = 'form-message';
  messageDiv.textContent = message;
  messageDiv.style.cssText = `
    margin-top: 10px;
    padding: 12px;
    border-radius: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    text-align: center;
    background-color: ${isSuccess ? '#d4edda' : '#f8d7da'};
    color: ${isSuccess ? '#155724' : '#721c24'};
    border: 1px solid ${isSuccess ? '#c3e6cb' : '#f5c6cb'};
  `;

  element.parentElement.appendChild(messageDiv);

  setTimeout(() => {
    messageDiv.remove();
  }, 5000);
}

// Show referral modal with link and share options
function showReferralModal(referralData) {
  const modal = document.getElementById('referralModal');
  const referralLinkInput = document.getElementById('referral-link');

  // Construct referral URL
  // Use Viral Loops provided URL or construct with your domain
  const baseUrl = window.location.origin; // Gets current domain
  const referralUrl = referralData.referralUrls?.default ||
                      `${baseUrl}/?ref=${referralData.referralCode}`;

  referralLinkInput.value = referralUrl;

  // Update stats
  updateWaitlistStats(referralData);

  // Load leaderboard
  loadLeaderboard();

  // Show modal
  modal.classList.add('active');

  // Setup copy button
  setupCopyButton(referralUrl);

  // Setup share buttons
  setupShareButtons(referralData.referralUrls || {}, referralUrl);
}

// Update waitlist statistics
function updateWaitlistStats(data) {
  // Update position
  const positionEl = document.getElementById('waitlist-position');
  if (data.position || data.rank) {
    positionEl.textContent = `#${data.position || data.rank}`;
  } else {
    positionEl.textContent = '#--';
  }

  // Update referral count
  const referralCountEl = document.getElementById('referral-count');
  referralCountEl.textContent = data.referralCount || data.referred || 0;

  // Update incentive message
  const incentiveEl = document.getElementById('waitlist-incentive');
  const currentPosition = data.position || data.rank || 0;
  const referralCount = data.referralCount || data.referred || 0;

  if (currentPosition > 2) {
    const friendsNeeded = Math.max(1, Math.ceil((currentPosition - 2) / 10));
    incentiveEl.textContent = `Invite ${friendsNeeded} friend${friendsNeeded > 1 ? 's' : ''} and climb up to position ${Math.max(2, currentPosition - friendsNeeded * 10)}`;
  } else if (currentPosition === 0) {
    // Hide incentive banner if position not available
    incentiveEl.style.display = 'none';
  } else {
    // Position 1-2
    const friendsNeeded = 1;
    incentiveEl.textContent = `Invite ${friendsNeeded} friend to secure your spot`;
  }
}

// Load and display leaderboard
async function loadLeaderboard() {
  const leaderboardList = document.getElementById('leaderboard-list');

  try {
    // Wait for SDK
    await waitForViralLoops();

    if (!window.ViralLoops || !window.ViralLoops.getCampaign) {
      throw new Error('SDK not available');
    }

    const campaign = await window.ViralLoops.getCampaign(CAMPAIGN_ID);

    // Try to get leaderboard data
    // Note: Not all Viral Loops plans have leaderboard API access
    if (campaign && campaign.getLeaderboard) {
      const leaderboard = await campaign.getLeaderboard({ limit: 10 });
      displayLeaderboard(leaderboard);
    } else {
      // Show placeholder if leaderboard not available
      leaderboardList.innerHTML = `
        <div class="waitlist-leaderboard__item">
          <div class="waitlist-leaderboard__rank">1.</div>
          <div class="waitlist-leaderboard__name">Joni M.</div>
        </div>
        <div class="waitlist-leaderboard__item">
          <div class="waitlist-leaderboard__rank">2.</div>
          <div class="waitlist-leaderboard__name">Aretha F.</div>
        </div>
        <div class="waitlist-leaderboard__item">
          <div class="waitlist-leaderboard__rank">3.</div>
          <div class="waitlist-leaderboard__name">George M.</div>
        </div>
      `;
    }
  } catch (error) {
    console.error('Failed to load leaderboard:', error);
    // Show placeholder on error
    leaderboardList.innerHTML = `
      <div class="waitlist-leaderboard__item">
        <div class="waitlist-leaderboard__rank">1.</div>
        <div class="waitlist-leaderboard__name">Joni M.</div>
      </div>
      <div class="waitlist-leaderboard__item">
        <div class="waitlist-leaderboard__rank">2.</div>
        <div class="waitlist-leaderboard__name">Aretha F.</div>
      </div>
      <div class="waitlist-leaderboard__item">
        <div class="waitlist-leaderboard__rank">3.</div>
        <div class="waitlist-leaderboard__name">George M.</div>
      </div>
    `;
  }
}

// Display leaderboard data
function displayLeaderboard(leaderboard) {
  const leaderboardList = document.getElementById('leaderboard-list');

  if (!leaderboard || !leaderboard.length) {
    leaderboardList.innerHTML = '<div class="waitlist-leaderboard__empty">No entries yet. Be the first!</div>';
    return;
  }

  const html = leaderboard.map((entry, index) => {
    const name = entry.firstname ?
      `${entry.firstname} ${entry.lastname ? entry.lastname.charAt(0) + '.' : ''}` :
      entry.email ? entry.email.split('@')[0] : `User ${index + 1}`;

    return `
      <div class="waitlist-leaderboard__item">
        <div class="waitlist-leaderboard__rank">${index + 1}.</div>
        <div class="waitlist-leaderboard__name">${name}</div>
      </div>
    `;
  }).join('');

  leaderboardList.innerHTML = html;
}

// Copy to clipboard functionality
function setupCopyButton(link) {
  const copyBtn = document.getElementById('copy-link-btn');
  const successMsg = document.getElementById('copy-success-message');

  copyBtn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(link);
      successMsg.style.display = 'block';
      setTimeout(() => {
        successMsg.style.display = 'none';
      }, 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = link;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        successMsg.style.display = 'block';
        setTimeout(() => {
          successMsg.style.display = 'none';
        }, 2000);
      } catch (err2) {
        console.error('Fallback copy failed:', err2);
      }
      document.body.removeChild(textArea);
    }
  };
}

// Setup social share buttons
function setupShareButtons(referralUrls, referralUrl) {
  const shareText = "Check out AutoInvent - protect your ideas in minutes!";
  const encodedText = encodeURIComponent(shareText);
  const encodedUrl = encodeURIComponent(referralUrl);

  // Twitter/X share
  document.getElementById('share-twitter').onclick = () => {
    const twitterUrl = referralUrls.twitter ||
      `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`;
    window.open(twitterUrl, '_blank', 'width=550,height=420');
  };

  // Facebook share
  document.getElementById('share-facebook').onclick = () => {
    const facebookUrl = referralUrls.facebook ||
      `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
    window.open(facebookUrl, '_blank', 'width=550,height=420');
  };

  // LinkedIn share
  document.getElementById('share-linkedin').onclick = () => {
    const linkedinUrl = referralUrls.linkedin ||
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
    window.open(linkedinUrl, '_blank', 'width=550,height=420');
  };

  // Email share
  document.getElementById('share-email').onclick = () => {
    const emailSubject = encodeURIComponent(shareText);
    const emailBody = encodeURIComponent(`I thought you'd be interested in AutoInvent - they help protect your ideas with AI-powered provisional patents.\n\nCheck it out: ${referralUrl}`);
    const emailUrl = referralUrls.email ||
      `mailto:?subject=${emailSubject}&body=${emailBody}`;
    window.location.href = emailUrl;
  };
}

// Register participant to Viral Loops using SDK
async function registerToViralLoops(email) {
  try {
    // Wait for SDK to be available
    await waitForViralLoops();

    if (!window.ViralLoops || !window.ViralLoops.getCampaign) {
      throw new Error('Viral Loops SDK not available. Please disable ad blockers and try again.');
    }

    // Get campaign instance
    const campaign = await window.ViralLoops.getCampaign(CAMPAIGN_ID);

    if (!campaign) {
      throw new Error('Unable to load campaign');
    }

    // Register participant
    const participant = {
      email: email,
      // Optional: add more fields
      // firstname: '',
      // lastname: '',
    };

    const data = await campaign.identify(participant);

    console.log('Viral Loops registration successful:', data);

    return {
      success: true,
      isNew: data.isNew || false,
      referralCode: data.referralCode,
      referralUrls: data.referralUrls || {},
      position: data.position || data.rank || null,
      referralCount: data.referralCount || data.referred || data.referrals || 0,
      // Include all data from Viral Loops for debugging
      ...data
    };
  } catch (error) {
    console.error('Viral Loops API error:', error);
    return {
      success: false,
      error: error.message || 'Registration failed. Please try again.'
    };
  }
}

// Handle form submission
async function handleEmailSubmit(emailInput, button) {
  const email = emailInput.value.trim();

  if (!email) {
    showMessage(button, 'Please enter your email address', false);
    return;
  }

  if (!isValidEmail(email)) {
    showMessage(button, 'Please enter a valid email address', false);
    return;
  }

  // Disable button during submission
  button.disabled = true;
  const originalText = button.textContent;
  button.textContent = 'Joining...';

  const result = await registerToViralLoops(email);

  if (result.success) {
    // Clear input
    emailInput.value = '';

    // Show referral modal
    showReferralModal(result);
  } else {
    showMessage(button, 'Unable to connect. Please disable any ad blockers and try again.', false);
  }

  // Re-enable button
  button.disabled = false;
  button.textContent = originalText;
}

// Initialize event handlers when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {

  // Hero section form
  const heroEmailInput = document.getElementById('hero-email');
  const heroButton = document.getElementById('hero-submit');

  if (heroButton && heroEmailInput) {
    heroButton.addEventListener('click', () => {
      handleEmailSubmit(heroEmailInput, heroButton);
    });

    heroEmailInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        handleEmailSubmit(heroEmailInput, heroButton);
      }
    });
  }

  // Final CTA form
  const ctaEmailInput = document.getElementById('cta-email');
  const ctaButton = document.getElementById('cta-submit');

  if (ctaButton && ctaEmailInput) {
    ctaButton.addEventListener('click', () => {
      handleEmailSubmit(ctaEmailInput, ctaButton);
    });

    ctaEmailInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        handleEmailSubmit(ctaEmailInput, ctaButton);
      }
    });
  }

  // Nav button - scroll to hero form
  const navBtn = document.querySelector('.btn-primary.nav-btn');
  if (navBtn) {
    navBtn.addEventListener('click', () => {
      const waitlistSection = document.getElementById('waitlist');
      if (waitlistSection) {
        waitlistSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => heroEmailInput.focus(), 500);
      }
    });
  }

  // Handle hash-based navigation (when arriving from other pages)
  if (window.location.hash === '#waitlist') {
    const waitlistSection = document.getElementById('waitlist');
    if (waitlistSection && heroEmailInput) {
      setTimeout(() => {
        waitlistSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => heroEmailInput.focus(), 500);
      }, 100);
    }
  }

  // Modal close functionality
  const closeModalBtn = document.getElementById('closeReferralModal');
  const modal = document.getElementById('referralModal');

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });

    // Close on outside click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  }

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      modal.classList.remove('active');
    }
  });
});
