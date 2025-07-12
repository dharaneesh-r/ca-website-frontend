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
          `http://localhost:8080/article/slug/${category}`,
          {
            headers: {
              "Cache-Control": "no-cache",
              Pragma: "no-cache",
            },
            timeout: 10000,
          }
        );

        if (!response.data.data || response.data.data.length === 0) {
          setError("Article not found");
        } else {
          setArticle(response.data.data[0]);
          const expanded = {};
          response.data.data[0]?.headings?.forEach((heading) => {
            expanded[heading._id] = true;
          });
          setExpandedSections(expanded);
        }
      } catch (err) {
        setError(err.message || "Failed to fetch article");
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

          // Update active tab based on current section
          const sectionToTabMap = {
            "overview-section": "overview",
            "process-section": "process",
            "compliance-section": "compliance",
            "tax-section": "tax",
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
    // Small delay to ensure DOM is ready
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
    // Add a small delay to ensure DOM is ready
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

  // Handle tab click - scroll to corresponding section
  const handleTabClick = (tabId) => {
    setActiveTab(tabId);

    // Map tabs to their corresponding section IDs
    const tabSectionMap = {
      overview: "overview-section",
      process: "process-section",
      compliance: "compliance-section",
      tax: "tax-section",
      faq: "faq-section",
    };

    const sectionId = tabSectionMap[tabId];
    if (sectionId) {
      scrollToSection(sectionId);
    }
  };

  if (!category || loading || error || !article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <motion.div
          className="bg-white p-8 rounded-3xl shadow-2xl max-w-md w-full text-center border border-gray-200"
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
              {error}
            </motion.div>
          ) : loading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="h-12 w-12 mx-auto border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-700 font-medium">Loading article...</p>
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

  // Define tabs with matching section names
  const tabs = [
    { id: "overview", name: "Overview", icon: <FiInfo className="mr-2" /> },
    {
      id: "process",
      name: "Registration",
      icon: <FiFileText className="mr-2" />,
    },
    {
      id: "compliance",
      name: "Compliance",
      icon: <FiFileText className="mr-2" />,
    },
    {
      id: "tax",
      name: "Tax Benefits",
      icon: <FiDollarSign className="mr-2" />,
    },
    { id: "faq", name: "FAQs", icon: <FiHelpCircle className="mr-2" /> },
  ];

  // Create all sections that will always be displayed
  const allSections = [
    {
      id: "overview-section",
      title: "Overview",
      tabName: "Overview",
      content: (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid sm:grid-cols-1 md:grid-cols-2 gap-4"
        >
          {article.points.points.map((point, index) => (
            <motion.div
              key={index}
              className="flex items-start bg-gradient-to-r from-blue-50 to-blue-50/30 p-4 rounded-xl border border-blue-200 hover:border-blue-300 transition-all duration-300"
              whileHover={{ scale: 1.02, y: -2 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="bg-blue-100 rounded-full p-1.5 mr-3 mt-1 flex-shrink-0">
                <FiCheck className="w-4 h-4 text-blue-600" />
              </div>
              <span className="text-gray-800 font-medium leading-relaxed">
                {point}
              </span>
            </motion.div>
          ))}
        </motion.div>
      ),
    },
    {
      id: "process-section",
      title: "Registration",
      tabName: "Registration",
      content: (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {article.sections.map((section, sectionIndex) => (
            <div key={section._id} className="space-y-6">
              <div className="text-gray-600 text-base leading-relaxed font-medium bg-gradient-to-r from-gray-50 to-white p-5 rounded-xl border-l-4 border-blue-500 shadow-sm">
                <h3 className="font-bold text-gray-800 text-lg mb-3">
                  {section.title}
                </h3>
                {section.description}
              </div>
              <div className="space-y-4">
                <h4 className="font-bold text-gray-800 text-lg flex items-center">
                  <FiBookOpen className="mr-2 text-blue-600" />
                  Key Details
                </h4>
                <div className="grid gap-4">
                  {section.keypoints.points.map((point, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start bg-white p-4 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-300"
                      whileHover={{ x: 4 }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="bg-blue-600 text-white rounded-full w-7 h-7 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">
                        {index + 1}
                      </div>
                      <span className="text-gray-700 font-medium leading-relaxed">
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
      title: "Compliance",
      tabName: "Compliance",
      content: (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {article.sections.map((section, sectionIndex) => (
            <div key={section._id} className="space-y-6">
              <div className="text-gray-600 text-base leading-relaxed font-medium bg-gradient-to-r from-gray-50 to-white p-5 rounded-xl border-l-4 border-green-500 shadow-sm">
                <h3 className="font-bold text-gray-800 text-lg mb-3">
                  {section.title}
                </h3>
                {section.description}
              </div>
              <div className="space-y-4">
                <h4 className="font-bold text-gray-800 text-lg flex items-center">
                  <FiBookOpen className="mr-2 text-green-600" />
                  Compliance Requirements
                </h4>
                <div className="grid gap-4">
                  {section.keypoints.points.map((point, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start bg-white p-4 rounded-xl border border-gray-200 hover:border-green-300 hover:shadow-md transition-all duration-300"
                      whileHover={{ x: 4 }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="bg-green-600 text-white rounded-full w-7 h-7 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">
                        {index + 1}
                      </div>
                      <span className="text-gray-700 font-medium leading-relaxed">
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
      id: "tax-section",
      title: "Tax Benefits",
      tabName: "Tax Benefits",
      content: (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          {article.headings.map((heading, headingIndex) => (
            <div key={heading._id} className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                {heading.heading}
              </h3>
              {heading.description.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="bg-gradient-to-r from-gray-50 to-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <h4 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 text-base leading-relaxed mb-4 font-medium">
                    {item.description}
                  </p>
                  <div className="grid gap-4">
                    {item.keypoints.points.map((point, pointIdx) => (
                      <motion.div
                        key={pointIdx}
                        className="bg-white p-4 rounded-xl border border-gray-200 hover:border-orange-300 hover:shadow-md transition-all duration-300"
                        whileHover={{ scale: 1.01 }}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: pointIdx * 0.1 }}
                      >
                        <div className="flex items-start">
                          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3 mt-0.5 flex-shrink-0">
                            {pointIdx + 1}
                          </div>
                          <span className="text-gray-700 font-medium leading-relaxed">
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
      id: "faq-section",
      title: "FAQs",
      tabName: "FAQs",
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
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-blue-300 hover:shadow-xl transition-all duration-300"
              whileHover={{
                boxShadow: "0 20px 40px -12px rgba(59, 130, 246, 0.15)",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-start">
                <span className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3 mt-0.5 flex-shrink-0">
                  Q
                </span>
                {faq.question}
              </h3>
              <div className="ml-11 pl-4 border-l-4 border-blue-400 bg-gradient-to-r from-blue-50/50 to-transparent rounded-r-xl py-3">
                <p className="text-gray-700 font-medium leading-relaxed">
                  {faq.answer}
                </p>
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
        <title>{article.topic} | Company Registration Guide</title>
        <meta name="description" content={article.points.points.join(" ")} />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {/* Header Section */}
          <motion.header
            className="text-center bg-white p-6 sm:p-10 rounded-3xl shadow-xl border border-gray-200 mb-6 sm:mb-8 relative overflow-hidden"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700"></div>
            <motion.h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              {article.topic}
            </motion.h1>
            <motion.div
              className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-6 text-gray-600 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <div className="flex items-center bg-gray-100 px-4 py-2 rounded-full">
                <FiClock className="mr-2 text-blue-600" />
                <span className="font-medium">
                  Updated: {new Date(article.updatedAt).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center bg-gray-100 px-4 py-2 rounded-full">
                <FiBookOpen className="mr-2 text-blue-600" />
                <span className="font-medium">
                  {article.points.points.length} Key Points
                </span>
              </div>
            </motion.div>
          </motion.header>

          {/* Main Content Area */}
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* Left Content */}
            <div className="lg:w-3/4" ref={contentRef}>
              {/* Tab Navigation */}
              <motion.nav
                className="w-full bg-white rounded-2xl shadow-lg border border-gray-200 p-2 mb-6 sm:mb-8 sticky top-4 z-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <div className="flex overflow-x-auto scrollbar-hide gap-2 pb-2">
                  {tabs.map((tab, index) => (
                    <motion.button
                      key={tab.id}
                      onClick={() => handleTabClick(tab.id)}
                      className={`px-4 sm:px-6 py-3 text-sm font-bold rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        activeTab === tab.id
                          ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg scale-105"
                          : "text-gray-700 hover:text-blue-600 hover:bg-blue-50 border border-gray-200 hover:border-blue-300"
                      }`}
                      whileHover={{ scale: activeTab === tab.id ? 1.05 : 1.02 }}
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

              {/* Content Sections - Show All Sections */}
              <div className="space-y-6 sm:space-y-8">
                {allSections.map((section, index) => (
                  <motion.section
                    key={section.id}
                    id={section.id}
                    className="bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 pb-3 border-b border-gray-200">
                      {section.title}
                    </h2>
                    {section.content}
                  </motion.section>
                ))}
              </div>
            </div>

            {/* Right Sidebar - Table of Contents */}
            <div className="lg:w-1/4">
              {/* Mobile TOC Toggle */}
              <motion.button
                className="lg:hidden w-full bg-white p-4 rounded-2xl shadow-lg border border-gray-200 mb-4 flex items-center justify-between font-medium text-gray-700 sticky top-4 z-10"
                onClick={() => setIsMobileTocOpen(!isMobileTocOpen)}
                whileHover={{ scale: 1.02 }}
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
                  className="bg-white p-6 rounded-3xl shadow-lg border border-gray-200"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <div className="flex items-center mb-6 pb-3 border-b border-gray-200">
                    <FiList className="text-blue-600 mr-2" />
                    <h3 className="font-bold text-gray-900 text-lg">
                      Table of Contents
                    </h3>
                  </div>
                  <nav className="space-y-2">
                    {allSections.map((section, index) => (
                      <motion.button
                        key={section.id}
                        onClick={() => scrollToSection(section.id)}
                        className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                          activeSection === section.id
                            ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md"
                            : "text-gray-700 hover:text-blue-600 hover:bg-blue-50 border border-gray-200 hover:border-blue-300"
                        }`}
                        whileHover={{ scale: 1.02, x: 4 }}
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
                    className="lg:hidden bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mb-4"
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
                          className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                            activeSection === section.id
                              ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md"
                              : "text-gray-700 hover:text-blue-600 hover:bg-blue-50 border border-gray-200"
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
            </div>
          </div>

          {/* Footer */}
          <motion.footer
            className="text-center text-gray-600 bg-white p-4 sm:p-6 rounded-2xl shadow-lg border border-gray-200 mt-6 sm:mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <p className="font-medium text-sm sm:text-base">
              Article created on{" "}
              <span className="text-blue-600 font-bold">
                {new Date(article.createdAt).toLocaleDateString()}
              </span>
              {" | "}
              Last updated:{" "}
              <span className="text-blue-600 font-bold">
                {new Date(article.updatedAt).toLocaleDateString()}
              </span>
            </p>
          </motion.footer>
        </div>
      </div>
    </>
  );
}
