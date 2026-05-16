function startAnimatedPlaceholder() {
  const input = document.getElementById('user-input');
  const placeholders = [
    'pesquise sem censura',
    'pesquise sem limites',
    'em tempo real',
    'pergunte o que quiser'
  ];
  
  let currentIndex = 0;
  let charIndex = 0;
  let isTyping = true;
  
  function animatePlaceholder() {
    const currentPlaceholder = placeholders[currentIndex];
    
    if (isTyping) {
      if (charIndex < currentPlaceholder.length) {
        input.placeholder = currentPlaceholder.substring(0, charIndex + 1);
        charIndex++;
        setTimeout(animatePlaceholder, 80);
      } else {
        // Aguarda 2 segundos antes de começar a apagar
        isTyping = false;
        setTimeout(animatePlaceholder, 2000);
      }
    } else {
      if (charIndex > 0) {
        charIndex--;
        input.placeholder = currentPlaceholder.substring(0, charIndex);
        setTimeout(animatePlaceholder, 50);
      } else {
        // Passa para o próximo placeholder
        currentIndex = (currentIndex + 1) % placeholders.length;
        isTyping = true;
        charIndex = 0;
        setTimeout(animatePlaceholder, 500);
      }
    }
  }
  
  animatePlaceholder();
}

// Inicia a animação quando a página carrega
document.addEventListener('DOMContentLoaded', startAnimatedPlaceholder);
