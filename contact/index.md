---
title: Contact
nav:
  order: 5
  tooltip: Email, address, and location
---

<span class="contact-page-marker" aria-hidden="true"></span>

<section class="contact-intro">
  <div class="contact-intro-copy">
    <p class="eyebrow">PLANT SYSTEMS BIOLOGY LAB · PUC CHILE</p>
    <h1>Come say hello.</h1>
    <p>For collaborations, student opportunities, media requests, or questions about our research, write to us and a member of the lab will get back to you.</p>
    <div class="contact-intro-links">
      <a href="mailto:laboratorio.rg@gmail.com">laboratorio.rg@gmail.com <span>↗</span></a>
      <a href="https://www.instagram.com/psblab_/" target="_blank" rel="noopener">@psblab_ on Instagram <span>↗</span></a>
    </div>
  </div>
  <figure class="contact-intro-image">
    <img src="{{ '/images/grupal_pic.png' | relative_url }}" alt="Members of the Plant Systems Biology Lab">
    <figcaption>Plant Systems Biology Lab · Santiago, Chile</figcaption>
  </figure>
</section>

<section class="contact-workspace">
  <div class="contact-form-panel">
    <p class="eyebrow">SEND A NOTE</p>
    <h2>What can we help with?</h2>
    <p class="contact-form-lede">A few details help us send your message to the right person.</p>
    <form id="psbl-contact-form" class="contact-form">
      <div class="contact-form-row">
        <label>Name <span>*</span><input name="name" type="text" autocomplete="name" required></label>
        <label>Email <span>*</span><input name="email" type="email" autocomplete="email" required></label>
      </div>
      <label>I'm writing about
        <select name="reason" id="contact-reason">
          <option value="general">A general question</option>
          <option value="collaboration">A research collaboration</option>
          <option value="join">Joining the lab</option>
          <option value="media">Media or outreach</option>
          <option value="publication">A publication or data</option>
        </select>
      </label>
      <div class="contact-conditional" data-reason="collaboration" hidden>
        <label>Institution or group <input name="institution" type="text"></label>
      </div>
      <div class="contact-conditional" data-reason="join" hidden>
        <label>Career stage
          <select name="career_stage">
            <option value="undergraduate">Undergraduate</option>
            <option value="graduate">Graduate student</option>
            <option value="postdoc">Postdoctoral researcher</option>
            <option value="other">Other</option>
          </select>
        </label>
      </div>
      <div class="contact-conditional" data-reason="media" hidden>
        <label>Deadline, if any <input name="deadline" type="text" placeholder="e.g. 15 March"></label>
      </div>
      <label>Message <span>*</span><textarea name="message" rows="5" required></textarea></label>
      <button class="button" type="submit">Prepare email <span aria-hidden="true">↗</span></button>
      <p class="contact-form-note">This opens your email app with the message filled in. We usually reply during university working hours.</p>
    </form>
  </div>

  <aside class="contact-visit">
    <div class="contact-visit-heading">
      <p class="eyebrow">VISIT US</p>
      <h2>Find the lab</h2>
      <p>Department of Molecular Genetics and Microbiology<br>Faculty of Biological Sciences<br>Pontificia Universidad Católica de Chile</p>
    </div>
    <div class="contact-map-wrap">
      <iframe title="Map showing Pontificia Universidad Católica de Chile, San Joaquín campus" src="https://www.google.com/maps?q=Pontificia+Universidad+Cat%C3%B3lica+de+Chile+Campus+San+Joaqu%C3%ADn&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    </div>
    <a class="contact-map-link" href="https://maps.app.goo.gl/va6MSXCT2dhtYNNL8" target="_blank" rel="noopener">Open directions in Google Maps <span>↗</span></a>
  </aside>
</section>

<section class="contact-resources">
  <p class="eyebrow">OPEN SCIENCE &amp; TOOLS</p>
  <h2>Explore what we build</h2>
  <div class="resource-links">
    <a href="https://github.com/Eulogy320/psbl.github.io" target="_blank" rel="noopener"><span>GitHub</span><small>Website and lab resources ↗</small></a>
    <a href="https://hub.docker.com/repository/docker/psblab/" target="_blank" rel="noopener"><span>Docker Hub</span><small>Computational tools and images ↗</small></a>
    <a href="{{ '/publications/' | relative_url }}"><span>Publications</span><small>Read our scientific work ↗</small></a>
  </div>
</section>

<script>
  (() => {
    const form = document.querySelector('#psbl-contact-form');
    const reason = document.querySelector('#contact-reason');
    const conditional = document.querySelectorAll('.contact-conditional');
    if (!form || !reason) return;
    const updateFields = () => conditional.forEach((field) => { field.hidden = field.dataset.reason !== reason.value; });
    reason.addEventListener('change', updateFields);
    updateFields();
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const subject = `[PSBL website] ${reason.options[reason.selectedIndex].text}`;
      const lines = [`Name: ${data.get('name')}`, `Email: ${data.get('email')}`, `Topic: ${reason.options[reason.selectedIndex].text}`];
      if (data.get('institution')) lines.push(`Institution: ${data.get('institution')}`);
      if (data.get('career_stage')) lines.push(`Career stage: ${data.get('career_stage')}`);
      if (data.get('deadline')) lines.push(`Deadline: ${data.get('deadline')}`);
      lines.push('', data.get('message'));
      window.location.href = `mailto:laboratorio.rg@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\\n'))}`;
    });
  })();
</script>
