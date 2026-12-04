(function () {
  function initMemberModal() {
    var portraits = document.querySelectorAll('[data-member-modal="true"]');
    if (!portraits.length || document.querySelector('.member-modal')) return;

    var modal = document.createElement('div');
    modal.className = 'member-modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = '' +
      '<div class="member-modal-backdrop" data-member-close></div>' +
      '<section class="member-modal-card" role="dialog" aria-modal="true" aria-labelledby="member-modal-name">' +
        '<button class="member-modal-close" type="button" data-member-close aria-label="Close profile">×</button>' +
          '<span class="member-modal-credit" aria-hidden="true">PSBL web · MG + MV</span>' +
          '<div class="member-modal-gif" aria-hidden="true"></div>' +
        '<img class="member-modal-phanpy" alt="" aria-hidden="true" />' +
        '<div class="member-modal-orbit" aria-hidden="true"><span></span><span></span><span></span></div>' +
        '<div class="member-modal-code" aria-hidden="true"><code>ATG CGT AAG TGG</code><code>python · networks.py</code><code>GATTACA · 010101</code></div>' +
        '<img class="member-modal-image" alt="" />' +
        '<div class="member-modal-copy">' +
          '<p class="member-modal-kicker">PSBL · LAB MEMBER</p>' +
          '<h2 id="member-modal-name"></h2>' +
          '<p class="member-modal-role"></p>' +
          '<p class="member-modal-affiliation"></p>' +
          '<p class="member-modal-summary"></p>' +
          '<a class="member-modal-profile" href="#">View full profile <span aria-hidden="true">→</span></a>' +
        '</div>' +
      '</section>';
    document.body.appendChild(modal);

    var lastFocused;
    var image = modal.querySelector('.member-modal-image');
    var name = modal.querySelector('#member-modal-name');
    var role = modal.querySelector('.member-modal-role');
    var affiliation = modal.querySelector('.member-modal-affiliation');
    var summary = modal.querySelector('.member-modal-summary');
    var profile = modal.querySelector('.member-modal-profile');
    var gif = modal.querySelector('.member-modal-gif');
    var phanpy = modal.querySelector('.member-modal-phanpy');
    var credit = modal.querySelector('.member-modal-credit');

    function close() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('member-modal-open');
      if (lastFocused) lastFocused.focus();
    }

    function open(card) {
      lastFocused = card;
      image.src = card.dataset.memberImage || '';
      image.alt = card.dataset.memberName || 'Lab member';
      name.textContent = card.dataset.memberName || 'PSBL member';
      role.textContent = card.dataset.memberRole || 'Plant Systems Biology Lab';
      affiliation.textContent = card.dataset.memberAffiliation || 'Plant Systems Biology Laboratory';
      summary.textContent = card.dataset.memberModalDescription || card.dataset.memberDescription || '';
      summary.hidden = !(card.dataset.memberModalDescription || card.dataset.memberDescription);
      profile.href = card.dataset.memberUrl || '#';
      var memberGif = card.dataset.memberGif;
      if (!memberGif && card.dataset.memberName === 'Matías González-Hernández') memberGif = '/psbl.github.io/images/members/matiG1.gif';
      gif.style.backgroundImage = memberGif ? "url('" + memberGif + "')" : '';
      gif.classList.toggle('is-visible', Boolean(memberGif));
      modal.classList.toggle('member-modal-has-gif', Boolean(memberGif));
      var isMatiasVergara = card.dataset.memberName === 'Matías Vergara';
      var isMatiasGonzalez = card.dataset.memberName === 'Matías González-Hernández';
      credit.classList.toggle('is-visible', isMatiasVergara || isMatiasGonzalez);
      phanpy.src = isMatiasVergara ? '/psbl.github.io/images/phanpy.gif' : '';
      phanpy.classList.toggle('is-visible', isMatiasVergara);
      var bioinformaticsMember = card.dataset.memberTheme === 'bioinformatics' || card.dataset.memberName === 'Matías Vergara';
      modal.classList.toggle('member-modal-bioinfo', bioinformaticsMember);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('member-modal-open');
      modal.querySelector('.member-modal-close').focus();
    }

    portraits.forEach(function (card) {
      card.addEventListener('click', function (event) {
        event.preventDefault();
        open(card);
      });
      card.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          open(card);
        }
      });
      card.setAttribute('aria-haspopup', 'dialog');
    });
    modal.addEventListener('click', function (event) {
      if (event.target.hasAttribute('data-member-close')) close();
    });
    profile.addEventListener('click', function (event) {
      if (!modal.classList.contains('member-modal-bioinfo')) return;
      event.preventDefault();
      var destination = profile.href;
      modal.classList.add('member-modal-launch');
      window.setTimeout(function () { window.location.href = destination; }, 720);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) close();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initMemberModal);
  else initMemberModal();
})();
