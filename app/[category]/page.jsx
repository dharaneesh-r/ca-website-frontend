"use client";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import Head from "next/head";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCheck,
  FiChevronDown,
  FiChevronUp,
  FiInfo,
  FiFileText,
  FiHelpCircle,
  FiDollarSign,
  FiList,
  FiClock,
  FiBookOpen,
  FiMenu,
  FiX,
  FiUsers,
  FiShield,
  FiTrendingUp,
  FiAward,
  FiCheckCircle,
  FiArrowRight,
} from "react-icons/fi";

export default function ArticlePage({ params }) {
  const category = params?.category;
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [expandedSections, setExpandedSections] = useState({});
  const [activeSection, setActiveSection] = useState(null);
  const [isMobileTocOpen, setIsMobileTocOpen] = useState(false);
  const contentRef = useRef(null);

  useEffect(() => {
    if (!category) {
      setError("Category parameter missing");
      setLoading(false);
      return;
    }

    const fetchArticle = async () => {
      try {
        const response = await axios.get(
          `https://ca-website-backend.vercel.app/article/slug/${category}`,
          {
            headers: {
              "Cache-Control": "no-cache",
              Pragma: "no-cache",
            },
            timeout: 10000,
          }
        );

        if (!response.data.data) {
          setError("Article not found");
        } else {
          const articleData = Array.isArray(response.data.data)
            ? response.data.data[0]
            : response.data.data;

          setArticle(articleData);

          const expanded = {};
          articleData?.headings?.forEach((heading) => {
            expanded[heading._id] = true;
          });
          setExpandedSections(expanded);
        }
      } catch (err) {
        console.error("Error fetching article:", err);
        setError(
          err.response?.data?.message ||
            err.message ||
            "Failed to fetch article"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [category]);

  useEffect(() => {
    const handleScroll = () => {
      if (contentRef.current) {
        const sections = contentRef.current.querySelectorAll("section[id]");
        let currentSection = null;
        const scrollPosition = window.scrollY + 200;

        sections.forEach((section) => {
          const sectionTop = section.offsetTop;
          const sectionBottom = sectionTop + section.offsetHeight;

          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            currentSection = section.id;
          }
        });

        if (currentSection && currentSection !== activeSection) {
          setActiveSection(currentSection);

          const sectionToTabMap = {
            "overview-section": "overview",
            "registration-section": "registration",
            "compliance-section": "compliance",
            "comparison-section": "comparison",
            "faq-section": "faq",
          };

          const correspondingTab = sectionToTabMap[currentSection];
          if (correspondingTab && correspondingTab !== activeTab) {
            setActiveTab(correspondingTab);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    const timer = setTimeout(() => {
      handleScroll();
    }, 100);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, [article, activeSection, activeTab]);

  const toggleSection = (id) => {
    setExpandedSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const scrollToSection = (sectionId) => {
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 120;
        const elementPosition = element.offsetTop;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }, 50);
    setIsMobileTocOpen(false);
  };

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);

    const tabSectionMap = {
      overview: "overview-section",
      registration: "registration-section",
      compliance: "compliance-section",
      comparison: "comparison-section",
      faq: "faq-section",
    };

    const sectionId = tabSectionMap[tabId];
    if (sectionId) {
      scrollToSection(sectionId);
    }
  };

  if (!category || loading || error || !article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <motion.div
          className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center border border-gray-200"
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {error ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-600 font-semibold text-lg"
            >
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiX className="w-8 h-8 text-red-600" />
              </div>
              {error}
            </motion.div>
          ) : loading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="relative">
                <div className="h-16 w-16 mx-auto border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
              </div>
              <div className="space-y-2">
                <p className="text-gray-700 font-medium text-lg">
                  Loading article...
                </p>
                <p className="text-gray-500 text-sm">
                  Please wait while we fetch the content
                </p>
              </div>
            </motion.div>
          ) : (
            <p className="text-gray-700 font-medium">
              Category parameter missing
            </p>
          )}
        </motion.div>
      </div>
    );
  }

  const tabs = [
    { id: "overview", name: "Overview", icon: <FiInfo className="mr-2" /> },
    {
      id: "registration",
      name: "Registration",
      icon: <FiFileText className="mr-2" />,
    },
    {
      id: "compliance",
      name: "Compliance",
      icon: <FiShield className="mr-2" />,
    },
    {
      id: "comparison",
      name: "Comparison",
      icon: <FiTrendingUp className="mr-2" />,
    },
    { id: "faq", name: "FAQs", icon: <FiHelpCircle className="mr-2" /> },
  ];

  const allSections = [
    {
      id: "overview-section",
      title: "Overview",
      content: (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4">
            {article.points.points.map((point, index) => (
              <motion.div
                key={index}
                className="flex items-start bg-white p-5 rounded-xl border border-gray-200 hover:border-blue-200 transition-all duration-300 hover:shadow-sm"
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="bg-blue-600 rounded-full p-2 mr-4 mt-1 flex-shrink-0">
                  <FiCheck className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-800 font-medium leading-relaxed">
                  {point}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      ),
    },
    {
      id: "registration-section",
      title: "Registration Process",
      content: (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {article.sections.map((section, sectionIndex) => (
            <div key={section._id} className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <h3 className="font-bold text-gray-800 text-xl mb-4 flex items-center">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                    <FiBookOpen className="w-4 h-4 text-white" />
                  </div>
                  {section.title}
                </h3>
                <p className="text-gray-600 text-base leading-relaxed">
                  {section.description}
                </p>
              </div>
              <div className="space-y-4">
                <h4 className="font-bold text-gray-800 text-lg flex items-center">
                  <FiCheckCircle className="mr-2 text-green-600" />
                  Key Points
                </h4>
                <div className="grid gap-4">
                  {section.keypoints.points.map((point, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start bg-white p-5 rounded-xl border border-gray-200 hover:border-blue-200 hover:shadow-sm transition-all duration-300"
                      whileHover={{ x: 4 }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 mt-0.5 flex-shrink-0">
                        {index + 1}
                      </div>
                      <span className="text-gray-700 leading-relaxed">
                        {point}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      ),
    },
    {
      id: "compliance-section",
      title: "Compliance & Requirements",
      content: (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {article.headings
            .filter(
              (heading) =>
                heading.heading.toLowerCase().includes("compliance") ||
                heading.heading.toLowerCase().includes("post-registration")
            )
            .map((heading, headingIndex) => (
              <div key={heading._id} className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b border-gray-200 flex items-center">
                  <FiShield className="mr-3 text-green-600" />
                  {heading.heading}
                </h3>
                {heading.description.map((item, idx) => (
                  <motion.div
                    key={idx}
                    className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:shadow-sm transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <h4 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <FiAward className="mr-2 text-green-600" />
                      {item.title}
                    </h4>
                    <p className="text-gray-600 text-base leading-relaxed mb-4">
                      {item.description}
                    </p>
                    <div className="grid gap-3">
                      {item.keypoints.points.map((point, pointIdx) => (
                        <motion.div
                          key={pointIdx}
                          className="bg-white p-4 rounded-lg border border-gray-200 hover:border-blue-200 transition-all duration-300"
                          whileHover={{ scale: 1.01 }}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: pointIdx * 0.1 }}
                        >
                          <div className="flex items-start">
                            <FiArrowRight className="text-blue-600 mr-3 mt-1 flex-shrink-0" />
                            <span className="text-gray-700 leading-relaxed">
                              {point}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            ))}
        </motion.div>
      ),
    },
    {
      id: "comparison-section",
      title: "Business Structure Comparison",
      content: (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {article.headings
            .filter((heading) =>
              heading.heading.toLowerCase().includes("comparison")
            )
            .map((heading, headingIndex) => (
              <div key={heading._id} className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b border-gray-200 flex items-center">
                  <FiTrendingUp className="mr-3 text-blue-600" />
                  {heading.heading}
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {heading.description.map((item, idx) => (
                    <motion.div
                      key={idx}
                      className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-sm transition-all duration-300"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ y: -4 }}
                    >
                      <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                          <FiUsers className="w-5 h-5 text-white" />
                        </div>
                        {item.title}
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        {item.description}
                      </p>
                      <div className="space-y-2">
                        {item.keypoints.points.map((point, pointIdx) => (
                          <div
                            key={pointIdx}
                            className="flex items-start text-sm"
                          >
                            <FiCheck className="text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{point}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
        </motion.div>
      ),
    },
    {
      id: "faq-section",
      title: "Frequently Asked Questions",
      content: (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          {article.faq.map((faq, index) => (
            <motion.div
              key={faq._id}
              className="bg-white border border-gray-200 rounded-xl p-6 hover:border-blue-200 hover:shadow-sm transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-start">
                <span className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center text-sm font-bold mr-4 mt-0.5 flex-shrink-0">
                  Q{index + 1}
                </span>
                {faq.question}
              </h3>
              <div className="ml-14 pl-4 border-l-2 border-blue-400 bg-blue-50/50 rounded-r-lg py-3">
                <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      ),
    },
  ];

  return (
    <>
      <Head>
        <title>{article.topic} | Business Registration Guide</title>
        <meta name="description" content={article.points.points.join(" ")} />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {/* Header Section */}
          <motion.header
            className="text-center bg-white p-8 sm:p-12 rounded-xl shadow-sm border border-gray-200 mb-8 relative"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-blue-600"></div>

            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              {article.topic}
            </motion.h1>

            <motion.div
              className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 text-gray-600 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <div className="flex items-center bg-gray-100 px-6 py-3 rounded-full">
                <FiClock className="mr-2 text-gray-600" />
                <span className="font-medium">
                  Updated: {new Date(article.updatedAt).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center bg-gray-100 px-6 py-3 rounded-full">
                <FiBookOpen className="mr-2 text-gray-600" />
                <span className="font-medium">
                  {article.points.points.length} Key Points
                </span>
              </div>
              <div className="flex items-center bg-gray-100 px-6 py-3 rounded-full">
                <FiHelpCircle className="mr-2 text-gray-600" />
                <span className="font-medium">{article.faq.length} FAQs</span>
              </div>
            </motion.div>
          </motion.header>

          {/* Main Content Area */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Content */}
            <div className="lg:w-3/4" ref={contentRef}>
              {/* Tab Navigation */}
              <motion.nav
                className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-2 mb-8 sticky top-4 z-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <div className="flex overflow-x-auto scrollbar-hide gap-1">
                  {tabs.map((tab, index) => (
                    <motion.button
                      key={tab.id}
                      onClick={() => handleTabClick(tab.id)}
                      className={`px-4 py-3 text-sm font-medium rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        activeTab === tab.id
                          ? "bg-blue-600 text-white shadow-md"
                          : "text-gray-700 hover:text-blue-600 hover:bg-gray-100 border border-gray-200"
                      }`}
                      whileHover={{ scale: activeTab === tab.id ? 1.02 : 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {tab.icon}
                      <span className="hidden sm:inline">{tab.name}</span>
                      <span className="sm:hidden">
                        {tab.name.split(" ")[0]}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </motion.nav>

              {/* Content Sections */}
              <div className="space-y-8">
                {allSections.map((section, index) => (
                  <motion.section
                    key={section.id}
                    id={section.id}
                    className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">
                      {section.title}
                    </h2>
                    {section.content}
                  </motion.section>
                ))}
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:w-1/4">
              {/* Mobile TOC Toggle */}
              <motion.button
                className="lg:hidden w-full bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6 flex items-center justify-between font-medium text-gray-700 sticky top-4 z-10"
                onClick={() => setIsMobileTocOpen(!isMobileTocOpen)}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="flex items-center">
                  <FiList className="mr-2 text-blue-600" />
                  Table of Contents
                </span>
                {isMobileTocOpen ? <FiX /> : <FiMenu />}
              </motion.button>

              {/* Desktop TOC */}
              <div className="hidden lg:block sticky top-24">
                <motion.div
                  className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <div className="flex items-center mb-6 pb-4 border-b border-gray-200">
                    <FiList className="text-blue-600 mr-3" />
                    <h3 className="font-bold text-gray-900 text-lg">
                      Table of Contents
                    </h3>
                  </div>
                  <nav className="space-y-2">
                    {allSections.map((section, index) => (
                      <motion.button
                        key={section.id}
                        onClick={() => scrollToSection(section.id)}
                        className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                          activeSection === section.id
                            ? "bg-blue-600 text-white shadow-sm"
                            : "text-gray-700 hover:text-blue-600 hover:bg-gray-50 border border-gray-200"
                        }`}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        {section.title}
                      </motion.button>
                    ))}
                  </nav>
                </motion.div>
              </div>

              {/* Mobile TOC */}
              <AnimatePresence>
                {isMobileTocOpen && (
                  <motion.div
                    className="lg:hidden bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-6"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <nav className="space-y-2">
                      {allSections.map((section, index) => (
                        <motion.button
                          key={section.id}
                          onClick={() => scrollToSection(section.id)}
                          className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                            activeSection === section.id
                              ? "bg-blue-600 text-white shadow-sm"
                              : "text-gray-700 hover:text-blue-600 hover:bg-gray-50 border border-gray-200"
                          }`}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          {section.title}
                        </motion.button>
                      ))}
                    </nav>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Additional Resources Card */}
              <motion.div
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <h3 className="font-bold text-gray-800 text-lg mb-4 flex items-center">
                  <FiHelpCircle className="mr-2 text-blue-600" />
                  Need Help?
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Our experts are ready to assist you with your business
                  registration and compliance needs.
                </p>
                <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-all duration-300">
                  Contact Us
                </button>
              </motion.div>
            </div>
          </div>

          {/* Footer */}
          <motion.footer
            className="text-center bg-white p-6 rounded-xl shadow-sm border border-gray-200 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-8">
              <p className="font-medium text-gray-600 text-sm sm:text-base">
                Article created on{" "}
                <span className="text-gray-800 font-semibold">
                  {new Date(article.createdAt).toLocaleDateString()}
                </span>
              </p>
              <p className="font-medium text-gray-600 text-sm sm:text-base">
                Last updated:{" "}
                <span className="text-gray-800 font-semibold">
                  {new Date(article.updatedAt).toLocaleDateString()}
                </span>
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-gray-500 text-xs">
                © {new Date().getFullYear()} Business Registration Guide. All
                rights reserved.
              </p>
            </div>
          </motion.footer>
        </div>
      </div>
    </>
  );
}