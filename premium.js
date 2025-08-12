document.querySelectorAll('.pricing-card button').forEach(button => {
    button.addEventListener('click', function () {
      const plan = this.parentElement.querySelector('h3').textContent;
      alert(`Subscribed to ${plan}!`);
      // Simulate subscription logic
    });
  });