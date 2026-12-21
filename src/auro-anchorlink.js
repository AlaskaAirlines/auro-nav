// Copyright (c) 2026 Alaska Airlines. All right reserved. Licensed under the Apache-2.0 license
// See LICENSE in the project root for license information.

// ---------------------------------------------------------------------

import { AuroHyperlink } from "@aurodesignsystem/auro-hyperlink/class";
import AuroLibraryRuntimeUtils from "@aurodesignsystem/auro-library/scripts/utils/runtimeUtils.mjs";
import colorAnchorlinkCss from "./styles/color-anchorlink.scss";
import styleAnchorlinkCss from "./styles/style-anchorlink.scss";
import tokensCss from "./styles/tokens.scss";

// See https://git.io/JJ6SJ for "How to document your components using JSDoc"
/**
 * A link that jumps to a section of the same page, used inside `auro-nav` to build anchor navigation.
 * @summary A link to a section of the same page for `auro-nav` anchor navigation.
 * @fires {Event} auroAnchorLink-activated - Fires when the link becomes the active link in the parent `auro-nav`.
 * @customElement auro-anchorlink
 * 
 * Force a list of inherited auro-hyperlink properties to be hidden from the generated documentation.
 * @forcePrivate {'appearance', 'download', 'layout', 'ondark', 'onDark', 'referrerpolicy', 'rel', 'role', 'safeUri', 'size', 'shape', 'target', 'type', 'variant'}
 */
export class AuroAnchorlink extends AuroHyperlink {
  static get properties() {
    return {
      ...super.properties,

      /**
       * Marks the link as the active link in the parent `auro-nav`. Selecting the link sets it.
       * @category behavior
       */
      active: {
        type: Boolean,
        reflect: true,
      },

      /**
       * Stretches the link to fill the width of its container. Applies only when `type="cta"`.
       * @relevantWhen type === 'cta'
       * @category ui
       */
      fluid: {
        type: Boolean,
        reflect: true,
      }
    };
  }

  static get styles() {
    const styles = AuroHyperlink.styles;
    return [...styles, styleAnchorlinkCss, colorAnchorlinkCss, tokensCss];
  }

  /**
   * Registers the element with the browser under a tag name.
   * @param {string} [name="auro-anchorlink"] - The tag name to register the element under.
   *
   * @example
   * AuroAnchorlink.register("custom-anchorlink") // Registers this element as <custom-anchorlink>
   *
   */
  static register(name = "auro-anchorlink") {
    AuroLibraryRuntimeUtils.prototype.registerComponent(name, AuroAnchorlink);
  }

  updated(changedProperties) {
    if (changedProperties.has("active")) {
      if (this.active) {
        this.dispatchEvent(
          new CustomEvent("auroAnchorLink-activated", {
            bubbles: true,
            composed: true,
          }),
        );
      }
    }
  }

  firstUpdated() {
    AuroLibraryRuntimeUtils.prototype.handleComponentTagRename(
      this,
      "auro-anchorlink",
    );

    this.addEventListener("click", (evt) => {
      // Prevents from href from being followed (this is used for testing)
      if (evt.currentTarget.href?.startsWith("#")) {
        evt.preventDefault();
      }
      this.active = true;
    });
  }
}
