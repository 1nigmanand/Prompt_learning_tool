import ReactGA from 'react-ga4';

// Debug environment variables
console.log('Debug - VITE_GA_MEASUREMENT_ID:', import.meta.env.VITE_GA_MEASUREMENT_ID);
console.log('Debug - REACT_APP_GA_MEASUREMENT_ID:', process.env.REACT_APP_GA_MEASUREMENT_ID);
console.log('Debug - All import.meta.env:', import.meta.env);

const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || process.env.REACT_APP_GA_MEASUREMENT_ID;

// Initialize Google Analytics
export const initGA = () => {
  if (MEASUREMENT_ID && typeof window !== 'undefined') {
    ReactGA.initialize(MEASUREMENT_ID, {
      debug: process.env.NODE_ENV === 'development'
    });
    console.log('Google Analytics initialized with ID:', MEASUREMENT_ID);
  } else {
    console.warn('Google Analytics Measurement ID not found. Please set REACT_APP_GA_MEASUREMENT_ID in your .env file');
  }
};

// Track page views
export const trackPageView = (path) => {
  if (MEASUREMENT_ID) {
    ReactGA.send({ hitType: "pageview", page: path });
    console.log('Page view tracked:', path);
  }
};

// Generic event tracking
export const trackEvent = (action, category = 'User', label = '', value = 0) => {
  if (MEASUREMENT_ID) {
    ReactGA.event({
      action,
      category,
      label,
      value
    });
    console.log('Event tracked:', { action, category, label, value });
  }
};

// Custom events for your prompt learning tool
export const trackLearningEvent = {
  // Navigation and page interactions
  pageVisited: (pageName) => {
    trackEvent('page_visited', 'Navigation', pageName);
  },

  // Learning progress events
  lessonStarted: (lessonId) => {
    trackEvent('lesson_started', 'Learning Progress', lessonId);
  },
  
  lessonCompleted: (lessonId, timeSpent) => {
    trackEvent('lesson_completed', 'Learning Progress', lessonId, timeSpent);
  },

  modalOpened: (modalType) => {
    trackEvent('modal_opened', 'UI Interaction', modalType);
  },

  modalClosed: (modalType) => {
    trackEvent('modal_closed', 'UI Interaction', modalType);
  },
  
  // Audio and interactive elements
  audioPlayed: (audioFile) => {
    trackEvent('audio_played', 'Learning Activity', audioFile);
  },

  audioCompleted: (audioFile, duration) => {
    trackEvent('audio_completed', 'Learning Activity', audioFile, duration);
  },

  // User actions and interactions
  buttonClicked: (buttonName, location) => {
    trackEvent('button_clicked', 'UI Interaction', `${location}: ${buttonName}`);
  },

  featureUsed: (featureName) => {
    trackEvent('feature_used', 'Feature Usage', featureName);
  },
  
  // User feedback and experience
  feedbackSubmitted: (rating, category) => {
    trackEvent('feedback_submitted', 'User Experience', category, rating);
  },

  resetAction: (resetType) => {
    trackEvent('reset_performed', 'User Action', resetType);
  },

  // Error and issue tracking
  errorEncountered: (errorType, component) => {
    trackEvent('error_encountered', 'Technical Issues', `${component}: ${errorType}`);
  },

  // Time-based tracking
  sessionDuration: (durationMinutes) => {
    trackEvent('session_duration', 'Engagement', 'session_time', durationMinutes);
  },

  // Level and progress tracking
  levelCompleted: (levelNumber, score) => {
    trackEvent('level_completed', 'Learning Progress', `level_${levelNumber}`, score);
  },

  challengeAttempted: (challengeId) => {
    trackEvent('challenge_attempted', 'Learning Activity', challengeId);
  },

  challengeCompleted: (challengeId, attempts) => {
    trackEvent('challenge_completed', 'Learning Activity', challengeId, attempts);
  }
};

// Helper function to track user sessions
export const startSession = () => {
  const sessionStart = Date.now();
  sessionStorage.setItem('ga_session_start', sessionStart.toString());
  trackEvent('session_started', 'Engagement', 'new_session');
};

export const endSession = () => {
  const sessionStart = sessionStorage.getItem('ga_session_start');
  if (sessionStart) {
    const sessionDuration = Math.floor((Date.now() - parseInt(sessionStart)) / 1000 / 60);
    trackLearningEvent.sessionDuration(sessionDuration);
    sessionStorage.removeItem('ga_session_start');
  }
};

export default {
  initGA,
  trackPageView,
  trackEvent,
  trackLearningEvent,
  startSession,
  endSession
};