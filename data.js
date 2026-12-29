/* ==========================================================================
   PORTFOLIO DATA — MUHAMMED KHALID ABD ELRASOUL (Electrical BIM Engineer)
   Easily update links, add video filenames in assets/videos/, or add projects.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Muhammed Khalid Abd Elrasoul",
    shortName: "Muhammed Khalid",
    title: "Electrical BIM Engineer",
    subtitle: "MEP Coordination • LOD 400 Shop Drawings • BIM Automation",
    location: "Cairo, Egypt (KSA & GCC Project Delivery)",
    phone: "+20 106 635 1854",
    whatsapp: "201066351854",
    email: "mohamedkhaledabdelrasoul@gmail.com",
    linkedin: "https://www.linkedin.com/in/muham-med-khalid/",
    cv1Page: "assets/cv/Muhammed_Khalid_CV_1Page_ATS.pdf",
    cv2Page: "assets/cv/Muhammed_Khalid_CV_2Page_ATS.pdf",
    degree: "B.Eng. Electrical Power, Machines & Utilities — Benha University (87.5% Excellent)",
    gradProject: "Smart Integrated Compound Electrical Distribution (PV, KNX, BMS, ELV, EV Charging) — 98.8% Excellent"
  },

  projects: [
    {
      id: "qiddiya-living-heritage",
      code: "E-01",
      name: "Qiddiya – Living Heritage",
      location: "Saudi Arabia",
      category: "giga",
      tags: ["giga", "sports"],
      role: "Electrical BIM Engineer (AIM United)",
      consultants: "Mangera Yvars Architects & Buro Happold",
      contractor: "CSCEC",
      lod: "LOD 400 / IFC",
      keyMetric: "2.34 MVA Peak Load",
      systems: ["ICT", "CBS Emergency Lighting", "RCP Lighting", "13.8kV/400V MV-LV", "1250 kVA Generator", "147.7 kVA UPS"],
      summary: "Iconic cultural anchor asset within Qiddiya's Janadriyah development featuring complex multi-level plantrooms, high-resiliency power distribution, and strict energy benchmarks.",
      bullets: [
        "Developed construction-ready LOD 400 electrical shop drawings and Revit MEP models for ICT, Central Battery System (CBS) emergency lighting, and reflected ceiling plan (RCP) lighting.",
        "Coordinated dense multidisciplinary MEP/Structural/Architectural interfaces across Lower Ground (L00), Wadi (L01), and Plaza (L02) plantrooms including Main LV, Essential LV, Transformer, and Generator rooms.",
        "Ensured full compliance with SEC, SBC 801, NFPA 72/110, CIBSE SLL, and ASHRAE 90.1 (20% energy reduction benchmark)."
      ],
      images: [
        { src: "assets/projects/living-heritage-hero.jpg", caption: "Architectural Dusk Render — Living Heritage Anchor Asset" },
        { src: "assets/projects/living-heritage-lv-rooms.png", caption: "Revit 2D/3D Coordination — Main LV & Essential LV Switchgear Rooms" },
        { src: "assets/projects/living-heritage-plantrooms.png", caption: "3D Coordinated Plantrooms Overview (ETS, FAHU, TX, Generator, Fire)" },
        { src: "assets/projects/living-heritage-generator.png", caption: "Revit 2D/3D Details — 1000 kW / 1250 kVA Standby Generator Room" }
      ]
    },
    {
      id: "sdaia-hexagon-dc",
      code: "E-02",
      name: "Hexagon Data Center (SDAIA)",
      location: "Salbukh, Saudi Arabia",
      category: "infra",
      tags: ["giga", "infra"],
      role: "Electrical BIM Engineer (AIM United)",
      consultants: "AJi & Syska Hennessy",
      contractor: "Albawani",
      lod: "LOD 400 / Civil 3D",
      keyMetric: "Up to 36 Utilities / Section",
      systems: ["MV/LV Infrastructure", "ICT Networks", "Street Lighting", "Civil 3D Corridors", "Wet Utilities Coordination"],
      summary: "Mission-critical hexagonal data center campus in Riyadh requiring precision underground electrical infrastructure modeling and high-density utility corridor clash resolution.",
      bullets: [
        "Developed electrical infrastructure shop drawings and Civil 3D models for MV, LV, ICT, and external street lighting networks.",
        "Coordinated congested composite utility crossings (16 to 36 utilities across 8 critical zones) against wet utilities and drainage networks.",
        "Audited shared coordinates and resolved multidisciplinary clashes across federated Revit and Navisworks models."
      ],
      images: [
        { src: "assets/projects/sdaia-hero.png", caption: "SDAIA Hexagon Data Center — Riyadh Masterplan Render" },
        { src: "assets/projects/sdaia-utilities-keyplan.png", caption: "Composite Utilities Key Plan (A0 1:2500) — 8 Congested Crossing Zones" },
        { src: "assets/projects/sdaia-revit-site.png", caption: "Revit 3D Site Model & Shared Coordinates Audit" }
      ]
    },
    {
      id: "diriyah-academy",
      code: "E-03",
      name: "Al-Diriyah Club – Youth Academy & First Team",
      location: "Riyadh, Saudi Arabia",
      category: "sports",
      tags: ["giga", "sports"],
      role: "Electrical BIM Engineer (AIM United)",
      consultants: "Meinhardt",
      contractor: "MAC",
      lod: "IFC Design & BIM",
      keyMetric: "114,553 m² | 758 kW Floodlighting",
      systems: ["Earthing & Lightning", "Structured Cabling", "Data & Telephone", "CCTV", "Sports Floodlighting (DIALux)"],
      summary: "Elite football development campus spanning 114,553 m² with 9 pitches, a 3,500 m² Academy Building, and a 2,000 m² First Team Operations facility.",
      bullets: [
        "Studied and prepared electrical and ELV design drawings covering earthing, lightning protection, data, telephone, CCTV, and structured cabling.",
        "Supported electrical infrastructure integration across 9 FIFA-standard football pitches (800 lux match floodlighting, 758 kW total external lighting load) and supporting club buildings.",
        "Delivered compliant design packages aligned with FIFA, SBC, and Saudi Civil Defense requirements."
      ],
      images: [
        { src: "assets/projects/diriyah-campus-aerial.png", caption: "Campus 3D Masterplan — 9 Pitches + Academy & First Team Buildings" },
        { src: "assets/projects/diriyah-dialux-3d.png", caption: "DIALux 3D Night Luminance Simulation — External Pitch Floodlighting" },
        { src: "assets/projects/diriyah-dialux-heatmap.png", caption: "3D Pseudo-Color Illuminance Study (758 kW External Lighting)" },
        { src: "assets/projects/diriyah-academy-render.png", caption: "Youth Academy Building (3,500 m²) Architectural Perspective" },
        { src: "assets/projects/diriyah-firstteam-render.png", caption: "First Team Operations Building (2,000 m²) Architectural Perspective" }
      ]
    },
    {
      id: "khalidiya-uplift",
      code: "E-04",
      name: "Khalidiya Training Ground Uplift",
      location: "Diriyah, Saudi Arabia",
      category: "sports",
      tags: ["giga", "sports"],
      role: "Electrical BIM Engineer (AIM United)",
      consultants: "Meinhardt",
      contractor: "MAC",
      lod: "Stage 3a / Design",
      keyMetric: "Full Power & ELV Calcs",
      systems: ["Power Distribution", "Panel Schedules", "Voltage Drop & Short-Circuit", "PAVA Review", "CCTV Review"],
      summary: "Comprehensive training facility uplift for Al-Diriyah FC including matchday hospitality suites, VIP wing, medical/recovery zones, and broadcast infrastructure.",
      bullets: [
        "Engineered electrical design drawings, load-balanced panel schedules, and cable routing layouts across multi-use sports and hospitality zones.",
        "Executed voltage-drop and short-circuit calculations to verify breaker selectivity and cable sizing.",
        "Reviewed Public Address & Voice Alarm (PAVA) and CCTV design submittals for technical compliance."
      ],
      images: [
        { src: "assets/projects/khalidiya-p20.png", caption: "Phase 1 Site Plan — Training Pitch & Club Facility Layout" },
        { src: "assets/projects/khalidiya-p35.png", caption: "First Floor Matchday Hospitality, VIP & Electrical/IDF Rooms Layout" }
      ]
    },
    {
      id: "wadi-safar",
      code: "E-05",
      name: "Wadi Safar – Northern & Southern Gates",
      location: "Diriyah, Saudi Arabia",
      category: "giga",
      tags: ["giga", "infra"],
      role: "Electrical BIM Engineer (In Studio)",
      consultants: "DAR",
      contractor: "Saudi Salco Contracting",
      lod: "LOD 400 Coordination",
      keyMetric: "Zero-Clash NWC Delivery",
      systems: ["Navisworks Clash Detection", "MEP Coordination", "NWC Federation", "Electrical Containment"],
      summary: "Luxury gateway infrastructure within Diriyah's Wadi Safar masterplan requiring tight coordination between electrical services and mechanical plant.",
      bullets: [
        "Performed multidisciplinary BIM coordination in Navisworks Manage across electrical and mechanical disciplines.",
        "Resolved hard and clearance clashes with mechanical equipment and exported clean federated NWC models."
      ],
      images: []
    },
    {
      id: "vertical-farm-the-line",
      code: "E-06",
      name: "Vertical Farm – The Line",
      location: "NEOM, Saudi Arabia",
      category: "giga",
      tags: ["giga"],
      role: "Technical Office Engineer (SUS Builders)",
      consultants: "NEOM / Project Team",
      contractor: "SUS Builders",
      lod: "LOD 350–400 Revit",
      keyMetric: "Revit Full Electrical Scope",
      systems: ["Lighting", "Power Distribution", "Cable Routing", "CCTV", "Data Systems"],
      summary: "High-tech controlled-environment vertical agriculture facility supporting The Line development in Saudi Arabia.",
      bullets: [
        "Prepared Revit electrical design and construction shop drawings covering lighting, power distribution, cable tray routing, CCTV, and data networks."
      ],
      images: []
    },
    {
      id: "square-one",
      code: "E-07",
      name: "Square One Exclusive Residences",
      location: "New Cairo, Egypt",
      category: "commercial",
      tags: ["commercial"],
      role: "Electrical BIM Engineer (In Studio)",
      consultants: "EllisDon",
      contractor: "CCC Egypt",
      lod: "LOD 400 Shop Drawings",
      keyMetric: "Full MEP Interface Sync",
      systems: ["Lighting", "Small Power", "CCTV", "Data Systems", "Navisworks Coordination"],
      summary: "High-end residential development in New Cairo delivered with international consultant EllisDon and main contractor CCC Egypt.",
      bullets: [
        "Prepared Revit electrical shop drawings for lighting, power, CCTV, and data systems.",
        "Coordinated electrical containment and ceiling interfaces directly with mechanical equipment using Navisworks."
      ],
      images: []
    },
    {
      id: "helio-redicon",
      code: "E-08",
      name: "Helio Redicon",
      location: "Egypt",
      category: "commercial",
      tags: ["commercial"],
      role: "Technical Office Engineer (SUS Builders)",
      consultants: "Project Consultant",
      contractor: "SUS Builders",
      lod: "LOD 400 Revit",
      keyMetric: "Power + ELV Shop Drawings",
      systems: ["Lighting", "Power", "Cable Routing", "Light-Current (ELV)"],
      summary: "Commercial building electrical shop drawing package modeled and reviewed in Autodesk Revit.",
      bullets: [
        "Prepared and reviewed Revit electrical shop drawings for lighting, power, cable routing, and light-current systems."
      ],
      images: []
    },
    {
      id: "red-sea-terminals",
      code: "E-09",
      name: "Red Sea Container Terminals (Gate In / Out)",
      location: "Egypt",
      category: "infra",
      tags: ["infra"],
      role: "Technical Office Engineer (SUS Builders)",
      consultants: "Port Authority / Consultant",
      contractor: "SUS Builders",
      lod: "AutoCAD Shop Drawings",
      keyMetric: "Port Gate Infrastructure",
      systems: ["Power Distribution", "Light-Current Systems", "Gate Control Cabling"],
      summary: "Industrial port gate infrastructure electrical shop drawings for container terminal entry and exit zones.",
      bullets: [
        "Prepared and reviewed AutoCAD shop drawings for power distribution and light-current systems across Gate In and Gate Out facilities."
      ],
      images: []
    },
    {
      id: "souq-algomla",
      code: "E-10",
      name: "Souq Algomla",
      location: "Egypt",
      category: "commercial",
      tags: ["commercial"],
      role: "Technical Office Engineer (SUS Builders)",
      consultants: "Project Consultant",
      contractor: "SUS Builders",
      lod: "AutoCAD Containment",
      keyMetric: "Cable Routing Package",
      systems: ["Cable Routing", "Cable Trays & Containment", "Shop Drawing Review"],
      summary: "Large-scale wholesale commercial market cable routing and electrical containment shop drawings.",
      bullets: [
        "Prepared and reviewed AutoCAD cable routing and containment shop drawings ensuring clearance and constructability."
      ],
      images: []
    }
  ],

  scripts: [
    {
      id: "rcp-tagging",
      category: "Revit / Dynamo",
      title: "Auto RCP Lighting Circuit & Tagging",
      timeManual: "42 min / floor",
      timeScript: "4 sec",
      video: "", // Drop MP4 in assets/videos/rcp-tagging.mp4 and put path here
      desc: "Automatically tags lighting fixtures, emergency CBS luminaires, and circuit IDs across reflected ceiling plans with zero overlapping labels."
    },
    {
      id: "panel-sync",
      category: "Revit / Excel",
      title: "Panel Schedule & Load Balance Sync",
      timeManual: "2.5 hrs",
      timeScript: "12 sec",
      video: "",
      desc: "Bi-directional sync between Revit Electrical Panel Schedules and Excel engineering sheets for instant demand load & phase balancing."
    },
    {
      id: "clash-grouping",
      category: "Navisworks / BIM",
      title: "MEP Cable Tray Clash Audit & Grouping",
      timeManual: "3 hrs",
      timeScript: "18 sec",
      video: "",
      desc: "Groups electrical containment clashes against HVAC ducts and structural beams by level and grid zone for rapid coordination meetings."
    },
    {
      id: "cad-to-revit",
      category: "CAD → Revit",
      title: "CAD-to-Revit Fixture & Conduit Placement",
      timeManual: "1 day",
      timeScript: "2 min",
      video: "",
      desc: "Converts AutoCAD electrical block coordinates directly into hosted Revit MEP families (sockets, CCTV, fire alarm, switches) with elevation rules."
    },
    {
      id: "sheet-builder",
      category: "Documentation",
      title: "Batch Shop Drawing Sheet & View Generator",
      timeManual: "1.5 hrs",
      timeScript: "15 sec",
      video: "",
      desc: "Batch-creates zone-cropped electrical views, applies discipline templates, places viewports on title blocks, and populates sheet indices."
    },
    {
      id: "civil3d-qa",
      category: "Civil 3D Infra",
      title: "Underground Utility Crossing Clearance QA",
      timeManual: "4 hrs",
      timeScript: "25 sec",
      video: "",
      desc: "Scans MV/LV/ICT duct banks against wet utilities in Civil 3D corridors to flag vertical clearance violations before IFC issue."
    }
  ],

  experience: [
    {
      id: "aim",
      company: "AIM United Company Ltd.",
      role: "Electrical BIM Engineer",
      period: "Jun 2026 – Present",
      startPct: 76,
      widthPct: 24,
      location: "Egypt (KSA Giga-Projects)",
      highlights: [
        "Lead electrical BIM modeling, shop drawings, and design calculations across 4 flagship Saudi projects (Qiddiya, SDAIA Hexagon Data Center, Khalidiya Training Ground, Al-Diriyah Club).",
        "Deliver LOD 400 Revit MEP models, Civil 3D underground utility corridors, and clash-free coordination packages under Buro Happold, Syska Hennessy, and Meinhardt."
      ],
      projectIds: ["qiddiya-living-heritage", "sdaia-hexagon-dc", "diriyah-academy", "khalidiya-uplift"]
    },
    {
      id: "instudio",
      company: "In Studio Engineering Solution",
      role: "Electrical BIM Engineer",
      period: "Dec 2025 – Jun 2026",
      startPct: 54,
      widthPct: 22,
      location: "Egypt & Saudi Arabia",
      highlights: [
        "Produced coordinated electrical shop drawings (lighting, power, CCTV, data) for Square One Exclusive Residences (EllisDon / CCC Egypt).",
        "Executed Navisworks Manage multidisciplinary clash detection and NWC model delivery for Wadi Safar Northern & Southern Gates (DAR / Saudi Salco)."
      ],
      projectIds: ["square-one", "wadi-safar"]
    },
    {
      id: "military",
      company: "Egyptian Armed Forces",
      role: "Mandatory Military Service (Completed)",
      period: "Oct 2024 – Dec 2025",
      startPct: 24,
      widthPct: 30,
      location: "Egypt",
      highlights: [
        "Completed national mandatory military service with full honorable discharge; concurrently completed intensive Autodesk Revit MEP & BIM coordination training (2025)."
      ],
      projectIds: []
    },
    {
      id: "sus",
      company: "SUS Builders",
      role: "Technical Office Engineer",
      period: "Jun 2024 – Oct 2024",
      startPct: 10,
      widthPct: 14,
      location: "Egypt & KSA (The Line)",
      highlights: [
        "Prepared Revit and AutoCAD electrical design & shop drawings across Vertical Farm (The Line, KSA), Helio Redicon, Souq Algomla, and Red Sea Container Terminals."
      ],
      projectIds: ["vertical-farm-the-line", "helio-redicon", "red-sea-terminals", "souq-algomla"]
    },
    {
      id: "benha",
      company: "Benha University (Shoubra)",
      role: "B.Eng. Electrical Engineering (87.5% Excellent)",
      period: "2019 – 2024",
      startPct: 0,
      widthPct: 10,
      location: "Cairo, Egypt",
      highlights: [
        "Major: Electrical Power, Machines & Utilities — Cumulative Grade: Excellent (87.5%).",
        "Graduation Project: Smart Integrated Compound Electrical Distribution (PV, KNX, BMS, ELV, Smart Street Poles, EV Charging) — Grade: Excellent (98.8%).",
        "Earned Certified KNX Basic Course certification (Apr 2024)."
      ],
      projectIds: []
    }
  ],

  matcherKeywords: [
    { key: "revit", label: "Autodesk Revit MEP (LOD 300–400)", evidence: "Qiddiya Living Heritage, SDAIA, Square One, The Line" },
    { key: "navisworks", label: "Navisworks Manage & Clash Detection", evidence: "Wadi Safar (DAR), Square One (CCC), SDAIA NWC Federation" },
    { key: "civil 3d", label: "Autodesk Civil 3D Infrastructure", evidence: "SDAIA Hexagon Data Center MV/LV/ICT & Wet Utility Corridors" },
    { key: "autocad", label: "AutoCAD Shop Drawings", evidence: "Red Sea Terminals, Souq Algomla, Infrastructure Packages" },
    { key: "etap", label: "ETAP Power System Analysis", evidence: "Short-Circuit & Voltage Drop Calculations (Khalidiya, ETAP Trained)" },
    { key: "dialux", label: "DIALux evo Lighting & Floodlighting", evidence: "Al-Diriyah FC 758 kW External Sports Floodlighting Study" },
    { key: "elv", label: "ELV Systems (CCTV, ICT, PAVA, Data)", evidence: "Qiddiya ICT, Al-Diriyah Club, Khalidiya PAVA/CCTV" },
    { key: "cctv", label: "CCTV & Structured Cabling", evidence: "Al-Diriyah Club, Square One, Khalidiya, The Line" },
    { key: "lighting", label: "Lighting, RCP & CBS Emergency Lighting", evidence: "Qiddiya Living Heritage (SBC 801 / CIBSE SLL / ASHRAE 90.1)" },
    { key: "earthing", label: "Earthing & Lightning Protection", evidence: "Al-Diriyah Club Campus & Qiddiya TNS/Faraday Systems" },
    { key: "mv", label: "MV / LV Distribution (13.8kV / 400V)", evidence: "Qiddiya 2.34 MVA Plantrooms & SDAIA MV Infrastructure" },
    { key: "shop drawing", label: "Construction Shop Drawings (IFC/LOD 400)", evidence: "Delivered across 10+ projects in KSA & Egypt" },
    { key: "iso 19650", label: "ISO 19650 / BEP / BIM Coordination", evidence: "Federated model audits, shared coordinates, NWC deliverables" },
    { key: "knx", label: "KNX & Smart Building Systems (BMS)", evidence: "Certified KNX Basic (Apr 2024) + 98.8% Smart Compound Grad Project" },
    { key: "dynamo", label: "BIM Workflow Automation & Scripting", evidence: "Automated tagging, panel sync, clash grouping & batch sheet tools" },
    { key: "saudi", label: "Saudi Giga-Projects (SEC / SBC / NFPA)", evidence: "Qiddiya, Diriyah, SDAIA Riyadh, NEOM The Line" }
  ]
};
