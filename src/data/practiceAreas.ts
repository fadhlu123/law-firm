import type { PracticeArea } from "./types";

export const practiceAreas: PracticeArea[] = [
  {
    slug: "corporate-law",
    name: "Corporate Law",
    shortDescription:
      "Structuring, governance, and transactional counsel for companies operating in and through the UAE.",
    icon: "Building2",
    overview:
      "Our corporate practice advises boards, founders, and multinational subsidiaries on the full lifecycle of a company operating in the UAE, from incorporation and shareholder architecture through mergers, restructurings, and exit. We work across mainland, free zone, and offshore structures, and regularly coordinate with counsel in London, Singapore, and New York on cross-border transactions that touch the Emirates.\n\nClients retain us not only for individual transactions but as a standing counsel relationship, which lets us flag governance and regulatory exposure before it becomes a dispute.",
    services: [
      "Company incorporation and corporate structuring (mainland, free zone, offshore)",
      "Shareholder agreements, joint ventures, and founder arrangements",
      "Mergers, acquisitions, and share/asset transfers",
      "Corporate governance advisory and board support",
      "Restructuring, liquidation, and voluntary winding-up",
      "Commercial agency and distribution agreements under UAE law",
    ],
    approach: [
      "Diagnostic review of ownership, licensing, and regulatory posture before any transaction begins",
      "Coordinated drafting across UAE, DIFC, and ADGM legal frameworks where relevant",
      "Direct partner involvement from term sheet through closing",
      "Post-closing governance support to keep structures compliant as the business scales",
    ],
    faqs: [
      {
        question: "Can a foreign investor own 100% of a mainland UAE company?",
        answer:
          "Since the reforms to the Commercial Companies Law, most mainland activities permit full foreign ownership, though a defined list of strategic activities still carries local shareholding or licensing conditions. We assess your specific activity code before you commit to a structure.",
      },
      {
        question: "What is the difference between mainland, free zone, and offshore entities?",
        answer:
          "Mainland companies can trade freely across the UAE and take government contracts; free zone entities benefit from full ownership and tax incentives but face restrictions on direct mainland trade; offshore entities are typically used for holding assets or shares rather than active trading. We help clients choose based on where revenue will actually be earned.",
      },
      {
        question: "How long does a share transfer or M&A closing typically take in the UAE?",
        answer:
          "A straightforward share transfer within a free zone can complete in one to two weeks. Mainland transfers involving notarisation, Department of Economy approval, and licence amendments typically take three to six weeks, longer where regulated sectors or NOCs are involved.",
      },
    ],
    relatedSlugs: ["business-setup-uae", "compliance-regulatory", "banking-finance"],
  },
  {
    slug: "commercial-litigation",
    name: "Commercial Litigation",
    shortDescription:
      "Assertive representation before the UAE courts in high-value commercial and contractual disputes.",
    icon: "Gavel",
    overview:
      "We represent claimants and defendants in commercial disputes before the Dubai Courts, the Abu Dhabi Judicial Department, and the onshore federal courts, as well as in the common-law courts of the DIFC and ADGM. Our commercial litigation team handles shareholder disputes, breach of contract claims, agency terminations, and cross-border enforcement matters.\n\nBecause litigation strategy in the UAE often runs in parallel with settlement negotiation, we build case strategy around the client's commercial objective, not simply the strongest legal argument on paper.",
    services: [
      "Breach of contract and commercial debt claims",
      "Shareholder and joint venture disputes",
      "Agency, distribution, and franchise terminations",
      "Enforcement of foreign judgments and arbitral awards",
      "Interim relief, attachment orders, and travel bans",
      "Bank guarantee and letter of credit disputes",
    ],
    approach: [
      "Early case assessment with a candid view on likely timeline, cost, and prospects",
      "Evidence-gathering aligned to UAE civil procedure requirements, including notarisation and translation",
      "Parallel settlement track run alongside pleadings wherever it serves the client's interest",
      "Senior litigator appearances at every substantive hearing, not delegated to junior counsel",
    ],
    faqs: [
      {
        question: "How long does commercial litigation take in Dubai?",
        answer:
          "A first-instance judgment typically takes six to fourteen months depending on court workload and expert appointments; matters that proceed to Court of Appeal and Cassation can extend well beyond two years. We give clients a realistic timeline at intake, not an optimistic one.",
      },
      {
        question: "Can I obtain a travel ban or asset freeze against a debtor?",
        answer:
          "Yes, precautionary attachment and travel bans are available on a proper showing of a serious risk to enforcement, and can often be obtained within days on an ex parte basis. We frequently use these tools to bring counterparties to the negotiating table quickly.",
      },
      {
        question: "Do I need a UAE judgment if my contract has a foreign arbitration clause?",
        answer:
          "No. If your contract provides for arbitration seated abroad, that clause generally displaces the local courts' jurisdiction over the merits, and the UAE courts' role is limited to recognising and enforcing the resulting award under the New York Convention.",
      },
    ],
    relatedSlugs: ["civil-litigation", "arbitration", "debt-recovery"],
  },
  {
    slug: "civil-litigation",
    name: "Civil Litigation",
    shortDescription:
      "Representation in property, tort, professional liability, and general civil claims before UAE courts.",
    icon: "Scale",
    overview:
      "Our civil litigation practice covers disputes that fall outside pure commercial contract claims: property and tenancy conflicts, tort and negligence claims, professional liability matters, insurance disputes, and neighbour or community disputes within owners' associations.\n\nWe are frequently instructed by expatriate residents and small businesses who need a clear-eyed assessment of whether a dispute is worth pursuing through the courts versus resolving through mediation.",
    services: [
      "Property and tenancy disputes, including eviction and rent index challenges",
      "Tort, negligence, and personal injury claims",
      "Professional negligence and liability claims",
      "Insurance coverage and claims disputes",
      "Owners' association and community disputes",
      "Enforcement of court judgments and execution proceedings",
    ],
    approach: [
      "Cost-benefit assessment before filing, including realistic recovery prospects",
      "Use of the Rental Dispute Settlement Centre and specialised tribunals where faster than ordinary courts",
      "Clear client reporting after every hearing, in plain English and Arabic",
      "Settlement-first posture for disputes where an ongoing relationship (tenancy, community, employment) needs to survive the dispute",
    ],
    faqs: [
      {
        question: "Where are tenancy disputes heard in Dubai?",
        answer:
          "Dubai tenancy disputes are heard by the Rental Dispute Settlement Centre (RDSC), a specialised tribunal that operates faster than the general courts. Abu Dhabi and other emirates have their own dedicated rental committees.",
      },
      {
        question: "Is there a cap on damages in UAE civil claims?",
        answer:
          "There is no statutory cap in general civil claims, but UAE courts assess damages conservatively and require clear proof of loss. Speculative or unliquidated damages claims are far harder to sustain than in some common-law jurisdictions.",
      },
      {
        question: "Can I sue in English if I don't read Arabic?",
        answer:
          "Court pleadings and judgments are issued in Arabic, and any foreign-language documents you submit as evidence must be accompanied by a certified Arabic translation. We manage translation and notarisation as part of our case preparation.",
      },
    ],
    relatedSlugs: ["real-estate-law", "commercial-litigation", "debt-recovery"],
  },
  {
    slug: "family-law",
    name: "Family Law",
    shortDescription:
      "Discreet, sensitive counsel on divorce, custody, guardianship, and matrimonial matters under UAE law.",
    icon: "Users",
    overview:
      "Family law in the UAE sits at the intersection of civil law, Sharia principles, and (since 2022) a dedicated personal status framework for non-Muslim expatriates that allows foreign residents to opt into a more familiar civil regime for divorce and custody.\n\nOur family law team handles matters with the discretion the subject matter demands, and works closely with clients to protect children's welfare and long-term financial security through the process.",
    services: [
      "Divorce proceedings under both the general Personal Status Law and the Civil Personal Status Law for non-Muslims",
      "Child custody, guardianship, and relocation matters",
      "Spousal and child maintenance (nafaqa) claims",
      "Matrimonial asset division and settlement negotiation",
      "Prenuptial and postnuptial agreements recognised under UAE law",
      "Domestic violence protection orders",
    ],
    approach: [
      "Confidential initial consultation to identify which personal status regime applies to your case",
      "Coordination with mediators before litigation where reconciliation or amicable settlement is realistic",
      "Child-centred custody strategy consistent with the child's best interests standard applied by UAE courts",
      "Clear guidance on how foreign divorce or custody orders will be recognised, or not, in the UAE",
    ],
    faqs: [
      {
        question: "Can non-Muslim expatriates get divorced under a civil law regime in Dubai?",
        answer:
          "Yes. Since 2022, non-Muslim foreign nationals in Abu Dhabi and, by extension, other emirates can apply the Civil Personal Status Law, which follows civil-law principles on divorce, custody, and asset division rather than Sharia-based rules, provided at least one spouse holds this status.",
      },
      {
        question: "Who typically gets custody of children in a UAE divorce?",
        answer:
          "Outcomes depend on the applicable personal status law and the child's best interests, considering age, stability, schooling, and each parent's capacity to care for the child. We prepare a tailored custody strategy rather than assuming a default outcome.",
      },
      {
        question: "Will my foreign prenuptial agreement be enforced in the UAE?",
        answer:
          "Foreign prenuptial agreements can be persuasive evidence of intent but are not automatically enforced; enforceability depends on which personal status regime governs the marriage and whether the agreement's terms conflict with UAE public policy. We review existing agreements early to manage expectations.",
      },
    ],
    relatedSlugs: ["inheritance-wills", "civil-litigation", "immigration-law"],
  },
  {
    slug: "real-estate-law",
    name: "Real Estate Law",
    shortDescription:
      "Transactional and dispute support across residential, commercial, and off-plan property in the UAE.",
    icon: "Home",
    overview:
      "Dubai's property market moves quickly, and our real estate practice supports developers, investors, landlords, and tenants through acquisitions, off-plan purchases, leasing, and title disputes. We regularly advise on RERA and Dubai Land Department requirements, escrow arrangements for off-plan projects, and mortgage documentation.\n\nWe also act for owners' associations and management companies on jointly owned property issues under the Strata Law.",
    services: [
      "Sale and purchase agreements for freehold and leasehold property",
      "Off-plan purchase review, escrow compliance, and developer default claims",
      "Commercial and residential leasing, including Ejari registration issues",
      "Mortgage and secured lending documentation",
      "Owners' association and jointly owned property (Strata Law) disputes",
      "Title due diligence and encumbrance searches",
    ],
    approach: [
      "Full due diligence on title, encumbrances, and developer standing before any purchase instruction",
      "Plain-language explanation of escrow protections available to off-plan buyers",
      "Direct liaison with the Dubai Land Department and RERA on registration and dispute filings",
      "Proactive advice to landlords and tenants on rent index compliance to avoid disputes before they start",
    ],
    faqs: [
      {
        question: "What protections exist for off-plan property buyers in Dubai?",
        answer:
          "Off-plan sales must run through RERA-regulated escrow accounts, and developers can only draw funds against verified construction progress. If a project stalls, buyers have defined rights to compensation or unit transfer under Law No. 8 of 2007 and its amendments. We help clients enforce these rights when a developer falls short.",
      },
      {
        question: "Can a landlord raise rent above the RERA index?",
        answer:
          "No. Rent increases on renewal are capped by the Dubai rental increase calculator (RERA index), and any increase above the permitted percentage can be challenged before the Rental Dispute Settlement Centre.",
      },
      {
        question: "Is foreign ownership of property restricted in Dubai?",
        answer:
          "Foreign nationals can own freehold property outright in designated freehold areas across Dubai; ownership outside those zones is generally restricted to UAE and GCC nationals unless held on a long-term leasehold basis.",
      },
    ],
    relatedSlugs: ["construction-law", "civil-litigation", "golden-visa"],
  },
  {
    slug: "immigration-law",
    name: "Immigration Law",
    shortDescription:
      "Visa strategy, sponsorship, and residency solutions for individuals, families, and employers.",
    icon: "Plane",
    overview:
      "Our immigration team advises individuals, families, and employers on the full range of UAE residency and entry permit options, from standard employment and family sponsorship to the specialised long-term visa categories introduced over the past several years, including retirement, remote-work, and investor residencies.\n\nWe act for employers building sponsorship programmes at scale as well as individuals navigating a single, high-stakes application.",
    services: [
      "Employment and mission visa sponsorship for companies",
      "Family and dependent sponsorship, including domestic worker visas",
      "Investor and property-owner residence permits",
      "Retirement visa and remote-work visa applications",
      "Visa cancellation, absconding report resolution, and immigration bans",
      "Appeals against entry bans and deportation orders",
    ],
    approach: [
      "Upfront eligibility screening against current federal and free zone immigration rules",
      "Direct handling of GDRFA and ICP filings and follow-up rather than leaving clients to navigate portals alone",
      "Coordination with our corporate team where sponsorship intersects with company licensing",
      "Contingency planning for status gaps during job transitions or renewals",
    ],
    faqs: [
      {
        question: "How long can I stay in the UAE without a visa as a tourist?",
        answer:
          "Standard tourist entry permits typically allow 30 or 60 days depending on nationality and entry route, with extensions available in most cases. Overstaying triggers daily fines and can complicate future visa applications, so we recommend regularising status before any deadline passes.",
      },
      {
        question: "Can I sponsor my parents to live with me in Dubai?",
        answer:
          "Yes, subject to minimum salary thresholds and proof of suitable accommodation; parent sponsorship is renewable annually and requires medical insurance coverage for the sponsored parent.",
      },
      {
        question: "What happens to my residence visa if I lose my job?",
        answer:
          "Your employment visa is typically cancelled upon termination, triggering a grace period (commonly 30 to 90 days depending on visa type) to secure new sponsorship, switch status, or exit the country before overstay penalties apply.",
      },
    ],
    relatedSlugs: ["golden-visa", "business-setup-uae", "employment-law"],
  },
  {
    slug: "employment-law",
    name: "Employment Law",
    shortDescription:
      "Advisory and dispute resolution for employers and senior employees under the UAE Labour Law.",
    icon: "Briefcase",
    overview:
      "We advise employers on compliant workforce structuring under the federal Labour Law and free zone employment regulations (including DIFC Employment Law), and represent both employers and senior employees in termination, non-compete, and end-of-service disputes before the Ministry of Human Resources and Emiratisation and the labour courts.\n\nWe increasingly advise on Emiratisation compliance, remote and hybrid work policies, and executive exit negotiations.",
    services: [
      "Employment contract drafting and policy handbooks",
      "Termination strategy and end-of-service gratuity calculation",
      "Non-compete and confidentiality enforcement",
      "Emiratisation compliance and quota planning",
      "Workplace investigations and disciplinary process",
      "Executive exit negotiations and settlement agreements",
    ],
    approach: [
      "Compliance-first review of contracts against the applicable mainland, free zone, or DIFC regime",
      "Risk-scored termination checklists before any dismissal is executed",
      "Direct negotiation to resolve disputes before they reach MOHRE or the courts",
      "Confidential handling of executive-level exits and reputational matters",
    ],
    faqs: [
      {
        question: "How is end-of-service gratuity calculated in the UAE?",
        answer:
          "Gratuity is generally calculated at 21 calendar days of basic salary per year for the first five years of service and 30 days per year thereafter, prorated for partial years, subject to any deductions permitted for unlawful resignation. We calculate this precisely for every termination we handle.",
      },
      {
        question: "Are non-compete clauses enforceable in the UAE?",
        answer:
          "Yes, provided the restriction is reasonable in duration, geographic scope, and the type of work restricted, and is necessary to protect a legitimate business interest. UAE courts will strike down clauses that go further than that.",
      },
      {
        question: "Can an employer terminate a contract without notice?",
        answer:
          "Only for a defined list of serious misconduct grounds set out in the Labour Law, such as fraud or repeated unexcused absence; outside those grounds, notice periods (or pay in lieu) are mandatory and unlawful termination can expose the employer to compensation claims.",
      },
    ],
    relatedSlugs: ["immigration-law", "compliance-regulatory", "civil-litigation"],
  },
  {
    slug: "banking-finance",
    name: "Banking & Finance",
    shortDescription:
      "Regulatory and transactional counsel across lending, project finance, and Islamic finance structures.",
    icon: "Landmark",
    overview:
      "Our banking and finance practice advises regional and international banks, corporate borrowers, and funds on secured lending, project finance, and Sharia-compliant structures. We are equally comfortable structuring a conventional syndicated facility and a sukuk-based Islamic financing arrangement.\n\nWe also advise on UAE Central Bank regulatory requirements for lenders and payment service providers operating onshore and in the DIFC.",
    services: [
      "Syndicated and bilateral lending documentation",
      "Project finance for infrastructure and energy transactions",
      "Islamic finance structuring (murabaha, ijara, sukuk)",
      "Security packages: mortgages, share pledges, and assignments",
      "Central Bank regulatory advisory for lenders and fintechs",
      "Debt restructuring and workout negotiations",
    ],
    approach: [
      "Structuring that balances lender security with the realities of local enforcement mechanics",
      "Close coordination with Sharia advisory boards on Islamic finance products",
      "Regulatory pre-clearance checks before new lending products go to market",
      "Practical workout strategies for distressed facilities that avoid unnecessary enforcement action",
    ],
    faqs: [
      {
        question: "What security is typically taken against UAE real estate for a loan?",
        answer:
          "Lenders typically register a mortgage against the property with the relevant land department, supported by a pledge over related bank accounts or receivables; registration and priority rules differ between mainland and free zone jurisdictions such as DIFC.",
      },
      {
        question: "How does a murabaha financing structure work?",
        answer:
          "In a murabaha, the bank purchases the underlying asset and on-sells it to the customer at a disclosed mark-up, repayable in instalments. This avoids interest in the conventional sense while achieving a broadly equivalent commercial outcome, subject to Sharia board approval of the structure.",
      },
      {
        question: "Is UAE Central Bank approval required to lend to UAE borrowers?",
        answer:
          "Regulated lending activity conducted on a commercial basis generally requires a licence from the UAE Central Bank or the relevant free zone regulator (such as the DFSA in the DIFC); one-off related-party or shareholder loans are typically outside this perimeter, but we confirm this on a case-by-case basis.",
      },
    ],
    relatedSlugs: ["corporate-law", "debt-recovery", "compliance-regulatory"],
  },
  {
    slug: "debt-recovery",
    name: "Debt Recovery",
    shortDescription:
      "Fast, assertive recovery of commercial debts through negotiation, litigation, and enforcement.",
    icon: "Banknote",
    overview:
      "We recover commercial and personal debts on behalf of banks, suppliers, landlords, and individuals, using the full toolkit available under UAE law: payment orders, precautionary attachments, cheque-based criminal complaints, and full civil proceedings where negotiation fails.\n\nOur approach is calibrated to the size of the debt: smaller claims are pursued through summary and payment-order procedures designed to resolve quickly, while larger or disputed claims are litigated with a full evidentiary record.",
    services: [
      "Demand letters and structured settlement negotiation",
      "Payment order applications for undisputed debts",
      "Bounced cheque criminal complaints and civil recovery",
      "Precautionary attachment over bank accounts and assets",
      "Cross-border debt recovery and asset tracing",
      "Judgment enforcement and execution proceedings",
    ],
    approach: [
      "Rapid triage to select the fastest available procedure for the size and nature of the debt",
      "Use of attachment and travel-ban tools early to preserve recovery prospects",
      "Transparent, success-oriented fee structures for straightforward collections",
      "Full litigation support where the debtor disputes liability in good faith",
    ],
    faqs: [
      {
        question: "Is issuing a bounced cheque still a criminal offence in the UAE?",
        answer:
          "Since amendments to the Commercial Transactions Law, a bounced cheque is generally treated as a civil matter with administrative fines rather than an automatic criminal offence, though criminal exposure can still arise in cases involving fraud or bad faith. We assess the right route for each case.",
      },
      {
        question: "What is a payment order and when can I use one?",
        answer:
          "A payment order (أمر الأداء) is a summary procedure available for clear, undisputed debts evidenced in writing, such as an unpaid invoice or acknowledged loan, allowing recovery without a full trial, often within weeks rather than months.",
      },
      {
        question: "Can I recover a debt from a company that has since closed?",
        answer:
          "Recovery becomes significantly harder once a company is deregistered, though claims may still be pursued against directors or shareholders in cases of improper liquidation or asset stripping. Acting quickly once a debtor shows signs of financial distress materially improves recovery odds.",
      },
    ],
    relatedSlugs: ["commercial-litigation", "banking-finance", "civil-litigation"],
  },
  {
    slug: "construction-law",
    name: "Construction Law",
    shortDescription:
      "Contract drafting, delay claims, and dispute resolution for developers, contractors, and consultants.",
    icon: "HardHat",
    overview:
      "Our construction practice advises developers, main contractors, subcontractors, and consultants across the project lifecycle, from FIDIC-based contract negotiation through variation claims, delay and disruption analysis, and final account disputes.\n\nWe regularly work alongside quantity surveyors and delay experts to build technically credible claims, and represent clients in DIAC and other arbitration proceedings arising from major construction disputes.",
    services: [
      "FIDIC and bespoke construction contract drafting and negotiation",
      "Variation, extension of time, and prolongation claims",
      "Payment disputes and conditional payment clause challenges",
      "Defects liability and final account disputes",
      "Performance bond and advance payment guarantee call disputes",
      "Construction arbitration and adjudication",
    ],
    approach: [
      "Contract-first review to identify notice and time-bar traps before disputes crystallise",
      "Joint working with quantum and delay experts to substantiate claims credibly",
      "Practical assessment of set-off and counterclaim exposure before advising on strategy",
      "Escalation planning aligned to the dispute resolution clause actually in the contract",
    ],
    faqs: [
      {
        question: "What happens if I miss a notice deadline under a FIDIC contract?",
        answer:
          "Most FIDIC-based contracts impose strict time bars for extension of time and additional cost claims, commonly 28 days from the triggering event; missing the deadline can extinguish an otherwise valid claim, so we prioritise notice compliance review from day one of any engagement.",
      },
      {
        question: "Can a contractor suspend works for non-payment in the UAE?",
        answer:
          "Suspension rights depend on the contract's express terms. FIDIC-based contracts typically permit suspension after a defined notice period for unpaid certified sums, but the right does not exist automatically under general UAE civil law absent contractual wording.",
      },
      {
        question: "Where are major UAE construction disputes usually resolved?",
        answer:
          "Most substantial construction contracts route disputes to arbitration, commonly under the Dubai International Arbitration Centre (DIAC) rules, rather than the local courts, given the technical complexity and confidentiality advantages arbitration offers.",
      },
    ],
    relatedSlugs: ["arbitration", "real-estate-law", "commercial-litigation"],
  },
  {
    slug: "criminal-defense",
    name: "Criminal Defense",
    shortDescription:
      "Defence representation across financial crime, cybercrime, and general criminal proceedings.",
    icon: "ShieldAlert",
    overview:
      "We defend individuals and corporates in criminal investigations and proceedings before the UAE public prosecution and criminal courts, including financial crime allegations, cybercrime and social-media related offences, bounced-cheque exposure, and cross-border extradition matters.\n\nGiven the speed at which UAE criminal proceedings move, our team prioritises rapid intervention at the police or prosecution stage, where the trajectory of a case is often set.",
    services: [
      "Representation during police and public prosecution interrogation",
      "Financial crime and fraud defence",
      "Cybercrime and defamation-related criminal matters",
      "Bounced cheque and commercial criminal complaints",
      "Bail, travel ban lifting, and release applications",
      "Extradition and Interpol Red Notice challenges",
    ],
    approach: [
      "Immediate response capability for detentions and urgent interrogation summons",
      "Early engagement with the public prosecution to present exculpatory evidence before charges are formalised",
      "Coordinated civil and criminal strategy where a dispute has both dimensions",
      "Discreet case handling appropriate to the sensitivity of criminal matters",
    ],
    faqs: [
      {
        question: "What should I do if I'm summoned for police questioning in Dubai?",
        answer:
          "Attend as required, since failing to appear can itself create legal exposure, but seek legal advice immediately beforehand. You are entitled to have a lawyer accompany you during questioning, and early legal input often shapes the entire trajectory of a case.",
      },
      {
        question: "Can I leave the UAE while under criminal investigation?",
        answer:
          "Not necessarily. A travel ban may be imposed during investigation or pending trial, and attempting to leave without resolving it can result in detention at the airport. We routinely act to have unwarranted travel bans lifted where appropriate.",
      },
      {
        question: "Is defamation a criminal offence in the UAE?",
        answer:
          "Yes. Defamation, including certain statements made online or on social media, can give rise to criminal liability under UAE cybercrime and penal legislation, in addition to any civil claim for damages.",
      },
    ],
    relatedSlugs: ["civil-litigation", "commercial-litigation", "debt-recovery"],
  },
  {
    slug: "arbitration",
    name: "Arbitration",
    shortDescription:
      "Representation in institutional and ad hoc arbitration seated in the UAE and internationally.",
    icon: "Handshake",
    overview:
      "We act as counsel in commercial arbitrations seated in Dubai, Abu Dhabi, London, and Paris, before institutions including DIAC, the ADGM Arbitration Centre, the ICC, and LCIA. Our arbitration work spans construction, shareholder, energy, and general commercial disputes, and we regularly advise on enforcement of awards under the New York Convention.\n\nWe also sit as arbitrators on institutional panels, which gives our advocacy team direct insight into how tribunals actually evaluate evidence and argument.",
    services: [
      "Arbitration commencement, response, and procedural strategy",
      "Witness statement and expert evidence coordination",
      "Interim and emergency arbitrator relief applications",
      "Award enforcement and annulment proceedings",
      "Arbitration clause drafting and seat selection advice",
      "Mediation and other alternative dispute resolution",
    ],
    approach: [
      "Rigorous early-stage analysis of the arbitration agreement's scope and any jurisdictional vulnerabilities",
      "Tribunal-aware advocacy shaped by direct arbitrator-side experience",
      "Coordinated expert strategy on quantum and technical issues from the outset",
      "Enforcement planning built into case strategy from day one, not left until after the award",
    ],
    faqs: [
      {
        question: "Is a DIAC arbitral award enforceable outside the UAE?",
        answer:
          "Yes. The UAE is a signatory to the New York Convention, so a DIAC or other UAE-seated award is generally enforceable in more than 170 other contracting states, subject to the limited grounds for refusal set out in the Convention.",
      },
      {
        question: "How long does arbitration take compared to court litigation in the UAE?",
        answer:
          "Institutional arbitration under DIAC or similar rules commonly concludes in twelve to eighteen months for a mid-sized commercial dispute, though complex, multi-party, or technically dense matters can run longer. Even then, arbitration is generally faster and more predictable than multi-tier court litigation.",
      },
      {
        question: "Can I get emergency relief before a tribunal is even formed?",
        answer:
          "Yes, most modern institutional rules, including DIAC's, provide for an emergency arbitrator who can grant urgent interim relief within days of a request, before the full tribunal is constituted.",
      },
    ],
    relatedSlugs: ["construction-law", "commercial-litigation", "international-trade"],
  },
  {
    slug: "intellectual-property",
    name: "Intellectual Property",
    shortDescription:
      "Trademark, patent, copyright, and enforcement strategy for brands and innovators in the UAE.",
    icon: "Lightbulb",
    overview:
      "We help brand owners and innovators register, license, and enforce intellectual property rights in the UAE and across the GCC, from trademark clearance and filing through customs recordal and anti-counterfeiting enforcement.\n\nWe also advise technology and media clients on licensing structures, franchise IP arrangements, and domain name disputes.",
    services: [
      "Trademark clearance searches and registration (UAE and GCC-wide)",
      "Patent and industrial design filing support",
      "Copyright registration and licensing agreements",
      "Anti-counterfeiting enforcement and customs recordal",
      "Franchise and technology licensing agreements",
      "Domain name and online brand infringement disputes",
    ],
    approach: [
      "Clearance-first strategy to avoid filing conflicts before they arise",
      "Coordinated GCC-wide filing programmes for brand owners expanding regionally",
      "Direct engagement with UAE Customs for counterfeit seizure and recordal",
      "Enforcement escalation matched to commercial risk, from cease-and-desist through litigation",
    ],
    faqs: [
      {
        question: "How long does trademark registration take in the UAE?",
        answer:
          "A straightforward, uncontested UAE trademark application typically registers within six to nine months from filing, including the mandatory opposition period; contested applications take longer.",
      },
      {
        question: "Does a UAE trademark automatically protect my brand across the GCC?",
        answer:
          "No. UAE registration only protects the mark within the UAE. GCC-wide protection requires separate national filings in each Gulf state, though we can coordinate a single regional filing programme to streamline the process.",
      },
      {
        question: "Can UAE Customs stop counterfeit goods before they reach the market?",
        answer:
          "Yes. Recording a registered trademark with UAE Customs allows border officials to proactively suspend suspected counterfeit shipments, giving rights holders a fast, cost-effective enforcement tool ahead of full litigation.",
      },
    ],
    relatedSlugs: ["international-trade", "corporate-law", "compliance-regulatory"],
  },
  {
    slug: "tax-law",
    name: "Tax Law",
    shortDescription:
      "Corporate tax, VAT, and cross-border tax structuring advice for businesses operating in the UAE.",
    icon: "Receipt",
    overview:
      "Since the introduction of federal Corporate Tax and VAT, UAE businesses face a materially more complex compliance landscape than in years past. Our tax practice advises on corporate tax registration and grouping, VAT treatment of complex transactions, transfer pricing documentation, and cross-border structuring involving the UAE's double tax treaty network.\n\nWe work closely with clients' finance teams and external auditors so tax advice translates cleanly into actual filing positions.",
    services: [
      "Corporate Tax registration, grouping, and exemption analysis",
      "VAT advisory on complex or cross-border transactions",
      "Transfer pricing policy and documentation",
      "Free zone Qualifying Free Zone Person status assessment",
      "Double tax treaty planning for outbound and inbound investment",
      "Tax dispute resolution with the Federal Tax Authority",
    ],
    approach: [
      "Practical, filing-ready advice rather than abstract tax theory",
      "Close coordination with auditors and finance teams to keep positions defensible",
      "Ongoing monitoring as Federal Tax Authority guidance continues to evolve",
      "Proactive health checks to catch compliance gaps before an FTA audit does",
    ],
    faqs: [
      {
        question: "What is the standard UAE Corporate Tax rate?",
        answer:
          "The standard federal Corporate Tax rate is 9% on taxable income above the applicable threshold, with a 0% rate preserved below that threshold and special regimes for Qualifying Free Zone Persons meeting defined conditions.",
      },
      {
        question: "Do free zone companies still benefit from a 0% tax rate?",
        answer:
          "Qualifying Free Zone Persons can continue to benefit from a 0% rate on qualifying income, provided they meet substance, activity, and de minimis conditions. Non-qualifying income is taxed at the standard rate, so structuring and record-keeping matter considerably.",
      },
      {
        question: "Is VAT registration mandatory for every UAE business?",
        answer:
          "VAT registration is mandatory once taxable supplies exceed the mandatory registration threshold over a rolling 12-month period, with voluntary registration available above a lower threshold; certain exempt or zero-rated sectors carry their own specific treatment.",
      },
    ],
    relatedSlugs: ["compliance-regulatory", "corporate-law", "business-setup-uae"],
  },
  {
    slug: "maritime-law",
    name: "Maritime Law",
    shortDescription:
      "Shipping, port, and admiralty advisory for owners, charterers, and logistics operators.",
    icon: "Anchor",
    overview:
      "Our maritime practice advises ship owners, charterers, port operators, and cargo interests on the full range of shipping and admiralty matters arising from the UAE's position as a major Gulf shipping and logistics hub, including vessel arrest, cargo claims, and charterparty disputes.\n\nWe act in both the onshore courts and the Dubai Maritime Arbitration Centre, and coordinate with P&I clubs and average adjusters on complex casualty matters.",
    services: [
      "Vessel arrest and release applications",
      "Charterparty and bill of lading disputes",
      "Cargo damage and general average claims",
      "Ship sale and purchase (MOA) transactions",
      "Port and terminal operational agreements",
      "Collision, salvage, and marine casualty advisory",
    ],
    approach: [
      "Round-the-clock responsiveness for vessel arrest and time-sensitive port matters",
      "Coordination with surveyors, P&I clubs, and average adjusters from the outset",
      "Deep familiarity with UAE Maritime Law and its interaction with international conventions",
      "Pragmatic security negotiation to release vessels quickly once claims are properly secured",
    ],
    faqs: [
      {
        question: "How quickly can a vessel be arrested in a UAE port?",
        answer:
          "Where the legal grounds are established, a vessel arrest order can often be obtained within 24 to 48 hours, reflecting the urgency inherent in maritime claims and the practical need to secure security before a vessel sails.",
      },
      {
        question: "What security is usually required to release an arrested vessel?",
        answer:
          "Courts typically require a bank guarantee, P&I club letter of undertaking, or cash deposit covering the claim value plus a reasonable allowance for costs and interest before ordering release.",
      },
      {
        question: "Which conventions apply to cargo claims arising from UAE ports?",
        answer:
          "The UAE's approach draws on the Hague-Visby-influenced provisions incorporated into its Maritime Law, and the applicable regime often also depends on the bill of lading's own paramount clause. We review both in tandem when assessing a cargo claim.",
      },
    ],
    relatedSlugs: ["international-trade", "arbitration", "commercial-litigation"],
  },
  {
    slug: "international-trade",
    name: "International Trade",
    shortDescription:
      "Cross-border trade, customs, sanctions, and supply chain advisory for regional and global operators.",
    icon: "Globe2",
    overview:
      "Our international trade practice advises importers, exporters, and logistics operators on customs classification and valuation, free trade agreement eligibility, export controls, and sanctions compliance across the UAE's evolving trade relationships, including within the GCC customs union.\n\nWe support clients trading with sanctioned or restricted counterparties on screening protocols that keep transactions compliant without unnecessarily blocking legitimate trade.",
    services: [
      "Customs classification, valuation, and origin disputes",
      "Free trade agreement (CEPA) eligibility and utilisation",
      "Export control and dual-use goods compliance",
      "Sanctions screening and restricted party diligence",
      "Supply chain and distribution agreement structuring",
      "Trade remedy and anti-dumping matters",
    ],
    approach: [
      "Practical customs and sanctions screening protocols built around actual trade flows",
      "CEPA and free trade agreement utilisation reviews to capture available duty savings",
      "Coordinated advice across UAE, GCC, and destination-market trade rules",
      "Rapid response support for customs detentions and disputed classifications",
    ],
    faqs: [
      {
        question: "What is a CEPA and how does it benefit UAE traders?",
        answer:
          "A Comprehensive Economic Partnership Agreement (CEPA) is a bilateral trade agreement the UAE has signed with a growing list of partner countries, typically reducing or eliminating tariffs on qualifying goods. We assess origin and documentation requirements so clients actually capture the preferential rate.",
      },
      {
        question: "Do UAE companies need to screen counterparties against sanctions lists?",
        answer:
          "Yes. UAE-regulated entities, particularly in financial services and trade, are expected to screen counterparties against UN, US, EU, and UAE domestic sanctions lists as part of standard compliance practice, and failures can carry significant regulatory and reputational consequences.",
      },
      {
        question: "Can I challenge a customs valuation decision at a UAE port?",
        answer:
          "Yes. Customs valuation and classification decisions can be appealed through the relevant customs authority's internal review process and, if unresolved, escalated further; timely evidence of transaction value is critical to a successful challenge.",
      },
    ],
    relatedSlugs: ["maritime-law", "intellectual-property", "compliance-regulatory"],
  },
  {
    slug: "inheritance-wills",
    name: "Inheritance & Wills",
    shortDescription:
      "Wills, succession planning, and probate for UAE residents and international asset holders.",
    icon: "ScrollText",
    overview:
      "Succession planning in the UAE requires care because, absent a registered will, inheritance can default to Sharia-based rules regardless of the deceased's nationality or faith. Our team drafts wills registered with the DIFC Wills Service Centre and Abu Dhabi Judicial Department non-Muslim wills registry, and advises on cross-border estates spanning multiple jurisdictions.\n\nWe also represent families in probate and succession disputes where no valid will exists or where an existing will is contested.",
    services: [
      "DIFC and Abu Dhabi non-Muslim will drafting and registration",
      "Cross-border estate and succession planning",
      "Guardianship nomination for minor children",
      "Probate applications and estate administration",
      "Contested inheritance and succession disputes",
      "Advice on Sharia inheritance rules for Muslim clients",
    ],
    approach: [
      "Early identification of which succession regime will actually apply to your estate",
      "Registration of wills through the appropriate specialised registry rather than relying on foreign wills alone",
      "Coordinated planning across UAE and home-jurisdiction assets to avoid conflicting instruments",
      "Sensitive, efficient handling of probate and contested estate matters",
    ],
    faqs: [
      {
        question: "What happens if I die in the UAE without a will?",
        answer:
          "Absent a registered will, UAE courts will generally apply Sharia inheritance principles to the estate of a Muslim, and non-Muslim expatriates' estates were historically also subject to significant uncertainty. Registering a will through the DIFC or Abu Dhabi non-Muslim wills registries removes that ambiguity.",
      },
      {
        question: "Can I appoint a guardian for my children in a UAE will?",
        answer:
          "Yes. DIFC and Abu Dhabi non-Muslim wills specifically allow parents to nominate a guardian for minor children in the event of death, which UAE courts will generally give effect to absent a compelling reason not to.",
      },
      {
        question: "Do I still need a will in my home country if I have a DIFC will?",
        answer:
          "Generally yes, for assets located outside the UAE. A DIFC or Abu Dhabi will is designed to govern UAE-situated assets; we advise coordinating it carefully with any home-country will to avoid the two instruments conflicting or accidentally revoking one another.",
      },
    ],
    relatedSlugs: ["family-law", "golden-visa", "corporate-law"],
  },
  {
    slug: "business-setup-uae",
    name: "Business Setup in UAE",
    shortDescription:
      "End-to-end company formation guidance across mainland, free zone, and offshore jurisdictions.",
    icon: "Building",
    overview:
      "Choosing the right corporate vehicle in the UAE is a strategic decision, not just an administrative one. The choice between mainland, free zone, and offshore structures shapes ownership rules, tax treatment, banking access, and where you can actually do business. We guide founders and expanding companies through licensing, entity selection, and bank account opening from a single point of contact.\n\nWe act for solo founders opening their first UAE entity as well as multinationals establishing regional headquarters.",
    services: [
      "Free zone and mainland entity selection and licensing",
      "Trade licence applications and activity code structuring",
      "Corporate bank account opening support",
      "Local service agent and sponsor arrangements where required",
      "Branch office and representative office setup for foreign companies",
      "Post-incorporation compliance calendar (licence renewal, ESR, UBO filings)",
    ],
    approach: [
      "Structuring advice grounded in where the business will actually generate revenue, not just headline cost",
      "Single point of contact managing licensing, immigration, and banking in parallel",
      "Realistic timeline-setting, since bank account opening is often the true bottleneck, not licensing",
      "Ongoing compliance support so the entity stays in good standing after day one",
    ],
    faqs: [
      {
        question: "Which UAE free zone is best for my business?",
        answer:
          "It depends on your activity, target customers, and whether you need mainland trading access. Some free zones specialise in media, technology, or commodities and offer sector-specific licensing and community advantages. We map your business model against the right free zone rather than defaulting to the most well-known one.",
      },
      {
        question: "How long does it take to open a corporate bank account in the UAE?",
        answer:
          "Account opening timelines vary significantly by bank and risk profile, typically from two to eight weeks; banks increasingly require a clear business rationale, source-of-funds documentation, and sometimes an in-person interview, which we help clients prepare for in advance.",
      },
      {
        question: "Do I need a local UAE national partner to start a business?",
        answer:
          "For most mainland commercial and industrial activities, full foreign ownership is now permitted; a small list of strategic or security-sensitive activities still requires Emirati participation or a local services agent, which we identify before you commit to a structure.",
      },
    ],
    relatedSlugs: ["corporate-law", "golden-visa", "compliance-regulatory"],
  },
  {
    slug: "golden-visa",
    name: "UAE Golden Visa Legal Services",
    shortDescription:
      "Eligibility assessment and application support for the UAE's long-term Golden Visa residency categories.",
    icon: "BadgeCheck",
    overview:
      "The UAE's Golden Visa programme offers renewable long-term residency, commonly five or ten years, to investors, entrepreneurs, professionals, and exceptional talent, without the need for a traditional employer sponsor. We assess eligibility across the available categories and manage the application process end to end, including any underlying corporate or property structuring the category requires.\n\nWe also advise families on dependent sponsorship and on maintaining Golden Visa status through changes in employment or business ownership.",
    services: [
      "Eligibility assessment across investor, entrepreneur, and specialised talent categories",
      "Property-investment Golden Visa applications, including title and valuation coordination",
      "Business-owner and entrepreneur category applications",
      "Dependent and family member sponsorship under a Golden Visa",
      "Status maintenance advice through business or employment changes",
      "Appeals for rejected or delayed applications",
    ],
    approach: [
      "Category-mapping against your actual profile before any application is filed",
      "Coordination with our real estate and corporate teams where the visa depends on a qualifying investment",
      "Complete document preparation to avoid the delays that come from incomplete filings",
      "Ongoing advice so a change in circumstances doesn't unexpectedly jeopardise long-term status",
    ],
    faqs: [
      {
        question: "What is the minimum property investment for a Golden Visa?",
        answer:
          "The real estate investor category generally requires a minimum property value threshold set by federal policy, which can be met through one or more qualifying properties, including in some cases mortgaged property meeting a minimum equity requirement. We confirm current thresholds at the time of application, since they are updated periodically.",
      },
      {
        question: "Does a Golden Visa require a UAE employer sponsor?",
        answer:
          "No. A defining feature of the Golden Visa is that holders sponsor themselves and can sponsor family members directly, without needing an employer or local sponsor, which gives holders significantly more flexibility to change jobs or business activities.",
      },
      {
        question: "Can my children stay on my Golden Visa after they turn 18?",
        answer:
          "Dependent sons can generally remain sponsored until a defined age if still in education, and dependent daughters can generally remain sponsored regardless of age or marital status, subject to the specific conditions in force at the time. We review this as part of family sponsorship planning.",
      },
    ],
    relatedSlugs: ["immigration-law", "business-setup-uae", "real-estate-law"],
  },
  {
    slug: "compliance-regulatory",
    name: "Compliance & Regulatory",
    shortDescription:
      "AML, data protection, and sector-specific regulatory advisory for regulated and high-growth businesses.",
    icon: "FileCheck2",
    overview:
      "Our compliance and regulatory practice helps financial institutions, fintechs, and high-growth businesses build and maintain compliance frameworks that satisfy UAE Central Bank, DFSA, FSRA, and Federal Tax Authority requirements, including anti-money laundering, economic substance, and UBO reporting obligations.\n\nWe also advise on UAE data protection law as businesses increasingly handle personal data across borders and cloud infrastructure.",
    services: [
      "AML/CFT programme design and independent audits",
      "Ultimate Beneficial Owner (UBO) and Economic Substance Regulations (ESR) compliance",
      "Data protection law compliance and cross-border data transfer advisory",
      "Regulatory licensing applications (DFSA, FSRA, Central Bank)",
      "Sanctions and restricted-party screening policy design",
      "Regulatory investigations and enforcement response",
    ],
    approach: [
      "Gap-analysis against the specific regulator's current rulebook, not a generic checklist",
      "Board-level reporting so compliance findings translate into real governance decisions",
      "Rapid-response support when a regulator opens an inquiry or requests information",
      "Ongoing monitoring as UAE regulatory frameworks continue to mature and tighten",
    ],
    faqs: [
      {
        question: "Which UAE businesses must maintain a UBO register?",
        answer:
          "Most UAE mainland and free zone companies (with limited exemptions, such as entities wholly owned by government) must identify and file details of their Ultimate Beneficial Owners with the relevant licensing authority, and keep the register current as ownership changes.",
      },
      {
        question: "Do free zone companies need to comply with Economic Substance Regulations?",
        answer:
          "ESR notification and reporting obligations apply to entities carrying out defined 'relevant activities' (such as holding company, finance and leasing, or distribution and service centre activities), regardless of whether they are mainland or free zone. We assess activity classification carefully, since it is frequently misjudged.",
      },
      {
        question: "What triggers a UAE AML compliance obligation for a non-financial business?",
        answer:
          "Certain 'Designated Non-Financial Businesses and Professions' (DNFBPs), including real estate agents, dealers in precious metals, and corporate service providers, carry specific AML registration and reporting obligations even though they are not banks, and penalties for non-compliance have become materially stricter.",
      },
    ],
    relatedSlugs: ["banking-finance", "tax-law", "corporate-law"],
  },
];

export function getPracticeAreaBySlug(slug: string) {
  return practiceAreas.find((area) => area.slug === slug);
}
