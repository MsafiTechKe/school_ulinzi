// Sidebar toggle
const toggleBtn = document.getElementById('toggleSidebar');
const sidebar = document.getElementById('sidebar');
if (toggleBtn) {
  toggleBtn.addEventListener('click', ()=> sidebar.classList.toggle('open'));
}

// Contact form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      message: form.message.value
    };
    const status = document.getElementById('status');
    status.textContent = 'Sending...';
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
      });
      const json = await res.json();
      if (json.ok) {
        status.textContent = 'Message sent — thank you!';
        form.reset();
      } else {
        status.textContent = json.error || 'Error sending message.';
      }
    } catch (err) {
      status.textContent = 'Network error.';
    }
  });
}
