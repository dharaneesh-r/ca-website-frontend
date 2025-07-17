"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  X,
  Save,
  Eye,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
  ArrowRight,
  List,
  Type,
  HelpCircle,
  Hash,
  Bookmark,
  CheckCircle,
  Sparkles,
} from "lucide-react";

const ArticleCRUD = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [viewingArticle, setViewingArticle] = useState(null);
  const [expandedSections, setExpandedSections] = useState({});
  const [activeTab, setActiveTab] = useState("all");
  const [selectedArticles, setSelectedArticles] = useState([]);

  // Form state
  const [formData, setFormData] = useState({
    topic: "",
    points: { points: [] },
    sections: [],
    headings: [],
    faq: [],
    tags: [],
  });

  const API_BASE = "https://ca-website-backend.vercel.app/article";
  // Fetch articles
  const fetchArticles = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_BASE);
      setArticles(response.data.data);
      console.log(response.data.data);
    } catch (error) {
      console.error("Error fetching articles:", error);
    } finally {
      setLoading(false);
    }
  };

  // Create article
  const createArticle = async (articleData) => {
    try {
      const response = await axios.post(API_BASE, articleData);
      setArticles([response.data.data, ...articles]);
      resetForm();
    } catch (error) {
      console.error("Error creating article:", error);
    }
  };

  // Update article
  const updateArticle = async (id, articleData) => {
    try {
      const response = await axios.put(`${API_BASE}/${id}`, articleData);
      setArticles(
        articles.map((article) =>
          article._id === id ? response.data.data : article
        )
      );
      resetForm();
    } catch (error) {
      console.error("Error updating article:", error);
    }
  };

  // Delete article
  const deleteArticle = async (id) => {
    if (window.confirm("Are you sure you want to delete this article?")) {
      try {
        await axios.delete(`${API_BASE}/${id}`);
        setArticles(articles.filter((article) => article._id !== id));
        setSelectedArticles(
          selectedArticles.filter((articleId) => articleId !== id)
        );
      } catch (error) {
        console.error("Error deleting article:", error);
      }
    }
  };

  // Bulk delete
  const bulkDelete = async () => {
    if (
      window.confirm(
        `Are you sure you want to delete ${selectedArticles.length} articles?`
      )
    ) {
      try {
        await Promise.all(
          selectedArticles.map((id) => axios.delete(`${API_BASE}/${id}`))
        );
        setArticles(
          articles.filter((article) => !selectedArticles.includes(article._id))
        );
        setSelectedArticles([]);
      } catch (error) {
        console.error("Error deleting articles:", error);
      }
    }
  };

  // Form handlers
  const resetForm = () => {
    setFormData({
      topic: "",
      points: { points: [] },
      sections: [],
      headings: [],
      faq: [],
      tags: [],
    });
    setEditingArticle(null);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingArticle) {
      updateArticle(editingArticle._id, formData);
    } else {
      createArticle(formData);
    }
  };

  const editArticle = (article) => {
    setFormData(article);
    setEditingArticle(article);
    setShowForm(true);
  };

  const addArrayItem = (field, item) => {
    setFormData((prev) => ({
      ...prev,
      [field]: [...prev[field], item],
    }));
  };

  const removeArrayItem = (field, index) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const updateArrayItem = (field, index, item) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].map((existing, i) =>
        i === index ? item : existing
      ),
    }));
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const toggleSelectArticle = (id) => {
    setSelectedArticles((prev) =>
      prev.includes(id)
        ? prev.filter((articleId) => articleId !== id)
        : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedArticles.length === filteredArticles.length) {
      setSelectedArticles([]);
    } else {
      setSelectedArticles(filteredArticles.map((article) => article._id));
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const filteredArticles = articles
    .filter(
      (article) =>
        article.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (article.tags &&
          article.tags.some((tag) =>
            tag.toLowerCase().includes(searchTerm.toLowerCase())
          ))
    )
    .filter((article) => {
      if (activeTab === "all") return true;
      if (activeTab === "tagged")
        return article.tags && article.tags.length > 0;
      if (activeTab === "untagged")
        return !article.tags || article.tags.length === 0;
      return true;
    });

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const slideIn = {
    initial: { x: 300, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: 300, opacity: 0 },
  };

  const cardHover = {
    hover: {
      y: -5,
      boxShadow:
        "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-100"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
                AuditPro
              </h1>
              <p className="text-gray-500 mt-1">
                Manage your knowledge base articles
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setShowForm(true)}
                className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
              >
                <Plus size={20} />
                New Article
              </motion.button>
              {selectedArticles.length > 0 && (
                <motion.button
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={bulkDelete}
                  className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
                >
                  <Trash2 size={20} />
                  Delete ({selectedArticles.length})
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative md:col-span-2">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search articles by title or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-xl">
              <button
                onClick={() => setActiveTab("all")}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === "all"
                    ? "bg-white shadow text-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setActiveTab("tagged")}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === "tagged"
                    ? "bg-white shadow text-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Tagged
              </button>
              <button
                onClick={() => setActiveTab("untagged")}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === "untagged"
                    ? "bg-white shadow text-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Untagged
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          <motion.div
            whileHover={{ y: -3 }}
            className="bg-white p-5 rounded-2xl shadow-md border border-gray-100"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Articles</p>
                <h3 className="text-2xl font-bold text-gray-800 mt-1">
                  {articles.length}
                </h3>
              </div>
              <div className="p-3 rounded-full bg-blue-50 text-blue-600">
                <Bookmark size={20} />
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -3 }}
            className="bg-white p-5 rounded-2xl shadow-md border border-gray-100"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">With Sections</p>
                <h3 className="text-2xl font-bold text-gray-800 mt-1">
                  {articles.filter((a) => a.sections?.length > 0).length}
                </h3>
              </div>
              <div className="p-3 rounded-full bg-green-50 text-green-600">
                <List size={20} />
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -3 }}
            className="bg-white p-5 rounded-2xl shadow-md border border-gray-100"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">With Headings</p>
                <h3 className="text-2xl font-bold text-gray-800 mt-1">
                  {articles.filter((a) => a.headings?.length > 0).length}
                </h3>
              </div>
              <div className="p-3 rounded-full bg-indigo-50 text-indigo-600">
                <Type size={20} />
              </div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -3 }}
            className="bg-white p-5 rounded-2xl shadow-md border border-gray-100"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">With FAQs</p>
                <h3 className="text-2xl font-bold text-gray-800 mt-1">
                  {articles.filter((a) => a.faq?.length > 0).length}
                </h3>
              </div>
              <div className="p-3 rounded-full bg-amber-50 text-amber-600">
                <HelpCircle size={20} />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <AnimatePresence>
              {filteredArticles.map((article, index) => (
                <motion.div
                  key={article._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.05 }}
                  variants={cardHover}
                  whileHover="hover"
                  className={`bg-white rounded-2xl shadow-lg overflow-hidden group relative ${
                    selectedArticles.includes(article._id)
                      ? "ring-2 ring-blue-500"
                      : ""
                  }`}
                >
                  <div
                    className="absolute top-4 right-4 z-10 cursor-pointer"
                    onClick={() => toggleSelectArticle(article._id)}
                  >
                    <motion.div
                      animate={{
                        scale: selectedArticles.includes(article._id) ? 1 : 0.8,
                        opacity: selectedArticles.includes(article._id)
                          ? 1
                          : 0.7,
                      }}
                      whileHover={{ scale: 1.1 }}
                      className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        selectedArticles.includes(article._id)
                          ? "bg-blue-500 text-white"
                          : "bg-white border border-gray-300"
                      }`}
                    >
                      {selectedArticles.includes(article._id) && (
                        <CheckCircle size={16} />
                      )}
                    </motion.div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-xl font-bold text-gray-800 line-clamp-2 pr-4">
                        {article.topic}
                      </h3>
                      {article.tags?.length > 0 && (
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full whitespace-nowrap">
                          {article.tags[0]}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {article.sections?.length > 0 && (
                        <span className="px-2 py-1 bg-green-50 text-green-600 rounded-full text-xs flex items-center gap-1">
                          <List size={12} /> {article.sections.length} sections
                        </span>
                      )}
                      {article.headings?.length > 0 && (
                        <span className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs flex items-center gap-1">
                          <Type size={12} /> {article.headings.length} headings
                        </span>
                      )}
                      {article.faq?.length > 0 && (
                        <span className="px-2 py-1 bg-amber-50 text-amber-600 rounded-full text-xs flex items-center gap-1">
                          <HelpCircle size={12} /> {article.faq.length} FAQs
                        </span>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setViewingArticle(article)}
                        className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors text-sm"
                      >
                        <Eye size={14} />
                        Preview
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => editArticle(article)}
                        className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-2 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors text-sm"
                      >
                        <Edit2 size={14} />
                        Edit
                      </motion.button>
                    </div>
                  </div>

                  <div className="border-t border-gray-100 px-6 py-3 bg-gray-50 flex justify-between items-center">
                    <span className="text-xs text-gray-500">
                      Last updated:{" "}
                      {new Date(
                        article.updatedAt || article.createdAt
                      ).toLocaleDateString()}
                    </span>
                    <button
                      onClick={() => deleteArticle(article._id)}
                      className="text-gray-400 hover:text-red-500 transition-colors p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-white rounded-2xl shadow-lg border border-gray-100"
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0],
              }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="text-gray-300 text-7xl mb-6 inline-block"
            >
              <Sparkles size={80} />
            </motion.div>
            <h3 className="text-2xl font-semibold text-gray-600 mb-3">
              {searchTerm
                ? "No matching articles found"
                : "Your knowledge base is empty"}
            </h3>
            <p className="text-gray-500 max-w-md mx-auto mb-6">
              {searchTerm
                ? "Try adjusting your search query or create a new article"
                : "Start by creating your first article to build your knowledge base"}
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 mx-auto shadow-lg hover:shadow-xl transition-all"
            >
              <Plus size={20} />
              Create First Article
            </motion.button>
          </motion.div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-16">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"
            ></motion.div>
          </div>
        )}

        {/* Form Modal */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            >
              <motion.div
                variants={slideIn}
                initial="initial"
                animate="animate"
                exit="exit"
                className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
              >
                <div className="sticky top-0 bg-white p-6 border-b border-gray-200 rounded-t-2xl z-10">
                  <div className="flex justify-between items-center">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800">
                        {editingArticle ? "Edit Article" : "Create New Article"}
                      </h2>
                      <p className="text-gray-500 text-sm mt-1">
                        {editingArticle
                          ? "Update your article content"
                          : "Fill in the details for your new article"}
                      </p>
                    </div>
                    <button
                      onClick={resetForm}
                      className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                    >
                      <X size={24} />
                    </button>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                  {/* Topic */}
                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <label className="block text-sm font-medium text-blue-800 mb-2 flex items-center gap-2">
                      <Hash size={16} />
                      Article Topic
                    </label>
                    <input
                      type="text"
                      value={formData.topic}
                      onChange={(e) =>
                        setFormData({ ...formData, topic: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-blue-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter the main topic of your article"
                      required
                    />
                  </div>

                  {/* Tags */}
                  <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                    <label className="block text-sm font-medium text-purple-800 mb-2 flex items-center gap-2">
                      <Bookmark size={16} />
                      Tags
                    </label>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {formData.tags?.map((tag, index) => (
                        <motion.div
                          key={index}
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="bg-white px-3 py-1 rounded-full text-sm flex items-center gap-1 shadow-sm border border-purple-100"
                        >
                          {tag}
                          <button
                            type="button"
                            onClick={() => removeArrayItem("tags", index)}
                            className="text-purple-400 hover:text-purple-700 ml-1"
                          >
                            <X size={14} />
                          </button>
                        </motion.div>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && e.target.value.trim()) {
                            e.preventDefault();
                            addArrayItem("tags", e.target.value.trim());
                            e.target.value = "";
                          }
                        }}
                        className="flex-1 px-4 py-2 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Add tag and press Enter"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          const input = e.target.previousElementSibling;
                          if (input.value.trim()) {
                            addArrayItem("tags", input.value.trim());
                            input.value = "";
                          }
                        }}
                        className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  {/* Key Points */}
                  <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                    <div className="flex items-center justify-between mb-3">
                      <label className="block text-sm font-medium text-green-800 flex items-center gap-2">
                        <List size={16} />
                        Key Points
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          const newPoints = [...formData.points.points, ""];
                          setFormData({
                            ...formData,
                            points: { points: newPoints },
                          });
                        }}
                        className="text-green-600 hover:text-green-800 text-sm font-medium flex items-center gap-1"
                      >
                        <Plus size={16} /> Add Point
                      </button>
                    </div>
                    <div className="space-y-3">
                      {formData.points.points.map((point, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex gap-2 items-start"
                        >
                          <span className="text-green-500 mt-2.5">
                            <CheckCircle size={16} />
                          </span>
                          <input
                            type="text"
                            value={point}
                            onChange={(e) => {
                              const newPoints = [...formData.points.points];
                              newPoints[index] = e.target.value;
                              setFormData({
                                ...formData,
                                points: { points: newPoints },
                              });
                            }}
                            className="flex-1 px-4 py-2 border border-green-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder="Enter key point"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const newPoints = formData.points.points.filter(
                                (_, i) => i !== index
                              );
                              setFormData({
                                ...formData,
                                points: { points: newPoints },
                              });
                            }}
                            className="text-red-400 hover:text-red-600 p-2 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Sections */}
                  <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                    <div className="flex items-center justify-between mb-3">
                      <button
                        type="button"
                        onClick={() => toggleSection("sections")}
                        className="flex items-center gap-2 text-sm font-medium text-amber-800"
                      >
                        <List size={16} />
                        Sections ({formData.sections.length})
                        {expandedSections.sections ? (
                          <ChevronUp size={16} />
                        ) : (
                          <ChevronDown size={16} />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          addArrayItem("sections", {
                            title: "",
                            description: "",
                            keypoints: { points: [] },
                          })
                        }
                        className="text-amber-600 hover:text-amber-800 text-sm font-medium flex items-center gap-1"
                      >
                        <Plus size={16} /> Add Section
                      </button>
                    </div>
                    {expandedSections.sections && (
                      <div className="space-y-4 pl-4 border-l-2 border-amber-200 mt-4">
                        {formData.sections.map((section, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-4 rounded-lg shadow-sm border border-amber-100"
                          >
                            <div className="flex justify-between items-start mb-3">
                              <h4 className="font-medium text-gray-800 flex items-center gap-2">
                                <span className="bg-amber-100 text-amber-800 w-6 h-6 rounded-full flex items-center justify-center text-sm">
                                  {index + 1}
                                </span>
                                Section {index + 1}
                              </h4>
                              <button
                                type="button"
                                onClick={() =>
                                  removeArrayItem("sections", index)
                                }
                                className="text-red-400 hover:text-red-600 transition-colors"
                              >
                                <X size={18} />
                              </button>
                            </div>
                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm text-gray-600 mb-1">
                                  Title
                                </label>
                                <input
                                  type="text"
                                  value={section.title}
                                  onChange={(e) =>
                                    updateArrayItem("sections", index, {
                                      ...section,
                                      title: e.target.value,
                                    })
                                  }
                                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                                  placeholder="Section title"
                                />
                              </div>

                              <div>
                                <label className="block text-sm text-gray-600 mb-1">
                                  Description
                                </label>
                                <textarea
                                  value={section.description}
                                  onChange={(e) =>
                                    updateArrayItem("sections", index, {
                                      ...section,
                                      description: e.target.value,
                                    })
                                  }
                                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                                  rows={3}
                                  placeholder="Section description"
                                />
                              </div>

                              {/* Section Key Points */}
                              <div className="bg-amber-50 p-3 rounded-lg border border-amber-100">
                                <div className="flex items-center justify-between mb-2">
                                  <label className="text-sm font-medium text-amber-800 flex items-center gap-1">
                                    <CheckCircle size={14} />
                                    Key Points
                                  </label>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const updatedSection = {
                                        ...section,
                                        keypoints: {
                                          points: [
                                            ...(section.keypoints?.points ||
                                              []),
                                            "",
                                          ],
                                        },
                                      };
                                      updateArrayItem(
                                        "sections",
                                        index,
                                        updatedSection
                                      );
                                    }}
                                    className="text-amber-600 hover:text-amber-800 text-xs flex items-center gap-1"
                                  >
                                    <Plus size={12} /> Add Point
                                  </button>
                                </div>
                                <div className="space-y-2">
                                  {(section.keypoints?.points || []).map(
                                    (point, pointIndex) => (
                                      <motion.div
                                        key={pointIndex}
                                        initial={{ opacity: 0, x: 10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="flex gap-2 items-center"
                                      >
                                        <span className="text-amber-500">
                                          •
                                        </span>
                                        <input
                                          type="text"
                                          value={point}
                                          onChange={(e) => {
                                            const newPoints = [
                                              ...(section.keypoints?.points ||
                                                []),
                                            ];
                                            newPoints[pointIndex] =
                                              e.target.value;
                                            const updatedSection = {
                                              ...section,
                                              keypoints: { points: newPoints },
                                            };
                                            updateArrayItem(
                                              "sections",
                                              index,
                                              updatedSection
                                            );
                                          }}
                                          className="flex-1 px-3 py-1 border border-amber-200 bg-white rounded text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                                          placeholder="Key point"
                                        />
                                        <button
                                          type="button"
                                          onClick={() => {
                                            const newPoints = (
                                              section.keypoints?.points || []
                                            ).filter(
                                              (_, i) => i !== pointIndex
                                            );
                                            const updatedSection = {
                                              ...section,
                                              keypoints: { points: newPoints },
                                            };
                                            updateArrayItem(
                                              "sections",
                                              index,
                                              updatedSection
                                            );
                                          }}
                                          className="text-red-400 hover:text-red-600 p-1"
                                        >
                                          <X size={14} />
                                        </button>
                                      </motion.div>
                                    )
                                  )}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Headings */}
                  <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                    <div className="flex items-center justify-between mb-3">
                      <button
                        type="button"
                        onClick={() => toggleSection("headings")}
                        className="flex items-center gap-2 text-sm font-medium text-indigo-800"
                      >
                        <Type size={16} />
                        Headings ({formData.headings.length})
                        {expandedSections.headings ? (
                          <ChevronUp size={16} />
                        ) : (
                          <ChevronDown size={16} />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          addArrayItem("headings", {
                            heading: "",
                            description: [
                              {
                                title: "",
                                description: "",
                                keypoints: { points: [] },
                              },
                            ],
                          })
                        }
                        className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center gap-1"
                      >
                        <Plus size={16} /> Add Heading
                      </button>
                    </div>
                    {expandedSections.headings && (
                      <div className="space-y-4 pl-4 border-l-2 border-indigo-200 mt-4">
                        {formData.headings.map((headingItem, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-4 rounded-lg shadow-sm border border-indigo-100"
                          >
                            <div className="flex justify-between items-start mb-3">
                              <h4 className="font-medium text-gray-800 flex items-center gap-2">
                                <span className="bg-indigo-100 text-indigo-800 w-6 h-6 rounded-full flex items-center justify-center text-sm">
                                  {index + 1}
                                </span>
                                Heading {index + 1}
                              </h4>
                              <button
                                type="button"
                                onClick={() =>
                                  removeArrayItem("headings", index)
                                }
                                className="text-red-400 hover:text-red-600 transition-colors"
                              >
                                <X size={18} />
                              </button>
                            </div>
                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm text-gray-600 mb-1">
                                  Heading Title
                                </label>
                                <input
                                  type="text"
                                  value={headingItem.heading}
                                  onChange={(e) =>
                                    updateArrayItem("headings", index, {
                                      ...headingItem,
                                      heading: e.target.value,
                                    })
                                  }
                                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                  placeholder="Heading title"
                                />
                              </div>

                              {/* Heading Content */}
                              <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                  <label className="block text-sm text-gray-600 mb-1">
                                    Content Items
                                  </label>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const updatedHeading = {
                                        ...headingItem,
                                        description: [
                                          ...headingItem.description,
                                          {
                                            title: "",
                                            description: "",
                                            keypoints: { points: [] },
                                          },
                                        ],
                                      };
                                      updateArrayItem(
                                        "headings",
                                        index,
                                        updatedHeading
                                      );
                                    }}
                                    className="text-indigo-600 hover:text-indigo-800 text-xs flex items-center gap-1"
                                  >
                                    <Plus size={12} /> Add Content Item
                                  </button>
                                </div>

                                {headingItem.description.map(
                                  (content, contentIndex) => (
                                    <motion.div
                                      key={contentIndex}
                                      initial={{ opacity: 0, y: 10 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="bg-indigo-50 p-3 rounded-lg border border-indigo-100"
                                    >
                                      <div className="flex justify-between items-start mb-2">
                                        <h5 className="text-sm font-medium text-indigo-800">
                                          Content Item {contentIndex + 1}
                                        </h5>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            const updatedHeading = {
                                              ...headingItem,
                                              description:
                                                headingItem.description.filter(
                                                  (_, i) => i !== contentIndex
                                                ),
                                            };
                                            updateArrayItem(
                                              "headings",
                                              index,
                                              updatedHeading
                                            );
                                          }}
                                          className="text-red-400 hover:text-red-600 transition-colors"
                                        >
                                          <X size={14} />
                                        </button>
                                      </div>

                                      <div className="space-y-3">
                                        <div>
                                          <label className="block text-xs text-gray-600 mb-1">
                                            Title
                                          </label>
                                          <input
                                            type="text"
                                            value={content.title}
                                            onChange={(e) => {
                                              const updatedContent = {
                                                ...content,
                                                title: e.target.value,
                                              };
                                              const updatedDescription = [
                                                ...headingItem.description,
                                              ];
                                              updatedDescription[contentIndex] =
                                                updatedContent;
                                              updateArrayItem(
                                                "headings",
                                                index,
                                                {
                                                  ...headingItem,
                                                  description:
                                                    updatedDescription,
                                                }
                                              );
                                            }}
                                            className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                            placeholder="Content title"
                                          />
                                        </div>

                                        <div>
                                          <label className="block text-xs text-gray-600 mb-1">
                                            Description
                                          </label>
                                          <textarea
                                            value={content.description}
                                            onChange={(e) => {
                                              const updatedContent = {
                                                ...content,
                                                description: e.target.value,
                                              };
                                              const updatedDescription = [
                                                ...headingItem.description,
                                              ];
                                              updatedDescription[contentIndex] =
                                                updatedContent;
                                              updateArrayItem(
                                                "headings",
                                                index,
                                                {
                                                  ...headingItem,
                                                  description:
                                                    updatedDescription,
                                                }
                                              );
                                            }}
                                            className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                            rows={2}
                                            placeholder="Content description"
                                          />
                                        </div>

                                        {/* Content Key Points */}
                                        <div className="bg-indigo-100 p-2 rounded border border-indigo-200">
                                          <div className="flex items-center justify-between mb-1">
                                            <label className="text-xs font-medium text-indigo-800 flex items-center gap-1">
                                              <CheckCircle size={12} />
                                              Key Points
                                            </label>
                                            <button
                                              type="button"
                                              onClick={() => {
                                                const updatedContent = {
                                                  ...content,
                                                  keypoints: {
                                                    points: [
                                                      ...(content.keypoints
                                                        ?.points || []),
                                                      "",
                                                    ],
                                                  },
                                                };
                                                const updatedDescription = [
                                                  ...headingItem.description,
                                                ];
                                                updatedDescription[
                                                  contentIndex
                                                ] = updatedContent;
                                                updateArrayItem(
                                                  "headings",
                                                  index,
                                                  {
                                                    ...headingItem,
                                                    description:
                                                      updatedDescription,
                                                  }
                                                );
                                              }}
                                              className="text-indigo-600 hover:text-indigo-800 text-xs flex items-center gap-1"
                                            >
                                              <Plus size={10} /> Add Point
                                            </button>
                                          </div>
                                          <div className="space-y-1">
                                            {(
                                              content.keypoints?.points || []
                                            ).map((point, pointIndex) => (
                                              <motion.div
                                                key={pointIndex}
                                                initial={{ opacity: 0, x: 5 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                className="flex gap-1 items-center"
                                              >
                                                <span className="text-indigo-500 text-xs">
                                                  •
                                                </span>
                                                <input
                                                  type="text"
                                                  value={point}
                                                  onChange={(e) => {
                                                    const newPoints = [
                                                      ...(content.keypoints
                                                        ?.points || []),
                                                    ];
                                                    newPoints[pointIndex] =
                                                      e.target.value;
                                                    const updatedContent = {
                                                      ...content,
                                                      keypoints: {
                                                        points: newPoints,
                                                      },
                                                    };
                                                    const updatedDescription = [
                                                      ...headingItem.description,
                                                    ];
                                                    updatedDescription[
                                                      contentIndex
                                                    ] = updatedContent;
                                                    updateArrayItem(
                                                      "headings",
                                                      index,
                                                      {
                                                        ...headingItem,
                                                        description:
                                                          updatedDescription,
                                                      }
                                                    );
                                                  }}
                                                  className="flex-1 px-2 py-1 border border-indigo-200 bg-white rounded text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                                  placeholder="Key point"
                                                />
                                                <button
                                                  type="button"
                                                  onClick={() => {
                                                    const newPoints = (
                                                      content.keypoints
                                                        ?.points || []
                                                    ).filter(
                                                      (_, i) => i !== pointIndex
                                                    );
                                                    const updatedContent = {
                                                      ...content,
                                                      keypoints: {
                                                        points: newPoints,
                                                      },
                                                    };
                                                    const updatedDescription = [
                                                      ...headingItem.description,
                                                    ];
                                                    updatedDescription[
                                                      contentIndex
                                                    ] = updatedContent;
                                                    updateArrayItem(
                                                      "headings",
                                                      index,
                                                      {
                                                        ...headingItem,
                                                        description:
                                                          updatedDescription,
                                                      }
                                                    );
                                                  }}
                                                  className="text-red-400 hover:text-red-600 p-0.5"
                                                >
                                                  <X size={12} />
                                                </button>
                                              </motion.div>
                                            ))}
                                          </div>
                                        </div>
                                      </div>
                                    </motion.div>
                                  )
                                )}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* FAQ */}
                  <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                    <div className="flex items-center justify-between mb-3">
                      <button
                        type="button"
                        onClick={() => toggleSection("faq")}
                        className="flex items-center gap-2 text-sm font-medium text-emerald-800"
                      >
                        <HelpCircle size={16} />
                        FAQs ({formData.faq.length})
                        {expandedSections.faq ? (
                          <ChevronUp size={16} />
                        ) : (
                          <ChevronDown size={16} />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          addArrayItem("faq", {
                            question: "",
                            answer: "",
                          })
                        }
                        className="text-emerald-600 hover:text-emerald-800 text-sm font-medium flex items-center gap-1"
                      >
                        <Plus size={16} /> Add FAQ
                      </button>
                    </div>
                    {expandedSections.faq && (
                      <div className="space-y-4 pl-4 border-l-2 border-emerald-200 mt-4">
                        {formData.faq.map((faq, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-4 rounded-lg shadow-sm border border-emerald-100"
                          >
                            <div className="flex justify-between items-start mb-3">
                              <h4 className="font-medium text-gray-800">
                                FAQ {index + 1}
                              </h4>
                              <button
                                type="button"
                                onClick={() => removeArrayItem("faq", index)}
                                className="text-red-400 hover:text-red-600 transition-colors"
                              >
                                <X size={18} />
                              </button>
                            </div>
                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm text-gray-600 mb-1">
                                  Question
                                </label>
                                <input
                                  type="text"
                                  value={faq.question}
                                  onChange={(e) =>
                                    updateArrayItem("faq", index, {
                                      ...faq,
                                      question: e.target.value,
                                    })
                                  }
                                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                  placeholder="Enter question"
                                />
                              </div>
                              <div>
                                <label className="block text-sm text-gray-600 mb-1">
                                  Answer
                                </label>
                                <textarea
                                  value={faq.answer}
                                  onChange={(e) =>
                                    updateArrayItem("faq", index, {
                                      ...faq,
                                      answer: e.target.value,
                                    })
                                  }
                                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                  rows={3}
                                  placeholder="Enter answer"
                                />
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Form Actions */}
                  <div className="sticky bottom-0 bg-white pt-6 border-t border-gray-200 -mx-6 px-6">
                    <div className="flex gap-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
                      >
                        <Save size={20} />
                        {editingArticle ? "Update Article" : "Create Article"}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={resetForm}
                        className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </motion.button>
                    </div>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* View Modal */}
        <AnimatePresence>
          {viewingArticle && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            >
              <motion.div
                variants={slideIn}
                initial="initial"
                animate="animate"
                exit="exit"
                className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
              >
                <div className="sticky top-0 bg-white p-6 border-b border-gray-200 rounded-t-2xl z-10">
                  <div className="flex justify-between items-center">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800">
                        {viewingArticle.topic}
                      </h2>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {viewingArticle.tags?.map((tag, index) => (
                          <span
                            key={index}
                            className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      onClick={() => setViewingArticle(null)}
                      className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                    >
                      <X size={24} />
                    </button>
                  </div>
                </div>

                <div className="p-6 space-y-8">
                  {/* Key Points */}
                  {viewingArticle.points?.points?.length > 0 && (
                    <div className="bg-blue-50 p-5 rounded-xl border border-blue-100">
                      <h3 className="text-lg font-semibold text-blue-800 mb-3 flex items-center gap-2">
                        <List size={18} />
                        Key Points
                      </h3>
                      <ul className="space-y-3">
                        {viewingArticle.points.points.map((point, index) => (
                          <motion.li
                            key={index}
                            className="flex items-start gap-3"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                          >
                            <span className="text-blue-500 mt-1 flex-shrink-0">
                              <CheckCircle size={16} />
                            </span>
                            <span className="text-gray-700">{point}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Sections */}
                  {viewingArticle.sections?.length > 0 && (
                    <div className="bg-amber-50 p-5 rounded-xl border border-amber-100">
                      <h3 className="text-lg font-semibold text-amber-800 mb-3 flex items-center gap-2">
                        <List size={18} />
                        Sections
                      </h3>
                      <div className="space-y-6">
                        {viewingArticle.sections.map((section, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-4 rounded-lg shadow-sm border border-amber-100"
                          >
                            <h4 className="font-medium text-gray-800 mb-2 flex items-center gap-2">
                              <span className="bg-amber-100 text-amber-800 w-6 h-6 rounded-full flex items-center justify-center text-sm">
                                {index + 1}
                              </span>
                              {section.title}
                            </h4>
                            <p className="text-gray-600 mb-3">
                              {section.description}
                            </p>
                            {section.keypoints?.points?.length > 0 && (
                              <div className="bg-amber-50 p-3 rounded-lg border border-amber-100">
                                <h5 className="text-sm font-medium text-amber-800 mb-2 flex items-center gap-2">
                                  <CheckCircle size={14} />
                                  Key Points:
                                </h5>
                                <ul className="text-sm text-gray-600 space-y-2">
                                  {section.keypoints.points.map((point, i) => (
                                    <motion.li
                                      key={i}
                                      className="flex items-start gap-2"
                                      initial={{ opacity: 0, x: -5 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ delay: i * 0.03 }}
                                    >
                                      <span className="text-amber-500 mt-1">
                                        •
                                      </span>
                                      <span>{point}</span>
                                    </motion.li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Headings */}
                  {viewingArticle.headings?.length > 0 && (
                    <div className="bg-indigo-50 p-5 rounded-xl border border-indigo-100">
                      <h3 className="text-lg font-semibold text-indigo-800 mb-3 flex items-center gap-2">
                        <Type size={18} />
                        Headings
                      </h3>
                      <div className="space-y-6">
                        {viewingArticle.headings.map((headingItem, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-4 rounded-lg shadow-sm border border-indigo-100"
                          >
                            <h4 className="font-medium text-gray-800 mb-3 flex items-center gap-2">
                              <span className="bg-indigo-100 text-indigo-800 w-6 h-6 rounded-full flex items-center justify-center text-sm">
                                {index + 1}
                              </span>
                              {headingItem.heading}
                            </h4>

                            <div className="space-y-4">
                              {headingItem.description.map(
                                (content, contentIndex) => (
                                  <motion.div
                                    key={contentIndex}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="bg-indigo-50 p-3 rounded-lg border border-indigo-100"
                                  >
                                    <h5 className="text-sm font-medium text-indigo-800 mb-2">
                                      {content.title}
                                    </h5>
                                    <p className="text-gray-600 mb-3 text-sm">
                                      {content.description}
                                    </p>
                                    {content.keypoints?.points?.length > 0 && (
                                      <div className="bg-indigo-100 p-2 rounded border border-indigo-200">
                                        <h6 className="text-xs font-medium text-indigo-800 mb-1 flex items-center gap-1">
                                          <CheckCircle size={12} />
                                          Key Points:
                                        </h6>
                                        <ul className="text-xs text-gray-600 space-y-1">
                                          {content.keypoints.points.map(
                                            (point, i) => (
                                              <motion.li
                                                key={i}
                                                className="flex items-start gap-1"
                                                initial={{ opacity: 0, x: -5 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.02 }}
                                              >
                                                <span className="text-indigo-500 mt-1">
                                                  •
                                                </span>
                                                <span>{point}</span>
                                              </motion.li>
                                            )
                                          )}
                                        </ul>
                                      </div>
                                    )}
                                  </motion.div>
                                )
                              )}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* FAQ */}
                  {viewingArticle.faq?.length > 0 && (
                    <div className="bg-emerald-50 p-5 rounded-xl border border-emerald-100">
                      <h3 className="text-lg font-semibold text-emerald-800 mb-3 flex items-center gap-2">
                        <HelpCircle size={18} />
                        Frequently Asked Questions
                      </h3>
                      <div className="space-y-4">
                        {viewingArticle.faq.map((faq, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-4 rounded-lg shadow-sm border border-emerald-100"
                          >
                            <h4 className="font-medium text-gray-800 mb-2">
                              Q: {faq.question}
                            </h4>
                            <p className="text-gray-600">A: {faq.answer}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ArticleCRUD;
