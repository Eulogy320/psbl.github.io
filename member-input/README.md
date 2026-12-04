# Lab member intake

Use this folder to prepare a new or updated member profile. Each person gets one folder:

```text
member-input/
└── short-name/
    ├── member.md
    ├── portrait.webp       # photo shown in Lab Members
    └── preview.gif         # optional animated preview shown after clicking
```

Copy `_template` for a new person. Keep the folder slug lowercase and stable.

## `member.md` format

The file uses YAML front matter followed by the full profile text:

```yaml
name: Full Name
image: images/members/portrait.webp
profile_gif: images/members/preview.gif
description: Short label shown on the team card
modal_description: Text shown in the clickable preview
status: current
role: Research Assistant
profile_role: Research Assistant
theme: default
order: 40
aliases:
  - Name variation
links:
  home-page: https://example.org
  email: person@example.org
  orcid: 0000-0000-0000-0000
  github: username
  linkedin: username
  instagram: username
publications:
  - title: Selected paper title
    journal: Journal name
    year: 2026
    url: https://doi.org/10.xxxx/xxxxx
    image: images/papers/paper-cover.png
---

Full profile text goes here.
```

## What controls what

- `image`: portrait on the Lab Members grid and full profile.
- `profile_gif`: animated background in the clickable preview modal. Leave blank when not needed.
- `theme`: visual profile theme. Use `bioinformatics` for the specialized Matías Vergara style or `default` for the standard profile.
- `modal_description`: preview text before the visitor opens the full profile.
- `description`: short text under the person’s name in the team grid.
- `role` and `profile_role`: category and displayed English role.
- `order`: position in the Lab Members ordering.
- `links`: social and contact buttons. The key determines the icon.
- `publications`: optional papers shown on the full profile.

Supported link keys include `home-page`, `email`, `orcid`, `github`, `linkedin`, and `instagram`.

## Add, edit, or remove a member

1. Copy `_template` to `member-input/<short-name>/`.
2. Add the portrait and optional GIF.
3. Complete `member.md`.
4. Copy the finalized Markdown file to `_members/<short-name>.md`.
5. Copy image assets to `images/members/` and verify the paths in front matter.
6. Run `ruby _scripts/validate-member-input.rb`.
7. Build and push the site.

To remove a member, remove their `_members/<short-name>.md` file and assets only after confirming they should no longer appear publicly. Alumni should be moved to the PSBLitos/alumni content instead of deleting their history.
