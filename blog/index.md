---
title: Blog
nav:
  order: 4
  tooltip: Lab updates and news
---

<div class="instagram-profile">
  <div class="instagram-profile-head">
    <img class="instagram-avatar" src="{{ '/images/logo.png' | relative_url }}" alt="PSBL logo">
    <div class="instagram-profile-info">
      <div class="instagram-profile-title">
        <h1>psblab_</h1>
        <a class="instagram-follow" href="https://www.instagram.com/psblab_/" target="_blank" rel="noopener">View on Instagram</a>
      </div>
      <p class="instagram-profile-name">Plant Systems Biology Lab</p>
      <p class="instagram-profile-bio">Researching how plants sense, signal, and grow through systems biology, molecular genetics, genomics, and bioinformatics.</p>
      <a class="instagram-profile-link" href="{{ '/research/' | relative_url }}">Pontificia Universidad Católica de Chile · Research</a>
    </div>
  </div>
</div>

<div class="instagram-feed-heading">
  <h2>Lab updates</h2>
  <p>Research, people, plants, and the ideas shaping our work.</p>
</div>

<div class="instagram-grid">
  {% for post in site.data.instagram_posts %}
    <a class="instagram-post" href="{{ post.url }}" target="_blank" rel="noopener" title="{{ post.caption | strip_newlines | escape }}">
      <img src="{{ '/images/instagram/' | append: post.image | relative_url }}" alt="{{ post.caption | strip_newlines | truncate: 120 | escape }}" loading="lazy">
      <span class="instagram-post-overlay">{{ post.date | date: "%d %b %Y" }}</span>
    </a>
  {% endfor %}
</div>
