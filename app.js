document.title = school.name + ' Admissions Pilot';
document.querySelectorAll('[data-school]').forEach(element => {
  element.textContent = school.name;
});
document.querySelector('#initials').textContent = school.initials;

const form = document.querySelector('#admissions');
const fields = form.elements;
const receipt = document.querySelector('#receipt');
const receiptTitle = document.querySelector('#receipt-title');

for (const level of school.levels) fields.level.add(new Option(level));
for (const topic of school.topics) fields.topic.add(new Option(topic));

fields.name.addEventListener('input', () => fields.name.setCustomValidity(''));
fields.phone.addEventListener('input', () => fields.phone.setCustomValidity(''));

document.querySelector('#sample').addEventListener('click', () => {
  fields.name.value = 'Ama Mensah';
  fields.phone.value = '024 000 0000';
  fields.level.selectedIndex = Math.min(2, school.levels.length);
  fields.topic.selectedIndex = Math.min(2, school.topics.length);
  fields.message.value = 'Could you share more information about this entry level?';
  fields.name.setCustomValidity('');
  fields.phone.setCustomValidity('');
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!fields.name.value.trim()) {
    fields.name.setCustomValidity('Enter a parent or guardian name.');
    fields.name.reportValidity();
    return;
  }
  const phone = fields.phone.value.replace(/[\s().-]/g, '');
  if (!/^\+?\d{9,15}$/.test(phone)) {
    fields.phone.setCustomValidity('Enter a valid phone number.');
    fields.phone.reportValidity();
    return;
  }
  document.querySelector('#receipt-details').textContent =
    fields.level.value + ' · ' + fields.topic.value;
  form.reset();
  form.hidden = true;
  receipt.hidden = false;
  receiptTitle.focus();
});

document.querySelector('#restart').addEventListener('click', () => {
  receipt.hidden = true;
  form.hidden = false;
  fields.name.focus();
});
