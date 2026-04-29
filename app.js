const slowBtn = document.getElementById('slowBtn');
const attemptBtn = document.getElementById('attemptBtn');
const loopTitle = document.getElementById('loopTitle');
const loopCopy = document.getElementById('loopCopy');
const nextHeader = document.getElementById('nextHeader');
const nextBody = document.getElementById('nextBody');
const showCoachBtn = document.getElementById('showCoachBtn');
const coachPanel = document.getElementById('coachPanel');

if (slowBtn) {
  slowBtn.addEventListener('click', () => {
    slowBtn.textContent = '❚❚ Playing slowly';
    setTimeout(() => {
      slowBtn.textContent = '▶ Play slowly';
    }, 900);
  });
}

if (attemptBtn) {
  let secondStep = false;
  attemptBtn.addEventListener('click', () => {
    secondStep = !secondStep;
    if (secondStep) {
      loopTitle.textContent = 'Nice start. Let’s make one thing smoother.';
      loopCopy.textContent = 'The learner now sees one thing that worked and one specific tweak. The second try feels like progress, not punishment.';
      nextHeader.textContent = 'Second attempt state';
      nextBody.textContent = 'After the coached retry, show a quick progress message like “Clearer now” or “That sounded smoother.”';
      attemptBtn.textContent = 'Reset demo';
    } else {
      loopTitle.textContent = 'Say it once in your own voice.';
      loopCopy.textContent = 'After the first attempt, the system highlights one thing that worked and one thing to tweak.';
      nextHeader.textContent = 'Guided improvement';
      nextBody.textContent = 'Show one clear tweak, then invite a second try with warmer language like “Try a smoother version.”';
      attemptBtn.textContent = '● First attempt';
    }
  });
}

if (showCoachBtn && coachPanel) {
  showCoachBtn.addEventListener('click', () => {
    const hidden = coachPanel.classList.toggle('hidden');
    showCoachBtn.setAttribute('aria-expanded', String(!hidden));
    showCoachBtn.textContent = hidden ? 'Show coach copy' : 'Hide coach copy';
  });
}
