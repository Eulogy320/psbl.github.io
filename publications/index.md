---
title: Publications
nav:
  order: 2
  tooltip: Published works
---

# {% include icon.html icon="fa-solid fa-book-open" %}Publications

This archive is based primarily on Rodrigo Gutiérrez's CV (CV RG). Historical VirtualPlant records are used only to add unique publications that are missing from the CV, with duplicates removed.

{% assign publication_count = site.data.citations | size %}
<div class="publication-count" aria-label="{{ publication_count }} publications in Publications">
  <span class="publication-count-number">{{ publication_count }}</span>
  <span class="publication-count-label">publications</span>
</div>

<h2 class="publication-count-heading">{{ publication_count }} publications in our archive</h2>

{% include section.html %}

## Highlighted

{% include citation.html lookup="doi:10.1002/ece3.73758" style="rich" %}

{% include section.html %}

## 2026 · Recent RG papers

<div class="rg-paper-grid rg-paper-grid-featured">
  <article class="rg-paper-card">
    <img src="{{ '/images/papers/doi-10.1002_ece3.73758.png' | relative_url }}" alt="First page preview: Complex History of Organellar Introgression in Nothofagus Trees" loading="lazy">
    <p><a href="https://doi.org/10.1002/ece3.73758" target="_blank" rel="noopener">Complex History of Organellar Introgression in Nothofagus Trees</a></p>
  </article>
  <article class="rg-paper-card">
    <img src="{{ '/images/papers/doi-10.1016_j.xpro.2026.104350.png' | relative_url }}" alt="First page preview: Protocol to study mRNA levels during endoreplication" loading="lazy">
    <p><a href="https://doi.org/10.1016/j.xpro.2026.104350" target="_blank" rel="noopener">Protocol to study mRNA levels during endoreplication</a></p>
  </article>
  <article class="rg-paper-card">
    <img src="{{ '/images/papers/doi-10.1093_jxb_erag005.png' | relative_url }}" alt="First page preview: NSP1 and NLP9 under nitrogen deficiency" loading="lazy">
    <p><a href="https://doi.org/10.1093/jxb/erag005" target="_blank" rel="noopener">NSP1 and NLP9 under nitrogen deficiency</a></p>
  </article>
</div>

## RG PDF archive · first-page previews

The previews below were generated from the PDF collection supplied by the laboratory.

<div class="rg-paper-grid">
{% for paper in site.data.rg_papers %}
  <article class="rg-paper-card">
    <img src="{{ paper.image | relative_url }}" alt="First page preview: {{ paper.file }}" loading="lazy">
    <p>{{ paper.file }}</p>
  </article>
{% endfor %}
</div>

## All publications

{% include search-box.html %}

{% include search-info.html %}

{% include list.html data="citations" component="citation" style="rich" %}

