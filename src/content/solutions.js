// Every division of Techno Solutions, with the copy carried over from the 2026 company profile.
// `overview` is the division's lead; `sections` become anchored blocks on the division page.

const cap = (text) => text.split(" · ");

export const solutions = [
  {
    slug: "strato",
    menuLine: "Digital systems & software",
    icon: "code",
    name: "Strato Solutions",
    category: "Digital systems & software",
    summary:
      "ERP systems, custom websites and application development. Integrated digital platforms tailored to each business’s needs.",
    tone: "teal",
    overview: {
      title: "Software that works",
      accent: "around your business.",
      paragraphs: [
        "We build websites, applications, and ERP systems around your workflows, with UI/UX design, integration, and ongoing support.",
      ],
      callout: {
        title: "Desktop & Mobile Applications",
        description:
          "Desktop apps support internal workflows. With iOS and Android apps, customers can browse products and place orders.",
      },
      capabilities: cap("Web development · Desktop & mobile apps · UI/UX · ERP"),
    },
    sections: [
      {
        id: "web-development",
        label: "Websites & web applications",
        title: "A digital presence",
        accent: "built to perform",
        icon: "browser",
        paragraphs: [
          "We build responsive websites and web applications that fit the way your business works. We connect them to the systems you already use, then test the experience before launch.",
          "Clear structure. Better experience. Stronger first impressions.",
        ],
        capabilities: cap("Planning · Development · Integration · Testing & launch"),
      },
      {
        id: "ux-design",
        label: "UI/UX & product design",
        title: "Clearer user journeys.",
        accent: "Intuitive interfaces",
        icon: "flow",
        paragraphs: [
          "We design clear user journeys and intuitive interfaces for websites and applications, so people can complete everyday tasks with fewer steps.",
        ],
        flow: ["Select a service", "Review details", "Submit request"],
        capabilities: cap("User journeys · Screen flows · Interface design"),
      },
    ],
    erp: true,
  },
  {
    slug: "cyber",
    menuLine: "Cybersecurity, networks & infrastructure",
    icon: "shield",
    name: "Cyber Solutions",
    category: "Infrastructure & security",
    summary:
      "Cybersecurity, networking and data-center infrastructure with advanced IT protection, built for secure, stable operations.",
    tone: "blue",
    overview: {
      title: "Secure systems.",
      accent: "Clearer operations",
      paragraphs: [
        "We design, deploy, and maintain secure networks, data centers, and cybersecurity systems to keep your operations connected and reliable.",
      ],
      callout: {
        title: "IT Support & Outsourcing",
        description:
          "We support your software and hardware through one point of contact. Our engineers work alongside your IT team and can take on device monitoring, maintenance, and troubleshooting.",
      },
      capabilities: cap("Data centers · Networks · Cybersecurity · IT support"),
    },
    sections: [
      {
        id: "network-systems",
        label: "Network systems",
        title: "Networks that keep",
        accent: "everything connected",
        icon: "network",
        paragraphs: [
          "We design reliable network infrastructures that keep information, devices, and teams connected. From structured cabling and local networks to wide-area connectivity and network management, we build secure, scalable foundations that support daily operations and future growth.",
          "Stable connectivity. Clearer communication. Stronger operations.",
        ],
        capabilities: cap("Network design · Cabling · Management · Monitoring"),
      },
      {
        id: "data-centers",
        label: "Data center infrastructure",
        title: "Reliable infrastructure.",
        accent: "Secure by design",
        icon: "server",
        paragraphs: [
          "We build reliable data center infrastructure that supports secure, stable, and efficient business operations. By integrating networking, cybersecurity, and IT infrastructure, we help businesses maintain dependable connectivity and protect their critical digital systems.",
          "From infrastructure planning to implementation and support, we deliver integrated solutions built for long-term reliability.",
        ],
        capabilities: cap("Data center design · Network infrastructure · Security"),
      },
      {
        id: "facility-systems",
        label: "Integrated facility systems",
        title: "Smarter access.",
        accent: "Connected facilities",
        icon: "badge",
        items: [
          {
            label: "Access control and attendance",
            description:
              "Card readers, fingerprint and face recognition, door and elevator access, and employee time tracking.",
          },
          {
            label: "Entrance, parking and screening",
            description:
              "Pedestrian gates, vehicle barriers, plate recognition, parking systems, metal detectors and X-ray screening.",
          },
          {
            label: "Surveillance and video intercom",
            description: "IP cameras, video recording and monitoring, and intercoms for entrances.",
          },
          {
            label: "Smart locks and management software",
            description:
              "Connected locks for hotels, apartments and homes, plus cloud and on-site software for access, attendance and device management.",
          },
          {
            label: "Retail and interactive systems",
            description:
              "POS terminals, barcode scanners, receipt printers, interactive displays and retail anti-theft systems.",
          },
        ],
      },
      {
        id: "access-control",
        label: "Access & perimeter security",
        title: "Secure entry.",
        accent: "Controlled movement",
        icon: "gate",
        paragraphs: [
          "Techno Solutions integrates physical access systems for buildings, parking areas and restricted sites.",
        ],
        items: [
          { label: "Pedestrian access", description: "Speed gates, turnstiles and security doors." },
          { label: "Vehicle and parking access", description: "Boom barriers at vehicle entrances and exits." },
          { label: "Perimeter security", description: "Retractable bollards and road blockers for restricted lanes." },
        ],
      },
      {
        id: "point-of-sale",
        label: "Point of sale & redemption",
        title: "Connected checkout.",
        accent: "Simpler redemption",
        icon: "pos",
        paragraphs: [
          "Techno Solutions implements Odoo POS for shops and restaurants, connecting checkout with inventory and accounting.",
          "Intercard’s POS tools let entertainment venues sell and top up play cards, check balances, and redeem points for prizes.",
        ],
        capabilities: cap("Checkout · Inventory · Play-card top-ups · Prize redemption"),
        link: {
          label: "Explore Intercard POS & Redemption",
          href: "https://www.intercardinc.com/products/pos-redemption/",
        },
      },
      {
        id: "cashless-readers",
        label: "Intercard cashless readers",
        title: "Cashless play.",
        accent: "Simpler operations.",
        icon: "card",
        paragraphs: [
          "Techno Solutions integrates Intercard readers with arcade machines so entertainment venues can offer cashless play using RFID cards.",
          "A digital queue lets guests join the line and helps staff see who’s next at each attraction.",
        ],
        capabilities: cap("RFID play cards · Cashless play · Digital queues"),
        link: {
          label: "Explore Intercard’s OmniRay readers",
          href: "https://www.intercardinc.com/products/omniray-readers/",
        },
      },
      {
        id: "queue-management",
        label: "Queue management system",
        title: "Digital queues.",
        accent: "Smoother guest flow",
        icon: "queue",
        paragraphs: [
          "Techno Solutions helps venues manage guest queues digitally. Guests check in to join the queue, and staff can see who’s waiting and call the next guest to the right service point.",
        ],
        capabilities: cap("Digital check-in · Queue monitoring · Guest calling"),
      },
    ],
  },
  {
    slug: "power",
    menuLine: "Solar, electrical & energy management",
    icon: "bolt",
    name: "Power Solutions",
    category: "Solar · Electrical · Alternative energy",
    summary:
      "Solar installations, advanced inverters and energy management systems. Professional solutions across solar, electrical and alternative energy.",
    tone: "amber",
    overview: {
      title: "Powering progress.",
      accent: "Built for tomorrow",
      paragraphs: [
        "We deliver integrated energy solutions designed to support efficient, reliable, and sustainable operations. From solar installations and advanced inverters to electrical systems and alternative energy solutions, we bring modern technologies together to meet evolving energy needs.",
        "From planning to implementation, we provide practical energy solutions tailored to each project’s requirements.",
      ],
      capabilities: cap("Solar energy · Electrical systems · Advanced inverters · Energy management"),
    },
    sections: [
      {
        id: "solar",
        label: "Solar energy & advanced inverters",
        title: "Smarter solar.",
        accent: "Better energy performance",
        icon: "sun",
        paragraphs: [
          "We deliver modern solar energy solutions designed to improve energy efficiency, reliability, and long-term performance. By combining professional solar installations with advanced inverter technologies, we help businesses optimize energy use and support more sustainable operations.",
          "From system planning and installation to integration and support, we provide tailored solar solutions built around your energy needs.",
        ],
        capabilities: cap("Solar installations · Advanced inverters · Energy efficiency · System integration"),
      },
      {
        id: "electrical",
        label: "Electrical & energy systems",
        title: "Intelligent energy.",
        accent: "Reliable operations",
        icon: "bolt",
        paragraphs: [
          "We deliver integrated electrical and energy management solutions designed to enhance operational efficiency, optimize power usage, and ensure reliable performance. By combining modern electrical technologies with intelligent energy management systems, we help businesses maintain stable operations and support long-term sustainability.",
          "From electrical system planning and integration to energy optimization and ongoing support, we provide tailored solutions built around your operational needs.",
        ],
        capabilities: cap(
          "Electrical systems · Power distribution · Energy management · Power optimization · System integration · PLC-based control",
        ),
      },
    ],
  },
  {
    slug: "smart",
    menuLine: "Automation, monitoring & interactive technology",
    icon: "home",
    name: "Smart Solutions",
    category: "Interactive technology",
    summary: "Building automation, central monitoring and interactive smart fountains.",
    tone: "sky",
    overview: {
      title: "Intelligent spaces.",
      accent: "Effortless control",
      paragraphs: [
        "We connect lighting, HVAC and smart devices in one system so teams can manage comfort, automate routines and monitor energy use from a central interface.",
        "From planning and integration to setup and support, we tailor controls to the way each building operates.",
      ],
      callout: {
        title: "Smart Home",
        description:
          "Control motorized curtains and home audio from an app. We offer wired and wireless options for new builds and existing homes.",
      },
      capabilities: cap("Building automation · HVAC control · Energy monitoring · Smart homes"),
    },
    sections: [
      {
        id: "smart-monitoring",
        label: "Smart monitoring and control systems",
        title: "See what’s happening.",
        accent: "Respond with confidence",
        icon: "gauge",
        paragraphs: [
          "We bring monitoring and control into a single interface so teams can see which systems are running, spot alerts, and adjust settings from one place. A clear view of equipment status and operating conditions helps operators identify changes early and decide where to act.",
          "From connecting sensors and equipment to configuring dashboards and alerts, we tailor each solution to the way your facility operates.",
        ],
        capabilities: cap("System monitoring · Centralized control · Alerts · Operational visibility"),
      },
      {
        id: "dmx-lighting",
        label: "DMX lighting control",
        title: "Lighting in sync.",
        accent: "Scenes on cue",
        icon: "light",
        paragraphs: [
          "Techno Solutions integrates DMX lighting control for façades, stages and fountains. We program scenes and coordinate brightness, color and timing across connected fixtures.",
          "Preset scenes let operators switch between everyday lighting and special events across connected fixtures.",
        ],
        references: ["Marina Bay Sands", "Burj Khalifa", "Dubai Fountain", "Stage lighting"],
        capabilities: cap("Scene programming · Dimming & color control · Synchronized cues"),
      },
      {
        id: "smart-fountains",
        label: "Interactive smart fountains",
        title: "Water in motion.",
        accent: "Spaces that engage",
        icon: "water",
        paragraphs: [
          "We design interactive fountains that synchronize water jets with lighting and sound. Custom-programmed sequences respond to sound and visitor movement, creating a water feature that changes as people engage with the space.",
          "From designing the fountain to complement its surroundings to integrating smart controls and selecting durable materials, we tailor each installation to the project and engineer it for lasting performance.",
        ],
        capabilities: cap("Fountain design · Water & light synchronization · Interactive programming"),
      },
    ],
  },
  {
    slug: "graphic",
    menuLine: "Brand identity, print & digital design",
    icon: "pen",
    name: "Graphic Solutions",
    category: "Brand identity · Marketing campaigns",
    summary: "Logo design, print and digital assets.",
    tone: "rose",
    overview: {
      title: "Creative identities",
      accent: "built to stand out",
      paragraphs: [
        "We design brand identities, logos, and print materials that make your business recognizable across formats.",
        "One team handles creative direction, design, and final delivery.",
      ],
      callout: {
        title: "Graphic & Video",
        description:
          "We design ads for digital campaigns and create promotional videos that showcase your brand, products, and services.",
      },
      capabilities: cap("Brand identity · Print · Digital ad design · Video"),
    },
    sections: [
      {
        id: "brand-identity",
        label: "Brand identity",
        title: "An identity people recognize.",
        accent: "A system your team can use",
        icon: "swatch",
        paragraphs: [
          "We start by understanding your brand’s values, mission, and audience. We translate that into a distinctive logo, color palette, and typography that work together across formats.",
          "We deliver brand guidelines that show your team how to apply the identity consistently, from business cards to large-format signage.",
        ],
        capabilities: cap("Logo design · Color palette · Typography · Brand guidelines"),
      },
    ],
  },
];

export const getSolution = (slug) => solutions.find((s) => s.slug === slug);
