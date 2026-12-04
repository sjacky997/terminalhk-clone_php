# Repository Phases — Final Project Part I and Part II

This repository carries both parts of the project. This page states exactly where
Part I ends and Part II begins, so the two submissions can be read from one public
repository without guessing.

The history was not rewritten, no commit was back-dated, and no commit was moved
between phases after the fact.

---

## 1. Phase boundary

| Phase | Commits | Range | Dates | What it is |
|---|---:|---|---|---|
| **Part I** | 9 | `2b4edf9` … `81f5dc3` | 27 Oct – 22 Nov 2026 | Front-end build: page markup, layout, CSS, imagery, responsive rules. No XML, no session, no database. |
| **Part II** | 33 | `3700038` … `379777f` | 22 Nov – 4 Dec 2026 | Dynamic layer: XML data store, registration, login, password reset, XML-backed catalogue and detail pages, folder restructure, English comment pass, README. |

The dividing commit is **`3700038` — "feat: add shared XML, validation and mail layer"**,
the first commit that introduces `data/*.xml`, `SimpleXML`/`DOMDocument` reading and
the mail layer. Everything before it is Part I; everything from it onwards is Part II,
including the commits that finished the remaining pages.

Tags published for review:

- `part-i-final` → `81f5dc3` (the Part I state)
- `part-ii-final` → the last Part II commit on `main`

To read the Part I state without touching a working copy, open
`https://github.com/sjacky997/terminalhk-clone_php/tree/part-i-final`.

---

## 2. What Part I contains (`81f5dc3`)

Files that are not images:

```
LICENSE
README.md
config.php
index.php            home page
products.php         item page (all items)
faq.php              FAQ page
contact.php          contact page
gamebox.php          extra page
build.php            extra page
data/products.php    hard-coded PHP array used as page content
includes/header.php
includes/footer.php
includes/functions.php
views/home.php
views/components/product-card.php
views/components/product-grid.php
views/components/services.php
assets/css/styles.css
assets/js/main.js
assets/images/…      67 images
```

Required pages at this commit:

| Required page | File | Present in Part I |
|---|---|---|
| Home | `index.php` + `views/home.php` | yes |
| Item page | `products.php` | yes |
| FAQ | `faq.php` | yes |
| Contact | `contact.php` | yes |
| Login | — | no, added in `dccbf14` (Part II) |
| Register | — | no, added in `dccbf14` (Part II) |
| Forgot password | — | no, added in `dccbf14` (Part II) |
| Item detail | — | no, added in `d97f46d` (Part II) |

Explicitly: **only four of the eight required Part I pages exist in the Part I state.**
The account pages and the item detail page were written during Part II, in PHP, and are
submitted as Part II work. They are not presented here as Part I work.

The Part I code reads its content from `data/products.php`, a PHP array written by hand.
There is no XML file, no session start and no file write anywhere in the Part I state,
which is why Part I can be graded as a front-end submission.

---

## 3. What Part II adds (`3700038` onwards)

- `data/builds.xml`, `items.xml`, `faq.xml`, `users.xml`, `enquiries.xml` — the data store.
- `includes/xml.php`, `catalogue.php`, `mailer.php` — shared XML read/write, catalogue merge, SMTP client.
- `register.php`, `login.php`, `logout.php`, `forgot_password.php` — account flow with hashing, sessions, CSRF and a six-digit reset code.
- `product_detail.php`, and `products.php` / `index.php` / `faq.php` / `contact.php` rewritten to read from XML.
- `build.php` rewritten as the configurator (Tsoi Kit), `includes/catalogue.php` and `data/parts.xml` (James).
- `96287b1` moves `assets/css`, `assets/js`, `assets/images` to top-level `css/`, `js/`, `img/`, which is the structure required by both parts.
- `2649541`–`0cacb97` apply the Colorhunt palette, the mobile fixes and the English comment pass.
- `f3d2076` adds the project README and the Git timeline.

---

## 4. Points a reviewer should know

1. **There is no `.html` file in any commit.** The Part I pages are `.php` files that emit
   plain, static markup and share the header and footer through `includes/`; no PHP logic
   drives their content at `81f5dc3`. They were written as `.php` from the first commit
   because the layout was assembled from includes. Grading Part I means reading the markup
   in those files, not looking for `.html` extensions.
2. **The required folder names arrive late.** At `81f5dc3` the assets sit in `assets/css`,
   `assets/js` and `assets/images`; the top-level `img/`, `css/` and `js/` folders required
   by the brief were created in `96287b1`, which falls inside Part II.
3. **Four required pages are missing from Part I** — see the table in section 2.
4. **Two Part I images were placeholders.** `data/products.php` at `81f5dc3` still points a
   few product images at `placehold.co`; every image is local from the Part II commits onwards.
5. **One member committed in Part I.** All nine Part I commits are by Jacky
   (`sjacky997`). Tsoi Kit's first commit is `4d49bf6` (24 Nov) and James's first commit is
   `3e34421` (29 Nov); both fall in Part II. The Part I brief asks for every member's
   commits to be visible, and that requirement is not met in Phase 1.
6. **The contribution form in the repository** records the scores agreed for Part II
   (100 / 65 / 60, total 225 / 300, 3 December 2026).

---

## 5. Reading the two phases locally

```
git log --oneline 2b4edf9..81f5dc3        # Part I commits
git log --oneline 3700038..HEAD           # Part II commits
git checkout part-i-final                 # inspect the Part I state
git checkout main                         # return to the Part II state
```
