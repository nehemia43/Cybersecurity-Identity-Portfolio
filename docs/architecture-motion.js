const architectureDiagrams = document.querySelectorAll('.blueprint-animated');

if ('IntersectionObserver' in window) {
  const architectureObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  }, { rootMargin: '0px 0px -20% 0px' });

  architectureDiagrams.forEach(diagram => architectureObserver.observe(diagram));
}


const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

for (const diagram of architectureDiagrams) {
  const replayButton = diagram.previousElementSibling?.querySelector('.flow-replay');
  if (!replayButton) continue;

  const updateReplayVisibility = () => {
    replayButton.hidden = motionPreference.matches;
  };
  updateReplayVisibility();
  motionPreference.addEventListener('change', updateReplayVisibility);

  replayButton.addEventListener('click', () => {
    diagram.classList.remove('is-visible');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => diagram.classList.add('is-visible'));
    });
  });
}

const labReplays = {
  bastion: {
    steps: [
      ['Window approved', 'A one-hour JIT request temporarily allowed SSH from the approved source.', 'observe'],
      ['SSH allowed', 'A fresh Bastion session reached the running VM during the window.', 'allow'],
      ['After expiry', 'The temporary rule was absent and a fresh Bastion connection failed.', 'deny']
    ],
    summary: 'This test covered the Bastion path. Activity Log correlation and direct public SSH testing are pending.'
  },
  'key-vault': {
    steps: [
      ['Read allowed', 'The workload identity retrieved the test secret.', 'allow'],
      ['Role removed', 'A retrieval attempt returned HTTP 403.', 'deny'],
      ['Role restored', 'Retrieval succeeded again.', 'allow']
    ],
    summary: 'Removing and restoring the read role tested authorization for the same workload identity.'
  },
  sql: {
    steps: [
      ['Private connection', 'The VM reached Azure SQL using the private endpoint.', 'observe'],
      ['Read allowed', 'The managed identity ran SELECT successfully.', 'allow'],
      ['Write denied', 'INSERT failed with SQL permission error 229.', 'deny']
    ],
    summary: 'The SELECT and INSERT results tested permissions on the same private SQL connection.'
  }
};

for (const panel of document.querySelectorAll('.lab-replays')) {
  const buttons = panel.querySelectorAll('[data-replay]');
  const steps = panel.querySelector('.lab-replay-steps');
  const summary = panel.querySelector('.lab-replay-summary');

  function replay(button) {
    const lab = labReplays[button.dataset.replay];
    buttons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
    steps.replaceChildren(...lab.steps.map(([title, description, outcome], index) => {
      const item = document.createElement('li');
      item.dataset.outcome = outcome;
      item.style.setProperty('--step-delay', (index * 550) + 'ms');
      const heading = document.createElement('strong');
      heading.textContent = title;
      const detail = document.createElement('p');
      detail.textContent = description;
      item.append(heading, detail);
      return item;
    }));
    summary.textContent = lab.summary;
  }

  buttons.forEach(button => button.addEventListener('click', () => replay(button)));
  panel.hidden = false;
  replay(buttons[0]);
}
