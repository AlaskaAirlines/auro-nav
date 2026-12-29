<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../docs/api.md) -->
<!-- The below content is automatically added from ./../docs/api.md -->

# auro-anchorlink

A link that jumps to a section of the same page, used inside `auro-nav` to build anchor navigation.

### Properties and attributes

| Properties | Attributes | Modifiers | Type    | Default | Category | Relevant when    | Description                                                                                                                                                                                                                                                                                                                                                                                         |
| ---------- | ---------- | --------- | ------- | ------- | -------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| active     | active     |           | boolean |         | behavior |                  | Marks the link as the active link in the parent `auro-nav`. Selecting the link sets it.                                                                                                                                                                                                                                                                                                             |
| href       | href       |           | string  |         | behavior |                  | Sets the address the link goes to, such as `/trips` or `https://www.alaskaair.com` (the link's `href`). Without a usable `href`, a standard or `nav` link without a `role` shows its content as plain text, and a `cta` link renders as a button.<br><br>Security: a `javascript:`, `data:`, or `vbscript:` address could run code, so the link drops it, but don't pass untrusted input as `href`. |
| fluid      | fluid      |           | boolean |         | ui       | `type === 'cta'` | Stretches the link to fill the width of its container. Applies only when `type="cta"`.                                                                                                                                                                                                                                                                                                              |

### Methods

| Name     | Parameters                                                    | Return | Description                                              |
| -------- | ------------------------------------------------------------- | ------ | -------------------------------------------------------- |
| register | `name` (string) - The tag name to register the element under. |        | Registers the element with the browser under a tag name. |

### Events

| Name                     | Description                                                           |
| ------------------------ | --------------------------------------------------------------------- |
| auroAnchorLink-activated | Fires when the link becomes the active link in the parent `auro-nav`. |

### Slots

| Name      | Category | Description                                         |
| --------- | -------- | --------------------------------------------------- |
| (default) | ui       | The link's visible content: text, an icon, or both. |

### CSS shadow parts

| Name       | Description                                                                                                           |
| ---------- | --------------------------------------------------------------------------------------------------------------------- |
| link       | The inner `<a>` element, rendered when the link has a usable `href` or a `role`, unless `type` is `cta`.              |
| targetIcon | The new-window or external-link icon shown after the content when `target="_blank"` and the link has a usable `href`. |

### CSS custom properties

| Name                                                    | Relevant when    | Description                                                                              |
| ------------------------------------------------------- | ---------------- | ---------------------------------------------------------------------------------------- |
| --ds-auro-hyperlink-default-color-default               | `type !== 'cta'` | Text color of the link in its default state on light backgrounds.                        |
| --ds-auro-hyperlink-default-color-inverse               | `type !== 'cta'` | Text color of the link in its default state on dark backgrounds.                         |
| --ds-auro-hyperlink-default-container-color-default     | `type !== 'cta'` | Background color of the link in its default state on light backgrounds.                  |
| --ds-auro-hyperlink-default-container-color-inverse     | `type !== 'cta'` | Background color of the link in its default state on dark backgrounds.                   |
| --ds-auro-hyperlink-default-outline-color-default       | `type !== 'cta'` | Outline color of the link in its default state on light backgrounds.                     |
| --ds-auro-hyperlink-default-outline-color-inverse       | `type !== 'cta'` | Outline color of the link in its default state on dark backgrounds.                      |
| --ds-auro-hyperlink-default-border-color-default        | `type !== 'cta'` | Border color of the link in its default state on light backgrounds.                      |
| --ds-auro-hyperlink-default-border-color-inverse        | `type !== 'cta'` | Border color of the link in its default state on dark backgrounds.                       |
| --ds-auro-hyperlink-visited-color-default               | `type !== 'cta'` | Text color of the link after it has been visited on light backgrounds.                   |
| --ds-auro-hyperlink-visited-color-inverse               | `type !== 'cta'` | Text color of the link after it has been visited on dark backgrounds.                    |
| --ds-auro-hyperlink-visited-container-color-default     | `type !== 'cta'` | Background color of the link after it has been visited on light backgrounds.             |
| --ds-auro-hyperlink-visited-container-color-inverse     | `type !== 'cta'` | Background color of the link after it has been visited on dark backgrounds.              |
| --ds-auro-hyperlink-visited-outline-color-default       | `type !== 'cta'` | Outline color of the link after it has been visited on light backgrounds.                |
| --ds-auro-hyperlink-visited-outline-color-inverse       | `type !== 'cta'` | Outline color of the link after it has been visited on dark backgrounds.                 |
| --ds-auro-hyperlink-visited-border-color-default        | `type !== 'cta'` | Border color of the link after it has been visited on light backgrounds.                 |
| --ds-auro-hyperlink-visited-border-color-inverse        | `type !== 'cta'` | Border color of the link after it has been visited on dark backgrounds.                  |
| --ds-auro-hyperlink-focus-color-default                 | `type !== 'cta'` | Text color of the link when it has keyboard focus on light backgrounds.                  |
| --ds-auro-hyperlink-focus-color-inverse                 | `type !== 'cta'` | Text color of the link when it has keyboard focus on dark backgrounds.                   |
| --ds-auro-hyperlink-focus-container-color-default       | `type !== 'cta'` | Background color of the link when it has keyboard focus on light backgrounds.            |
| --ds-auro-hyperlink-focus-container-color-inverse       | `type !== 'cta'` | Background color of the link when it has keyboard focus on dark backgrounds.             |
| --ds-auro-hyperlink-focus-outline-color-default         | `type !== 'cta'` | Outline color of the link when it has keyboard focus on light backgrounds.               |
| --ds-auro-hyperlink-focus-outline-color-inverse         | `type !== 'cta'` | Outline color of the link when it has keyboard focus on dark backgrounds.                |
| --ds-auro-hyperlink-focus-border-color-default          | `type !== 'cta'` | Border color of the link when it has keyboard focus on light backgrounds.                |
| --ds-auro-hyperlink-focus-border-color-inverse          | `type !== 'cta'` | Border color of the link when it has keyboard focus on dark backgrounds.                 |
| --ds-auro-hyperlink-hover-color-default                 | `type !== 'cta'` | Text color of the link when you hover over it on light backgrounds.                      |
| --ds-auro-hyperlink-hover-color-inverse                 | `type !== 'cta'` | Text color of the link when you hover over it on dark backgrounds.                       |
| --ds-auro-hyperlink-hover-container-color-default       | `type !== 'cta'` | Background color of the link when you hover over it on light backgrounds.                |
| --ds-auro-hyperlink-hover-container-color-inverse       | `type !== 'cta'` | Background color of the link when you hover over it on dark backgrounds.                 |
| --ds-auro-hyperlink-hover-outline-color-default         | `type !== 'cta'` | Outline color of the link when you hover over it on light backgrounds.                   |
| --ds-auro-hyperlink-hover-outline-color-inverse         | `type !== 'cta'` | Outline color of the link when you hover over it on dark backgrounds.                    |
| --ds-auro-hyperlink-hover-border-color-default          | `type !== 'cta'` | Border color of the link when you hover over it on light backgrounds.                    |
| --ds-auro-hyperlink-hover-border-color-inverse          | `type !== 'cta'` | Border color of the link when you hover over it on dark backgrounds.                     |
| --ds-auro-hyperlink-nav-default-color-default           | `type !== 'cta'` | Text color of the navigation link in its default state on light backgrounds.             |
| --ds-auro-hyperlink-nav-default-color-inverse           | `type !== 'cta'` | Text color of the navigation link in its default state on dark backgrounds.              |
| --ds-auro-hyperlink-nav-default-container-color-default | `type !== 'cta'` | Background color of the navigation link in its default state on light backgrounds.       |
| --ds-auro-hyperlink-nav-default-container-color-inverse | `type !== 'cta'` | Background color of the navigation link in its default state on dark backgrounds.        |
| --ds-auro-hyperlink-nav-default-outline-color-default   | `type !== 'cta'` | Outline color of the navigation link in its default state on light backgrounds.          |
| --ds-auro-hyperlink-nav-default-outline-color-inverse   | `type !== 'cta'` | Outline color of the navigation link in its default state on dark backgrounds.           |
| --ds-auro-hyperlink-nav-default-border-color-default    | `type !== 'cta'` | Border color of the navigation link in its default state on light backgrounds.           |
| --ds-auro-hyperlink-nav-default-border-color-inverse    | `type !== 'cta'` | Border color of the navigation link in its default state on dark backgrounds.            |
| --ds-auro-hyperlink-nav-visited-color-default           | `type !== 'cta'` | Text color of the navigation link after it has been visited on light backgrounds.        |
| --ds-auro-hyperlink-nav-visited-color-inverse           | `type !== 'cta'` | Text color of the navigation link after it has been visited on dark backgrounds.         |
| --ds-auro-hyperlink-nav-visited-container-color-default | `type !== 'cta'` | Background color of the navigation link after it has been visited on light backgrounds.  |
| --ds-auro-hyperlink-nav-visited-container-color-inverse | `type !== 'cta'` | Background color of the navigation link after it has been visited on dark backgrounds.   |
| --ds-auro-hyperlink-nav-visited-outline-color-default   | `type !== 'cta'` | Outline color of the navigation link after it has been visited on light backgrounds.     |
| --ds-auro-hyperlink-nav-visited-outline-color-inverse   | `type !== 'cta'` | Outline color of the navigation link after it has been visited on dark backgrounds.      |
| --ds-auro-hyperlink-nav-visited-border-color-default    | `type !== 'cta'` | Border color of the navigation link after it has been visited on light backgrounds.      |
| --ds-auro-hyperlink-nav-visited-border-color-inverse    | `type !== 'cta'` | Border color of the navigation link after it has been visited on dark backgrounds.       |
| --ds-auro-hyperlink-nav-focus-color-default             | `type !== 'cta'` | Text color of the navigation link when it has keyboard focus on light backgrounds.       |
| --ds-auro-hyperlink-nav-focus-color-inverse             | `type !== 'cta'` | Text color of the navigation link when it has keyboard focus on dark backgrounds.        |
| --ds-auro-hyperlink-nav-focus-container-color-default   | `type !== 'cta'` | Background color of the navigation link when it has keyboard focus on light backgrounds. |
| --ds-auro-hyperlink-nav-focus-container-color-inverse   | `type !== 'cta'` | Background color of the navigation link when it has keyboard focus on dark backgrounds.  |
| --ds-auro-hyperlink-nav-focus-outline-color-default     | `type !== 'cta'` | Outline color of the navigation link when it has keyboard focus on light backgrounds.    |
| --ds-auro-hyperlink-nav-focus-outline-color-inverse     | `type !== 'cta'` | Outline color of the navigation link when it has keyboard focus on dark backgrounds.     |
| --ds-auro-hyperlink-nav-focus-border-color-default      | `type !== 'cta'` | Border color of the navigation link when it has keyboard focus on light backgrounds.     |
| --ds-auro-hyperlink-nav-focus-border-color-inverse      | `type !== 'cta'` | Border color of the navigation link when it has keyboard focus on dark backgrounds.      |
| --ds-auro-hyperlink-nav-hover-color-default             | `type !== 'cta'` | Text color of the navigation link when you hover over it on light backgrounds.           |
| --ds-auro-hyperlink-nav-hover-color-inverse             | `type !== 'cta'` | Text color of the navigation link when you hover over it on dark backgrounds.            |
| --ds-auro-hyperlink-nav-hover-container-color-default   | `type !== 'cta'` | Background color of the navigation link when you hover over it on light backgrounds.     |
| --ds-auro-hyperlink-nav-hover-container-color-inverse   | `type !== 'cta'` | Background color of the navigation link when you hover over it on dark backgrounds.      |
| --ds-auro-hyperlink-nav-hover-outline-color-default     | `type !== 'cta'` | Outline color of the navigation link when you hover over it on light backgrounds.        |
| --ds-auro-hyperlink-nav-hover-outline-color-inverse     | `type !== 'cta'` | Outline color of the navigation link when you hover over it on dark backgrounds.         |
| --ds-auro-hyperlink-nav-hover-border-color-default      | `type !== 'cta'` | Border color of the navigation link when you hover over it on light backgrounds.         |
| --ds-auro-hyperlink-nav-hover-border-color-inverse      | `type !== 'cta'` | Border color of the navigation link when you hover over it on dark backgrounds.          |

# auro-breadcrumb

A link in a breadcrumb trail that points to one level of the site, used inside `auro-nav`. The last breadcrumb, which has no `href`, shows the current page in a muted color with no divider after it.

### Properties and attributes

| Properties | Attributes | Modifiers | Type   | Default | Category | Description                                                                                                                                                                                                                                                                                                                                                                                         |
| ---------- | ---------- | --------- | ------ | ------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| href       | href       |           | string |         | behavior | Sets the address the link goes to, such as `/trips` or `https://www.alaskaair.com` (the link's `href`). Without a usable `href`, a standard or `nav` link without a `role` shows its content as plain text, and a `cta` link renders as a button.<br><br>Security: a `javascript:`, `data:`, or `vbscript:` address could run code, so the link drops it, but don't pass untrusted input as `href`. |

### Methods

| Name     | Parameters                                                    | Return | Description                                              |
| -------- | ------------------------------------------------------------- | ------ | -------------------------------------------------------- |
| register | `name` (string) - The tag name to register the element under. |        | Registers the element with the browser under a tag name. |

### Slots

| Name      | Category | Description                                         |
| --------- | -------- | --------------------------------------------------- |
| (default) | ui       | The link's visible content: text, an icon, or both. |

### CSS shadow parts

| Name       | Description                                                                                                           |
| ---------- | --------------------------------------------------------------------------------------------------------------------- |
| link       | The inner `<a>` element, rendered when the link has a usable `href` or a `role`, unless `type` is `cta`.              |
| targetIcon | The new-window or external-link icon shown after the content when `target="_blank"` and the link has a usable `href`. |

### CSS custom properties

| Name                                                    | Relevant when    | Description                                                                              |
| ------------------------------------------------------- | ---------------- | ---------------------------------------------------------------------------------------- |
| --ds-auro-hyperlink-default-color-default               | `type !== 'cta'` | Text color of the link in its default state on light backgrounds.                        |
| --ds-auro-hyperlink-default-color-inverse               | `type !== 'cta'` | Text color of the link in its default state on dark backgrounds.                         |
| --ds-auro-hyperlink-default-container-color-default     | `type !== 'cta'` | Background color of the link in its default state on light backgrounds.                  |
| --ds-auro-hyperlink-default-container-color-inverse     | `type !== 'cta'` | Background color of the link in its default state on dark backgrounds.                   |
| --ds-auro-hyperlink-default-outline-color-default       | `type !== 'cta'` | Outline color of the link in its default state on light backgrounds.                     |
| --ds-auro-hyperlink-default-outline-color-inverse       | `type !== 'cta'` | Outline color of the link in its default state on dark backgrounds.                      |
| --ds-auro-hyperlink-default-border-color-default        | `type !== 'cta'` | Border color of the link in its default state on light backgrounds.                      |
| --ds-auro-hyperlink-default-border-color-inverse        | `type !== 'cta'` | Border color of the link in its default state on dark backgrounds.                       |
| --ds-auro-hyperlink-visited-color-default               | `type !== 'cta'` | Text color of the link after it has been visited on light backgrounds.                   |
| --ds-auro-hyperlink-visited-color-inverse               | `type !== 'cta'` | Text color of the link after it has been visited on dark backgrounds.                    |
| --ds-auro-hyperlink-visited-container-color-default     | `type !== 'cta'` | Background color of the link after it has been visited on light backgrounds.             |
| --ds-auro-hyperlink-visited-container-color-inverse     | `type !== 'cta'` | Background color of the link after it has been visited on dark backgrounds.              |
| --ds-auro-hyperlink-visited-outline-color-default       | `type !== 'cta'` | Outline color of the link after it has been visited on light backgrounds.                |
| --ds-auro-hyperlink-visited-outline-color-inverse       | `type !== 'cta'` | Outline color of the link after it has been visited on dark backgrounds.                 |
| --ds-auro-hyperlink-visited-border-color-default        | `type !== 'cta'` | Border color of the link after it has been visited on light backgrounds.                 |
| --ds-auro-hyperlink-visited-border-color-inverse        | `type !== 'cta'` | Border color of the link after it has been visited on dark backgrounds.                  |
| --ds-auro-hyperlink-focus-color-default                 | `type !== 'cta'` | Text color of the link when it has keyboard focus on light backgrounds.                  |
| --ds-auro-hyperlink-focus-color-inverse                 | `type !== 'cta'` | Text color of the link when it has keyboard focus on dark backgrounds.                   |
| --ds-auro-hyperlink-focus-container-color-default       | `type !== 'cta'` | Background color of the link when it has keyboard focus on light backgrounds.            |
| --ds-auro-hyperlink-focus-container-color-inverse       | `type !== 'cta'` | Background color of the link when it has keyboard focus on dark backgrounds.             |
| --ds-auro-hyperlink-focus-outline-color-default         | `type !== 'cta'` | Outline color of the link when it has keyboard focus on light backgrounds.               |
| --ds-auro-hyperlink-focus-outline-color-inverse         | `type !== 'cta'` | Outline color of the link when it has keyboard focus on dark backgrounds.                |
| --ds-auro-hyperlink-focus-border-color-default          | `type !== 'cta'` | Border color of the link when it has keyboard focus on light backgrounds.                |
| --ds-auro-hyperlink-focus-border-color-inverse          | `type !== 'cta'` | Border color of the link when it has keyboard focus on dark backgrounds.                 |
| --ds-auro-hyperlink-hover-color-default                 | `type !== 'cta'` | Text color of the link when you hover over it on light backgrounds.                      |
| --ds-auro-hyperlink-hover-color-inverse                 | `type !== 'cta'` | Text color of the link when you hover over it on dark backgrounds.                       |
| --ds-auro-hyperlink-hover-container-color-default       | `type !== 'cta'` | Background color of the link when you hover over it on light backgrounds.                |
| --ds-auro-hyperlink-hover-container-color-inverse       | `type !== 'cta'` | Background color of the link when you hover over it on dark backgrounds.                 |
| --ds-auro-hyperlink-hover-outline-color-default         | `type !== 'cta'` | Outline color of the link when you hover over it on light backgrounds.                   |
| --ds-auro-hyperlink-hover-outline-color-inverse         | `type !== 'cta'` | Outline color of the link when you hover over it on dark backgrounds.                    |
| --ds-auro-hyperlink-hover-border-color-default          | `type !== 'cta'` | Border color of the link when you hover over it on light backgrounds.                    |
| --ds-auro-hyperlink-hover-border-color-inverse          | `type !== 'cta'` | Border color of the link when you hover over it on dark backgrounds.                     |
| --ds-auro-hyperlink-nav-default-color-default           | `type !== 'cta'` | Text color of the navigation link in its default state on light backgrounds.             |
| --ds-auro-hyperlink-nav-default-color-inverse           | `type !== 'cta'` | Text color of the navigation link in its default state on dark backgrounds.              |
| --ds-auro-hyperlink-nav-default-container-color-default | `type !== 'cta'` | Background color of the navigation link in its default state on light backgrounds.       |
| --ds-auro-hyperlink-nav-default-container-color-inverse | `type !== 'cta'` | Background color of the navigation link in its default state on dark backgrounds.        |
| --ds-auro-hyperlink-nav-default-outline-color-default   | `type !== 'cta'` | Outline color of the navigation link in its default state on light backgrounds.          |
| --ds-auro-hyperlink-nav-default-outline-color-inverse   | `type !== 'cta'` | Outline color of the navigation link in its default state on dark backgrounds.           |
| --ds-auro-hyperlink-nav-default-border-color-default    | `type !== 'cta'` | Border color of the navigation link in its default state on light backgrounds.           |
| --ds-auro-hyperlink-nav-default-border-color-inverse    | `type !== 'cta'` | Border color of the navigation link in its default state on dark backgrounds.            |
| --ds-auro-hyperlink-nav-visited-color-default           | `type !== 'cta'` | Text color of the navigation link after it has been visited on light backgrounds.        |
| --ds-auro-hyperlink-nav-visited-color-inverse           | `type !== 'cta'` | Text color of the navigation link after it has been visited on dark backgrounds.         |
| --ds-auro-hyperlink-nav-visited-container-color-default | `type !== 'cta'` | Background color of the navigation link after it has been visited on light backgrounds.  |
| --ds-auro-hyperlink-nav-visited-container-color-inverse | `type !== 'cta'` | Background color of the navigation link after it has been visited on dark backgrounds.   |
| --ds-auro-hyperlink-nav-visited-outline-color-default   | `type !== 'cta'` | Outline color of the navigation link after it has been visited on light backgrounds.     |
| --ds-auro-hyperlink-nav-visited-outline-color-inverse   | `type !== 'cta'` | Outline color of the navigation link after it has been visited on dark backgrounds.      |
| --ds-auro-hyperlink-nav-visited-border-color-default    | `type !== 'cta'` | Border color of the navigation link after it has been visited on light backgrounds.      |
| --ds-auro-hyperlink-nav-visited-border-color-inverse    | `type !== 'cta'` | Border color of the navigation link after it has been visited on dark backgrounds.       |
| --ds-auro-hyperlink-nav-focus-color-default             | `type !== 'cta'` | Text color of the navigation link when it has keyboard focus on light backgrounds.       |
| --ds-auro-hyperlink-nav-focus-color-inverse             | `type !== 'cta'` | Text color of the navigation link when it has keyboard focus on dark backgrounds.        |
| --ds-auro-hyperlink-nav-focus-container-color-default   | `type !== 'cta'` | Background color of the navigation link when it has keyboard focus on light backgrounds. |
| --ds-auro-hyperlink-nav-focus-container-color-inverse   | `type !== 'cta'` | Background color of the navigation link when it has keyboard focus on dark backgrounds.  |
| --ds-auro-hyperlink-nav-focus-outline-color-default     | `type !== 'cta'` | Outline color of the navigation link when it has keyboard focus on light backgrounds.    |
| --ds-auro-hyperlink-nav-focus-outline-color-inverse     | `type !== 'cta'` | Outline color of the navigation link when it has keyboard focus on dark backgrounds.     |
| --ds-auro-hyperlink-nav-focus-border-color-default      | `type !== 'cta'` | Border color of the navigation link when it has keyboard focus on light backgrounds.     |
| --ds-auro-hyperlink-nav-focus-border-color-inverse      | `type !== 'cta'` | Border color of the navigation link when it has keyboard focus on dark backgrounds.      |
| --ds-auro-hyperlink-nav-hover-color-default             | `type !== 'cta'` | Text color of the navigation link when you hover over it on light backgrounds.           |
| --ds-auro-hyperlink-nav-hover-color-inverse             | `type !== 'cta'` | Text color of the navigation link when you hover over it on dark backgrounds.            |
| --ds-auro-hyperlink-nav-hover-container-color-default   | `type !== 'cta'` | Background color of the navigation link when you hover over it on light backgrounds.     |
| --ds-auro-hyperlink-nav-hover-container-color-inverse   | `type !== 'cta'` | Background color of the navigation link when you hover over it on dark backgrounds.      |
| --ds-auro-hyperlink-nav-hover-outline-color-default     | `type !== 'cta'` | Outline color of the navigation link when you hover over it on light backgrounds.        |
| --ds-auro-hyperlink-nav-hover-outline-color-inverse     | `type !== 'cta'` | Outline color of the navigation link when you hover over it on dark backgrounds.         |
| --ds-auro-hyperlink-nav-hover-border-color-default      | `type !== 'cta'` | Border color of the navigation link when you hover over it on light backgrounds.         |
| --ds-auro-hyperlink-nav-hover-border-color-inverse      | `type !== 'cta'` | Border color of the navigation link when you hover over it on dark backgrounds.          |

# auro-nav

A secondary navigation aid that shows people where the current page sits in relation to higher-level pages, as breadcrumbs or as in-page anchor links.

**Key capabilities**
- **Breadcrumbs**: Put `auro-breadcrumb` elements in the default slot to show a home icon and chevron dividers, and a back arrow on small screens.
- **Anchor navigation**: Put `auro-anchorlink` elements in the default slot and set `anchorNavContent` to mark the link for the section in view.

**Example**
<pre class="language-html"><code class="language-html">&lt;auro-nav&gt;
  &lt;auro-breadcrumb href="/"&gt;Home&lt;/auro-breadcrumb&gt;
  &lt;auro-breadcrumb&gt;Current&lt;/auro-breadcrumb&gt;
&lt;/auro-nav&gt;</code></pre>

### Properties and attributes

| Properties       | Attributes       | Modifiers | Type        | Default | Category | Description                                                                                                 |
| ---------------- | ---------------- | --------- | ----------- | ------- | -------- | ----------------------------------------------------------------------------------------------------------- |
| activeLink       | activelink       |           | HTMLElement |         | behavior | Sets the anchor link marked as active. Updates as people scroll the content or select a link.               |
| anchorNavContent | anchornavcontent |           | string      |         | behavior | Sets the CSS selector of the scrolling container that the anchor links navigate within, such as `.content`. |
| noHomeIcon       | nohomeicon       |           | boolean     |         | ui       | Hides the home icon before the first `auro-breadcrumb`.                                                     |

### Methods

| Name     | Parameters                                                    | Return | Description                                              |
| -------- | ------------------------------------------------------------- | ------ | -------------------------------------------------------- |
| register | `name` (string) - The tag name to register the element under. |        | Registers the element with the browser under a tag name. |

### Slots

| Name                  | Category | Description                                                                                                                                          |
| --------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| (default)             | ui       | The `auro-breadcrumb` or `auro-anchorlink` elements, one for each link.                                                                              |
| label                 | ui       | Text shown above the links, such as "Anchor navigation".                                                                                             |
| mobileToggleCollapsed | ui       | Text for the toggle button on small screens when some links are hidden, such as "View more". Shown only when there are more than three anchor links. |
| mobileToggleExpanded  | ui       | Text for the toggle button on small screens when all links show, such as "View less". Shown only when there are more than three anchor links.        |
<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../docs/pages/examples.md) -->
<!-- The below content is automatically added from ./../docs/pages/examples.md -->

## Breadcrumb

Use `auro-breadcrumb` for each link. Leave `href` off the last one, which represents the current page.

**Mobile behavior**: On mobile viewports (576px and under), `auro-nav` collapses to show only the previous page's `auro-breadcrumb` with a back arrow.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/breadcrumb.html) -->
<!-- The below content is automatically added from ./../apiExamples/breadcrumb.html -->
<auro-nav>
<auro-breadcrumb href="http://auro.alaskaair.com/components/auro/nav">Home</auro-breadcrumb>
<auro-breadcrumb href="http://auro.alaskaair.com/components/auro/nav">Level 2</auro-breadcrumb>
<auro-breadcrumb href="http://auro.alaskaair.com/components/auro/nav">Level 3</auro-breadcrumb>
<auro-breadcrumb href="http://auro.alaskaair.com/components/auro/nav">Level 4</auro-breadcrumb>
<auro-breadcrumb>Current</auro-breadcrumb>
</auro-nav>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/breadcrumb.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/breadcrumb.html -->
<pre class="language-html"><code class="language-html">&lt;auro-nav&gt;
  &lt;auro-breadcrumb href="http://auro.alaskaair.com/components/auro/nav"&gt;Home&lt;/auro-breadcrumb&gt;
  &lt;auro-breadcrumb href="http://auro.alaskaair.com/components/auro/nav"&gt;Level 2&lt;/auro-breadcrumb&gt;
  &lt;auro-breadcrumb href="http://auro.alaskaair.com/components/auro/nav"&gt;Level 3&lt;/auro-breadcrumb&gt;
  &lt;auro-breadcrumb href="http://auro.alaskaair.com/components/auro/nav"&gt;Level 4&lt;/auro-breadcrumb&gt;
  &lt;auro-breadcrumb&gt;Current&lt;/auro-breadcrumb&gt;
&lt;/auro-nav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Anchornav

Use `auro-anchorlink` elements inside `auro-nav` to let people jump to sections of a page. In a real page, point each link's `href` at the id of a section heading.

The sections in this example are placeholder content. Their targets are paragraphs instead of headings so the example doesn't add placeholder headings to this page's outline.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/anchornav.html) -->
<!-- The below content is automatically added from ./../apiExamples/anchornav.html -->
<style>
  .anchorNavWithContentContainer {
    display: flex;
    flex-direction: row;

  }

  .contentWrapper,
  auro-nav {
    flex: 1;
  }

  .anchorNavContentContainer {
    max-height: 200px;
    overflow-y: auto;
    background: white;
    border: solid 1px;
    position: relative;
    padding: 10px;
  }

  .contentWrapper {
    margin-right: 100px;
  }
</style>
<div class="anchorNavWithContentContainer">
<div class="contentWrapper">
    This is example content. Scrolling the content inside this box automatically updates the active link in the menu on the right.
<div class="anchorNavContentContainer">
<!--
        Placeholder content. The anchor link targets are paragraphs, not headings, so this
        example doesn't add placeholder headings to the page outline. In a real page, point
        each anchor link at the id of the page's actual section heading.
      -->
<p id="sectionOne"><strong>Section 1</strong></p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Id nibh tortor id aliquet lectus. Consequat interdum varius sit amet mattis vulputate. Ornare arcu dui vivamus arcu felis bibendum ut tristique et. Eget nunc lobortis mattis aliquam faucibus purus in. Eu nisl nunc mi ipsum faucibus vitae aliquet nec. Pellentesque sit amet porttitor eget dolor morbi non arcu. Turpis egestas maecenas pharetra convallis posuere morbi leo. Sagittis nisl rhoncus mattis rhoncus urna. Ut tellus elementum sagittis vitae. Viverra adipiscing at in tellus integer feugiat scelerisque.
<p id="sectionTwo"><strong>Section 2</strong></p>
      Sem fringilla ut morbi tincidunt augue interdum velit euismod in. Sed euismod nisi porta lorem mollis aliquam ut. Ac turpis egestas sed tempus urna et. Lectus urna duis convallis convallis tellus. Tincidunt lobortis feugiat vivamus at augue eget arcu dictum. Odio facilisis mauris sit amet massa vitae tortor condimentum lacinia. Dictum sit amet justo donec enim diam. Bibendum est ultricies integer quis auctor elit sed vulputate mi. Amet luctus venenatis lectus magna fringilla urna porttitor rhoncus dolor. Orci phasellus egestas tellus rutrum tellus pellentesque eu. Sociis natoque penatibus et magnis dis. Aliquam purus sit amet luctus venenatis. Sed elementum tempus egestas sed sed risus pretium quam.
<p id="sectionTwoOne"><strong>Section 2.1</strong></p>
      Orci phasellus egestas tellus rutrum tellus pellentesque eu tincidunt tortor. Morbi quis commodo odio aenean sed adipiscing diam donec adipiscing. Luctus accumsan tortor posuere ac ut consequat. Pretium viverra suspendisse potenti nullam ac tortor. Sollicitudin ac orci phasellus egestas tellus. Dictum sit amet justo donec enim. Quam quisque id diam vel quam elementum pulvinar. In mollis nunc sed id semper risus in. Tellus integer feugiat scelerisque varius morbi enim nunc faucibus. Duis ut diam quam nulla porttitor massa id.
<p id="sectionThree"><strong>Section 3</strong></p>
      Scelerisque viverra mauris in aliquam sem. Sollicitudin aliquam ultrices sagittis orci a scelerisque purus. Accumsan in nisl nisi scelerisque eu ultrices vitae auctor. Augue interdum velit euismod in pellentesque massa. Orci phasellus egestas tellus rutrum tellus pellentesque eu tincidunt. Adipiscing elit ut aliquam purus. Non sodales neque sodales ut etiam. Amet commodo nulla facilisi nullam vehicula ipsum a. Nunc sed blandit libero volutpat sed cras. Vestibulum sed arcu non odio euismod lacinia at quis. Sagittis eu volutpat odio facilisis. Ipsum suspendisse ultrices gravida dictum fusce ut. Ut sem nulla pharetra diam sit amet nisl. Nec tincidunt praesent semper feugiat nibh. Urna neque viverra justo nec ultrices dui.
<p id="sectionFour"><strong>Section 4</strong></p>
      Massa sapien faucibus et molestie ac feugiat. Ullamcorper a lacus vestibulum sed arcu non odio euismod lacinia. Ultrices mi tempus imperdiet nulla malesuada pellentesque. A diam sollicitudin tempor id eu nisl nunc. Morbi non arcu risus quis varius. Aliquam eleifend mi in nulla. Posuere sollicitudin aliquam ultrices sagittis orci a scelerisque. Sit amet facilisis magna etiam tempor orci eu lobortis. Tellus cras adipiscing enim eu turpis egestas. Odio euismod lacinia at quis risus. Posuere lorem ipsum dolor sit amet. Dolor sit amet consectetur adipiscing elit duis tristique sollicitudin nibh. At volutpat diam ut venenatis tellus in metus vulputate. Vivamus at augue eget arcu dictum varius duis at. Dictum sit amet justo donec enim diam vulputate ut. Euismod in pellentesque massa placerat duis ultricies lacus sed. Vitae nunc sed velit dignissim sodales ut eu sem integer.
<p id="sectionFive"><strong>Section 5</strong></p>
      Orci phasellus egestas tellus rutrum tellus pellentesque eu tincidunt tortor. Morbi quis commodo odio aenean sed adipiscing diam donec adipiscing. Luctus accumsan tortor posuere ac ut consequat. Pretium viverra suspendisse potenti nullam ac tortor. Sollicitudin ac orci phasellus egestas tellus. Dictum sit amet justo donec enim. Quam quisque id diam vel quam elementum pulvinar. In mollis nunc sed id semper risus in. Tellus integer feugiat scelerisque varius morbi enim nunc faucibus. Duis ut diam quam nulla porttitor massa id.
</div>
</div>
<auro-nav anchorNavContent=".anchorNavContentContainer">
<span slot="label">Anchor navigation</span>
<span slot="mobileToggleCollapsed">View more</span>
<span slot="mobileToggleExpanded">View less</span>
<auro-anchorlink href="#sectionOne" small>Section 1</auro-anchorlink>
<auro-anchorlink href="#sectionTwo" small>Section 2</auro-anchorlink>
<auro-anchorlink href="#sectionTwoOne" small>Section 2.1</auro-anchorlink>
<auro-anchorlink href="#sectionThree" small>Section 3</auro-anchorlink>
<auro-anchorlink href="#sectionFour" small>Section 4 <em>- with really long text - Orci phasellus egestas tellus rutrum tellus pellentesque eu tincidunt tortor. Morbi quis commodo odio aenean sed adipiscing diam donec adipiscing. Luctus accumsan tortor posuere ac ut consequat. Pretium viverra suspendisse potenti nullam ac tortor.</em></auro-anchorlink>
<auro-anchorlink href="#sectionFive" small>Section 5</auro-anchorlink>
</auro-nav>
</div>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/anchornav.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/anchornav.html -->
<pre class="language-html"><code class="language-html">&lt;style&gt;
  .anchorNavWithContentContainer {
    display: flex;
    flex-direction: row;
&#10;  }
&#10;  .contentWrapper,
  auro-nav {
    flex: 1;
  }
&#10;  .anchorNavContentContainer {
    max-height: 200px;
    overflow-y: auto;
    background: white;
    border: solid 1px;
    position: relative;
    padding: 10px;
  }
&#10;  .contentWrapper {
    margin-right: 100px;
  }
&lt;/style&gt;
&#10;&lt;div class="anchorNavWithContentContainer"&gt;
  &lt;div class="contentWrapper"&gt;
    This is example content. Scrolling the content inside this box automatically updates the active link in the menu on the right.
    &lt;div class="anchorNavContentContainer"&gt;
      &lt;!--
        Placeholder content. The anchor link targets are paragraphs, not headings, so this
        example doesn't add placeholder headings to the page outline. In a real page, point
        each anchor link at the id of the page's actual section heading.
      --&gt;
      &lt;p id="sectionOne"&gt;&lt;strong&gt;Section 1&lt;/strong&gt;&lt;/p&gt;
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Id nibh tortor id aliquet lectus. Consequat interdum varius sit amet mattis vulputate. Ornare arcu dui vivamus arcu felis bibendum ut tristique et. Eget nunc lobortis mattis aliquam faucibus purus in. Eu nisl nunc mi ipsum faucibus vitae aliquet nec. Pellentesque sit amet porttitor eget dolor morbi non arcu. Turpis egestas maecenas pharetra convallis posuere morbi leo. Sagittis nisl rhoncus mattis rhoncus urna. Ut tellus elementum sagittis vitae. Viverra adipiscing at in tellus integer feugiat scelerisque.
      &lt;p id="sectionTwo"&gt;&lt;strong&gt;Section 2&lt;/strong&gt;&lt;/p&gt;
      Sem fringilla ut morbi tincidunt augue interdum velit euismod in. Sed euismod nisi porta lorem mollis aliquam ut. Ac turpis egestas sed tempus urna et. Lectus urna duis convallis convallis tellus. Tincidunt lobortis feugiat vivamus at augue eget arcu dictum. Odio facilisis mauris sit amet massa vitae tortor condimentum lacinia. Dictum sit amet justo donec enim diam. Bibendum est ultricies integer quis auctor elit sed vulputate mi. Amet luctus venenatis lectus magna fringilla urna porttitor rhoncus dolor. Orci phasellus egestas tellus rutrum tellus pellentesque eu. Sociis natoque penatibus et magnis dis. Aliquam purus sit amet luctus venenatis. Sed elementum tempus egestas sed sed risus pretium quam.
      &lt;p id="sectionTwoOne"&gt;&lt;strong&gt;Section 2.1&lt;/strong&gt;&lt;/p&gt;
      Orci phasellus egestas tellus rutrum tellus pellentesque eu tincidunt tortor. Morbi quis commodo odio aenean sed adipiscing diam donec adipiscing. Luctus accumsan tortor posuere ac ut consequat. Pretium viverra suspendisse potenti nullam ac tortor. Sollicitudin ac orci phasellus egestas tellus. Dictum sit amet justo donec enim. Quam quisque id diam vel quam elementum pulvinar. In mollis nunc sed id semper risus in. Tellus integer feugiat scelerisque varius morbi enim nunc faucibus. Duis ut diam quam nulla porttitor massa id.
      &lt;p id="sectionThree"&gt;&lt;strong&gt;Section 3&lt;/strong&gt;&lt;/p&gt;
      Scelerisque viverra mauris in aliquam sem. Sollicitudin aliquam ultrices sagittis orci a scelerisque purus. Accumsan in nisl nisi scelerisque eu ultrices vitae auctor. Augue interdum velit euismod in pellentesque massa. Orci phasellus egestas tellus rutrum tellus pellentesque eu tincidunt. Adipiscing elit ut aliquam purus. Non sodales neque sodales ut etiam. Amet commodo nulla facilisi nullam vehicula ipsum a. Nunc sed blandit libero volutpat sed cras. Vestibulum sed arcu non odio euismod lacinia at quis. Sagittis eu volutpat odio facilisis. Ipsum suspendisse ultrices gravida dictum fusce ut. Ut sem nulla pharetra diam sit amet nisl. Nec tincidunt praesent semper feugiat nibh. Urna neque viverra justo nec ultrices dui.
      &lt;p id="sectionFour"&gt;&lt;strong&gt;Section 4&lt;/strong&gt;&lt;/p&gt;
      Massa sapien faucibus et molestie ac feugiat. Ullamcorper a lacus vestibulum sed arcu non odio euismod lacinia. Ultrices mi tempus imperdiet nulla malesuada pellentesque. A diam sollicitudin tempor id eu nisl nunc. Morbi non arcu risus quis varius. Aliquam eleifend mi in nulla. Posuere sollicitudin aliquam ultrices sagittis orci a scelerisque. Sit amet facilisis magna etiam tempor orci eu lobortis. Tellus cras adipiscing enim eu turpis egestas. Odio euismod lacinia at quis risus. Posuere lorem ipsum dolor sit amet. Dolor sit amet consectetur adipiscing elit duis tristique sollicitudin nibh. At volutpat diam ut venenatis tellus in metus vulputate. Vivamus at augue eget arcu dictum varius duis at. Dictum sit amet justo donec enim diam vulputate ut. Euismod in pellentesque massa placerat duis ultricies lacus sed. Vitae nunc sed velit dignissim sodales ut eu sem integer.
      &lt;p id="sectionFive"&gt;&lt;strong&gt;Section 5&lt;/strong&gt;&lt;/p&gt;
      Orci phasellus egestas tellus rutrum tellus pellentesque eu tincidunt tortor. Morbi quis commodo odio aenean sed adipiscing diam donec adipiscing. Luctus accumsan tortor posuere ac ut consequat. Pretium viverra suspendisse potenti nullam ac tortor. Sollicitudin ac orci phasellus egestas tellus. Dictum sit amet justo donec enim. Quam quisque id diam vel quam elementum pulvinar. In mollis nunc sed id semper risus in. Tellus integer feugiat scelerisque varius morbi enim nunc faucibus. Duis ut diam quam nulla porttitor massa id.
    &lt;/div&gt;
  &lt;/div&gt;
  &lt;auro-nav anchorNavContent=".anchorNavContentContainer"&gt;
    &lt;span slot="label"&gt;Anchor navigation&lt;/span&gt;
    &lt;span slot="mobileToggleCollapsed"&gt;View more&lt;/span&gt;
    &lt;span slot="mobileToggleExpanded"&gt;View less&lt;/span&gt;
    &lt;auro-anchorlink href="#sectionOne" small&gt;Section 1&lt;/auro-anchorlink&gt;
    &lt;auro-anchorlink href="#sectionTwo" small&gt;Section 2&lt;/auro-anchorlink&gt;
    &lt;auro-anchorlink href="#sectionTwoOne" small&gt;Section 2.1&lt;/auro-anchorlink&gt;
    &lt;auro-anchorlink href="#sectionThree" small&gt;Section 3&lt;/auro-anchorlink&gt;
    &lt;auro-anchorlink href="#sectionFour" small&gt;Section 4 &lt;em&gt;- with really long text - Orci phasellus egestas tellus rutrum tellus pellentesque eu tincidunt tortor. Morbi quis commodo odio aenean sed adipiscing diam donec adipiscing. Luctus accumsan tortor posuere ac ut consequat. Pretium viverra suspendisse potenti nullam ac tortor.&lt;/em&gt;&lt;/auro-anchorlink&gt;
    &lt;auro-anchorlink href="#sectionFive" small&gt;Section 5&lt;/auro-anchorlink&gt;
  &lt;/auro-nav&gt;
&lt;/div&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Property and attribute examples

### No home icon

Use the `noHomeIcon` attribute to remove the home icon from an `auro-nav` that contains `auro-breadcrumb` elements.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/no-home-icon.html) -->
<!-- The below content is automatically added from ./../apiExamples/no-home-icon.html -->
<auro-nav noHomeIcon>
<auro-breadcrumb href="http://auro.alaskaair.com/components/auro/nav">Home</auro-breadcrumb>
<auro-breadcrumb href="http://auro.alaskaair.com/components/auro/nav">Level 2</auro-breadcrumb>
<auro-breadcrumb href="http://auro.alaskaair.com/components/auro/nav">Level 3</auro-breadcrumb>
<auro-breadcrumb href="http://auro.alaskaair.com/components/auro/nav">Level 4</auro-breadcrumb>
<auro-breadcrumb>Current</auro-breadcrumb>
</auro-nav>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/no-home-icon.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/no-home-icon.html -->
<pre class="language-html"><code class="language-html">&lt;auro-nav noHomeIcon&gt;
  &lt;auro-breadcrumb href="http://auro.alaskaair.com/components/auro/nav"&gt;Home&lt;/auro-breadcrumb&gt;
  &lt;auro-breadcrumb href="http://auro.alaskaair.com/components/auro/nav"&gt;Level 2&lt;/auro-breadcrumb&gt;
  &lt;auro-breadcrumb href="http://auro.alaskaair.com/components/auro/nav"&gt;Level 3&lt;/auro-breadcrumb&gt;
  &lt;auro-breadcrumb href="http://auro.alaskaair.com/components/auro/nav"&gt;Level 4&lt;/auro-breadcrumb&gt;
  &lt;auro-breadcrumb&gt;Current&lt;/auro-breadcrumb&gt;
&lt;/auro-nav&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Restyle with CSS custom properties

Restyle the component by changing the values of the following tokens.

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../src/styles/tokens.scss) -->
<!-- The below code snippet is automatically added from ./../src/styles/tokens.scss -->
<pre class="language-scss"><code class="language-scss">/* stylelint-disable */
&#10;@use "@aurodesignsystem/design-tokens/dist/legacy/auro-classic/SCSSVariables" as vac;
@use "@aurodesignsystem/design-tokens/dist/themes/alaska/SCSSVariables--alaska" as v;
&#10;:host {
  --ds-auro-anchornav-label-color: var(--ds-basic-color-texticon-muted, #{v.$ds-basic-color-texticon-muted});
  --ds-auro-anchornav-mobile-background-gradient: linear-gradient(180deg, rgba(255, 255, 255, 0.0001) 0%, rgba(255, 255, 255, 0.00874633) 6.67%, rgba(255, 255, 255, 0.0356065) 13.33%, rgba(255, 255, 255, 0.0817517) 20%, rgba(255, 255, 255, 0.147497) 26.67%, rgba(255, 255, 255, 0.231852) 33.33%, rgba(255, 255, 255, 0.331951) 40%, rgba(255, 255, 255, 0.442747) 46.67%, rgba(255, 255, 255, 0.557353) 53.33%, rgba(255, 255, 255, 0.668149) 60%, rgba(255, 255, 255, 0.768248) 66.67%, rgba(255, 255, 255, 0.852603) 73.33%, rgba(255, 255, 255, 0.918348) 80%, rgba(255, 255, 255, 0.964494) 86.67%, rgba(255, 255, 255, 0.991354) 93.33%, #FFFFFF 100%);
  --ds-auro-anchornav-selected-marker-color: var(--ds-basic-color-border-bold, #{v.$ds-basic-color-border-bold});
  --ds-auro-anchorlink-border-color: transparent;
  --ds-auro-anchorlink-default-marker-color: var(--ds-basic-color-border-subtle, #{v.$ds-basic-color-border-subtle});
  --ds-auro-anchorlink-text-color: var(--ds-basic-color-texticon-muted, #{v.$ds-basic-color-texticon-muted});
  --ds-auro-anchorlink-text-hover-color: var(--ds-basic-color-texticon-default, #{v.$ds-basic-color-texticon-default});
  --ds-auro-breadcrumb-chevron-color: var(--ds-basic-color-texticon-muted, #{v.$ds-basic-color-texticon-muted});
  --ds-auro-breadcrumb-icon-color: var(--ds-advanced-color-hyperlink-text, #{v.$ds-advanced-color-hyperlink-text});
  --ds-auro-breadcrumb-last-link-text-color: var(--ds-basic-color-texticon-muted, #{v.$ds-basic-color-texticon-muted});
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:END -->
