function show(id) {
  document.querySelectorAll('.card').forEach(card => {
    card.classList.add('hidden');
  });

  document.getElementById(id).classList.remove('hidden');
}

const eyeOff = `
<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8"/>
<path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8"/>
<line x1="1" y1="1" x2="23" y2="23"/>
`;

const eyeOn = `
<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
<circle cx="12" cy="12" r="3"/>
`;

function togglePw(id, btn) {
  const input = document.getElementById(id);
  const svg = btn.querySelector('svg');

  if (input.type === 'password') {
    input.type = 'text';
    svg.innerHTML = eyeOn;
  } else {
    input.type = 'password';
    svg.innerHTML = eyeOff;
  }
}

document.querySelectorAll('.goto').forEach(btn => {
  btn.addEventListener('click', function (e) {
    e.preventDefault();
    const screen = this.dataset.screen;
    show(screen);
  });
});

document.querySelectorAll('.eye').forEach(btn => {
  btn.addEventListener('click', function () {
    const target = this.dataset.target;
    togglePw(target, this);
  });
});

document.querySelectorAll('.otp-box').forEach((box, i, boxes) => {

  box.addEventListener('input', () => {
    if (box.value && i < boxes.length - 1) {
      boxes[i + 1].focus();
    }
  });

  box.addEventListener('keydown', e => {
    if (e.key === 'Backspace' && !box.value && i > 0) {
      boxes[i - 1].focus();
    }
  });

});