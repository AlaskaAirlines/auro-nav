// Copyright (c) 2026 Alaska Airlines. All right reserved. Licensed under the Apache-2.0 license
// See LICENSE in the project root for license information.

// ---------------------------------------------------------------------

/* eslint-disable max-params, max-lines, no-underscore-dangle, lit/binding-positions, lit/no-invalid-html */

import { AuroButton } from "@aurodesignsystem/auro-button/class";
import { AuroIcon } from "@aurodesignsystem/auro-icon/class";
import { AuroDependencyVersioning } from "@aurodesignsystem/auro-library/scripts/runtime/dependencyTagVersioning.mjs";

import AuroLibraryRuntimeUtils from "@aurodesignsystem/auro-library/scripts/utils/runtimeUtils.mjs";
// If using litElement base class
import { LitElement } from "lit";
import { classMap } from "lit/directives/class-map.js";
import { html } from "lit/static-html.js";
import buttonVersion from "./buttonVersion.js";
import iconVersion from "./iconVersion.js";
import colorCss from "./styles/color.scss";
import styleCss from "./styles/style.scss";
import tokensCss from "./styles/tokens.scss";

/**
 * A secondary navigation aid that shows people where the current page sits in relation to higher-level pages, as breadcrumbs or as in-page anchor links.
 *
 * **Key capabilities**
 * - **Breadcrumbs**: Put `auro-breadcrumb` elements in the default slot to show a home icon and chevron dividers, and a back arrow on small screens.
 * - **Anchor navigation**: Put `auro-anchorlink` elements in the default slot and set `anchorNavContent` to mark the link for the section in view.
 *
 * **Example**
 * ```html
 * <auro-nav>
 *   <auro-breadcrumb href="/">Home</auro-breadcrumb>
 *   <auro-breadcrumb>Current</auro-breadcrumb>
 * </auro-nav>
 * ```
 * @summary An accessible secondary navigation with breadcrumb trails and in-page anchor links.
 * @customElement auro-nav
 *
 * @slot - The `auro-breadcrumb` or `auro-anchorlink` elements, one for each link. {@category ui}
 * @slot label - Text shown above the links, such as "Anchor navigation". {@category ui}
 * @slot mobileToggleExpanded - Text for the toggle button on small screens when all links show, such as "View less". Shown only when there are more than three anchor links. {@category ui}
 * @slot mobileToggleCollapsed - Text for the toggle button on small screens when some links are hidden, such as "View more". Shown only when there are more than three anchor links. {@category ui}
 */

// build the component class
export class AuroNav extends LitElement {
  constructor() {
    super();

    this._initializeDefaults();
  }

  _initializeDefaults() {
    this.anchorNavContent = undefined;

    const versioning = new AuroDependencyVersioning();

    /**
     * @private
     */
    this.buttonTag = versioning.generateTag(
      "auro-button",
      buttonVersion,
      AuroButton,
    );

    /**
     * @private
     */
    this.iconTag = versioning.generateTag("auro-icon", iconVersion, AuroIcon);

    /**
     * @private
     */
    this.runtimeUtils = new AuroLibraryRuntimeUtils();

    /**
     * @private
     */
    this.activeLink = undefined;

    /**
     * @private
     */
    this.labelHidden = true;

    /**
     * @private
     */
    this.mobileViewCollapsedNumLinks = 3;
  }

  static get properties() {
    return {
      // ...super.properties,

      /**
       * Sets the anchor link marked as active. Updates as people scroll the content or select a link.
       * @type {HTMLElement}
       * @category behavior
       */
      activeLink: { type: Object, attribute: "activelink" },

      /**
       * Sets the CSS selector of the scrolling container that the anchor links navigate within, such as `.content`.
       * @category behavior
       */
      anchorNavContent: {
        type: String,
        attribute: "anchornavcontent",
        reflect: true
      },

      /**
       * Hides the home icon before the first `auro-breadcrumb`.
       * @category ui
       */
      noHomeIcon: {
        type: Boolean,
        attribute: "nohomeicon",
        reflect: true
      },
    };
  }

  static get styles() {
    return [styleCss, colorCss, tokensCss];
  }

  /**
   * Registers the element with the browser under a tag name.
   * @param {string} [name="auro-nav"] - The tag name to register the element under.
   *
   * @example
   * AuroNav.register("custom-nav") // Registers this element as <custom-nav>
   *
   */
  static register(name = "auro-nav") {
    AuroLibraryRuntimeUtils.prototype.registerComponent(name, AuroNav);
  }

  /**
   * @private
   * @returns {void} Sets the labelHidden attribute to true if there is no label slot content.
   */
  handleLabelSlot() {
    const slot = this.shadowRoot.querySelector("#label");

    this.labelHidden = true;

    if (slot.assignedNodes().length > 0) {
      this.labelHidden = false;
    }
  }

  /**
   * @private
   * @returns {void} Sets up breadcrumb icons and anchor link behavior when the slotted content changes.
   */
  handleSlotItems() {
    this.manageBreadcrumbs();
    this.manageAnchorlinks();
  }

  /**
   * @private
   * @returns {void} Inserts a chevron-left icon in every breadcrumb, and a home icon unless `noHomeIcon` is set.
   */
  manageBreadcrumbs() {
    const breadcrumbs = [
      ...this.querySelectorAll("auro-breadcrumb, [auro-breadcrumb]"),
    ];

    if (breadcrumbs.length > 0) {
      breadcrumbs.forEach((breadcrumb) => {
        if (!this.noHomeIcon) {
          this.insertIcon(
            breadcrumb,
            "interface",
            "home-stroke",
            "--ds-auro-icon-size: var(--ds-size-200)",
          );
        }

        this.insertIcon(
          breadcrumb,
          "interface",
          "chevron-left",
          "--ds-auro-icon-size: var(--ds-size-300)",
        );
      });
    }
  }

  /**
   * Binds events to all anchor links in the slotted content.
   * @private
   * @returns {void}
   */
  manageAnchorlinks() {
    this.anchorlinks = [
      ...this.querySelectorAll("auro-anchorlink, [auro-anchorlink]"),
    ];

    if (this.anchorlinks.length > 0) {
      // Set the first anchor link as active by default
      this.anchorlinks[0].setAttribute("active", true);
      this.setAttribute("anchornav", true);
      this.requestUpdate();

      this.anchorlinks.forEach((link) => {
        if (link.active) {
          this.activeLink = link;
        }

        link.addEventListener("auroAnchorLink-activated", (evt) => {
          if (this.activeLink !== evt.target) {
            this.activeLink = evt.target;
          }
        });

        link.addEventListener("click", (evt) => {
          if (this.scrollContainer && this.activeLink) {
            const targetContent = document.querySelector(evt.target.href);

            if (targetContent) {
              targetContent.scrollIntoView(targetContent);
            }
          }
        });
      });

      this.assessActiveAnchorLink();
    }
  }

  /**
   * Toggles the visibility of all links after the first three in the mobile layout.
   * @private
   * @returns {void}
   */
  toggleAnchorLinks() {
    if (!this.hasAttribute("aria-expanded")) {
      this.setAttribute("aria-expanded", true);
    } else {
      this.removeAttribute("aria-expanded");
    }

    this.handleAnchorNavAnimation();
  }

  /**
   * Animates the position and size of the marker that identifies the active anchor link.
   * @private
   * @returns {void}
   */
  handleAnchorNavAnimation() {
    const marker = this.shadowRoot.querySelector("#anchorMarker");

    if (marker) {
      if (this.activeLink) {
        marker.style.display = "block";
        marker.style.height = `${this.activeLink.offsetHeight}px`;
        marker.style.top = `${this.activeLink.offsetTop}px`;
      } else {
        marker.style.display = "none";
        marker.style.height = "unset";
        marker.style.top = "unset";
      }
    }
  }

  /**
   * @private
   * @param {Object} link - The hyperlink in which the auro-icon is inserted.
   * @param {String} category - The category that the auro-icon is classified under.
   * @param {String} name - The name of the auro-icon.
   * @param {String} props - The custom CSS properties for auro-icon.
   * @returns {void} Configures icon to be placed within each hyperlink.
   */
  insertIcon(link, category, name, props) {
    const icon = document.createElement(this.iconTag._$litStatic$);

    icon.setAttribute("customColor", true);

    icon.category = category;
    icon.name = name;

    icon.style = props;
    icon.style.position = "relative";
    icon.style.marginRight = "0.25rem";

    link.insertAdjacentElement("afterbegin", icon);
  }

  /**
   * Sets the activeLink attribute based on which linked content section is in view.
   * @private
   * @returns {void}
   */
  assessActiveAnchorLink() {
    let lastInView; /* eslint-disable-line init-declarations */

    this.anchorlinks.forEach((anchorLink) => {
      const target = this.scrollContainer.querySelector(
        anchorLink.getAttribute("href"),
      );

      if (target) {
        if (this.isScrolledIntoView(target)) {
          lastInView = anchorLink;
        }
      }
    });

    if (this.activeLink !== lastInView) {
      this.activeLink = lastInView;
    }
  }

  /**
   * Used with the anchorLink version to determine if the designated content is currently viewable in the scrollbox.
   * @private
   * @param {Object} elem - The element to check if it is currently visible in the scrollContainer.
   * @returns {Boolean} True if the element passed in is visible; false otherwise.
   */
  isScrolledIntoView(elem) {
    const containerViewBottom =
      this.scrollContainer.scrollTop + this.scrollContainer.offsetHeight;
    const elementInViewPos = elem.offsetTop + elem.offsetHeight;
    const inView = containerViewBottom >= elementInViewPos;

    return inView;
  }

  updated(changedProperties) {
    if (changedProperties.has("activeLink")) {
      if (this.hasAttribute("anchornav")) {
        this.anchorlinks.forEach((anchorlink) => {
          if (this.activeLink !== anchorlink) {
            anchorlink.removeAttribute("active");
          }
        });

        this.handleAnchorNavAnimation();
      }
    }
  }

  firstUpdated() {
    // Add the tag name as an attribute if it is different than the component name
    this.runtimeUtils.handleComponentTagRename(this, "auro-nav");

    this.scrollContainer = document.querySelector(this.anchorNavContent);

    if (this.scrollContainer) {
      this.scrollContainer.addEventListener("scroll", () => {
        this.assessActiveAnchorLink();
      });
    }

    window.addEventListener("resize", () => {
      const marker = this.shadowRoot.querySelector("#anchorMarker");
      if (marker) {
        marker.setAttribute("resizing", true);
        this.handleAnchorNavAnimation();
        marker.removeAttribute("resizing");
      }
    });
  }

  // function that renders the HTML and CSS into  the scope of the component
  render() {
    const labelClasses = {
      hidden: this.labelHidden,
      "label-container": true,
    };

    return html`
      <div aria-label="navigation" role="navigation">
        <div class=${classMap(labelClasses)}>
          <slot id="label" name="label" @slotchange="${this.handleLabelSlot}"></slot>
        </div>
        <slot @slotchange="${this.handleSlotItems}"></slot>
      </div>
      ${
        this.anchorlinks &&
        this.anchorlinks.length > this.mobileViewCollapsedNumLinks
          ? html`
        <${this.buttonTag} slim tertiary class="showHideBtn" @click=${this.toggleAnchorLinks}>
          <span more>
            <slot name="mobileToggleExpanded"></slot>
          </span>
          <span less>
            <slot name="mobileToggleCollapsed"></slot>
          </span>
        </${this.buttonTag}>
      `
          : undefined
      }
      ${
        this.anchorlinks
          ? html`
        <div id="anchorMarker" class="anchorMarker"></div>
      `
          : undefined
      }
    `;
  }
}
