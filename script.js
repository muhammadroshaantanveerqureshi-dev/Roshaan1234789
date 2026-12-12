const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) toggle.addEventListener('click', () => nav.classList.toggle('open'));

const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(`Sweet Bakery enquiry — ${data.get('type')}`);
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nOrder type: ${data.get('type')}\n\nMessage:\n${data.get('message')}`
    );
    window.location.href = `mailto:muhammadroshaantanveerqueshi@gmail.com?subject=${subject}&body=${body}`;
  });
}
