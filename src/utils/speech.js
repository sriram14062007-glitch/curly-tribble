/* ==========================================================================
   AURA 2026 // Web Speech Synthesis Audio PA Utility
   Allows users to listen to AI-generated broadcasts or concierge replies
   ========================================================================== */

export function speakAnnouncement(text, lang = 'en-US') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }

  // Stop any currently playing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  // Map common languages
  const langMap = {
    'English': 'en-US',
    'Spanish': 'es-MX',
    'Spanish (Español)': 'es-MX',
    'French': 'fr-FR',
    'French (Français)': 'fr-FR',
    'Portuguese': 'pt-BR',
    'Portuguese (Português)': 'pt-BR',
    'German': 'de-DE'
  };

  utterance.lang = langMap[lang] || lang || 'en-US';
  utterance.rate = 1.0;
  utterance.pitch = 1.0;

  window.speechSynthesis.speak(utterance);
}

export function stopAnnouncement() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
