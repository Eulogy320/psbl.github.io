---
title: Publications
description: Scientific publications from the Plant Systems Biology Lab at Pontificia Universidad Católica de Chile.
nav:
  order: 2
  tooltip: Published works
---

# {% include icon.html icon="fa-solid fa-book-open" %}Publications

This archive is based primarily on Rodrigo Gutiérrez's CV (CV RG). Historical VirtualPlant records are used only to add unique publications that are missing from the CV, with duplicates removed.

<div class="publications-page">

{% assign publication_count = site.data.citations | size %}
{% assign publication_years = site.data.citations | group_by_exp: "citation", "citation.date | date: '%Y'" | sort: "name" | reverse %}
{% assign publication_types = site.data.citations | group_by: "publisher" | sort: "name" %}
<div class="publication-count" aria-label="{{ publication_count }} publications in Publications">
  <span class="publication-count-number">{{ publication_count }}</span>
  <span class="publication-count-label">publications</span>
</div>

<h2 class="publication-count-heading">{{ publication_count }} publications in our archive</h2>

{% include section.html %}

## Highlighted

{% include citation.html lookup="doi:10.1002/ece3.73758" style="rich" %}

{% include section.html %}

## All publications

<section class="publication-filters" aria-labelledby="publication-filter-title">
  <div class="publication-filters-heading">
    <div>
      <p class="eyebrow">Explore the archive</p>
      <h2 id="publication-filter-title">Find a publication</h2>
    </div>
    <span class="publication-filter-icon" aria-hidden="true">{% include icon.html icon="fa-solid fa-filter" %}</span>
  </div>

  <div class="publication-filter-grid">
    <label class="publication-filter-field publication-filter-search">
      <span>Search</span>
      <input id="publication-search" type="search" placeholder="Title, author, keyword…" autocomplete="off">
    </label>
    <label class="publication-filter-field">
      <span>Year</span>
      <select id="publication-year">
        <option value="">All years</option>
        {% for year in publication_years %}
          <option value="{{ year.name }}">{{ year.name }}</option>
        {% endfor %}
      </select>
    </label>
    <label class="publication-filter-field">
      <span>Type</span>
      <select id="publication-type">
        <option value="">All types</option>
        {% for type in publication_types %}
          {% if type.name and type.name != "" %}
            <option value="{{ type.name | downcase | xml_escape }}">{{ type.name }}</option>
          {% endif %}
        {% endfor %}
      </select>
    </label>
    <label class="publication-filter-field">
      <span>Author</span>
      <input id="publication-author" type="search" placeholder="e.g. Gutiérrez" autocomplete="off">
    </label>
    <label class="publication-filter-field">
      <span>Topic</span>
      <input id="publication-topic" type="search" placeholder="e.g. nitrate, Arabidopsis" autocomplete="off">
    </label>
    <label class="publication-filter-field">
      <span>DOI</span>
      <input id="publication-doi" type="search" placeholder="10.…" autocomplete="off" spellcheck="false">
    </label>
  </div>

  <div class="publication-topics" aria-label="Browse publications by topic">
    <span>Browse by topic</span>
    <div class="publication-topic-chips">
      <button type="button" class="publication-topic-chip" data-topic-filter="nitrate">Nitrate &amp; nutrient signaling</button>
      <button type="button" class="publication-topic-chip" data-topic-filter="systems biology">Systems biology</button>
      <button type="button" class="publication-topic-chip" data-topic-filter="genomic">Genomics &amp; networks</button>
      <button type="button" class="publication-topic-chip" data-topic-filter="arabidopsis">Arabidopsis &amp; development</button>
      <button type="button" class="publication-topic-chip" data-topic-filter="plant-microbe">Plant–microbe interactions</button>
      <button type="button" class="publication-topic-chip" data-topic-filter="ecolog">Ecology &amp; biodiversity</button>
      <button type="button" class="publication-topic-chip" data-topic-filter="protocol">Protocols &amp; methods</button>
    </div>
  </div>

  <div class="publication-filter-footer">
    <p id="publication-filter-status" role="status" aria-live="polite"></p>
    <button id="publication-filter-reset" type="button">Clear filters</button>
  </div>
</section>

<div class="publications-list">
{% include list.html data="citations" component="citation" style="rich" %}
</div>

</div>

