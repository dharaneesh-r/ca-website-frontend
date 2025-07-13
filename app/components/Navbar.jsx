"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [hoverTimeout, setHoverTimeout] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDropdownHover = (dropdown) => {
    clearTimeout(hoverTimeout);
    setActiveDropdown(dropdown);
  };

  const handleDropdownLeave = () => {
    const timeout = setTimeout(() => {
      setActiveDropdown(null);
    }, 300); // 300ms delay before closing
    setHoverTimeout(timeout);
  };

  const closeAllDropdowns = () => {
    setActiveDropdown(null);
    clearTimeout(hoverTimeout);
  };

  return (
    <>
      <header
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-md py-2"
            : "bg-white/90 backdrop-blur-sm py-4"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <AuditLogo />
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                AuditPro
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {/* Home Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleDropdownHover("Registeration")}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center">
                  Registeration
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </div>

              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() =>
                  handleDropdownHover("Business Registeration")
                }
                onMouseLeave={handleDropdownLeave}
              >
                <button className="text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center">
                  Startup
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </div>

              {/* Methodology Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleDropdownHover("MCA & Compliance")}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center">
                  MCA & Compliance
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </div>

              {/* Case Studies Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleDropdownHover("GST")}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center">
                  GST
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </div>

              {/* About Dropdown */}

              <div
                className="relative"
                onMouseEnter={() => handleDropdownHover("Trademark")}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center">
                  Trademark
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </div>

              <div
                className="relative"
                onMouseEnter={() => handleDropdownHover("Income Tax")}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center">
                  Income Tax
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </div>

              <div className="flex space-x-4 ml-6">
                <a
                  href="tel:+919566865145"
                  className="flex items-center px-4 py-2 rounded-md font-medium border border-blue-600 text-blue-600 hover:bg-blue-50"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  +91 9566865145
                </a>
                <Button href="/get-audit">Get Audit</Button>
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              {/* Mobile Dropdowns */}
              <MobileDropdown title="Registeration" onClick={closeAllDropdowns}>
                <MobileNavLink
                  href="/udyam-msme-registeration"
                  onClick={() => setIsOpen(false)}
                >
                  Udyam MSME Registration
                </MobileNavLink>
                <MobileNavLink
                  href="/iec-registration"
                  onClick={() => setIsOpen(false)}
                >
                  IEC Registeration
                </MobileNavLink>
                <MobileNavLink
                  href="/fssai-registeration"
                  onClick={() => setIsOpen(false)}
                >
                  FSSAI Registeration
                </MobileNavLink>
                <MobileNavLink
                  href="/iso-registeration-online"
                  onClick={() => setIsOpen(false)}
                >
                  ISO Registeration Online
                </MobileNavLink>
                <MobileNavLink
                  href="/shop-and-establishment-license"
                  onClick={() => setIsOpen(false)}
                >
                  Shop & Establishment License
                </MobileNavLink>
              </MobileDropdown>

              <MobileDropdown
                title="Business Registeration"
                onClick={closeAllDropdowns}
              >
                <MobileNavLink
                  href="/financial-audit"
                  onClick={() => setIsOpen(false)}
                >
                  Financial Audit
                </MobileNavLink>
                <MobileNavLink
                  href="/tax-audit"
                  onClick={() => setIsOpen(false)}
                >
                  Tax Audit
                </MobileNavLink>
                <MobileNavLink
                  href="/compliance-audit"
                  onClick={() => setIsOpen(false)}
                >
                  Compliance Audit
                </MobileNavLink>
                <MobileNavLink
                  href="/it-audit"
                  onClick={() => setIsOpen(false)}
                >
                  IT Audit
                </MobileNavLink>
              </MobileDropdown>

              <MobileDropdown
                title="MCA & Compliance"
                onClick={closeAllDropdowns}
              >
                <MobileNavLink
                  href="/our-approach"
                  onClick={() => setIsOpen(false)}
                >
                  Our Approach
                </MobileNavLink>
                <MobileNavLink
                  href="/standards"
                  onClick={() => setIsOpen(false)}
                >
                  Standards
                </MobileNavLink>
                <MobileNavLink
                  href="/technology"
                  onClick={() => setIsOpen(false)}
                >
                  Technology
                </MobileNavLink>
              </MobileDropdown>

              <MobileDropdown title="Case Studies" onClick={closeAllDropdowns}>
                <MobileNavLink
                  href="/case-studies/financial"
                  onClick={() => setIsOpen(false)}
                >
                  Financial Sector
                </MobileNavLink>
                <MobileNavLink
                  href="/case-studies/manufacturing"
                  onClick={() => setIsOpen(false)}
                >
                  Manufacturing
                </MobileNavLink>
                <MobileNavLink
                  href="/case-studies/technology"
                  onClick={() => setIsOpen(false)}
                >
                  Technology
                </MobileNavLink>
              </MobileDropdown>

              <MobileDropdown title="Income Tax" onClick={closeAllDropdowns}>
                <MobileNavLink
                  href="/about-us"
                  onClick={() => setIsOpen(false)}
                >
                  About Us
                </MobileNavLink>
                <MobileNavLink href="/team" onClick={() => setIsOpen(false)}>
                  Our Team
                </MobileNavLink>
                <MobileNavLink href="/careers" onClick={() => setIsOpen(false)}>
                  Careers
                </MobileNavLink>
              </MobileDropdown>

              <div className="flex flex-col space-y-3 pt-2">
                <a
                  href="tel:+919566865145"
                  className="flex items-center justify-center px-6 py-2 rounded-md font-medium border border-blue-600 text-blue-600 hover:bg-blue-50"
                  onClick={() => setIsOpen(false)}
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  +91 9566865145
                </a>
                <Button
                  href="/get-audit"
                  fullWidth
                  onClick={() => setIsOpen(false)}
                >
                  Get Audit
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Desktop Dropdown Overlay */}
      {activeDropdown && (
        <div
          className="fixed inset-0 bg-black/20 z-40 pt-20 hidden md:block"
          onClick={closeAllDropdowns}
          onMouseEnter={() => clearTimeout(hoverTimeout)}
          onMouseLeave={handleDropdownLeave}
        >
          <div className="bg-white shadow-xl border-t border-gray-200">
            <div className="container mx-auto px-4 py-8">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold mb-8 capitalize">
                  {activeDropdown.replace("-", " ")}
                </h2>

                {/* Home Dropdown Content */}
                {activeDropdown === "Registeration" && (
                  <div className="grid md:grid-cols-4 gap-8 overflow-auto">
                    <Link href="/udyam-msme-registration">
                      Udyam MSME Registeration
                    </Link>
                    <Link href="/iec-registeration">IEC Registeration</Link>
                    <Link href="/fssai-registeration">FSSAI Registeration</Link>
                    <Link href="/iso-registeration-online">
                      ISO Registeration Online
                    </Link>
                    <Link href="/shop-establishment-license">
                      Shop & Establishment License
                    </Link>
                    <Link href="/professional-tax-registeration">
                      Professional Tax Registeration
                    </Link>
                    <Link href="/digital-signature-certificate">
                      Digital Signature Certificate
                    </Link>
                    <Link href="/fcra-registeration">FCRA Registeration</Link>
                    <Link href="/80g-and-12a-registeration">
                      80G And 12A Registeration
                    </Link>
                    <Link href="/12aa-registeration">12AA Registeration</Link>
                    <Link href="/icegate-registeration">
                      ICEGATE Registeration
                    </Link>
                    <Link href="/icegate-registeration">
                      ICEGATE Registeration
                    </Link>
                    <Link href="/darpan-registeration">
                      Darpan Registeration
                    </Link>
                    <Link href="/lei-code-registeration">
                      LEI Code Registeration
                    </Link>
                    <Link href="/apeda-registeration-online">
                      APEDA Registeration Online
                    </Link>
                    <Link href="/apply-fssai-license-online">
                      Apply FSSAI License Online
                    </Link>
                    <Link href="/digital-signature-dgft-version">
                      Digital Signature - DGFT Version
                    </Link>
                    <Link href="/rcmc-registeration">RCMC Registeration</Link>
                    <Link href="/nsic-registeration">NSIC Registeration</Link>
                  </div>
                )}

                {/* Services Dropdown Content */}
                {activeDropdown === "Business Registeration" && (
                  <div className="grid md:grid-cols-3 gap-8 overflow-auto">
                    <Link href="/private-limited-company-registration">
                      Private Limited Company Registration
                    </Link>
                    <Link href="/llp-registration-your-gateway-to-a-secure-business-future">
                      LLP Registeration Online
                    </Link>
                    <Link href="/one-person-company-opc-registration-your-gateway-to-entrepreneurship">
                      One Person Company Registeration
                    </Link>
                    <Link href="/partnership-firm-registeration">
                      Partnership Firm Registeration
                    </Link>
                    <Link href="/sole-proprietorship-registeration">
                      Sole Proprietorship Registeration
                    </Link>
                    <Link href="/indian-subsidiary-registeration">
                      Indian Subsidiary Registeration
                    </Link>
                    <Link href="/startup-india-registeration">
                      Startup India Registeration
                    </Link>
                    <Link href="/section-8-company-registeration">
                      Section 8 Company Registeration
                    </Link>
                    <Link href="/ngo-registeration-online">
                      NGO Registeration Online
                    </Link>
                    <Link href="/trust-registeration">Trust Registeration</Link>
                    <Link href="/society-registeration">
                      Society Registeration
                    </Link>
                    <Link href="/uae-business-registeration">
                      UAE Business Registeration
                    </Link>
                  </div>
                )}

                {/* Methodology Dropdown Content */}
                {activeDropdown === "MCA & Compliance" && (
                  <div className="grid md:grid-cols-4 gap-8 overflow-auto">
                    <Link href="/annual-compliance-for-private-limited-company">
                      Annual Compliance For Private Limited Company
                    </Link>
                    <Link href="/annual-filling-for-llp">
                      Annual Filling For LLP
                    </Link>
                    <Link href="/section-8-company-compliance">
                      Section 8 Company Compliance
                    </Link>
                    <Link href="/annual-compliance-for-one-person-company">
                      Annual Compliance For One Person Company
                    </Link>
                    <Link href="/dir-8-kyc-filling-online">
                      DIR 8 KYC Filling Online
                    </Link>
                    <Link href="/share-transfer">Share Transfer</Link>
                    <Link href="/adt-1-filing">ADT 1 Filing</Link>
                    <Link href="/partnership-firm-compliance">
                      Partnership Firm Compliance
                    </Link>
                    <Link href="/dpt-3-filing">DPT 3 Filing</Link>
                    <Link href="/sole-proprietorship-compliance">
                      Sole Proprietorship Compliance
                    </Link>
                    <Link href="/llp-form-11-filing">LLP Form 11 Filing</Link>
                    <Link href="/din-reactivation-online">
                      DIN Reactivation Online
                    </Link>
                  </div>
                )}

                {/* Case Studies Dropdown Content */}
                {activeDropdown === "GST" && (
                  <div className="grid md:grid-cols-4 gap-8 overflow-auto">
                    <Link href="/gst-registeration-online">
                      GST Registeration Online
                    </Link>
                    <Link href="/gst-return-filing">GST Return Filing</Link>
                    <Link href="/gst-lut-filing">GST LUT Filing</Link>
                    <Link href="/gst-registeration-cancellation">
                      GST Registeration Cancellation
                    </Link>
                    <Link href="/gst-advisory-services">
                      GST Advisory Services
                    </Link>
                    <Link href="/gst-annual-return-filing">
                      GST Annual Return Filing
                    </Link>
                    <Link href="/gst-notice-reply">GST Notice Reply</Link>
                    <Link href="/gst-revocation-online">
                      GST Revocation Online
                    </Link>
                    <Link href="/gst-registeration-for-foreigners">
                      GST Registeration For Foreigners
                    </Link>
                    <Link href="/gst-registeration-amendments">
                      GST Registeration Amendments
                    </Link>
                    <Link href="/gst-invoicing-and-filing-software">
                      GST Invoicing And Filing Software
                    </Link>
                    <Link href="/din-reactivation-online">
                      DIN Reactivation Online
                    </Link>
                  </div>
                )}

                {/* About Dropdown Content */}
                {activeDropdown === "Income Tax" && (
                  <div className="grid md:grid-cols-4 gap-8 overflow-auto">
                    <Link href="/income-tax-return-filing">
                      Income Tax Return Filing
                    </Link>
                    <Link href="/tds-return-filing">TDS Return Filing</Link>
                    <Link href="/pf-return-filing">PF Return Filing</Link>
                    <Link href="/esi-return-filing">ESI Return Filing</Link>
                    <Link href="/income-tax-notice-reply">
                      Income Tax Notice Reply
                    </Link>
                    <Link href="/tan-registeration-online">
                      TAN Registeration Online
                    </Link>
                    <Link href="/business-tax-filing">Business Tax Filing</Link>
                    <Link href="/gst-revocation-online">
                      GST Revocation Online
                    </Link>
                    <Link href="/gst-registeration-for-foreigners">
                      GST Registeration For Foreigners
                    </Link>
                    <Link href="/gst-registeration-amendments">
                      GST Registeration Amendments
                    </Link>
                    <Link href="/gst-invoicing-and-filing-software">
                      GST Invoicing And Filing Software
                    </Link>
                    <Link href="/din-reactivation-online">
                      DIN Reactivation Online
                    </Link>
                    <Link href="/itr-1-form-filing">ITR 1 Form Filing</Link>
                    <Link href="/itr-2-form-filing">ITR 2 Form Filing</Link>
                    <Link href="/itr-3-form-filing">ITR 3 Form Filing</Link>
                    <Link href="/itr-4-form-filing">ITR 4 Form Filing</Link>
                    <Link href="/itr-5-form-filing">ITR 5 Form Filing</Link>
                    <Link href="/itr-6-form-filing">ITR 6 Form Filing</Link>
                    <Link href="/itr-7-form-filing">ITR 7 Form Filing</Link>
                    <Link href="/15ca-and-15cb-filing">
                      15CA And 15CB Filing
                    </Link>
                  </div>
                )}

                {/* TRADEMARK */}

                {activeDropdown === "Trademark" && (
                  <div className="grid md:grid-cols-4 gap-8 overflow-auto">
                    <Link href="/trademark-registeration">
                      Trademark Registeration
                    </Link>
                    <Link href="/trademark-renewal">Trademark Renewal</Link>
                    <Link href="/trademark-objection">Trademark Objection</Link>
                    <Link href="/trademark-rectification">
                      Trademark Rectification
                    </Link>
                    <Link href="/trademark-assignment">
                      Trademark Assignment
                    </Link>
                    <Link href="/international-trademark-registeration">
                      International Trademark Registeration
                    </Link>
                    <Link href="/trademark-opposition">
                      Trademark Opposition
                    </Link>
                    <Link href="/trademark-transfer">Trademark Transfer</Link>
                    <Link href="/expedited-trademark-registeration">
                      Expedited Trademark Registeration
                    </Link>
                    <Link href="/gst-registeration-amendments">
                      GST Registeration Amendments
                    </Link>
                    <Link href="/logo-designing">Logo Designing</Link>
                    <Link href="/wordmark-registeration">
                      Wordmark Registeration
                    </Link>
                    <Link href="/trademark-hearing">Trademark Hearing</Link>
                    <Link href="/itr-2-form-filing">ITR 2 Form Filing</Link>
                    <Link href="/itr-3-form-filing">ITR 3 Form Filing</Link>
                    <Link href="/itr-4-form-filing">ITR 4 Form Filing</Link>
                    <Link href="/itr-5-form-filing">ITR 5 Form Filing</Link>
                    <Link href="/itr-6-form-filing">ITR 6 Form Filing</Link>
                    <Link href="/itr-7-form-filing">ITR 7 Form Filing</Link>
                    <Link href="/15ca-and-15cb-filing">
                      15CA And 15CB Filing
                    </Link>
                  </div>
                )}

                <div className="mt-12 text-center">
                  <button
                    onClick={closeAllDropdowns}
                    className="px-6 py-2 rounded-md font-medium text-gray-700 hover:bg-gray-100 border border-gray-300"
                  >
                    Close Menu
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Dropdown Card Component
function DropdownCard({ title, href, description, onClick }) {
  return (
    <Link href={href} className="group" onClick={onClick}>
      <div className="p-6 border border-gray-200 rounded-lg hover:border-blue-500 transition-all duration-300 h-full">
        <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-600">
          {title}
        </h3>
        <p className="text-gray-600">{description}</p>
        <div className="mt-4 flex items-center text-blue-600 group-hover:text-blue-700">
          <span>Learn more</span>
          <svg
            className="w-4 h-4 ml-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
}

// Mobile Dropdown Component
function MobileDropdown({ title, children, onClick }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 pb-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full px-4 py-2 text-gray-700 font-medium"
      >
        {title}
        <svg
          className={`w-4 h-4 transition-transform ${
            isOpen ? "transform rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      {isOpen && <div className="pl-4 mt-2 space-y-2">{children}</div>}
    </div>
  );
}

// Reusable components
function AuditLogo() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z"
        fill="url(#logoGradient)"
      />
      <path
        d="M21.5 12.5L13.25 20.75L10.25 17.75"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.25 12.5H21.5V14.75"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient
          id="logoGradient"
          x1="0"
          y1="0"
          x2="32"
          y2="32"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#4F46E5" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function MobileNavLink({ href, children, onClick }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md font-medium transition-colors"
    >
      {children}
    </Link>
  );
}

function Button({
  variant = "primary",
  href,
  children,
  fullWidth = false,
  onClick,
}) {
  const baseClasses = `px-2 py-2 rounded-md font-medium transition-all duration-300 ${
    fullWidth ? "w-full" : ""
  }`;

  const variants = {
    primary:
      "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-md hover:shadow-lg",
    outline: "border border-blue-600 text-blue-600 hover:bg-blue-50",
  };

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}
