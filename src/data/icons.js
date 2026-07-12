// Maps the "icon" key stored in products.json to the imported image asset.
// Vite resolves these imports to hashed URLs at build time.
import designTool from "../assets/design-tool.png";
import operation from "../assets/operation.png";
import portfolio from "../assets/portfolio.png";
import socialMedia from "../assets/social-media.png";
import writing from "../assets/writing.png";
import packageIcon from "../assets/package.png";
import rocket from "../assets/rocket.png";
import user from "../assets/user.png";

const icons = {
  "design-tool": designTool,
  operation: operation,
  portfolio: portfolio,
  "social-media": socialMedia,
  writing: writing,
  package: packageIcon,
  rocket: rocket,
  user: user,
};

// Fallback to the rocket icon if a key is missing.
export const getIcon = (key) => icons[key] || rocket;

export default icons;
