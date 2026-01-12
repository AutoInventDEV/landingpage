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

  // Show modal
  modal.classList.add('active');

  // Setup copy button
  setupCopyButton(referralUrl);

  // Setup share buttons
  setupShareButtons(referralData.referralUrls || {}, referralUrl);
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
      referralUrls: data.referralUrls || {}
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
      heroEmailInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => heroEmailInput.focus(), 500);
    });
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
