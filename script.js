const envelope = document.getElementById('envelope');
const envelopeStage = document.getElementById('envelopeStage');
const letterPaper = document.getElementById('letterPaper');
const closeBtn = document.getElementById('closeBtn');
const hintText = document.getElementById('hintText');

function openLetter() {
  envelopeStage.classList.add('hidden');
  hintText.classList.add('hidden');
  letterPaper.hidden = false;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      letterPaper.classList.add('open');
    });
  });
}

function closeLetter() {
  letterPaper.classList.remove('open');

  setTimeout(() => {
    letterPaper.hidden = true;
    envelopeStage.classList.remove('hidden');
    hintText.classList.remove('hidden');
  }, 450);
}

envelope.addEventListener('click', openLetter);

envelope.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openLetter();
  }
});

closeBtn.addEventListener('click', closeLetter);