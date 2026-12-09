import BrandLogo from "../BrandLogo/BrandLogo.jsx";
import Logo from "../Logo/Logo.jsx";

/** The mark for an Odoo partnership: our own logo, or the partner's tintable logo. */
export default function PartnerMark({ partnership, className }) {
  return partnership.logo ? (
    <BrandLogo logo={partnership.logo} className={className} />
  ) : (
    <Logo title={partnership.company} className={className} />
  );
}
