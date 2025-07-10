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
                onMouseEnter={() => handleDropdownHover("home")}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center">
                  Home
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
                onMouseEnter={() => handleDropdownHover("services")}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center">
                  Services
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
                onMouseEnter={() => handleDropdownHover("methodology")}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center">
                  Methodology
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
                onMouseEnter={() => handleDropdownHover("case-studies")}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center">
                  Case Studies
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
                onMouseEnter={() => handleDropdownHover("about")}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center">
                  About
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
              <MobileDropdown title="Home" onClick={closeAllDropdowns}>
                <MobileNavLink href="/" onClick={() => setIsOpen(false)}>
                  Overview
                </MobileNavLink>
                <MobileNavLink
                  href="/features"
                  onClick={() => setIsOpen(false)}
                >
                  Features
                </MobileNavLink>
                <MobileNavLink
                  href="/testimonials"
                  onClick={() => setIsOpen(false)}
                >
                  Testimonials
                </MobileNavLink>
              </MobileDropdown>

              <MobileDropdown title="Services" onClick={closeAllDropdowns}>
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

              <MobileDropdown title="Methodology" onClick={closeAllDropdowns}>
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

              <MobileDropdown title="About" onClick={closeAllDropdowns}>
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
                {activeDropdown === "home" && (
                  <div className="grid md:grid-cols-3 gap-8">
                    <DropdownCard
                      title="Overview"
                      href="/"
                      description="Learn about our comprehensive audit services and how we can help your business."
                      onClick={closeAllDropdowns}
                    />
                    <DropdownCard
                      title="Features"
                      href="/features"
                      description="Discover the powerful features that make our audit services stand out."
                      onClick={closeAllDropdowns}
                    />
                    <DropdownCard
                      title="Testimonials"
                      href="/testimonials"
                      description="Hear from our satisfied clients about their experiences with our services."
                      onClick={closeAllDropdowns}
                    />
                  </div>
                )}

                {/* Services Dropdown Content */}
                {activeDropdown === "services" && (
                  <div className="grid md:grid-cols-3 gap-8">
                    <DropdownCard
                      title="Financial Audit"
                      href="/financial-audit"
                      description="Comprehensive review of your financial statements for accuracy and compliance."
                      onClick={closeAllDropdowns}
                    />
                    <DropdownCard
                      title="Tax Audit"
                      href="/tax-audit"
                      description="Expert examination of your tax returns and compliance with tax laws."
                      onClick={closeAllDropdowns}
                    />
                    <DropdownCard
                      title="Compliance Audit"
                      href="/compliance-audit"
                      description="Ensure your business meets all regulatory requirements and standards."
                      onClick={closeAllDropdowns}
                    />
                    <DropdownCard
                      title="IT Audit"
                      href="/it-audit"
                      description="Evaluation of your IT infrastructure, policies, and operations."
                      onClick={closeAllDropdowns}
                    />
                    <DropdownCard
                      title="Operational Audit"
                      href="/operational-audit"
                      description="Review of your business operations for efficiency and effectiveness."
                      onClick={closeAllDropdowns}
                    />
                    <DropdownCard
                      title="Risk Assessment"
                      href="/risk-assessment"
                      description="Identify and mitigate potential risks to your business."
                      onClick={closeAllDropdowns}
                    />
                  </div>
                )}

                {/* Methodology Dropdown Content */}
                {activeDropdown === "methodology" && (
                  <div className="grid md:grid-cols-3 gap-8">
                    <DropdownCard
                      title="Our Approach"
                      href="/our-approach"
                      description="Learn about our unique methodology for conducting thorough audits."
                      onClick={closeAllDropdowns}
                    />
                    <DropdownCard
                      title="Standards"
                      href="/standards"
                      description="We adhere to the highest industry standards and best practices."
                      onClick={closeAllDropdowns}
                    />
                    <DropdownCard
                      title="Technology"
                      href="/technology"
                      description="Discover the cutting-edge tools we use to deliver accurate results."
                      onClick={closeAllDropdowns}
                    />
                  </div>
                )}

                {/* Case Studies Dropdown Content */}
                {activeDropdown === "case-studies" && (
                  <div className="grid md:grid-cols-3 gap-8">
                    <DropdownCard
                      title="Financial Sector"
                      href="/case-studies/financial"
                      description="See how we helped financial institutions improve their operations."
                      onClick={closeAllDropdowns}
                    />
                    <DropdownCard
                      title="Manufacturing"
                      href="/case-studies/manufacturing"
                      description="Our audit solutions for manufacturing businesses."
                      onClick={closeAllDropdowns}
                    />
                    <DropdownCard
                      title="Technology"
                      href="/case-studies/technology"
                      description="Case studies from our work with tech companies."
                      onClick={closeAllDropdowns}
                    />
                  </div>
                )}

                {/* About Dropdown Content */}
                {activeDropdown === "about" && (
                  <div className="grid md:grid-cols-3 gap-8">
                    <DropdownCard
                      title="About Us"
                      href="/about-us"
                      description="Learn about our company history, mission, and values."
                      onClick={closeAllDropdowns}
                    />
                    <DropdownCard
                      title="Our Team"
                      href="/team"
                      description="Meet the experts behind our audit services."
                      onClick={closeAllDropdowns}
                    />
                    <DropdownCard
                      title="Careers"
                      href="/careers"
                      description="Join our team of professional auditors."
                      onClick={closeAllDropdowns}
                    />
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
  const baseClasses = `px-6 py-2 rounded-md font-medium transition-all duration-300 ${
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
