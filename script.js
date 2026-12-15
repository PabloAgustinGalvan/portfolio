// Tab switcher on the hero API/Java card
const tabs = document.querySelectorAll('.code-tab');
const panels = {
  json: document.getElementById('tab-json'),
  java: document.getElementById('tab-java')
};

const codeMeta = document.getElementById('code-meta');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    tabs.forEach((t) => {
      const isSelected = t === tab;
      t.classList.toggle('active', isSelected);
      t.setAttribute('aria-selected', String(isSelected));
    });
    Object.entries(panels).forEach(([key, panel]) => {
      if (panel) panel.classList.toggle('active', key === target);
    });
    if (codeMeta) {
      codeMeta.textContent = target === 'java' ? 'Java 17+ · BackendDeveloper.java' : 'application/json · UTF-8';
    }
  });
});

// One-click copy email button
const copyBtn = document.getElementById('copy-email-btn');
const copyLabel = document.getElementById('copy-email-label');

if (copyBtn && copyLabel) {
  const email = copyBtn.dataset.email;
  const originalText = copyLabel.textContent;

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      copyLabel.textContent = '¡Email copiado al portapapeles!';
    } catch {
      window.location.href = `mailto:${email}`;
      return;
    }
    setTimeout(() => {
      copyLabel.textContent = originalText;
    }, 2400);
  });
}

// Smooth intersection reveal
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('visible'));
}
