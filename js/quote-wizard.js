    let currentStep = 1;

    // Card selection visual state
    const systemChoices = document.querySelectorAll('.system-choice');
    systemChoices.forEach(choice => {
      const radio = choice.querySelector('input[type="radio"]');
      if (radio.checked) {
        choice.classList.add('border-brand-gold', 'bg-brand-gold-light/40');
      }
      choice.addEventListener('click', () => {
        systemChoices.forEach(c => c.classList.remove('border-brand-gold', 'bg-brand-gold-light/40'));
        choice.classList.add('border-brand-gold', 'bg-brand-gold-light/40');
      });
    });

    function goToStep(step) {
      if (step < 1 || step > 3) return;

      // Basic validation when advancing from Step 2 to Step 3
      if (step === 3) {
        const cityInput = document.getElementById('site-city');
        if (!cityInput.value.trim()) {
          cityInput.focus();
          cityInput.classList.add('border-red-500');
          return;
        } else {
          cityInput.classList.remove('border-red-500');
        }
      }

      currentStep = step;

      // Switch panels
      document.querySelectorAll('.step-panel').forEach((panel, idx) => {
        if (idx + 1 === step) {
          panel.classList.remove('hidden');
        } else {
          panel.classList.add('hidden');
        }
      });

      // Update indicator dots & lines
      for (let i = 1; i <= 3; i++) {
        const indicator = document.getElementById(`indicator-${i}`);
        if (i <= step) {
          indicator.classList.remove('bg-warm-bg', 'text-muted');
          indicator.classList.add('bg-brand-gold', 'text-button-text-on-gold');
        } else {
          indicator.classList.remove('bg-brand-gold', 'text-button-text-on-gold');
          indicator.classList.add('bg-warm-bg', 'text-muted');
        }
      }

      const line1 = document.getElementById('line-1');
      const line2 = document.getElementById('line-2');
      if (step >= 2) {
        line1.classList.remove('bg-border-subtle');
        line1.classList.add('bg-brand-gold');
      } else {
        line1.classList.remove('bg-brand-gold');
        line1.classList.add('bg-border-subtle');
      }
      if (step >= 3) {
        line2.classList.remove('bg-border-subtle');
        line2.classList.add('bg-brand-gold');
      } else {
        line2.classList.remove('bg-brand-gold');
        line2.classList.add('bg-border-subtle');
      }
    }

    function submitWizard() {
      const form = document.getElementById('architectural-quote-wizard');
      const successDiv = document.getElementById('wizard-success');
      form.classList.add('hidden');
      successDiv.classList.remove('hidden');
    }
  
