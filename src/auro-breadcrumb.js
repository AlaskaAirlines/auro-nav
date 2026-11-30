// Copyright (c) 2026 Alaska Airlines. All right reserved. Licensed under the Apache-2.0 license
// See LICENSE in the project root for license information.

// ---------------------------------------------------------------------

import { AuroHyperlink } from "@aurodesignsystem/auro-hyperlink/class";
import AuroLibraryRuntimeUtils from "@aurodesignsystem/auro-library/scripts/utils/runtimeUtils.mjs";
import colorBreadcrumbCss from "./styles/color-breadcrumb.scss";
import styleBreadcrumbCss from "./styles/style-breadcrumb.scss";
import tokensCss from "./styles/tokens.scss";

/**
 * A link in a breadcrumb trail that points to one level of the site, used inside `auro-nav`. The last breadcrumb, which has no `href`, shows the current page in a muted color with no divider after it.
 * @summary A breadcrumb link that shows one level of the site hierarchy inside `auro-nav`.
 * @customElement auro-breadcrumb
 * 
 * Force a list of inherited auro-hyperlink properties to be hidden from the generated documentation.
 * @forcePrivate {'active', 'appearance', 'download', 'fluid', 'layout', 'ondark', 'onDark', 'referrerpolicy', 'rel', 'role', 'safeUri', 'size', 'shape', 'target', 'type', 'variant'}
 */
export class AuroBreadcrumb extends AuroHyperlink {
  static get styles() {
    const styles = AuroHyperlink.styles;
    return [...styles, styleBreadcrumbCss, colorBreadcrumbCss, tokensCss];
  }

  /**
   * Registers the element with the browser under a tag name.
   * @param {string} [name="auro-breadcrumb"] - The tag name to register the element under.
   *
   * @example
   * AuroBreadcrumb.register("custom-breadcrumb") // Registers this element as <custom-breadcrumb>
   *
   */
  static register(name = "auro-breadcrumb") {
    AuroLibraryRuntimeUtils.prototype.registerComponent(name, AuroBreadcrumb);
  }

  firstUpdated() {
    AuroLibraryRuntimeUtils.prototype.handleComponentTagRename(
      this,
      "auro-breadcrumb",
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
