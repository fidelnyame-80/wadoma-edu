'use client';

import { useEffect, useRef, useState } from 'react';
import { school } from '../school';

export default function EnquiryForm() {
  const [receipt, setReceipt] = useState(null);
  const [ready, setReady] = useState(false);
  const form = useRef(null);
  const confirmation = useRef(null);

  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (receipt) confirmation.current?.focus();
  }, [receipt]);

  function fillSample() {
    const fields = form.current.elements;
    fields.parentName.value = 'Ama Mensah';
    fields.phone.value = '024 000 0000';
    fields.level.value = school.levels[1] ?? school.levels[0];
    fields.topic.value = school.topics[1] ?? school.topics[0];
    fields.message.value = 'Could you share the fee schedule for this entry level?';
    fields.parentName.setCustomValidity('');
    fields.phone.setCustomValidity('');
  }

  function submit(event) {
    event.preventDefault();
    const fields = event.currentTarget.elements;
    if (!fields.parentName.value.trim()) {
      fields.parentName.setCustomValidity('Enter a parent or guardian name.');
      fields.parentName.reportValidity();
      return;
    }
    const phone = fields.phone.value.replace(/[\s().-]/g, '');
    if (!/^\+?\d{9,15}$/.test(phone)) {
      fields.phone.setCustomValidity('Enter a valid phone number.');
      fields.phone.reportValidity();
      return;
    }
    setReceipt({ level: fields.level.value, topic: fields.topic.value });
  }

  if (receipt) {
    return (
      <div className="receipt">
        <h3 ref={confirmation} tabIndex={-1}>Demo enquiry complete</h3>
        <p>{receipt.level} · {receipt.topic}</p>
        <button className="button" onClick={() => setReceipt(null)}>Try another enquiry</button>
      </div>
    );
  }

  return (
    <form ref={form} onSubmit={submit} autoComplete="off">
      <fieldset disabled={!ready}>
        <div className="fields">
          <label>Parent or guardian name<input name="parentName" required maxLength={100} onInput={clearError} /></label>
          <label>Phone number<input name="phone" type="tel" required maxLength={24} onInput={clearError} /></label>
          <label>Entry level<select name="level" required defaultValue=""><option value="">Select an entry level</option>{school.levels.map(level => <option key={level}>{level}</option>)}</select></label>
          <label>Enquiry topic<select name="topic" required defaultValue=""><option value="">Select a topic</option>{school.topics.map(topic => <option key={topic}>{topic}</option>)}</select></label>
        </div>
        <label>Message (optional)<textarea name="message" rows={3} maxLength={600} /></label>
        <div className="actions">
          <button className="button" type="submit">Submit demo enquiry</button>
          <button className="sample" type="button" onClick={fillSample}>Use sample details</button>
        </div>
      </fieldset>
    </form>
  );
}

function clearError(event) {
  event.currentTarget.setCustomValidity('');
}
