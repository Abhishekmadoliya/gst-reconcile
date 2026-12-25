import type { ServiceItem } from "../types";

export const BUSINESS_REGISTRATION_SERVICES: ServiceItem[] = [
  {
    slug: "proprietorship",
    category: "business-registration",
    title: "Sole Proprietorship Registration",
    shortTitle: "Proprietorship",
    priority: 14,
    icon: "Briefcase",
    tagline:
      "Simple, fast setup for solo founders and traders with Udyam, GST, and Shop & Establishment guidance.",
    metaTitle: "Sole Proprietorship Registration Services in India | TaxSolver",
    metaDescription:
      "Start your sole proprietorship in India with guided support for Udyam registration, GST registration, current bank account documents, and compliance setup.",
    keywords: [
      "proprietorship registration",
      "sole proprietorship registration online",
      "sole proprietorship India",
      "start small business India",
      "Udyam GST for proprietorship",
      "current account for proprietorship",
    ],
    overview: {
      heading: "What is Proprietorship Registration?",
      paragraphs: [
        "A Sole Proprietorship is the simplest business structure in India, owned and managed by a single individual. Unlike a company or LLP, there is no separate central incorporation certificate; instead, a proprietorship is established through government registrations linked to the owner's PAN.",
        "Common registrations used to formalize a proprietorship and open a business current bank account include MSME/Udyam Registration, GST Registration, and/or state Shop & Establishment registration.",
      ],
      highlights: [
        "Fastest and lowest-compliance business structure for solo entrepreneurs",
        "Complete operational control with minimal statutory formalities",
        "Taxed at individual income tax slab rates (single PAN)",
        "Helps establish legal proof to open a business current bank account",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs Proprietorship Registration?",
      intro: "A proprietorship is well-suited for small and solo-run ventures:",
      items: [
        "Freelancers, independent consultants, and service providers.",
        "Local shopkeepers, traders, retailers, and home-based businesses.",
        "Solo founders testing a business idea before incorporating a company or LLP.",
        "Individuals needing business proof to open a current account or accept digital payments.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "Any Indian resident citizen with valid KYC can start a proprietorship:",
      items: [
        "Valid PAN card and Aadhaar card of the proprietor.",
        "A unique trade name chosen for the business (no name reservation portal required).",
        "A principal place of business (commercial or permitted residential address).",
        "Note: A proprietorship does not offer limited liability protection — the owner and business are legally the same entity.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Standard documents needed for registration filings:",
      groups: [
        {
          label: "Owner KYC",
          items: [
            "PAN Card and Aadhaar Card of the proprietor",
            "Passport-size photograph",
            "Active mobile number (linked to Aadhaar) and email address",
          ],
        },
        {
          label: "Business Premises & Banking",
          items: [
            "Utility bill (electricity/water/property tax) of the business address",
            "Rent agreement and NOC from owner (if rented)",
            "Personal/business bank details for Udyam/GST filing",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step registration process",
      intro: "We package the right registrations for your bank and compliance needs:",
      steps: [
        {
          title: "Structure & Licence Mapping",
          description:
            "We confirm whether Udyam, GST, and/or Shop Act registration best matches your trade and bank's current account requirements.",
        },
        {
          title: "Document Verification",
          description:
            "We review your KYC and premises documents to ensure consistency across all forms.",
        },
        {
          title: "Application Filing",
          description:
            "We submit the selected registrations (Udyam, GST REG-01, or applicable state licences).",
        },
        {
          title: "Certificates & Next Steps",
          description:
            "Receive your issued certificates along with a checklist for opening a current account and ongoing tax filings.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote based on the registration bundle selected (e.g., Udyam + GST)",
      governmentFeeNote:
        "Udyam and GST have ₹0 government fees. State-specific Shop & Establishment fees vary by state.",
      expectedTimeline:
        "Udyam is often generated within 1–2 working days; GST typically takes 3–7 working days after Aadhaar authentication.",
      disclaimer:
        "Confirm final fee and selected registrations during consultation. Timelines depend on portal verification.",
    },
    faqs: [
      {
        question: "Do I get a separate PAN for a proprietorship?",
        answer:
          "No. A sole proprietorship uses the proprietor's personal PAN card for all income tax and GST registrations.",
      },
      {
        question: "How many documents are needed to open a proprietorship current account?",
        answer:
          "Most Indian banks require at least two official business proofs in the firm's name (such as GST registration, Udyam certificate, or Shop & Establishment licence) plus the owner's KYC.",
      },
      {
        question: "Can I upgrade a proprietorship to a Private Limited Company later?",
        answer:
          "Yes. As the business grows, you can incorporate an LLP or Private Limited Company and transition operations seamlessly.",
      },
    ],
    related: [
      "business-registration/udyam",
      "gst/registration",
      "income-tax/itr-filing",
      "business-registration/partnership",
    ],
  },
  {
    slug: "partnership",
    category: "business-registration",
    title: "Partnership Firm Registration",
    shortTitle: "Partnership Firm",
    priority: 15,
    icon: "Users",
    tagline:
      "Drafting of Partnership Deed, firm PAN application, and Registrar of Firms (RoF) registration support.",
    metaTitle: "Partnership Firm Registration Services in India | TaxSolver",
    metaDescription:
      "Register your partnership firm in India with professionally drafted Partnership Deed, stamp duty guidance, firm PAN, and RoF registration assistance.",
    keywords: [
      "partnership firm registration",
      "partnership firm registration online",
      "partnership deed drafting",
      "Registrar of Firms India",
      "firm PAN card",
      "partnership vs LLP India",
    ],
    overview: {
      heading: "What is Partnership Firm Registration?",
      paragraphs: [
        "A Partnership Firm is a business structure formed by two or more individuals who agree to share profits and manage a business together under the Indian Partnership Act, 1932.",
        "The relationship is governed by a written Partnership Deed specifying capital contributions, profit-sharing ratios, partner duties, and exit terms. Registering the deed with the state Registrar of Firms (RoF) provides additional legal enforceability.",
      ],
      highlights: [
        "Simple governance ideal for family businesses and small co-founded firms",
        "Custom Partnership Deed covering profit sharing, roles, and capital",
        "Separate PAN card issued in the firm's name",
        "Lower annual compliance compared to companies",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs Partnership Firm Registration?",
      intro: "A partnership works well for co-owners who prefer a traditional, straightforward structure:",
      items: [
        "Family-owned trading, retail, or manufacturing businesses.",
        "Two or more co-founders who want minimal corporate filing overhead.",
        "Local service firms and agencies seeking a shared bank account and firm PAN.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "Key requirements under the Indian Partnership Act, 1932:",
      items: [
        "Minimum 2 partners (maximum 50 partners as prescribed under the Companies Act rules).",
        "Partners must be legally competent to contract (sound mind and above 18 years).",
        "A valid registered office address in India.",
        "Properly stamped and executed Partnership Deed (stamp duty varies by state).",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Keep these documents ready for deed drafting and registration:",
      groups: [
        {
          label: "Partner Details",
          items: [
            "PAN Card and Aadhaar Card of all partners",
            "Passport-size photographs of all partners",
            "Agreed terms: capital contribution, profit-sharing ratio, and signing authority",
          ],
        },
        {
          label: "Office & Registration",
          items: [
            "Utility bill of the firm's principal place of business",
            "Rent agreement / lease deed and NOC from owner (if rented)",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step registration process",
      intro: "We guide you from deed drafting through firm PAN and optional RoF filing:",
      steps: [
        {
          title: "Term Alignment & Name Check",
          description:
            "We discuss partner contributions, profit sharing, remuneration, and firm name suitability.",
        },
        {
          title: "Partnership Deed Drafting",
          description:
            "A clear, comprehensive deed is drafted for review and executed on state-appropriate stamp paper.",
        },
        {
          title: "Firm PAN Application",
          description:
            "We apply for a dedicated PAN card in the partnership firm's name.",
        },
        {
          title: "Registrar of Firms Filing (Optional/State-wise)",
          description:
            "Where opted, we assist with submitting the deed and application to the state Registrar of Firms.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote based on deed drafting and RoF filing requirements",
      governmentFeeNote:
        "Stamp duty, notarisation, and Registrar of Firms fees vary by state and capital contribution.",
      expectedTimeline:
        "Deed drafting typically takes 2–3 working days; firm PAN usually 5–10 working days. RoF certificate timelines vary by state.",
      disclaimer:
        "Confirm state-specific stamp duty and professional fees before starting.",
    },
    faqs: [
      {
        question: "Is registering with the Registrar of Firms mandatory?",
        answer:
          "Under the Indian Partnership Act, registration is optional in most states, but unregistered firms face restrictions when filing legal suits against third parties or partners. Registering is recommended for stronger legal protection.",
      },
      {
        question: "How is a Partnership Firm different from an LLP?",
        answer:
          "In a general partnership, partners have unlimited personal liability. In an LLP, partners enjoy limited liability protection and the LLP is a separate legal entity registered with MCA.",
      },
      {
        question: "Does a partnership firm need its own PAN and bank account?",
        answer:
          "Yes. Once the deed is executed, a separate PAN card is obtained in the firm's name to open a current account and file ITR-5.",
      },
    ],
    related: [
      "business-registration/llp",
      "business-registration/proprietorship",
      "gst/registration",
      "licences/pan",
    ],
  },
  {
    slug: "llp",
    category: "business-registration",
    title: "LLP Registration Services",
    shortTitle: "LLP Registration",
    priority: 16,
    icon: "Landmark",
    tagline:
      "Limited Liability Partnership incorporation via MCA FiLLiP, DPIN, name reservation, and LLP Agreement drafting.",
    metaTitle: "LLP Registration Services Online in India | TaxSolver",
    metaDescription:
      "Register a Limited Liability Partnership (LLP) in India. Complete support for DSC, name reservation, FiLLiP incorporation, PAN/TAN, and Form 3 LLP Agreement.",
    keywords: [
      "LLP registration",
      "LLP registration online India",
      "Limited Liability Partnership India",
      "FiLLiP filing MCA",
      "LLP agreement Form 3",
      "cost of LLP registration India",
    ],
    overview: {
      heading: "What is LLP Registration?",
      paragraphs: [
        "A Limited Liability Partnership (LLP) combines the operational flexibility of a partnership with the limited liability protection of a company. Registered with the Ministry of Corporate Affairs (MCA) under the LLP Act, 2008, an LLP is a separate legal entity.",
        "Incorporation involves obtaining DSCs, reserving a unique name, filing Form FiLLiP, receiving the Certificate of Incorporation with PAN/TAN, and filing the LLP Agreement in Form 3.",
      ],
      highlights: [
        "Separate legal entity with limited liability for partners",
        "No minimum capital requirement mandated under the LLP Act",
        "Lower annual compliance burden compared to Private Limited Companies",
        "Ideal for professional practices, consulting firms, and SMEs",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs LLP Registration?",
      intro: "An LLP is often the preferred structure for service firms and bootstrapped co-founders:",
      items: [
        "Consulting agencies, IT service firms, marketing agencies, and CA/law/architecture practices.",
        "Family businesses wanting limited liability without heavy board meeting requirements.",
        "Bootstrapped startups not planning to raise equity venture capital immediately.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "Statutory prerequisites for incorporating an LLP in India:",
      items: [
        "Minimum 2 designated partners (at least 1 must be a resident of India).",
        "No maximum limit on the number of partners.",
        "Unique proposed LLP name that does not conflict with existing companies, LLPs, or trademarks.",
        "A valid registered office address in India with owner consent/NOC.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Standard KYC and office documents for MCA FiLLiP submission:",
      groups: [
        {
          label: "Designated Partners",
          items: [
            "PAN Card (or passport for foreign nationals) and Aadhaar Card",
            "Latest bank statement or utility bill (address proof, not older than 2 months)",
            "Passport-size photograph, mobile number, and email ID",
          ],
        },
        {
          label: "Registered Office",
          items: [
            "Latest electricity/water/gas bill of the premises",
            "NOC from property owner and rent agreement (if rented)",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step LLP registration process",
      intro: "From Digital Signatures to Form 3 agreement filing:",
      steps: [
        {
          title: "DSC & Name Reservation",
          description:
            "We arrange Class 3 DSCs for designated partners and check/reserve your preferred LLP name via RUN-LLP or FiLLiP.",
        },
        {
          title: "FiLLiP Incorporation Filing",
          description:
            "We prepare and submit Form FiLLiP along with subscriber sheets and registered office proofs (including DPIN allotment).",
        },
        {
          title: "Certificate of Incorporation, PAN & TAN",
          description:
            "Upon MCA approval, your LLP receives its Certificate of Incorporation (LLPIN) along with PAN and TAN.",
        },
        {
          title: "LLP Agreement Drafting & Form 3",
          description:
            "Within 30 days of incorporation, the LLP Agreement is stamped, signed, and filed with MCA in Form 3.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote based on number of partners & capital contribution",
      governmentFeeNote:
        "MCA incorporation fees, Form 3 fees, and stamp duty on the LLP Agreement depend on contribution amount and state.",
      expectedTimeline:
        "Typically 7–15 working days from complete documentation, subject to MCA CRC processing speed.",
      disclaimer:
        "Verify exact government stamp duty and DSC costs during consultation.",
    },
    faqs: [
      {
        question: "Is Form 3 mandatory after LLP incorporation?",
        answer:
          "Yes. The LLP Agreement must be executed and filed in Form 3 within 30 days of incorporation to avoid heavy daily late penalties.",
      },
      {
        question: "What are the ongoing annual filings for an LLP?",
        answer:
          "Every LLP must generally file Form 11 (Annual Return), Form 8 (Statement of Account & Solvency), and Income Tax Return (ITR-5) each year.",
      },
      {
        question: "Can an LLP raise equity funding from VCs?",
        answer:
          "Most venture capital investors prefer Private Limited Companies because LLPs cannot issue equity shares or ESOPs. If you plan to raise VC funding, consider Private Limited incorporation.",
      },
    ],
    related: [
      "business-registration/private-limited",
      "business-registration/partnership",
      "licences/dsc",
      "gst/registration",
    ],
  },
  {
    slug: "private-limited",
    category: "business-registration",
    title: "Private Limited Company Registration",
    shortTitle: "Private Limited Company",
    priority: 7,
    icon: "Building2",
    tagline:
      "Complete MCA SPICe+ incorporation with DSC, DIN, MOA/AOA drafting, Certificate of Incorporation, PAN & TAN.",
    metaTitle: "Private Limited Company Registration Services in India | TaxSolver",
    metaDescription:
      "Incorporate your Private Limited Company in India smoothly. Guided support for name approval, SPICe+, MOA/AOA, DIN, DSC, PAN, TAN, and EPFO/ESIC registration.",
    keywords: [
      "private limited company registration",
      "Pvt Ltd incorporation India",
      "SPICe+ filing MCA",
      "startup company registration",
      "cost of private limited company registration",
      "company registration documents India",
    ],
    overview: {
      heading: "What is Private Limited Company Registration?",
      paragraphs: [
        "A Private Limited Company (Pvt Ltd) is the most widely preferred corporate structure for growth-focused startups and established businesses in India. Incorporated under the Companies Act, 2013 through the Ministry of Corporate Affairs (MCA), it exists as a separate legal entity with limited liability.",
        "Registration is completed online via the integrated SPICe+ form, which simultaneously handles company incorporation, DIN allotment, PAN, TAN, and statutory registrations like EPFO/ESIC.",
      ],
      highlights: [
        "Strong credibility with enterprise clients, banks, and investors",
        "Limited liability protection for shareholders and directors",
        "Can issue equity shares, preference shares, and ESOPs",
        "Perpetual succession independent of shareholder changes",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs Private Limited Company Registration?",
      intro: "A Pvt Ltd company is ideal when scale, funding, or corporate credibility is a priority:",
      items: [
        "Technology startups and SaaS companies planning to raise angel or VC funding.",
        "Growing SMEs seeking large enterprise contracts, tenders, or bank credit lines.",
        "Businesses expanding across multiple states with a structured shareholding model.",
        "Founders planning to issue ESOPs to attract and retain key talent.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "Mandatory prerequisites under the Companies Act, 2013:",
      items: [
        "Minimum 2 directors and 2 shareholders (directors and shareholders can be the same individuals).",
        "At least 1 director must be a resident of India (stayed in India for 182+ days during the financial year).",
        "A unique proposed company name adhering to MCA naming guidelines and trademark availability.",
        "A valid Indian registered office address with utility bill and owner NOC.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Keep these soft copies ready for directors and the registered office:",
      groups: [
        {
          label: "Directors & Shareholders",
          items: [
            "PAN Card (mandatory for Indian nationals) or Passport (for foreign nationals)",
            "Aadhaar Card / Voter ID / Driving Licence",
            "Latest bank statement, electricity, or mobile bill (not older than 2 months)",
            "Passport-size photograph, email ID, and mobile number",
          ],
        },
        {
          label: "Registered Office Proof",
          items: [
            "Latest electricity, gas, or water bill (not older than 2 months)",
            "Signed NOC from the property owner",
            "Rent agreement / lease deed (if premises are rented)",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step registration process",
      intro: "Our team coordinates every MCA filing from name check to Certificate of Incorporation:",
      steps: [
        {
          title: "Consultation & Name Availability Check",
          description:
            "We review your business activity (NIC code), shareholding split, authorised capital, and screen proposed names against MCA/trademark records.",
        },
        {
          title: "Digital Signatures (DSC)",
          description:
            "We assist in procuring Class 3 DSCs for all proposed directors and subscribers.",
        },
        {
          title: "SPICe+ Part A & Part B Filing",
          description:
            "We reserve the company name, draft e-MOA & e-AOA, and file SPICe+ along with AGILE-PRO-S.",
        },
        {
          title: "CRC Verification & Certificate of Incorporation",
          description:
            "Upon Central Registration Centre (CRC) approval, your company receives its Certificate of Incorporation (CIN), PAN, and TAN.",
        },
        {
          title: "Post-Incorporation Guidance",
          description:
            "We share a checklist for opening the bank account, filing INC-20A (commencement of business), appointing the first auditor, and GST registration.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote based on authorised capital, state & number of directors",
      governmentFeeNote:
        "MCA stamp duty, name reservation fee, and DSC charges vary by state and authorised share capital.",
      expectedTimeline:
        "Typically 7–15 working days from complete document submission, subject to MCA name and CRC approvals.",
      disclaimer:
        "Confirm final state stamp duty, DSC cost, and professional fee during consultation.",
    },
    faqs: [
      {
        question: "What is the minimum capital required to register a Pvt Ltd company?",
        answer:
          "There is no statutory minimum paid-up capital requirement under the Companies Act, 2013. Many startups begin with ₹1 lakh authorised capital.",
      },
      {
        question: "What is INC-20A after incorporation?",
        answer:
          "Form INC-20A is the mandatory Declaration for Commencement of Business, which must be filed within 180 days of incorporation after shareholders deposit their subscription money into the company bank account.",
      },
      {
        question: "Can a salaried employee be a director in a Private Limited Company?",
        answer:
          "Legally yes under the Companies Act, provided your employment agreement does not prohibit holding directorships or running an outside business.",
      },
      {
        question: "Do I need a separate commercial office to incorporate?",
        answer:
          "No. A residential address in India can be used as the registered office with a recent utility bill and owner NOC.",
      },
    ],
    related: [
      "business-registration/llp",
      "business-registration/udyam",
      "licences/trademark",
      "gst/registration",
    ],
  },
  {
    slug: "society",
    category: "business-registration",
    title: "Society Registration Services",
    shortTitle: "Society Registration",
    priority: 17,
    icon: "Users",
    tagline:
      "Guidance for drafting Memorandum of Association, rules & regulations, and registering a society under the Societies Registration Act.",
    metaTitle: "Society Registration Services in India | TaxSolver",
    metaDescription:
      "Register a charitable, educational, or welfare society in India. Complete support for MOA drafting, rules & regulations, and Registrar of Societies filing.",
    keywords: [
      "society registration",
      "society registration online India",
      "NGO society registration India",
      "Societies Registration Act 1860",
      "MOA drafting for society",
      "Registrar of Societies documents",
    ],
    overview: {
      heading: "What is Society Registration?",
      paragraphs: [
        "A Society is an association of individuals formed for non-profit purposes such as promoting education, art, culture, sports, charity, science, or community welfare. Registration is governed by the Societies Registration Act, 1860 and respective state amendments.",
        "Registering a society grants legal recognition, enables opening a bank account in the society's name, and qualifies the organisation to apply for tax exemptions (such as 12A/80G) where eligible.",
      ],
      highlights: [
        "Ideal for NGOs, welfare associations, schools, clubs, and cultural groups",
        "Custom Memorandum of Association (MOA) and Rules & Regulations",
        "Enables formal governance with elected managing committee",
        "Supports eligibility for grants and future tax exemption applications",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs Society Registration?",
      intro: "A society structure is commonly selected by community and non-profit initiatives:",
      items: [
        "Charitable and social welfare groups working on healthcare, education, or environment.",
        "Resident Welfare Associations (RWAs) and community development groups.",
        "Sports clubs, cultural forums, and literary or scientific associations.",
        "Founders establishing schools, colleges, or vocational institutes under a non-profit banner.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro: "Minimum membership and governance rules (may vary slightly by state):",
      items: [
        "Minimum 7 members required to form a state-level society (higher/all-India requirements apply for national-level societies).",
        "Defined non-profit objectives aligned with the Societies Registration Act.",
        "Unique name not identical to an existing registered society or restricted under the Emblems Act.",
        "A valid registered office address with owner consent/NOC.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Standard documentation required by the state Registrar of Societies:",
      groups: [
        {
          label: "Members & Committee",
          items: [
            "PAN Card and Aadhaar Card of all founding members",
            "List of managing committee members with designations (President, Secretary, Treasurer, etc.)",
            "Passport-size photographs and signatures",
          ],
        },
        {
          label: "Formation & Office",
          items: [
            "Proposed society name and detailed objectives",
            "Registered office utility bill, rent agreement (if rented), and NOC from owner",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step society registration process",
      intro: "We guide you through documentation and state-level filing:",
      steps: [
        {
          title: "Objective & Name Review",
          description:
            "We verify your proposed name and align objectives with your state's Societies Registration Act rules.",
        },
        {
          title: "MOA & Rules Drafting",
          description:
            "We draft the Memorandum of Association, Rules & Regulations, affidavits, and covering letter.",
        },
        {
          title: "Member Signing & Filing",
          description:
            "After execution by all founding members, the dossier is submitted to the state Registrar of Societies.",
        },
        {
          title: "Verification & Registration Certificate",
          description:
            "We assist with any registrar queries until the Society Registration Certificate is issued.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote based on state jurisdiction and member count",
      governmentFeeNote:
        "Government registration fees and stamp/notary charges vary by state.",
      expectedTimeline:
        "Typically 3–6 weeks depending on state Registrar of Societies processing.",
      disclaimer:
        "Confirm state-specific requirements, minimum member rules, and timelines during consultation.",
    },
    faqs: [
      {
        question: "Can a registered society apply for 12A and 80G?",
        answer:
          "Yes. Once registered and possessing a PAN card, eligible charitable societies can apply for Section 12A and 80G registrations under the Income Tax Act.",
      },
      {
        question: "How many members are needed to register a society?",
        answer:
          "Generally at least 7 members are required for a state-level society, though exact rules can vary slightly by state.",
      },
      {
        question: "Can a society distribute profits to its members?",
        answer:
          "No. Societies are non-profit entities; any surplus income must be reinvested exclusively toward the society's stated charitable or community objectives.",
      },
    ],
    related: [
      "licences/pan",
      "accounting/bookkeeping",
      "income-tax/itr-filing",
      "business-registration/llp",
    ],
  },
  {
    slug: "udyam",
    category: "business-registration",
    title: "MSME / Udyam Registration",
    shortTitle: "MSME / Udyam Registration",
    priority: 6,
    icon: "Factory",
    tagline:
      "Fast online Udyam Registration assistance for micro, small, and medium enterprises in India.",
    metaTitle: "MSME / Udyam Registration Services Online | TaxSolver",
    metaDescription:
      "Apply for MSME / Udyam registration online to get your official Udyam certificate, priority lending, tender benefits, and delayed payment protection.",
    keywords: [
      "MSME registration online",
      "Udyam registration online",
      "Udyam certificate download",
      "small business MSME India",
      "MSME registration documents",
      "Udyam NIC code selection",
    ],
    overview: {
      heading: "What is MSME / Udyam Registration?",
      paragraphs: [
        "Udyam Registration is the official government registration portal managed by the Ministry of Micro, Small and Medium Enterprises (MSME) to recognise eligible businesses as Micro, Small, or Medium enterprises.",
        "Registration is completely paperless and linked to Aadhaar, PAN, and GST data (where applicable), generating a permanent Udyam Registration Number and certificate.",
      ],
      highlights: [
        "Permanent government recognition with no annual renewal fee",
        "Access to priority sector lending and eligible collateral-free credit schemes",
        "Statutory protection against delayed payments from buyers",
        "Fee concessions on eligible trademark/patent filings and government tenders",
      ],
    },
    whoNeedsIt: {
      heading: "Who needs MSME / Udyam Registration?",
      intro: "Eligible manufacturing and service businesses across entity types can register:",
      items: [
        "Sole Proprietorships, Partnership Firms, LLPs, and Private Limited Companies.",
        "Small manufacturers, traders, and service providers seeking bank loan benefits.",
        "Businesses participating in government tenders (GeM portal) or corporate vendor onboarding.",
        "Startups looking to lower trademark application fees and establish early business proof.",
      ],
    },
    eligibility: {
      heading: "Eligibility and requirements",
      intro:
        "Businesses are classified as Micro, Small, or Medium based on composite investment in plant & machinery/equipment and annual turnover thresholds notified by the Ministry of MSME:",
      items: [
        "Valid Aadhaar number of the proprietor, managing partner, or authorised signatory.",
        "Valid PAN card linked to the business entity (and GSTIN if GST-registered).",
        "Active Indian mobile number linked to Aadhaar for OTP verification.",
        "Accurate NIC codes describing the primary manufacturing, service, or trading activities.",
      ],
    },
    documents: {
      heading: "Documents required",
      intro: "Udyam is a self-declaration process requiring minimal documentation:",
      groups: [
        {
          label: "Essential Details",
          items: [
            "Aadhaar number (linked to mobile number for OTP)",
            "PAN card of the proprietor or business entity",
            "Business bank account number and IFSC code",
            "GSTIN (if applicable) and previous year turnover / investment summary",
          ],
        },
        {
          label: "Business Profile",
          items: [
            "Business name, commencement date, and office address",
            "Number of male/female/other employees",
            "Description of goods or services for selecting correct NIC codes",
          ],
        },
      ],
    },
    process: {
      heading: "Step-by-step Udyam registration process",
      intro: "Complete your Udyam registration quickly with zero errors:",
      steps: [
        {
          title: "Eligibility & NIC Code Selection",
          description:
            "We review your business activity and select the accurate NIC 5-digit codes so there are no future compliance issues.",
        },
        {
          title: "Data Entry & OTP Verification",
          description:
            "We fill the official Udyam portal form using your Aadhaar, PAN, and bank details and guide you through OTP authentication.",
        },
        {
          title: "PAN / GST Data Sync",
          description:
            "The portal verifies linked PAN and GST turnover/investment details automatically.",
        },
        {
          title: "Udyam Certificate Delivery",
          description:
            "Receive your permanent Udyam Registration Number and printable PDF certificate.",
        },
      ],
    },
    feesAndTimeline: {
      professionalFee: "Custom quote for guided filing and NIC code verification",
      governmentFeeNote:
        "₹0 government fee — Udyam Registration on the official government portal is completely free.",
      expectedTimeline:
        "Typically 1–2 working days once OTP authentication and PAN verification are completed.",
      disclaimer:
        "Professional fee covers guided assistance only. Confirm current MSME classification thresholds as notified by the Government of India.",
    },
    faqs: [
      {
        question: "Is there a government fee for Udyam registration?",
        answer:
          "No. The official Ministry of MSME portal charges zero government fees for Udyam Registration.",
      },
      {
        question: "Does an Udyam certificate expire?",
        answer:
          "No. It is a permanent registration without an expiry date, though you should update details if your business address, bank account, or activities change.",
      },
      {
        question: "Can traders register under Udyam?",
        answer:
          "Yes, wholesale and retail traders are permitted to register under Udyam for priority sector lending benefits as per government notifications.",
      },
      {
        question: "Is GST registration mandatory for Udyam?",
        answer:
          "No. Businesses that are exempt from GST registration can still obtain an Udyam certificate.",
      },
    ],
    related: [
      "business-registration/proprietorship",
      "gst/registration",
      "licences/trademark",
      "business-registration/private-limited",
    ],
  },
];
