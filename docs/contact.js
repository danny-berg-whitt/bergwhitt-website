// Optional enhancements for the contact form; it still works without JavaScript.
const form = document.querySelector('.contact-form');
if (form) {
  const { subject, body } = form.elements;
  const send = form.querySelector('button[type=submit]');

  // The page fills in a default subject. Show it as a placeholder instead, so
  // it stays until the visitor starts typing and is used if the field is left
  // empty. (A subject the browser restored, e.g. after going back, is kept.)
  const defaultSubject = subject.defaultValue;
  subject.placeholder = defaultSubject;
  subject.required = false;
  if (subject.value === defaultSubject) subject.value = '';
  subject.focus();

  // Keep the button disabled until there is a message of a few characters.
  const update = () => {
    send.disabled = body.value.trim().length < body.minLength;
  };
  body.addEventListener('input', update);
  update();

  // Build the mailto: link with spaces encoded as %20. Without this, some
  // browsers encode spaces as "+", which some email apps show literally.
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = { subject: subject.value.trim() || defaultSubject, body: body.value };
    const query = Object.entries(fields).map(([name, value]) => `${name}=${encodeURIComponent(value)}`).join('&');
    window.location.href = `${form.action}?${query}`;
  });
}
