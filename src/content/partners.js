import logoSizes from "./logo-sizes.json";

// Brand logos are stored as single-colour masks so they can be tinted to fit any surface.
const toLogo = ([file, name]) => {
  const key = file.replace(".png", "");
  const { w, h } = logoSizes[key];
  return { src: `/logos/${file}`, name, ratio: +(w / h).toFixed(3) };
};

export const clients = [
  ["pepsi.png", "Pepsi"],
  ["chili-house.png", "Chili House"],
  ["new-park.png", "New Park"],
  ["subway.png", "Subway"],
  ["damasgate.png", "DamasGate Wholesale"],
  ["helin-de-ville.png", "Helin de Ville"],
  ["world-food-programme.png", "World Food Programme"],
  ["carrefour.png", "Carrefour"],
  ["avenue.png", "Avenue"],
  ["cinnabon.png", "Cinnabon"],
  ["ferrero.png", "Ferrero"],
  ["massa-plaza.png", "Massa Plaza"],
  ["grand-mart.png", "GrandMart"],
  ["centrepoint.png", "Centrepoint"],
  ["q-client.png", "Q"],
].map(toLogo);

export const technologyPartners = [
  ["intercard.png", "Intercard"],
  ["tp-link.png", "TP-Link"],
  ["dahua.png", "Dahua Technology"],
  ["grandstream.png", "Grandstream"],
  ["oracle.png", "Oracle"],
  ["pixelpoint.png", "PAR PixelPoint"],
  ["sensormatic.png", "Sensormatic"],
  ["must.png", "MUST"],
  ["bose.png", "Bose"],
  ["sonoff.png", "SONOFF"],
  ["nedap.png", "Nedap"],
  ["felicity.png", "Felicity"],
  ["epson.png", "Epson"],
  ["growatt.png", "Growatt"],
  ["evolis.png", "Evolis"],
  ["jbl.png", "JBL"],
].map(toLogo);

export const odooPartnerships = [
  {
    id: "techno",
    title: "Official Odoo",
    accent: "Partner",
    label: "Odoo ERP implementation",
    description:
      "Through our software division, Strato Solutions, we implement Odoo around your workflows, connect it to your existing systems, and support your team in Arabic and English.",
    capabilities: ["Customization", "Data migration", "Training"],
    logo: null,
    company: "Techno Solutions",
    href: "https://www.odoo.com/partners/techno-solutions-22910677",
    linkLabel: "View our Odoo Ready Partner profile",
  },
  {
    id: "ejaf",
    title: "EJAF Technology",
    accent: "Odoo Gold Partner",
    label: "Official partnership · Iraq",
    description:
      "EJAF Technology is an official Odoo Gold Partner in Iraq. Its team implements and customizes Odoo ERP for finance, purchasing, sales, inventory, and manufacturing.",
    capabilities: ["ERP implementation", "Customization", "Consulting"],
    logo: { src: "/logos/ejaf-technology.png", name: "EJAF Technology", ratio: 2.034 },
    company: "EJAF Technology",
    href: "https://www.odoo.com/partners?search=Ejaf",
    linkLabel: "View EJAF’s Odoo Gold Partner profile",
  },
];

export const odooScope = {
  title: "Business operations,",
  accent: "connected in one system",
  label: "Odoo implementation scope",
  text: "Odoo is an open-source business platform that brings sales, customer relationships, human resources, inventory, and accounting into one connected system. Techno Solutions configures the platform around your workflows so teams can work from one clear source of truth.",
  capabilities: ["Configuration", "Integration", "Training & support"],
  modules: [
    ["Accounting", "Invoicing & finance"],
    ["Projects", "Tasks & timesheets"],
    ["HR", "People & payroll"],
    ["Sales", "Quotes & orders"],
    ["Inventory", "Stock & warehouses"],
    ["CRM", "Leads & pipeline"],
  ],
};

export const softwareEcosystem = {
  title: "Platforms that",
  accent: "extend your capabilities",
  label: "Software ecosystem",
  text: "We connect the platforms your teams already use with the systems your business needs next, helping operations stay consistent and data stay connected.",
  platforms: [
    ["Odoo", "ERP / CRM"],
    ["Pixel Point", "Restaurant management"],
    ["iiko", "Restaurant operations"],
    ["Hotelogix", "Hotel management"],
    ["The One", "Accounting, sales & inventory · Real estate management"],
    ["WinSoft", "School & university management"],
  ],
};
