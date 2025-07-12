"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import Head from "next/head";

export default function ArticlePage({ params }) {
  // Safely access category from params
  const category = params?.category;
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Only fetch if category exists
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
        }
      } catch (err) {
        setError(err.message || "Failed to fetch article");
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [category]);

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          Category parameter missing
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Article not found</div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{article.topic} | MongoDB Guide</title>
        <meta name="description" content={article.points.points.join(" ")} />
      </Head>

      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Article Header */}
          <header className="mb-12 text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-4">
              {article.topic}
            </h1>
            <p className="text-lg text-gray-600">
              Last updated: {new Date(article.updatedAt).toLocaleDateString()}
            </p>
          </header>

          {/* Main Points */}
          <section className="mb-12 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Key Points
            </h2>
            <ul className="space-y-3">
              {article.points.points.map((point, index) => (
                <li key={index} className="flex items-start">
                  <span className="flex-shrink-0 h-6 w-6 text-blue-500 mr-2">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </span>
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Sections */}
          {article.sections.map((section) => (
            <section
              key={section._id}
              className="mb-12 bg-white p-6 rounded-lg shadow-md"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {section.title}
              </h2>
              <p className="text-gray-600 mb-4">{section.description}</p>

              <div className="bg-gray-50 p-4 rounded-md">
                <h3 className="font-semibold text-gray-700 mb-2">Key Steps:</h3>
                <ul className="space-y-2">
                  {section.keypoints.points.map((point, index) => (
                    <li key={index} className="bg-white p-3 rounded shadow-sm">
                      <code className="font-mono text-blue-600">{point}</code>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}

          {/* Headings */}
          {article.headings.map((heading) => (
            <section
              key={heading._id}
              className="mb-12 bg-white p-6 rounded-lg shadow-md"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {heading.heading}
              </h2>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                {heading.title}
              </h3>
              <p className="text-gray-600 mb-4">{heading.description}</p>

              <div className="grid md:grid-cols-2 gap-4">
                {heading.keypoints.points.map((point, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 p-4 rounded-md border border-gray-200"
                  >
                    <h4 className="font-medium text-gray-700 mb-2">
                      Command {index + 1}:
                    </h4>
                    <code className="block bg-gray-800 text-green-400 p-2 rounded font-mono overflow-x-auto">
                      {point}
                    </code>
                  </div>
                ))}
              </div>
            </section>
          ))}

          {/* FAQ */}
          <section className="mb-12 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {article.faq.map((faq) => (
                <div
                  key={faq._id}
                  className="border-b border-gray-200 pb-4 last:border-0 last:pb-0"
                >
                  <h3 className="text-lg font-semibold text-gray-700 mb-1">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Footer */}
          <footer className="text-center text-gray-500 text-sm">
            <p>
              Article created on{" "}
              {new Date(article.createdAt).toLocaleDateString()}
            </p>
          </footer>
        </div>
      </div>
    </>
  );
}
