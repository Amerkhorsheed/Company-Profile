import Ecosystem from "../shared/Ecosystem.jsx";
import OdooPartnerships from "../shared/OdooPartnerships.jsx";
import OdooScope from "../shared/OdooScope.jsx";

/** Strato's ERP practice: the Odoo partnerships, the implementation scope and the wider platform ecosystem. */
export default function ErpPartnerships() {
  return (
    <>
      <OdooPartnerships id="erp" className="theme-mist" />
      <OdooScope />
      <Ecosystem />
    </>
  );
}
