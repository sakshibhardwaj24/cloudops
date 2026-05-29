function login() {
  const user = document.getElementById('user').value;
  const pass = document.getElementById('pass').value;
  if (!user || !pass) { alert('Please enter username and password'); return; }
  localStorage.setItem('loggedUser', user);
  window.location.href = 'dashboard.html';
}
function register() {
  const user = document.getElementById('user').value;
  if (!user) { alert('Enter a username to register'); return; }
  alert('User "' + user + '" registered!');
}
function logout() { localStorage.removeItem('loggedUser'); }
function submitTicket() { alert('Support ticket submitted successfully!'); }

const greet = document.getElementById('greet');
if (greet) {
  const user = localStorage.getItem('loggedUser') || 'admin';
  const hr = new Date().getHours();
  const time = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
  greet.textContent = time + ', ' + user;
}
