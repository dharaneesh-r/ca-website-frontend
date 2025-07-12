"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const API_URL = "http://localhost:8080/article";

export default function ArticleCRUD() {
  const [articles, setArticles] = useState([]);
  const [currentArticle, setCurrentArticle] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    topic: "",
    points: { points: [""] },
    sections: [{ title: "", description: "", keypoints: { points: [""] } }],
    headings: [
      { heading: "", title: "", description: "", keypoints: { points: [""] } },
    ],
    faq: [{ question: "", answer: "" }],
  });
  const [viewMode, setViewMode] = useState("list"); // 'list', 'create', 'view', 'edit'

  // Fetch all articles
  useEffect(() => {
    const fetchArticles = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setArticles(data.data || []);
      } catch (error) {
        console.error("Error fetching articles:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (viewMode === "list") fetchArticles();
  }, [viewMode]);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle nested array changes (points, sections, etc.)
  const handleNestedChange = (field, index, subField, value) => {
    const newArray = [...formData[field]];
    newArray[index] = { ...newArray[index], [subField]: value };
    setFormData({ ...formData, [field]: newArray });
  };

  // Handle keypoints changes
  const handleKeypointsChange = (field, index, pointIndex, value) => {
    const newArray = [...formData[field]];
    const newPoints = [...newArray[index].keypoints.points];
    newPoints[pointIndex] = value;
    newArray[index].keypoints = { points: newPoints };
    setFormData({ ...formData, [field]: newArray });
  };

  // Add new item to array field
  const addArrayItem = (field, template) => {
    setFormData({ ...formData, [field]: [...formData[field], template] });
  };

  // Remove item from array field
  const removeArrayItem = (field, index) => {
    const newArray = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: newArray });
  };

  // Add new point to keypoints
  const addPoint = (field, index) => {
    const newArray = [...formData[field]];
    newArray[index].keypoints.points.push("");
    setFormData({ ...formData, [field]: newArray });
  };

  // Remove point from keypoints
  const removePoint = (field, index, pointIndex) => {
    const newArray = [...formData[field]];
    newArray[index].keypoints.points = newArray[index].keypoints.points.filter(
      (_, i) => i !== pointIndex
    );
    setFormData({ ...formData, [field]: newArray });
  };

  // Create new article
  const handleCreate = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      setArticles([...articles, data.data]);
      setViewMode("list");
    } catch (error) {
      console.error("Error creating article:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Update article
  const handleUpdate = async () => {
    if (!currentArticle) return;
    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/${currentArticle._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      setArticles(
        articles.map((a) => (a._id === data.data._id ? data.data : a))
      );
      setViewMode("list");
    } catch (error) {
      console.error("Error updating article:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Delete article
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this article?"))
      return;
    setIsLoading(true);
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      setArticles(articles.filter((a) => a._id !== id));
    } catch (error) {
      console.error("Error deleting article:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // View article details
  const viewArticle = (article) => {
    setCurrentArticle(article);
    setFormData({
      topic: article.topic,
      points: article.points || { points: [""] },
      sections: article.sections || [
        { title: "", description: "", keypoints: { points: [""] } },
      ],
      headings: article.headings || [
        {
          heading: "",
          title: "",
          description: "",
          keypoints: { points: [""] },
        },
      ],
      faq: article.faq || [{ question: "", answer: "" }],
    });
    setViewMode("view");
  };

  // Start editing article
  const startEditing = () => {
    setIsEditing(true);
    setViewMode("edit");
  };

  // Cancel editing
  const cancelEditing = () => {
    setIsEditing(false);
    setViewMode(currentArticle ? "view" : "list");
  };

  // Render loading state
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  // Render list view
  if (viewMode === "list") {
    return (
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-between items-center mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900">Articles</h1>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setCurrentArticle(null);
              setFormData({
                topic: "",
                points: { points: [""] },
                sections: [
                  { title: "", description: "", keypoints: { points: [""] } },
                ],
                headings: [
                  {
                    heading: "",
                    title: "",
                    description: "",
                    keypoints: { points: [""] },
                  },
                ],
                faq: [{ question: "", answer: "" }],
              });
              setViewMode("create");
            }}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Create New Article
          </motion.button>
        </motion.div>

        {articles.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <motion.div
                key={article._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{article.topic}</h3>
                  <p className="text-gray-600 mb-4">
                    {article.points?.points?.slice(0, 3).join(", ")}
                    {article.points?.points?.length > 3 ? "..." : ""}
                  </p>
                  <div className="flex justify-between items-center">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => viewArticle(article)}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      View Details
                    </motion.button>
                    <span className="text-sm text-gray-500">
                      {new Date(article.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-500">
              No articles found. Create one to get started!
            </p>
          </motion.div>
        )}
      </div>
    );
  }

  // Render create/edit form
  if (viewMode === "create" || viewMode === "edit") {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          {viewMode === "create" ? "Create New Article" : "Edit Article"}
        </h1>

        <div className="bg-white shadow rounded-lg p-6">
          {/* Topic */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Topic
            </label>
            <input
              type="text"
              name="topic"
              value={formData.topic}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          {/* Main Points */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Key Points
            </label>
            {formData.points.points.map((point, index) => (
              <div key={index} className="flex items-center mb-2">
                <input
                  type="text"
                  value={point}
                  onChange={(e) => {
                    const newPoints = [...formData.points.points];
                    newPoints[index] = e.target.value;
                    setFormData({ ...formData, points: { points: newPoints } });
                  }}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
                {formData.points.points.length > 1 && (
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
                    className="ml-2 p-2 text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setFormData({
                  ...formData,
                  points: { points: [...formData.points.points, ""] },
                })
              }
              className="mt-2 inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Add Point
            </button>
          </div>

          {/* Sections */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sections
            </label>
            {formData.sections.map((section, sectionIndex) => (
              <div
                key={sectionIndex}
                className="mb-4 p-4 border border-gray-200 rounded-lg"
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium">Section {sectionIndex + 1}</h3>
                  {formData.sections.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem("sections", sectionIndex)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Remove Section
                    </button>
                  )}
                </div>

                <div className="mb-3">
                  <label className="block text-sm text-gray-600 mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    value={section.title}
                    onChange={(e) =>
                      handleNestedChange(
                        "sections",
                        sectionIndex,
                        "title",
                        e.target.value
                      )
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="block text-sm text-gray-600 mb-1">
                    Description
                  </label>
                  <textarea
                    value={section.description}
                    onChange={(e) =>
                      handleNestedChange(
                        "sections",
                        sectionIndex,
                        "description",
                        e.target.value
                      )
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    rows="3"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-1">
                    Key Points
                  </label>
                  {section.keypoints?.points?.map((point, pointIndex) => (
                    <div key={pointIndex} className="flex items-center mb-2">
                      <input
                        type="text"
                        value={point}
                        onChange={(e) =>
                          handleKeypointsChange(
                            "sections",
                            sectionIndex,
                            pointIndex,
                            e.target.value
                          )
                        }
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      />
                      {section.keypoints.points.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            removePoint("sections", sectionIndex, pointIndex)
                          }
                          className="ml-2 p-2 text-red-600 hover:text-red-800"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addPoint("sections", sectionIndex)}
                    className="mt-2 inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Add Point
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                addArrayItem("sections", {
                  title: "",
                  description: "",
                  keypoints: { points: [""] },
                })
              }
              className="mt-2 inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Add Section
            </button>
          </div>

          {/* Headings */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Headings
            </label>
            {formData.headings.map((heading, headingIndex) => (
              <div
                key={headingIndex}
                className="mb-4 p-4 border border-gray-200 rounded-lg"
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium">Heading {headingIndex + 1}</h3>
                  {formData.headings.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem("headings", headingIndex)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Remove Heading
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">
                      Heading
                    </label>
                    <input
                      type="text"
                      value={heading.heading}
                      onChange={(e) =>
                        handleNestedChange(
                          "headings",
                          headingIndex,
                          "heading",
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">
                      Title
                    </label>
                    <input
                      type="text"
                      value={heading.title}
                      onChange={(e) =>
                        handleNestedChange(
                          "headings",
                          headingIndex,
                          "title",
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="block text-sm text-gray-600 mb-1">
                    Description
                  </label>
                  <textarea
                    value={heading.description}
                    onChange={(e) =>
                      handleNestedChange(
                        "headings",
                        headingIndex,
                        "description",
                        e.target.value
                      )
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    rows="3"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-1">
                    Key Points
                  </label>
                  {heading.keypoints?.points?.map((point, pointIndex) => (
                    <div key={pointIndex} className="flex items-center mb-2">
                      <input
                        type="text"
                        value={point}
                        onChange={(e) =>
                          handleKeypointsChange(
                            "headings",
                            headingIndex,
                            pointIndex,
                            e.target.value
                          )
                        }
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      />
                      {heading.keypoints.points.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            removePoint("headings", headingIndex, pointIndex)
                          }
                          className="ml-2 p-2 text-red-600 hover:text-red-800"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addPoint("headings", headingIndex)}
                    className="mt-2 inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Add Point
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                addArrayItem("headings", {
                  heading: "",
                  title: "",
                  description: "",
                  keypoints: { points: [""] },
                })
              }
              className="mt-2 inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Add Heading
            </button>
          </div>

          {/* FAQ */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              FAQ
            </label>
            {formData.faq.map((faq, faqIndex) => (
              <div
                key={faqIndex}
                className="mb-4 p-4 border border-gray-200 rounded-lg"
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium">FAQ Item {faqIndex + 1}</h3>
                  {formData.faq.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem("faq", faqIndex)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Remove FAQ
                    </button>
                  )}
                </div>

                <div className="mb-3">
                  <label className="block text-sm text-gray-600 mb-1">
                    Question
                  </label>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) =>
                      handleNestedChange(
                        "faq",
                        faqIndex,
                        "question",
                        e.target.value
                      )
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-1">
                    Answer
                  </label>
                  <textarea
                    value={faq.answer}
                    onChange={(e) =>
                      handleNestedChange(
                        "faq",
                        faqIndex,
                        "answer",
                        e.target.value
                      )
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    rows="3"
                    required
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addArrayItem("faq", { question: "", answer: "" })}
              className="mt-2 inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Add FAQ Item
            </button>
          </div>

          {/* Form Actions */}
          <div className="flex justify-between">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={cancelEditing}
              className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Cancel
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={viewMode === "create" ? handleCreate : handleUpdate}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              {viewMode === "create" ? "Create Article" : "Update Article"}
            </motion.button>
          </div>
        </div>
      </div>
    );
  }

  // Render view mode
  if (viewMode === "view" && currentArticle) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {currentArticle.topic}
          </h1>
          <div className="flex space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startEditing}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Edit
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleDelete(currentArticle._id)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              Delete
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewMode("list")}
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Back to List
            </motion.button>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          {/* Key Points */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Key Points</h2>
            <ul className="list-disc pl-5 space-y-2">
              {currentArticle.points?.points?.map((point, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-gray-700"
                >
                  {point}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Sections */}
          {currentArticle.sections?.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Sections</h2>
              {currentArticle.sections.map((section, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="mb-6 p-4 border border-gray-200 rounded-lg"
                >
                  <h3 className="text-lg font-medium mb-2">{section.title}</h3>
                  <p className="text-gray-700 mb-4">{section.description}</p>

                  {section.keypoints?.points?.length > 0 && (
                    <>
                      <h4 className="font-medium mb-2">Key Points:</h4>
                      <ul className="list-disc pl-5 space-y-1">
                        {section.keypoints.points.map((point, i) => (
                          <li key={i} className="text-gray-700">
                            {point}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </motion.div>
              ))}
            </div>
          )}

          {/* Headings */}
          {currentArticle.headings?.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Headings</h2>
              {currentArticle.headings.map((heading, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="mb-6 p-4 border border-gray-200 rounded-lg"
                >
                  <h3 className="text-lg font-medium mb-1">
                    {heading.heading}
                  </h3>
                  <h4 className="text-md font-medium mb-2 text-gray-700">
                    {heading.title}
                  </h4>
                  <p className="text-gray-700 mb-4">{heading.description}</p>

                  {heading.keypoints?.points?.length > 0 && (
                    <>
                      <h4 className="font-medium mb-2">Key Points:</h4>
                      <ul className="list-disc pl-5 space-y-1">
                        {heading.keypoints.points.map((point, i) => (
                          <li key={i} className="text-gray-700">
                            {point}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </motion.div>
              ))}
            </div>
          )}

          {/* FAQ */}
          {currentArticle.faq?.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">FAQ</h2>
              <div className="space-y-4">
                {currentArticle.faq.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 border border-gray-200 rounded-lg"
                  >
                    <h3 className="font-medium text-gray-900">
                      Q: {item.question}
                    </h3>
                    <p className="mt-2 text-gray-700">A: {item.answer}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewMode("list")}
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Back to List
            </motion.button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}