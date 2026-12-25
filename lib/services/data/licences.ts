import type { ServiceItem } from "../types";

export const LICENCES_SERVICES: ServiceItem[] = [
  {
    slug: "trademark",
    category: "licences",
    title: "Trademark Registration Services",
    shortTitle: "Trademark Registration",
    priority: 18,
    icon: "BadgeCheck",
    tagline:
      "Protect your brand name, logo, or tagline with trademark search, class selection, and TM-A filing support.",
    metaTitle: "Trademark Registration Services in India | TaxSolver",
    metaDescription:
      "Protect your brand in India with trademark registration services. Comprehensive public search, Nice class selection, Form TM-A filing, and objection support.",
    keywords: [
      "trademark registration India",
      "trademark registration online",
      "brand name registration",
      "Form TM-A filing",
      "Nice class trademark search",
      "logo trademark registration",
    ],
    overview: {
      heading: "What is Trademark Registration?",
      paragraphs: [
        "A Trademark is a distinctive brand identifier — such as a wordmark, logo, slogan, or symbol — that separates your products or services from competitors. Registration with the Trade Marks Registry (IP India) grants exclusive statutory rights to use the mark within its registered class(es).",
        "Once Form TM-A is filed, applicants may use the ™ symbol immediately while the application undergoes examination, publication in the Trade Marks Journal, and eventual registration (®).",
      ],
      highlights: [
        "Preliminary public trademark search to reduce conflict risk",
        "Accurate selection across 45 Nice classes (goods & services)",
        "Use of the ™ symbol upon filing acknowledgement",
        "Valid for 10 years upon registration and renewable indefinitely",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs Trademark Registration?",
      intro: "Any business building a recognisable brand should consider filing early:",
      items: [
        "D2C, retail, and e-commerce sellers listing on Amazon, Flipkart, or Shopify.",
        "Startups and SaaS companies protecting product names and logos.",
        "Food brands, restaurants, apparel labels, and local service chains.",
        "Agencies, educators, and manufacturers investing in marketing and brand equity.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "Trademarks can be filed by individuals, proprietorships, firms, LLPs, companies, and trusts:",
      items: [
        "A distinctive mark (not generic, purely descriptive, or deceptively similar to an existing registered mark).",
        "Clear identification of goods/services and corresponding Nice class(es).",
        "Date of first use in India (if claiming prior user rights) supported by invoices or proofs.",
        "MSME/Udyam or Startup India certificate (optional, to avail reduced government fee tiers).",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Standard documentation for Form TM-A filing:",
      groups: [
        {
          label: "Applicant Details",
          items: [
            "PAN, Aadhaar, and address proof of the individual or business entity",
            "Certificate of Incorporation / LLP Agreement / Partnership Deed (for entities)",
            "Udyam / Startup India certificate (if eligible for lower fee slab)",
          ],
        },
        {
          label: "Brand & Authorisation",
          items: [
            "High-resolution logo image (if filing a device/logo mark)",
            "Signed Form TM-48 (Power of Attorney for trademark agent/attorney, if applicable)",
            "User affidavit & earliest dated invoices (if claiming prior usage)",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step trademark filing process",
      intro: "We guide your brand from initial search to filing receipt:",
      steps: [
        {
          title: "Public Search & Class Selection",
          description:
            "We search existing records for identical or phonetically similar marks and confirm the right class(es).",
        },
        {
          title: "Document & Application Preparation",
          description:
            "We prepare Form TM-A details, goods/services descriptions, and user date declarations.",
        },
        {
          title: "Online Filing & ™ Usage",
          description:
            "The application is filed with IP India and you receive an official filing receipt with application number.",
        },
        {
          title: "Examination & Publication Tracking",
          description:
            "We monitor status through examination (replying to objections if raised, quoted separately), journal publication, and final registration.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote per mark and per class",
      governmentFeeNote:
        "Government e-filing fee depends on applicant category (Individuals/Startups/MSMEs with valid certificate qualify for a reduced statutory slab vs companies without MSME/DPIIT recognition).",
      expectedTimeline:
        "Filing receipt is usually generated within 1–2 working days. End-to-end registration typically takes 8–18 months depending on objections or oppositions.",
      disclaimer:
        "Objection replies and opposition hearings, if required, are scoped separately. Confirm current IP India government fee slabs during consultation.",
    },
    faqs: [
      {
        question: "When can I start using the ™ and ® symbols?",
        answer:
          "You can use ™ once your Form TM-A application is filed and an application number is allotted. The ® symbol can only be used after the final registration certificate is granted.",
      },
      {
        question: "Does an Udyam certificate reduce trademark government fees?",
        answer:
          "Yes. Eligible MSMEs holding a valid Udyam certificate (and DPIIT-recognised startups) qualify for lower statutory filing fees on Form TM-A.",
      },
      {
        question: "How long is a trademark valid?",
        answer:
          "A registered trademark is valid for 10 years from the filing date and can be renewed for successive 10-year periods.",
      },
    ],
    related: [
      "business-registration/udyam",
      "business-registration/private-limited",
      "licences/fssai",
      "gst/registration",
    ],
  },
  {
    slug: "fssai",
    category: "licences",
    title: "FSSAI Licence & Registration",
    shortTitle: "FSSAI Licence",
    priority: 19,
    icon: "Utensils",
    tagline:
      "Apply for FSSAI Basic Registration, State Licence, or Central Licence through FoSCoS with complete document support.",
    metaTitle: "FSSAI Licence & Registration Services Online | TaxSolver",
    metaDescription:
      "Get guided help for FSSAI Basic, State, and Central food licence registration via FoSCoS. Ideal for restaurants, cloud kitchens, bakeries, and food traders.",
    keywords: [
      "FSSAI licence",
      "FSSAI registration online",
      "FoSCoS food licence",
      "FSSAI Basic State Central licence",
      "cloud kitchen FSSAI",
      "FSSAI documents required",
    ],
    overview: {
      heading: "What is FSSAI Licence / Registration?",
      paragraphs: [
        "Every Food Business Operator (FBO) in India involved in manufacturing, processing, storage, distribution, transport, or sale of food products must obtain a registration or licence from the Food Safety and Standards Authority of India (FSSAI).",
        "Depending on business turnover, production capacity, and operating states, FBOs apply via the FoSCoS portal for either Basic Registration, a State Licence, or a Central Licence.",
      ],
      highlights: [
        "14-digit FSSAI number mandatory on food packaging and invoices",
        "Correct tier assessment: Basic, State, or Central Licence",
        "Required to onboard with Swiggy, Zomato, and retail platforms",
        "Available for validity periods of 1 to 5 years",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs FSSAI Licence?",
      intro: "Mandatory for nearly every food-related business in India:",
      items: [
        "Restaurants, cafes, cloud kitchens, bakeries, and catering services.",
        "Home kitchens and petty food vendors.",
        "Food manufacturers, repackers, cold storages, and wholesalers.",
        "D2C packaged food brands, e-commerce sellers, and food importers/exporters.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "The licence tier depends on annual turnover and scale of operations:",
      items: [
        "Basic Registration: Generally for petty food businesses with annual turnover up to ₹12 lakh.",
        "State Licence: Generally for medium food businesses above ₹12 lakh up to ₹20 crore (subject to capacity rules).",
        "Central Licence: Generally for large businesses exceeding ₹20 crore, importers/exporters, or multi-state operations.",
        "Premises must comply with basic hygiene and food safety declarations.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Required documents vary between Basic, State, and Central licences:",
      groups: [
        {
          label: "Basic Registration",
          items: [
            "PAN, Aadhaar, and passport-size photo of the food business operator",
            "Business premises address proof (utility bill / rent agreement / NOC)",
            "Food category details",
          ],
        },
        {
          label: "State / Central Licence (Additional)",
          items: [
            "Entity registration proof (COI / Partnership Deed / LLP Agreement)",
            "Blueprint / layout plan of processing unit (for manufacturers)",
            "List of food categories, equipment, and water test report (where applicable)",
            "IEC code (for food importers/exporters)",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step FSSAI registration process",
      intro: "We streamline your FoSCoS application from tier check to approval:",
      steps: [
        {
          title: "Licence Tier Assessment",
          description:
            "We determine whether Basic Registration, State Licence, or Central Licence applies to your business.",
        },
        {
          title: "Document Checklist & Verification",
          description:
            "We review all KYC, premises, and category-specific declarations to prevent FoSCoS queries.",
        },
        {
          title: "FoSCoS Portal Filing",
          description:
            "We submit Form A (Basic) or Form B (State/Central) along with the applicable government fee.",
        },
        {
          title: "Query / Inspection Support & Issuance",
          description:
            "We help address department queries until your 14-digit FSSAI registration or licence is granted.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote based on Basic, State, or Central tier",
      governmentFeeNote:
        "Government fees vary by licence category (Basic vs State vs Central) and chosen validity (1 to 5 years).",
      expectedTimeline:
        "Basic Registration typically takes 7–15 working days; State/Central Licences typically take 20–45 working days subject to inspection.",
      disclaimer:
        "Confirm applicable government fee and validity duration during consultation.",
    },
    faqs: [
      {
        question: "Do home bakers need FSSAI registration?",
        answer:
          "Yes. Even small home-based food businesses selling food directly or online require at least an FSSAI Basic Registration.",
      },
      {
        question: "Can I list my restaurant on Swiggy or Zomato without FSSAI?",
        answer:
          "No. Food delivery platforms require a valid FSSAI registration/licence number before activating your listing.",
      },
      {
        question: "Do FSSAI licences need renewal?",
        answer:
          "Yes. Licences are issued for 1 to 5 years and must be renewed before expiry to avoid late penalties.",
      },
    ],
    related: [
      "gst/registration",
      "licences/trademark",
      "business-registration/udyam",
      "licences/iec",
    ],
  },
  {
    slug: "pan",
    category: "licences",
    title: "PAN Card Services",
    shortTitle: "PAN Card",
    priority: 20,
    icon: "CreditCard",
    tagline:
      "New PAN card applications, entity PAN (Firm/LLP/Company/Trust), and PAN correction/reprint assistance.",
    metaTitle: "PAN Card Application & Correction Services | TaxSolver",
    metaDescription:
      "Get hassle-free assistance for new PAN card applications (individual or business entities), corrections, and updates via NSDL/Protean or UTIITSL.",
    keywords: [
      "PAN card services",
      "apply PAN card online",
      "entity PAN card company LLP",
      "PAN correction service Protean",
      "UTIITSL PAN application",
      "Form 49A PAN documents",
    ],
    overview: {
      heading: "What is a PAN Card?",
      paragraphs: [
        "A Permanent Account Number (PAN) is a unique 10-character alphanumeric identifier issued by the Income Tax Department of India. It is essential for filing tax returns, opening bank accounts, registering for GST, and executing specified financial transactions.",
        "We assist both individuals and non-individual entities (Partnership Firms, Societies, Trusts, HUFs, LLPs, and Companies) with fresh PAN applications and detail corrections.",
      ],
      highlights: [
        "Support for Form 49A (Indian citizens/entities) and Form 49AA (foreign)",
        "Correction/update support for name, DOB, spelling, or signature mismatches",
        "Guidance on Aadhaar–PAN linking requirements",
        "Digital e-PAN and physical card dispatch tracking",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs PAN Card Services?",
      intro: "PAN services are useful for both new taxpayers and entities:",
      items: [
        "Individuals applying for their first PAN card (including minors).",
        "Newly formed Partnership Firms, HUFs, Societies, Trusts, and AOPs needing an entity PAN.",
        "Existing PAN holders needing corrections to match Aadhaar or bank records.",
        "NRIs or foreign entities requiring PAN for Indian investments or compliance.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "Applicants must ensure accurate, matching identity details:",
      items: [
        "Only one PAN is legally permitted per individual or entity.",
        "Supporting identity, address, and date-of-birth proof matching the application form.",
        "Aadhaar details for individual Indian residents where applicable.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Standard document checklist:",
      groups: [
        {
          label: "Individuals",
          items: [
            "Aadhaar Card / Passport / Voter ID / Driving Licence (PoI, PoA, PoB)",
            "Two passport-size photographs (for physical application mode)",
            "Copy of existing PAN (for correction requests)",
          ],
        },
        {
          label: "Firms / Societies / Trusts",
          items: [
            "Certificate of Registration / Partnership Deed / Trust Deed",
            "Authorised signatory KYC details",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step PAN process",
      intro: "Simple guided filing to avoid rejections:",
      steps: [
        {
          title: "Application Type Check",
          description:
            "We confirm whether you need a fresh PAN (49A/49AA) or a Change/Correction request.",
        },
        {
          title: "Document Verification",
          description:
            "We verify spelling, DOB, and address consistency against Aadhaar/deeds to prevent objections.",
        },
        {
          title: "Online Submission",
          description:
            "Application is filed via authorised Protean (NSDL) / UTIITSL channels with e-KYC/e-Sign where eligible.",
        },
        {
          title: "e-PAN & Physical Card Tracking",
          description:
            "Track your acknowledgement number until the e-PAN is emailed and physical card dispatched.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote for guided application or correction",
      governmentFeeNote:
        "Standard Protean/UTIITSL application fee applies based on domestic vs foreign dispatch.",
      expectedTimeline:
        "e-PAN is typically issued in 3–7 working days; physical card delivery typically takes 10–15 working days.",
      disclaimer:
        "Timelines depend on NSDL/UTIITSL and Income Tax Department verification.",
    },
    faqs: [
      {
        question: "Can a Partnership Firm or Society operate without its own PAN?",
        answer:
          "No. A separate entity PAN is required to open a bank account, register for GST, and file income tax returns in the firm's or society's name.",
      },
      {
        question: "Can I hold two PAN cards?",
        answer:
          "No. Holding more than one PAN is prohibited under the Income Tax Act. Duplicate PANs should be surrendered promptly.",
      },
    ],
    related: [
      "licences/tan",
      "gst/registration",
      "income-tax/itr-filing",
      "business-registration/partnership",
    ],
  },
  {
    slug: "tan",
    category: "licences",
    title: "TAN Registration Services",
    shortTitle: "TAN Registration",
    priority: 21,
    icon: "Hash",
    tagline:
      "Fast TAN (Form 49B) application and correction services for businesses required to deduct TDS or collect TCS.",
    metaTitle: "TAN Registration Services Online in India | TaxSolver",
    metaDescription:
      "Apply for TAN (Tax Deduction and Collection Account Number) online via Form 49B. Mandatory for deducting TDS/TCS and filing quarterly returns.",
    keywords: [
      "TAN registration",
      "apply for TAN online",
      "Form 49B filing",
      "TAN number for TDS TCS",
      "Protean NSDL TAN application",
      "TAN documents required India",
    ],
    overview: {
      heading: "What is TAN Registration?",
      paragraphs: [
        "TAN (Tax Deduction and Collection Account Number) is a 10-digit alphanumeric number allotted by the Income Tax Department to persons required to deduct Tax at Source (TDS) or collect Tax at Source (TCS).",
        "Quoting a valid TAN is mandatory on all TDS/TCS challans (ITNS 281), quarterly returns (24Q, 26Q, 27Q, 27EQ), and certificates (Form 16/16A).",
      ],
      highlights: [
        "Form 49B filing for new TAN allotment",
        "Mandatory prerequisite for TDS/TCS deposit and returns",
        "Assistance with TAN correction or update requests",
        "Note: Companies/LLPs incorporated via SPICe+/FiLLiP usually receive TAN automatically",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs TAN Registration?",
      intro: "Any individual or organisation required to deduct TDS or collect TCS:",
      items: [
        "Proprietorships and Partnership Firms crossing tax audit turnover limits.",
        "Societies, Trusts, and NGOs making eligible salary or vendor payments.",
        "Employers hiring staff whose salary exceeds the taxable threshold.",
        "Existing entities needing to correct address/name details in TAN records.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "Basic details needed for Form 49B:",
      items: [
        "Valid entity/proprietor name, PAN, and Indian communication address.",
        "Correct category of deductor (Individual, Firm, Company, Trust, etc.).",
        "Active email ID and mobile number for receiving allotment communication.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "TAN applications via online mode require minimal paperwork:",
      groups: [
        {
          label: "Essential Details",
          items: [
            "PAN card of the entity or proprietor",
            "Signed Form 49B acknowledgement (where physical submission is applicable)",
            "Entity address proof and authorised signatory details",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step TAN registration process",
      intro: "Quick filing with zero category errors:",
      steps: [
        {
          title: "Requirement Verification",
          description:
            "We confirm whether you already hold a TAN (for example via SPICe+ incorporation) and verify the correct deductor category.",
        },
        {
          title: "Form 49B Preparation & Submission",
          description:
            "We fill and submit Form 49B accurately on the authorised Protean (NSDL) portal.",
        },
        {
          title: "Acknowledgement & Tracking",
          description:
            "We track the application until your 10-digit TAN allotment letter is issued.",
        },
        {
          title: "TRACES Onboarding Guidance",
          description:
            "We guide you on registering your new TAN on the e-Filing and TRACES portals for future TDS filings.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote for TAN filing assistance",
      governmentFeeNote:
        "Standard Protean (NSDL) statutory processing fee applies.",
      expectedTimeline: "Typically 5–7 working days after application submission.",
      disclaimer:
        "Timelines depend on NSDL/Income Tax Department processing.",
    },
    faqs: [
      {
        question: "Do I need a separate TAN if I already have a PAN?",
        answer:
          "Yes. PAN is used for income tax returns and GST, while TAN is specifically required for depositing TDS/TCS and filing quarterly statements.",
      },
      {
        question: "Does a newly incorporated Private Limited Company need to apply separately?",
        answer:
          "Usually no. TAN is allotted automatically along with PAN inside the integrated SPICe+ incorporation process.",
      },
    ],
    related: [
      "income-tax/tds-return",
      "income-tax/tcs-return",
      "licences/pan",
      "accounting/bookkeeping",
    ],
  },
  {
    slug: "iec",
    category: "licences",
    title: "IEC (Import Export Code) Registration",
    shortTitle: "IEC Registration",
    priority: 22,
    icon: "Globe",
    tagline:
      "DGFT Import Export Code registration and annual updation support for Indian importers and exporters.",
    metaTitle: "IEC Registration Services (DGFT) Online in India | TaxSolver",
    metaDescription:
      "Apply for your DGFT Import Export Code (IEC) online. Essential 10-digit code for importing or exporting goods and services from India.",
    keywords: [
      "IEC registration",
      "Import Export Code DGFT",
      "apply IEC online",
      "IEC annual update April June",
      "DGFT IEC documents required",
      "export import code India",
    ],
    overview: {
      heading: "What is IEC Registration?",
      paragraphs: [
        "The Import Export Code (IEC) is a mandatory 10-digit identification number issued by the Directorate General of Foreign Trade (DGFT) to businesses importing goods into India or exporting goods/services out of India.",
        "IEC has lifetime validity (subject to mandatory annual online confirmation on the DGFT portal between April and June each year).",
      ],
      highlights: [
        "Required for customs clearance and international bank remittances",
        "PAN-based 10-digit code issued digitally via DGFT",
        "No monthly return filing required under DGFT",
        "Enables businesses to apply for eligible export incentives",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs IEC Registration?",
      intro: "Required before initiating commercial cross-border trade:",
      items: [
        "Merchants, manufacturers, and traders importing raw materials or finished goods.",
        "Exporters shipping physical goods from India.",
        "Service exporters claiming foreign trade scheme benefits or required by banks.",
        "E-commerce sellers shipping orders internationally.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "Any legal entity in India can apply for an IEC:",
      items: [
        "Active PAN card of the business or proprietor.",
        "Active current bank account in the business name.",
        "Valid business premises address proof.",
        "Aadhaar e-Sign or Class 3 DSC of the applicant for DGFT portal authentication.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Keep the following soft copies ready:",
      groups: [
        {
          label: "Business & Banking Proof",
          items: [
            "PAN Card of the entity / proprietor",
            "Cancelled cheque or bank certificate showing account holder name, number, and IFSC",
            "Business address proof (utility bill, rent agreement, or ownership document)",
            "Entity registration certificate (COI / LLP Agreement / Partnership Deed / GST / Udyam, if available)",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step IEC registration process",
      intro: "Fast online filing via the DGFT portal:",
      steps: [
        {
          title: "Document & Bank Detail Review",
          description:
            "We verify that the firm name matches across PAN, bank account proof, and address documents.",
        },
        {
          title: "DGFT Portal Registration & Form ANF-2A",
          description:
            "We create/link your DGFT profile and fill Form ANF-2A with accurate branch and director/partner details.",
        },
        {
          title: "Fee Payment & e-Sign / DSC",
          description:
            "Complete authentication via Aadhaar e-Sign or DSC along with the statutory DGFT fee.",
        },
        {
          title: "IEC Certificate Download",
          description:
            "Receive your digital IEC certificate and a reminder about annual April–June updation.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote for guided IEC application",
      governmentFeeNote:
        "Standard statutory DGFT application fee applies (currently ₹500 on the DGFT portal; confirm latest fee before filing).",
      expectedTimeline:
        "Typically 1–3 working days once submitted with valid Aadhaar e-Sign / DSC.",
      disclaimer:
        "Remember to update/confirm your IEC annually between April and June on the DGFT portal to prevent deactivation.",
    },
    faqs: [
      {
        question: "Do I need to renew my IEC every year?",
        answer:
          "IEC does not expire, but DGFT requires mandatory annual confirmation/updation between April and June every year — even if no details have changed.",
      },
      {
        question: "Is GST registration mandatory for getting an IEC?",
        answer:
          "Not strictly for obtaining an IEC, though GST registration is commonly required for most importers and exporters depending on turnover and supply type.",
      },
      {
        question: "Can an individual get an IEC?",
        answer:
          "Yes. An individual proprietor can obtain an IEC in their name or trade name using their PAN and bank account.",
      },
    ],
    related: [
      "gst/registration",
      "gst/refund",
      "licences/dsc",
      "licences/fssai",
    ],
  },
  {
    slug: "dsc",
    category: "licences",
    title: "Digital Signature Certificate (DSC)",
    shortTitle: "Digital Signature",
    priority: 23,
    icon: "KeyRound",
    tagline:
      "Class 3 DSC issuance (Signing / Combo) with USB token support for MCA, GST, Income Tax, and DGFT portals.",
    metaTitle: "Digital Signature Certificate (DSC) Services - Class 3 | TaxSolver",
    metaDescription:
      "Apply for a Class 3 Digital Signature Certificate (DSC) online in India. Essential for MCA filings, GST registration/returns, Income Tax, DGFT, and e-Tenders.",
    keywords: [
      "Class 3 DSC online",
      "digital signature certificate India",
      "DSC for GST and MCA",
      "DSC USB token validity",
      "e-tender Class 3 DSC",
      "DGFT DSC signing encryption",
    ],
    overview: {
      heading: "What is a Digital Signature Certificate (DSC)?",
      paragraphs: [
        "A Digital Signature Certificate (DSC) is the secure electronic equivalent of a physical handwritten signature, issued by licensed Certifying Authorities (CAs) under the Information Technology Act, 2000.",
        "Class 3 DSCs are required across major government portals to authenticate filings legally — including MCA/ROC, GST (mandatory for companies/LLPs), Income Tax audits, DGFT, and e-Procurement tenders.",
      ],
      highlights: [
        "Class 3 Signing & Signing + Encryption (Combo) options",
        "100% paperless Aadhaar/PAN e-KYC and quick video verification",
        "Compatible with MCA V3, GST, Income Tax, EPFO, and DGFT portals",
        "Issued with 2-year or 3-year validity periods",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs a DSC?",
      intro: "A DSC is essential for business signatories and professionals:",
      items: [
        "Directors of Private Limited Companies and Designated Partners of LLPs.",
        "Authorised signatories filing GST returns for companies/LLPs.",
        "Contractors and vendors participating in government e-Tenders.",
        "Importers/exporters filing on DGFT and trademark applicants on IP India.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "Applicants must complete identity and video verification:",
      items: [
        "Valid PAN Card and Aadhaar Card (for Indian citizens) or Passport/address proof (for foreign nationals).",
        "Active mobile number and email address for OTP verification.",
        "Short online video verification reading a confirmation code as prompted by the Certifying Authority.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Standard e-KYC requirements:",
      groups: [
        {
          label: "Individual / Signatory",
          items: [
            "PAN Card",
            "Aadhaar Card / Address Proof",
            "Passport-size photograph",
            "Active mobile number and email address",
          ],
        },
        {
          label: "Organisation DSC (Additional)",
          items: [
            "Organisation registration proof (COI / LLP / Partnership Deed)",
            "Authorisation letter on company letterhead",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step DSC issuance process",
      intro: "Quick paperless issuance via licensed Certifying Authorities:",
      steps: [
        {
          title: "DSC Type & Validity Selection",
          description:
            "We confirm whether you need Class 3 Signing or Combo (Signing + Encryption), and 2-year or 3-year validity.",
        },
        {
          title: "e-KYC Application Submission",
          description:
            "Your application is filed through a CCA-licensed Certifying Authority.",
        },
        {
          title: "Mobile OTP & Video Verification",
          description:
            "Complete a brief online video verification from your smartphone or webcam.",
        },
        {
          title: "Token Download & Portal Registration",
          description:
            "Download the issued DSC onto a FIPS-compliant USB crypto token and register it on MCA/GST/Income Tax portals.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote based on DSC type (Signing vs Combo), validity & USB token",
      governmentFeeNote:
        "No separate government fee; pricing includes Certifying Authority issuance charges (USB token quoted if needed).",
      expectedTimeline:
        "Digital approval typically within a few hours to 1 working day after video verification. Physical USB token dispatch depends on courier distance.",
      disclaimer:
        "Confirm whether you already own a reusable FIPS-compliant USB token.",
    },
    faqs: [
      {
        question: "What is the difference between Signing DSC and Combo DSC?",
        answer:
          "A Signing DSC is sufficient for MCA, GST, Income Tax, and EPFO filings. A Combo DSC (Signing + Encryption) is typically required for participating in government e-Tenders and certain e-Procurement portals.",
      },
      {
        question: "Is DSC mandatory for GST filing?",
        answer:
          "Yes, DSC authentication is mandatory for companies and LLPs when filing GST returns and registrations.",
      },
      {
        question: "How long does a DSC remain valid?",
        answer:
          "Class 3 DSCs are commonly issued with 2-year or 3-year validity periods and must be renewed before expiry.",
      },
    ],
    related: [
      "business-registration/private-limited",
      "business-registration/llp",
      "licences/iec",
      "gst/registration",
    ],
  },
];
