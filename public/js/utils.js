/**
 * Utilitaires pour le frontend
 * Fonctions réutilisables
 */

/**
 * Format une date en format lisible
 */
function formatDateFR(dateString) {
  const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  return new Date(dateString).toLocaleDateString('fr-FR', options);
}

/**
 * Valide une adresse email
 */
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

/**
 * Valide un numéro de téléphone
 */
function isValidPhone(phone) {
  const re = /^[\d\s\-\+\(\)]{10,}$/;
  return re.test(phone);
}

/**
 * Formate un prix en EUR
 */
function formatPrice(price, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(price);
}

/**
 * Récupère les paramètres URL
 */
function getUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const obj = {};
  for (let [key, value] of params) {
    obj[key] = value;
  }
  return obj;
}

/**
 * Slugifie une chaîne
 */
function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Copie du texte dans le presse-papiers
 */
function copyToClipboard(text) {
  navigator.clipboard.writeText(text);
}

/**
 * Vérifie si une chaîne contient un caractère spécial
 */
function hasSpecialChar(str) {
  const specialChars = /[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g;
  return specialChars.test(str);
}

/**
 * Génère un mot de passe fort aléatoire
 */
function generatePassword(length = 12) {
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
  let password = '';
  for (let i = 0; i < length; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return password;
}

/**
 * Délai (sleep) en millisecondes
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Compte les mots dans un texte
 */
function countWords(text) {
  return text.trim().split(/\s+/).length;
}

/**
 * Raccourcit un texte avec ellipse
 */
function truncateText(text, maxLength = 100) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

/**
 * Convertit un objet en query string
 */
function objectToQueryString(obj) {
  const params = new URLSearchParams();
  Object.entries(obj).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      params.append(key, value);
    }
  });
  return params.toString();
}

/**
 * Valide un formulaire
 */
function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;

  const inputs = form.querySelectorAll('input, textarea, select');
  let isValid = true;

  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.classList.add('is-invalid');
      isValid = false;
    } else {
      input.classList.remove('is-invalid');
    }
  });

  return isValid;
}

/**
 * Scroll vers un élément
 */
function scrollToElement(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

/**
 * Vérifie la connectivité internet
 */
function isOnline() {
  return navigator.onLine;
}

/**
 * Export des fonctions
 */
window.Utils = {
  formatDateFR,
  isValidEmail,
  isValidPhone,
  formatPrice,
  getUrlParams,
  slugify,
  copyToClipboard,
  hasSpecialChar,
  generatePassword,
  sleep,
  countWords,
  truncateText,
  objectToQueryString,
  validateForm,
  scrollToElement,
  isOnline
};
