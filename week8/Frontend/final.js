// Set today's date
document.getElementById('today-date').textContent = new Date().toLocaleDateString('en-US', {
  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
});

// Page navigation
function showPage(name, el) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  if (el) el.classList.add('active');
}

// Modals
function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', function(e) {
    if (e.target === this) this.classList.add('hidden');
  });
});

// Context menu
function showCtxMenu(e) {
  e.stopPropagation();
  const menu = document.getElementById('ctxMenu');
  menu.style.top = e.pageY + 'px';
  menu.style.left = e.pageX + 'px';
  menu.classList.remove('hidden');
}

document.addEventListener('click', () => {
  document.getElementById('ctxMenu').classList.add('hidden');
});

// Line chart
const actCtx = document.getElementById('activityChart').getContext('2d');
new Chart(actCtx, {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'Requests',
        data: [30, 45, 28, 60, 42, 55, 48],
        borderColor: '#3d5afe',
        backgroundColor: 'rgba(61,90,254,0.08)',
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointBackgroundColor: '#3d5afe'
      },
      {
        label: 'Resolved',
        data: [20, 35, 22, 50, 38, 45, 40],
        borderColor: '#4caf50',
        backgroundColor: 'rgba(76,175,80,0.06)',
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointBackgroundColor: '#4caf50'
      }
    ]
  },
  options: {
    plugins: { legend: { display: true, position: 'top', labels: { font: { size: 12 }, boxWidth: 10 } } },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 12 }, color: '#8a92a6' } },
      y: { grid: { color: '#f0f2f5' }, ticks: { font: { size: 12 }, color: '#8a92a6' } }
    }
  }
});

// Donut chart
const statusCtx = document.getElementById('statusChart').getContext('2d');
new Chart(statusCtx, {
  type: 'doughnut',
  data: {
    labels: ['Available', 'In Use', 'Under Repair', 'Retired'],
    datasets: [{
      data: [60, 25, 10, 5],
      backgroundColor: ['#3d5afe', '#ff9800', '#f44336', '#b0b8cc'],
      borderWidth: 0
    }]
  },
  options: {
    cutout: '70%',
    plugins: { legend: { display: false } }
  }
});
