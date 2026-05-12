const header = document.querySelector('.site-header');
const localeDropdown = document.querySelector('.locale-dropdown');
const localeButton = document.querySelector('.locale-button');
const localeMenuItems = document.querySelectorAll('.locale-menu [data-lang]');
const navLinks = document.querySelectorAll('.main-nav a');
const i18nElements = document.querySelectorAll('[data-i18n]');

const translations = {
  en: {
    navServices: 'Services',
    navProjects: 'Projects',
    navMaterials: 'Materials',
    navContact: 'Contact',
    heroEyebrow: 'GREEN BUILDING CONSULTANT',
    heroHeading: 'Building a Sustainable Future in India',
    heroParagraph: 'Expert consultancy for eco-friendly, cost-effective, and energy-efficient construction. Reduce your carbon footprint today.',
    heroPrimary: 'Explore Services',
    heroSecondary: 'View Projects',
    servicesLabel: 'Why Choose Green Buildings?',
    servicesHeading: 'Eco-conscious design, reduced costs, and healthier buildings.',
    service1Title: 'Environmental Benefits',
    service1Text: 'Lower energy consumption, reduced waste, and better resource management for every stage of your project.',
    service2Title: 'Economical Benefits',
    service2Text: 'Life-cycle cost savings through smart material choices, efficient systems, and optimal building performance.',
    service3Title: 'Health & Social Benefits',
    service3Text: 'Improved indoor air quality and comfort for occupants, fostering wellbeing and productivity.',
    service4Title: 'Reduced Carbon Emissions',
    service4Text: 'Design strategies that shrink your building’s carbon footprint and support sustainable development goals.',
    projectsLabel: 'Inspiring Green Architecture',
    projectsHeading: 'Projects that demonstrate sustainable excellence.',
    materialsLabel: 'Innovating with Eco-Materials',
    materialsHeading: 'Smart materials for sustainable construction.',
    footerText: '© 2026 EcoBuild India - Green Building Consultants. All rights reserved.',
    footerCreatedBy: 'Created by: Irfan',
    languageName: 'English',
  },
  ta: {
    navServices: 'சேவைகள்',
    navProjects: 'திட்டங்கள்',
    navMaterials: 'பொருட்கள்',
    navContact: 'தொடர்பு',
    heroEyebrow: 'பச்சைக் கட்டிட ஆலோசகர்',
    heroHeading: 'இந்தியாவில் தாங்கக்கூடிய எதிர்காலத்தை கட்டிவிடுங்கள்',
    heroParagraph: 'சுற்றுச்சூழலுக்கு பசுமையான, செலவு குறைந்த மற்றும் சக்தி விளைவான கட்டுமானத்திற்கான நிபுணர் ஆலோசனைகள்.',
    heroPrimary: 'சேவைகளை ஆராயவும்',
    heroSecondary: 'திட்டங்களை காணவும்',
    servicesLabel: 'ஏன் பச்சைக் கட்டிடங்களை தேர்வு செய்ய வேண்டும்?',
    servicesHeading: 'சுற்றுச்சூழலுக்கு ஏற்ப வடிவமைப்பு, குறைந்த செலவு மற்றும் ஆரோக்கியமான கட்டிடங்கள்.',
    service1Title: 'சுற்றுச்சூழல் நன்மைகள்',
    service1Text: 'உங்கள் திட்டத்தின் ஒவ்வொரு கட்டத்திலும் குறைந்த சக்தி பயன்பாடு, குறைந்த வீணாக்கம் மற்றும் சிறந்த வள மேலாண்மை.',
    service2Title: 'பொருளாதார நன்மைகள்',
    service2Text: 'அறிந்த பொருட்கள், திறமையான அமைப்புகள் மற்றும் சிறந்த கட்டிட செயல்திறன் மூலம் ஆயுள் சுழற்சி செலவு சேமிப்பு.',
    service3Title: 'ஆரோக்கிய மற்றும் சமூக நன்மைகள்',
    service3Text: 'உள்ளங்கைந்து வாயு தரம் மற்றும் வசதியுடன் உள்ளடக்கமான சூழலை வழங்கி நலமும் செயல்திறனும் உயரும்.',
    service4Title: 'கார்பன் வெளியீட்டை குறைத்தல்',
    service4Text: 'உங்கள் கட்டிடத்தின் கார்பன் பாதையை குறைக்கும் மற்றும் தாங்கக்கூடிய வளர்ச்சியை ஆதரிக்கும் வடிவமைப்பு நுணுக்கங்கள்.',
    projectsLabel: 'பச்சை கட்டிடக் கலைகளை ஊக்குவிக்கிறது',
    projectsHeading: 'தாங்கக்கூடிய சிறப்பைக் காட்டும் திட்டங்கள்.',
    materialsLabel: 'பசு பொருட்களுடன் புதுமை',
    materialsHeading: 'தாங்கக்கூடிய கட்டுமானத்திற்கு புத்திசாலி பொருட்கள்.',
    footerText: '© 2026 EcoBuild India - Green Building Consultants. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    footerCreatedBy: 'உருவாக்கியவர்: Irfan',
    languageName: 'தமிழ்',
  },
};

function applyLanguage(lang) {
  const translation = translations[lang] || translations.en;
  document.documentElement.lang = lang === 'ta' ? 'ta' : 'en';
  i18nElements.forEach(element => {
    const key = element.dataset.i18n;
    if (key && translation[key] !== undefined) {
      element.textContent = translation[key];
    }
  });
  localeButton.textContent = `${translation.languageName} ▾`;
  localeButton.setAttribute('aria-expanded', 'false');
}

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

navLinks.forEach(link => {
  link.addEventListener('click', event => {
    if (link.hash) {
      event.preventDefault();
      document.querySelector(link.hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

localeButton?.addEventListener('click', () => {
  const isOpen = localeDropdown.classList.toggle('open');
  localeButton.setAttribute('aria-expanded', String(isOpen));
});

localeMenuItems.forEach(item => {
  item.addEventListener('click', event => {
    event.preventDefault();
    const selectedLang = item.dataset.lang;
    applyLanguage(selectedLang);
    localeDropdown.classList.remove('open');
  });
});

document.addEventListener('click', event => {
  if (!localeDropdown.contains(event.target)) {
    localeDropdown.classList.remove('open');
    localeButton?.setAttribute('aria-expanded', 'false');
  }
});

applyLanguage('en');

const chatWidget = document.querySelector('.chat-widget');
const chatToggle = document.querySelector('.chat-toggle');
const chatPanel = document.querySelector('.chat-panel');
const chatClose = document.querySelector('.chat-close');
const chatMessages = document.querySelector('.chat-messages');
const chatForm = document.querySelector('.chat-form');
const chatInput = chatForm?.querySelector('input');

const aiAnswers = [
  'Sure! Can you tell me more about your requirement?',
  'Our green building consultancy can help with sustainable materials, energy efficiency, and cost savings.',
  'We recommend solar panels, rainwater harvesting, and eco-friendly construction materials for low-carbon buildings.',
  'Please share your project type and location so I can provide a more specific suggestion.',
];

function appendChatMessage(text, role) {
  const messageEl = document.createElement('div');
  messageEl.className = `chat-message ${role}`;
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  bubble.textContent = text;
  messageEl.appendChild(bubble);
  chatMessages.appendChild(messageEl);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleChatResponse(userText) {
  const normalized = userText.toLowerCase();
  let response = aiAnswers[0];

  if (normalized.includes('price') || normalized.includes('cost')) {
    response = 'The cost depends on your project size and materials. We can help calculate a green budget estimate.';
  } else if (normalized.includes('solar') || normalized.includes('energy')) {
    response = 'Solar PV, efficient insulation, and passive design are great ways to cut energy usage.';
  } else if (normalized.includes('project') || normalized.includes('building')) {
    response = 'Tell me what type of building you want to make, and I can suggest the best green strategies.';
  } else if (normalized.includes('help') || normalized.includes('advice')) {
    response = 'I am here to help with sustainable building, materials, certifications, and energy planning.';
  } else if (normalized.length < 3) {
    response = 'Please type a short question about your building or sustainability needs.';
  }

  appendChatMessage(response, 'ai');
}

chatToggle?.addEventListener('click', () => {
  chatWidget.classList.toggle('open');
  const isOpen = chatWidget.classList.contains('open');
  chatPanel?.setAttribute('aria-hidden', String(!isOpen));
});

chatClose?.addEventListener('click', () => {
  chatWidget.classList.remove('open');
  chatPanel?.setAttribute('aria-hidden', 'true');
});

chatForm?.addEventListener('submit', event => {
  event.preventDefault();
  const text = chatInput?.value.trim();
  if (!text) return;

  appendChatMessage(text, 'user');
  chatInput.value = '';
  setTimeout(() => handleChatResponse(text), 500);
});

appendChatMessage('Hello! I am your AI assistant. Ask me anything about green building.', 'ai');
