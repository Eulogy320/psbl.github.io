# Publication intake

Use this folder to prepare a new paper before adding it to the website. Each paper gets its own folder:

```text
publication-input/
└── 2026/
    └── short-paper-slug/
        ├── record.yaml
        ├── preview.png
        └── paper.pdf       # optional; only if redistribution is permitted
```

Copy `_template` for a new entry. Keep the slug lowercase and use one folder per paper.

## `record.yaml`

```yaml
id: doi:10.xxxx/xxxxx
title: "Full publication title"
authors:
  - First Author
  - Rodrigo A. Gutiérrez
publisher: Scientific publication
journal: Journal name
date: '2026-01-15'
date_precision: day
type: paper
link: https://doi.org/10.xxxx/xxxxx
tags:
  - nitrate
  - arabidopsis
  - systems biology
description: "Optional one-sentence summary."
preview: preview.png
pdf_source: https://doi.org/10.xxxx/xxxxx
```

Required fields are `id`, `title`, `authors`, `publisher`, `date`, `date_precision`, `type`, and `preview`. Add `journal` when the source is a journal article.

- `date_precision` can be `day`, `month`, or `year`.
- `type` can be `paper`, `book`, or `chapter`.
- `tags` power topic search and thematic browsing.
- `preview` is the first page shown beside the citation. Prefer PNG or WebP.
- `pdf_source` should be an official or legally shareable source. A PDF is optional.

## Publishing checklist

1. Copy `_template` to `publication-input/<year>/<short-paper-slug>/`.
2. Complete `record.yaml` and add the first-page image as `preview.png`.
3. Reconcile the citation in `_data/citations.yaml`.
4. Copy the preview to `images/papers/` and map the ID in `_data/citation_previews.yaml`.
5. Run `ruby _scripts/validate-publication-input.rb`.
6. Build and push the site.

The intake folder documents new entries; the existing `_data` files remain the source Jekyll uses for the live archive.
