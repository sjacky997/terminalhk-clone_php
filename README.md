# TerminalHK Clone — Group 5 Final Project (Part I + Part II)

**HKCT · 03CIT4053 Technology for Web Development · Final Project**
**Group 5 · Jacky 23577648 · James 25530933 · Tsoi Kit 25525116 · 8 December 2026**

The repository holds the two submissions in two separate folders, so each one can be
read on its own against its own brief:

| Folder | What it is | Brief |
|---|---|---|
| [`PartI/`](PartI) | Static front end: eight HTML pages, one stylesheet, two scripts, all images, the contribution form | Part I — rebuild a reference website with Bootstrap, HTML, CSS and JavaScript |
| [`PartII/`](PartII) | The same storefront driven by PHP and XML | Part II — add the dynamic layer without a database |

Part II is described below in full. The history was not rewritten: the folder split is a
single later commit that moves files, and the two phase tags still mark the original states
(see [PART_I_PART_II_SPLIT.md](PART_I_PART_II_SPLIT.md)).

`PartII/` is a responsive clone of the TerminalHK storefront, built with procedural PHP, XML data files, Bootstrap 5 and a custom CSS layer. The project reproduces the original site’s navigation, product catalogue, product detail pages, GameBox campaign page, FAQ, contact form and account flows without using a database.

![PHP](https://img.shields.io/badge/PHP-8.0%2B-777BB4?logo=php&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)
![Data](https://img.shields.io/badge/Data-XML-118AB2)
![License](https://img.shields.io/badge/License-Apache--2.0-464B71)

---

## Group 5

| Member | Student ID | Role |
|---|---|---|
| Jacky | 23577648 | Team Leader · Full-stack Development, Report & Slides |
| James | 25530933 | Parts Catalogue |
| Tsoi Kit | 25525116 | Build Configurator |

All three members present the final demonstration. The signed contribution declaration is in
[`PartI/group_contribution_form.pdf`](PartI/group_contribution_form.pdf) and
[`PartII/group_contribution_form.pdf`](PartII/group_contribution_form.pdf).

---

## Part I — static front end (`PartI/`)

`PartI/` follows the folder structure required by the Part I brief (Section 2.3):

```text
PartI/
├── index.html               # Home page: carousel, side cards, recommended / new / hot rows
├── products.html            # Item page: full catalogue, category sidebar, keyword filter
├── product-detail.html      # Item detail page: one item, description and specifications
├── login.html               # Login page
├── register.html            # Register page
├── forgot-password.html     # Forgot password page
├── faq.html                 # FAQ page: categories, keyword search, question list
├── contact.html             # Contact page: service channels, map, enquiry form
├── css/
│   └── styles.css           # All site styles: palette, layout, components, breakpoints
├── js/
│   ├── main.js              # Catalogue filter (keyword + category) on products.html
│   └── account.js           # Validation for the login, register and reset forms
├── img/                     # All images, referenced with relative paths
└── group_contribution_form.pdf
```

**How to open it.** No server is needed: open `PartI/index.html` in a browser. To read it
the way the grader will, serve the folder:

```bash
cd PartI
python3 -m http.server 8000
```

**Against the brief**

- **Framework:** Bootstrap 5.3 from the official CDN only (CSS and the JS bundle). No other
  third-party library, no paid theme.
- **Custom layer:** `css/styles.css` carries the reference site's look — the four-colour
  Colorhunt palette (`#464B71`, `#118AB2`, `#7CD5C7`, `#F2F2ED`), the single-line grid
  borders, 180 px product frames and the two-line title clamp.
- **Responsive:** nine breakpoints (`991.98`, `767.98`, `575.98`, `479.98`, `359.98` px plus
  the Bootstrap grid tiers), so desktop, tablet (~768 px) and phone (~375 px) all hold
  without a horizontal scrollbar.
- **Images:** all in `img/`, all relative, none external.
- **Navigation:** the five content pages sit in the header menu; the three account pages are
  linked from the top bar and from each other, so every page reaches all eight.
- **Comments:** each HTML, CSS and JS file opens with the group number, the three member
  names and student IDs, the date and the assignment title; major HTML sections carry an
  opening and a closing comment; the stylesheet explains every rule group in English.
- **Forms:** Part I is front end only, so the login, register, reset and enquiry forms
  validate in the browser and deliberately send nothing; the working handlers are in
  `PartII/`. A comment in each form says so.

---

## Project Overview

The site is an educational reconstruction of the TerminalHK shopping experience. It focuses on five areas:

- **Storefront layout** — top utility bar, logo header, mega-style navigation, search, carousel, side cards, product rows, service promises and a five-column footer.
- **Catalogue-driven content** — products, prices, specifications and category filters are read from `data/items.xml`; no product data is hard-coded in the page templates.
- **Small account system** — Gmail-only registration, login, logout and a six-digit password-reset flow, with password hashes stored in `data/users.xml`.
- **Build configurator** — 18 recommended builds are read from `data/builds.xml` and fill a 15-row parts table; each part carries a unit price, and the sum drives the subtotal and the simple-mode list. The 89 parts behind those builds are sold from `data/parts.xml` through `includes/catalogue.php`, so a part can be opened and added to the cart like any other product.
- **Shared-page components** — header, footer, product cards, product grids and service strips are reused across pages through `includes/` and `views/`.

### Main pages

| Page | Purpose |
|---|---|
| `index.php` | Home page: carousel, side cards, recommended products, new arrivals and hot sales |
| `products.php` | Product catalogue with keyword search and category filter |
| `product_detail.php` | Product information, description and specification table |
| `gamebox.php` | GameBox3 / GameBox3+ campaign page with features, comparison and specifications |
| `faq.php` | FAQ with category tabs and keyword search |
| `contact.php` | Contact details and XML-backed online enquiry form |
| `register.php` | Gmail-only account registration with server-side validation |
| `login.php` / `logout.php` | Session login and logout |
| `forgot_password.php` | Two-step password reset using a six-digit email code |

---

## Technology

| Layer | Implementation |
|---|---|
| Server | PHP 8.0+ (procedural, `strict_types` on the shared libraries) |
| Data | `SimpleXML` + `DOMDocument`; six XML stores under `data/` |
| Front end | Bootstrap 5.3, custom CSS, small vanilla-JS helpers |
| Icons | Inline SVG helpers; no Bootstrap Icons dependency |
| Mail | Self-written SMTP client or PHP `mail()`; local log driver for testing |
| Session security | HttpOnly / SameSite=Lax session cookie, CSRF tokens, output escaping |
| Hosting assumptions | Apache + PHP (XAMPP is sufficient); no MySQL import required |

---

## Repository Structure — `PartII/`

```text
terminalhk-clone_php/PartII/
├── index.php                    # Front controller for the home page
├── products.php                 # Catalogue search and category filter
├── product_detail.php           # Product detail page
├── build.php                    # Build configurator: parts table, recommended builds, subtotal
├── gamebox.php                  # GameBox campaign page
├── faq.php                      # FAQ search and category tabs
├── contact.php                  # Contact details + enquiry form
├── register.php                 # Registration
├── login.php / logout.php       # Session authentication
├── forgot_password.php          # Password reset
├── config.php                   # Timezone and base-path constants
│
├── includes/
│   ├── header.php               # Shared document head, top bar and navigation
│   ├── footer.php               # Service strip, footer links and copyright
│   ├── helpers.php              # Sessions, escaping, CSRF, validation, SVG icons
│   ├── xml.php                  # XML loading/saving and catalogue queries
│   ├── catalogue.php            # Merges items.xml with parts.xml into one <items> root
│   ├── functions.php            # Small display helpers
│   ├── mailer.php               # SMTP / mail() / log drivers
│   └── mail_config.example.php  # Template for local mail settings
│
├── views/
│   ├── home.php                 # Home-page sections
│   └── components/
│       ├── product-card.php
│       ├── product-grid.php
│       └── services.php
│
├── data/
│   ├── items.xml                # Product catalogue
│   ├── builds.xml               # 18 recommended builds and their parts
│   ├── parts.xml                # 89 parts used by the builds, sold as products
│   ├── users.xml                # Registered users and reset state
│   ├── faq.xml                  # FAQ questions, categories and answers
│   ├── enquiries.xml            # Contact-form submissions
│   └── .htaccess                # Denies direct HTTP access to XML/log files
│
├── css/styles.css               # Layout, palette tokens and responsive rules
├── js/main.js                   # Carousel and small UI behaviour
├── js/account.js                # Client-side validation for account forms
├── img/                         # Product, campaign, icon and footer imagery
└── README.md
```

The five required top-level asset folders are present: `css/`, `js/`, `img/`, `data/` and `includes/`. `views/` is an additional presentation-layer folder used for reusable page partials; it is not a replacement for any required folder.

---

## Getting Started

### Requirements

- PHP **8.0 or later**
- Apache with `.htaccess` support (XAMPP / MAMP is suitable)
- PHP extensions: `simplexml`, `dom`, `mbstring`, `openssl`
- A modern browser

No database server or SQL import is required. The application reads and writes XML files directly.

### 1. Place the project in the web root

Using XAMPP on macOS:

```bash
cd /Applications/XAMPP/htdocs
git clone https://github.com/sjacky997/terminalhk-clone_php.git
cd terminalhk-clone_php/PartII
```

The folder name does not need to match `config.php`; all page links are relative. Open:

```text
http://localhost/terminalhk-clone_php/PartII/
```

### 2. Make the XML data writable

Registration, password reset and the contact form all append to XML. The PHP/Apache user must be able to write the data directory and its files:

```bash
cd terminalhk-clone_php/PartII
chmod -R 775 data
```

If writes still fail, check that the Apache user owns or can write `data/users.xml`, `data/enquiries.xml` and `data/`.

### 3. Configure mail (optional for the basic demo)

Copy the example and keep the local file out of Git:

```bash
cp includes/mail_config.example.php includes/mail_config.local.php
```

For a local demonstration without sending email, use the log driver:

```php
<?php
return [
    'driver' => 'log',
];
```

The reset code is then written to `data/mail.log` (ignored by Git).

To send real messages, configure Gmail SMTP:

```php
<?php
return [
    'driver' => 'smtp',
    'host' => 'smtp.gmail.com',
    'port' => 587,
    'encryption' => 'tls',
    'username' => 'yourgroup@gmail.com',
    'password' => 'your-16-character-app-password',
    'from' => 'yourgroup@gmail.com',
    'from_name' => 'TerminalHK',
    'verify_peer' => true,
];
```

Gmail requires two-step verification and a generated App Password. `includes/mail_config.local.php` and `data/mail.log` are deliberately excluded from version control.

---

## Data Model

All data access goes through `includes/xml.php`. Pages do not read or write XML files directly.

### `data/items.xml`

Each `<item>` contains:

```xml
<item>
    <id>gamebox3</id>
    <name>GameBox3</name>
    <category>Gaming PC</category>
    <price>3799</price>
    <image>img/gamebox/C450M.jpg</image>
    <image_alt>GameBox3 簡約版機箱</image_alt>
    <summary>...</summary>
    <description>...</description>
    <featured>1</featured>
    <hot>1</hot>
    <created_at>2026-11-01</created_at>
    <specs>
        <spec name="處理器">Intel Core i3 四核心</spec>
    </specs>
</item>
```

`featured` controls the recommended row, `hot` controls the hot-sales row, and `created_at` orders the new-arrivals row.

### `data/builds.xml`

Holds the 18 recommended builds listed on the configurator page. Each `<build>` carries an `id` (`0`–`17`), the marketing name shown in the list (for example `$3400 AMD 細機文書組合`), and a `<parts>` list.

```xml
<build id="12">
    <name>$17100 INTEL x ASUS PBA全餐組合 (RTX5070)</name>
    <price>18513</price>
    <parts>
        <part field="1" price="1399">Intel Core Ultra 5 245KF 14 Cores</part>
        <part field="8" price="799">ASUS TUF Gaming GT301 ARGB ATX Case</part>
    </parts>
</build>
```

`field` is the index of the matching row in the 15-row parts table (`1` CPU through `13` keyboard/mouse). `price` is the unit price of that part, and the page sums those unit prices to produce the subtotal, so the stored `<price>` is a copy of that sum for reference rather than the number the page displays. A part priced `0` (an integrated GPU) reads as `已包含` in simple mode; a part typed into the table that is not in the catalogue is flagged `未定價` instead of counting as free.

### `data/parts.xml`

The shelf behind the configurator. It reuses the `items.xml` schema (`<items>` / `<item>` / `<id>` / `<name>` / `<category>` / `<price>` / `<image>` / `<specs>`) so no page needs a new loader. Entries are generated from `data/builds.xml`: every distinct part that carries a non-zero unit price becomes one item, and `<spec name="對應砌機組合零件">` stores the exact `<part>` text so the two files can be diffed mechanically.

89 items cover 8 categories: 顯示卡 15, 機箱 15, 中央處理器 14, 散熱器 14, 電源供應器 9, 主機板 8, 記憶體 8, SSD固態硬碟 6. The two integrated GPUs priced `0` (`內建 Radeon 顯示卡`, `內建 Intel UHD 顯示卡`) are deliberately excluded — they are not buyable parts. Images are the existing `img/categories/*.jpg` category shots, the same convention `items.xml` already uses.

### `data/users.xml`

Stores `id`, `name`, lower-case Gmail address, `password_hash`, `reset_code_hash`, `reset_expires_at` and `created_at`. Plain-text passwords and reset codes are never stored.

### `data/faq.xml`

Stores the question, one or more categories, an order value and an HTML answer inside CDATA. The page filters by category and searches both question and answer text.

### `data/enquiries.xml`

Stores contact-form submissions with `id`, `name`, `email`, `category`, `subject`, `message`, `status` and `created_at`.

---

## Key Behaviour

### Catalogue and search

- `products.php` builds the category list from the XML data rather than a hard-coded array.
- Keyword search checks product name, summary and category.
- Product images are resolved only when the stored path begins with `img/` and the file exists; otherwise the site falls back to the TerminalHK logo.
- `product_detail.php` returns 404 for an invalid or unknown product and 500 when the XML file cannot be read.

### Catalogue merge (`includes/catalogue.php`)

- `catalogue()` returns `items.xml` merged with `parts.xml` under one `<items>` root, so `all_items()`, `find_item()` and `search_items()` keep working and the product pages only swapped `load_xml(ITEMS_XML)` for `catalogue()`.
- The storefront therefore lists 97 products: the 8 curated items plus the 89 build parts.
- Written data still goes to `items.xml` only; `parts.xml` is read-only reference data and is never written by the site.

### Recommended builds (`build.php`)

- The 18 builds are read from `data/builds.xml`; the small PHP array in `build.php` is only a fallback for a missing XML file.
- Clicking a build copies its parts into the 15-row table and fills the simple-mode list with one unit price per row.
- The subtotal is the sum of the unit prices of the parts currently in the table; removing a part recalculates the subtotal and the total immediately, and an empty table shows `$0`.
- The build names, parts and unit prices are transcribed from the live TerminalHK customiser (`/pcSystem/customize/`). The displayed subtotal can therefore differ from the round number in the build name, exactly as it does on the live site.

### Accounts and password reset

- Registration accepts **`@gmail.com` addresses only**, normalises the address to lower case and rejects duplicates.
- Password policy: at least 8 characters, one uppercase letter, one lowercase letter, one digit and no whitespace.
- Passwords are stored with `password_hash()` and checked with `password_verify()`.
- Reset codes are six digits, hashed before storage and expire after **15 minutes**.
- The reset request does not reveal whether an email address is registered.

### Contact form

- Validates name, email, category, subject and message on the server.
- Verifies the CSRF token before writing.
- Appends a new `<enquiry>` node with status `new` and a timestamp.
- Escapes submitted values so characters such as `&`, `<` and `>` do not break the XML.

### Security and data protection

- Central `e()` helper escapes output before it is printed.
- Every POST form includes a CSRF token; tokens are compared with `hash_equals()`.
- Session cookies are `HttpOnly` and `SameSite=Lax`.
- `data/.htaccess` denies direct HTTP access to XML data and mail logs under Apache 2.4.
- Local mail credentials and logs are excluded by `.gitignore`.
- FAQ answers are filtered through a small allow-list of HTML tags before display.

---

## Responsive Design

The custom CSS defines breakpoints for desktop, tablet and mobile. The following areas were adjusted and manually checked:

- Compact header at **375 px**, including logo, navigation and chat button placement.
- Product grids collapse from four columns to two on small screens.
- New-arrival titles wrap onto two or three lines without one-character columns.
- Footer service strip becomes two columns; footer link columns remain readable.
- Tablet layout was checked at **768 px** in Chromium for navigation and product-column behaviour.

Primary manual checks were performed at **375 px**, **393 px** and **768 px**. The desktop layout remains the reference layout.

---

## Design System

The interface uses a four-colour Colorhunt palette:

| Token | Hex | Use |
|---|---|---|
| Navy | `#464B71` | Primary headings, dark UI text and footer structure |
| Blue | `#118AB2` | Links, focus states and primary accents |
| Mint | `#7CD5C7` | Highlight borders and supporting accents |
| Off-white | `#F2F2ED` | Page background and quiet section surfaces |

Palette source: [Colorhunt — 464b71118ab27cd5c7f2f2ed](https://colorhunt.co/palette/464b71118ab27cd5c7f2f2ed).

Source comments are written in English. User-facing copy, product names and interface labels remain in Traditional Chinese, as required for the TerminalHK storefront.

---

## Manual Test Checklist

- [x] Home page renders carousel, side cards and all three XML-driven product rows.
- [x] Catalogue keyword search and category filter return the expected products.
- [x] Product detail page loads specifications from XML and handles unknown IDs.
- [x] GameBox3 page renders features, comparison and specification sections.
- [x] A recommended build fills the 15-row parts table and the simple-mode list.
- [x] Removing a part recalculates the subtotal and the total; clearing every part shows `$0`.
- [x] The catalogue lists 97 products; a build part opens on `product_detail.php` with its price and category image.
- [x] `?q=中央處理器` returns the CPU parts and `?category=` still filters items and parts together.
- [x] FAQ category tabs and keyword search work against `faq.xml`.
- [x] Contact form rejects invalid input and appends a valid enquiry.
- [x] Registration rejects non-Gmail addresses, weak passwords and duplicate accounts.
- [x] Login accepts a registered account and rejects an incorrect password.
- [x] Password reset sends a six-digit code and accepts it within 15 minutes.
- [x] Logout clears the session and restores the guest header.
- [x] Mobile layout checked at 375 px; tablet layout checked at 768 px.
- [x] All PHP files pass `php -l` on the development machine.

---

## Development Timeline and Attribution

The commit history spans **27 October 2026 to 4 December 2026**. The table below lists the days on which work was committed, as recorded in Git. The per-day figures describe what was done; because follow-up commits keep being added to this repository, the table deliberately does not claim a fixed running total:

| Date | Work represented |
|---|---|
| 27 Oct 2026 | Initial repository setup and first scaffold |
| 28 Oct 2026 | Early contact page and second scaffold commit |
| 22 Nov 2026 | Feature integration, compliance fixes, responsive work, palette update, folder restructure and English comment pass |
| 24 Nov 2026 | Build configurator: auto-fill of the parts table from the recommended builds |
| 26 Nov 2026 | Build configurator: recommended builds moved from a PHP array to `data/builds.xml` |
| 27 Nov 2026 | `builds.xml`: unit price for every part; subtotal computed from the unit prices |
| 29 Nov 2026 | Parts catalogue (three commits), catalogue merge, configurator review fix against the live customiser, and repository housekeeping (this README and `.mailmap`) |
| 2 Dec 2026 | Removed the unused early mock from `data/` |
| 3 Dec 2026 | Top-bar link colour fix so the register button keeps its white label |
| 4 Dec 2026 | README figures, contribution form and slides aligned with the final scores |

**The integration day, 22 November, carries twenty-two of those commits**, when the Part I pages were converted to PHP and wired to the XML data layer; the remaining commits are spread across the other dates listed above.

Three identities authored commits on `main`: `sjacky997@gmail.com` (Jacky), `s2552511@student.ctihe.edu.hk` (Tsoi Kit, three commits for the build configurator) and James's GitHub noreply address (three commits for `data/parts.xml` and the catalogue merge). A committed `.mailmap` maps the members' display names so `git shortlog` and the GitHub commit list read `Jacky`, `Tsoi Kit` and `James` instead of the account handles; no commit in the history was rewritten.

Git was used mainly as an integration record rather than as a daily log:

- **Jacky** handled all page templates, the PHP/XML integration, the CSS layer, Git operations, the review of `builds.xml` and `parts.xml` against the live site, final testing, the written report and the presentation deck.
- **James** built the parts catalogue: `data/parts.xml` (the 89 parts behind the build combos) and the `includes/catalogue.php` merge layer, and refactored the product pages onto it.
- **Tsoi Kit** built the configurator feature (parts table, recommended builds, unit prices and subtotal).

The signed contribution form records the group’s agreed individual scores and should be read together with this section.

---

## Known Limitations

- The project demonstrates an **XML-backed storefront**, not a complete commerce backend. Checkout, payment, real order records and inventory management are outside the implemented scope; cart and order controls are interface placeholders.
- `data/items.xml` contains a **sample catalogue** used for the assignment, not the full TerminalHK product range.
- `data/parts.xml` is generated from `builds.xml`; if a build part is renamed or repriced, the parts file has to be regenerated, otherwise the configurator and the shelf disagree.
- `data/builds.xml` mirrors the live customiser's 18 recommended builds as they stood on 27 November 2026. Unit prices and part availability will drift as the shop reprices, and the stored `<price>` values must be kept equal to the sum of their parts when the file is edited.
- The password-reset flow depends on mail configuration. Without a local SMTP setup, use the `log` driver and read `data/mail.log`.
- XML writes require correct filesystem permissions. A read-only `data/` directory will cause registration and enquiry submissions to fail gracefully.
- The repository history is concentrated on the final integration day, as stated above. This is a record of how the work was committed, not a claim of continuous two-week development.

---

## License and Notice

Released under the [Apache License 2.0](LICENSE).

This project was created for HKCT coursework and is not affiliated with TerminalHK. TerminalHK names, product imagery and brand materials remain the property of their respective owners and are used here for educational reference only.
