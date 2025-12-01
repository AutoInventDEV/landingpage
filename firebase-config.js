// Import Firebase modules
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getFirestore, collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Import Firebase configuration from config.js
import { firebaseConfig } from './config.js';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Function to save email to Firestore
async function saveEmailToFirestore(email) {
  try {
    const docRef = await addDoc(collection(db, 'waitlist'), {
      email: email,
      timestamp: serverTimestamp(),
      source: 'landing-page'
    });
    console.log('Email saved with ID: ', docRef.id);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding email: ', error);
    return { success: false, error: error.message };
  }
}

// Function to validate email
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Function to show message to user
function showMessage(element, message, isSuccess) {
  const messageDiv = document.createElement('div');
  messageDiv.textContent = message;
  messageDiv.style.cssText = `
    margin-top: 10px;
    padding: 10px;
    border-radius: 4px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    text-align: center;
    background-color: ${isSuccess ? '#d4edda' : '#f8d7da'};
    color: ${isSuccess ? '#155724' : '#721c24'};
    border: 1px solid ${isSuccess ? '#c3e6cb' : '#f5c6cb'};
  `;

  // Remove any existing messages
  const existingMessage = element.parentElement.querySelector('.message');
  if (existingMessage) {
    existingMessage.remove();
  }

  messageDiv.className = 'message';
  element.parentElement.appendChild(messageDiv);

  // Remove message after 5 seconds
  setTimeout(() => {
    messageDiv.remove();
  }, 5000);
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

  const result = await saveEmailToFirestore(email);

  if (result.success) {
    showMessage(button, 'Successfully joined the waitlist!', true);
    emailInput.value = ''; // Clear the input
  } else {
    showMessage(button, 'Something went wrong. Please try again.', false);
  }

  // Re-enable button
  button.disabled = false;
  button.textContent = originalText;
}

// Initialize event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Hero section form
  const heroEmailInput = document.getElementById('hero-email');
  const heroButton = document.getElementById('hero-submit');

  if (heroButton && heroEmailInput) {
    heroButton.addEventListener('click', () => {
      handleEmailSubmit(heroEmailInput, heroButton);
    });

    // Also submit on Enter key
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

    // Also submit on Enter key
    ctaEmailInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        handleEmailSubmit(ctaEmailInput, ctaButton);
      }
    });
  }

  // Nav button - scroll to hero section
  const navButton = document.querySelector('.top-nav .cta-button');
  if (navButton) {
    navButton.addEventListener('click', () => {
      heroEmailInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      heroEmailInput.focus();
    });
  }
});
