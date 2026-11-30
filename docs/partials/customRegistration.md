```js
// Import the class only
import { AuroNav, AuroBreadcrumb } from '@aurodesignsystem/auro-nav/class';

// Register with a custom name if desired
AuroNav.register('custom-nav');
AuroBreadcrumb.register('custom-breadcrumb');
```

This creates a `<custom-nav>` and a `<custom-breadcrumb>` element that behave exactly like `<auro-nav>` and `<auro-breadcrumb>`, so both can coexist on the same page without interfering with each other.
