"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiSend } from "react-icons/fi";
import axios from "axios";
import BreakLine from "./BreakLine";
import Chatbot from "./Chatbot";

// Enhanced animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
    },
  },
  hover: {
    scale: 1.03,
    transition: { duration: 0.2 },
  },
};

const gradientVariants = {
  hidden: { backgroundPosition: "0% 50%" },
  visible: {
    backgroundPosition: "100% 50%",
    transition: {
      duration: 3,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "linear",
    },
  },
};

const textRevealVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const MainPage = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (
      !phoneNumber ||
      phoneNumber.length !== 10 ||
      !/^\d+$/.test(phoneNumber)
    ) {
      setError("Please enter a valid 10-digit phone number");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await axios.post(
        "https://ca-website-backend.vercel.app/phonenumber",
        {
          phoneNumber: phoneNumber,
        }
      );

      if (response.status === 201) {
        setPhoneNumber("");
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to submit. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative h-[86%] md:h-[80vh]">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-center h-full px-4">
        {/* Left Content with Enhanced Animations */}
        <motion.div
          className="w-full md:w-1/2 px-4 mb-10 md:mb-0 text-center md:text-left"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          key="left-content" // Added key to stabilize this component
        >
          {/* Animated heading with hover effect */}
          <motion.div
            variants={itemVariants}
            whileHover="hover"
            className="inline-block"
            key="heading" // Added key to stabilize this component
          >
            <motion.h1
              className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
              variants={gradientVariants}
              animate="visible"
              key="heading-text" // Added key to stabilize this component
            >
              AuditPro -{" "}
              <span className="text-black">
                Your startup{" "}
                <span className="text-red-600 font-bold">Accompagnateur</span>{" "}
                for legal, tax, and growth needs
              </span>
            </motion.h1>
          </motion.div>

          {/* Animated paragraph with character stagger */}
          <motion.div
            className="overflow-hidden"
            variants={textRevealVariants}
            key="paragraph" // Added key to stabilize this component
          >
            <motion.p
              className="text-xl font-semibold text-gray-600 mt-6"
              initial="hidden"
              animate="visible"
              whileHover={{
                transition: { duration: 0.3 },
              }}
              key="paragraph-text" // Added key to stabilize this component
            >
              Make your company concept a reality with us! From company
              registration to{" "}
              <span className="font-bold text-green-700 animate-bounce hover:animate-none">
                professional accounting, tax filing, legal compliance, and
                trademark services
              </span>
              , we make business easy, frictionless, and stress-free for
              startups, SMEs, and businesses in India.
            </motion.p>
          </motion.div>

          {/* Enhanced buttons with glow effect */}
          <motion.div
            className="relative w-full max-w-lg mx-auto my-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, type: "spring" }}
            key="form-container" // Added key to stabilize this component
          >
            <form onSubmit={handleSubmit} key="phone-form">
              <div className="relative flex items-center">
                {/* Gradient background effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 blur-md"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  key="gradient-bg" // Added key to stabilize this component
                />

                {/* Main input with icon */}
                <motion.input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => {
                    setPhoneNumber(e.target.value);
                    setError(null);
                  }}
                  pattern="[0-9]{10}"
                  required
                  maxLength={10}
                  minLength={10}
                  name="phonenumber"
                  className="flex-1 py-4 pl-6 pr-20 rounded-full border-0 bg-white/90 backdrop-blur-sm text-gray-800 placeholder-gray-400/80 focus:outline-none focus:ring-2 focus:ring-purple-300 shadow-lg"
                  placeholder="Enter your mobile number"
                  whileFocus={{
                    boxShadow: "0 0 0 3px rgba(167, 139, 250, 0.4)",
                    backgroundColor: "rgba(255,255,255,1)",
                  }}
                  whileHover={{
                    backgroundColor: "rgba(255,255,255,1)",
                  }}
                  key="phone-input"
                />

                {/* Submit button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="absolute right-1 flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow-lg disabled:opacity-70"
                  whileHover={{
                    scale: 1.05,
                    background:
                      "linear-gradient(to bottom right, #8b5cf6, #3b82f6)",
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  key="submit-button" // Added key to stabilize this component
                >
                  <FiSend className="text-xl" />
                </motion.button>
              </div>
            </form>

            {/* Error and success messages - wrapped in stable components */}
            {error && (
              <motion.p
                className="mt-2 text-red-500 text-sm"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                key={`error-${error}`}
              >
                {error}
              </motion.p>
            )}
            {success && (
              <motion.p
                className="mt-2 text-green-500 text-sm"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                key="success-message"
              >
                Thank you! We'll contact you soon.
              </motion.p>
            )}
          </motion.div>
        </motion.div>

        {/* Right Content - Image */}
        <motion.div
          className="w-full md:w-1/2 px-4 flex justify-center"
          key="right-content"
        >
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            whileHover={{
              scale: 1.02,
              transition: { duration: 0.3 },
            }}
            key="image-container"
          >
            <Image
              src="/auditing.svg"
              alt="Business analysts illustration"
              width={500}
              height={450}
              className="object-contain"
              priority
              key="main-image"
            />
          </motion.div>
        </motion.div>
      </div>
      <BreakLine />
      <Chatbot />
    </div>
  );
};

export default MainPage;
