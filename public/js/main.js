window.addEventListener('DOMContentLoaded', async () => {
  try {
    const res = await fetch('/api/github-data');
    if (!res.ok) throw new Error('User information could not be obtained.');

    const { user, repos } = await res.json();

    document.getElementById('name').textContent = `Welcome, ${user.login}`;
    document.getElementById('avatar').src = user.avatar_url;

    const list = document.getElementById('list');
    repos.forEach(repo => {
      const li = document.createElement('li');
      li.innerHTML = `<a href="${repo.html_url}" target="_blank">${repo.name}</a>`;
      list.appendChild(li);
    });
  } catch (error) {
    console.error('Error loading profile data:', error);
    document.getElementById('name').textContent = 'Error loading profile';
  }
});
