// entre-nos.js
// Script de interatividade da landing page "Experiência Entre Nós".

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('inscricao-form');
  const messageEl = document.getElementById('form-message');

  form.addEventListener('submit', event => {
    event.preventDefault();
    // Obtém o nome para personalizar a mensagem
    const nameInput = form.querySelector('input[name="nome"]');
    const nome = nameInput.value.trim();
    // Exibe mensagem de agradecimento
    messageEl.textContent = `Obrigado${nome ? ', ' + nome : ''}! Sua inscrição foi recebida. Em breve entraremos em contato para confirmar sua presença.`;
    // Limpa o formulário para permitir nova inscrição
    form.reset();
  });
});