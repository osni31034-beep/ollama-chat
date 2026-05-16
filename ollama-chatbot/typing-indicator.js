let typingShown = false;

function showTypingIndicator() {
  if (typingShown) return;
  typingShown = true;
  const chatBox = document.getElementById('chat-box');
  const indicator = document.getElementById('typing-indicator');
  if (indicator) {
    indicator.style.display = 'block';
    chatBox.appendChild(indicator);
    chatBox.scrollTop = chatBox.scrollHeight;
  }
}

function hideTypingIndicator() {
  typingShown = false;
  const indicator = document.getElementById('typing-indicator');
  if (indicator) {
    indicator.style.display = 'none';
  }
}