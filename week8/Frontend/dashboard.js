document.getElementById('today-date').textContent = new Date().toLocaleDateString('en-US', {
  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
});

// Sidebar navigation
document.querySelectorAll('.nav-item[data-page]').forEach(function(link) {
  link.addEventListener('click', function(e) {
    e.preventDefault();

    var page = this.dataset.page;

    // update active link
    document.querySelectorAll('.nav-item').forEach(function(n) {
      n.classList.remove('active');
    });
    this.classList.add('active');

    // show correct page
    document.querySelectorAll('.page').forEach(function(p) {
      p.classList.remove('active');
    });
    document.getElementById('page-' + page).classList.add('active');
  });
});
