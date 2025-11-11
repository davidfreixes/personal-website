"use client";

import type React from "react";

import { NAVIGATION_LINKS } from "@/utils/navigation";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setStatus("submitting");
      setFeedback("");

      const response = await fetch(
        "https://formsubmit.co/ajax/dfreixes32@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
          }),
        }
      );

      const data = await response.json().catch(() => null);

      if (
        response.ok &&
        data &&
        (data.success === true || data.success === "true")
      ) {
        setStatus("success");
        setFeedback("Message sent successfully. Thanks for reaching out!");
        // Reset form
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
        setFeedback(
          (data && (data.message as string)) ||
            "The message could not be sent. Please try again later."
        );
      }
    } catch (err) {
      setStatus("error");
      setFeedback(
        "An unexpected error occurred. Please try again."
      );
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen py-20 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-[#eef3ff] to-[#e0f2fe]"></div>
        <div className="absolute top-[-25%] right-[-10%] h-80 w-80 rounded-full blur-3xl bg-indigo-200/55"></div>
        <div className="absolute bottom-[-20%] left-[-5%] h-[22rem] w-[22rem] rounded-full blur-3xl bg-cyan-200/45"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(79,70,229,0.12),transparent_55%)]"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
            Let's Work Together
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Ready to bring your ideas to life? I'm always excited to discuss new
            projects and opportunities. Let's connect and create something
            amazing together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="glass-panel rounded-2xl p-8 shadow-[0_24px_50px_rgba(15,23,42,0.12)] hover:shadow-[0_30px_60px_rgba(15,23,42,0.18)] transition-all duration-300">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                Get In Touch
              </h2>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Email</h3>
                    <a
                      href="mailto:dfreixes32@gmail.com"
                      className="text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      dfreixes32@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Location</h3>
                    <p className="text-slate-600">
                      Barcelona, Catalonia, Spain
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Response Time
                    </h3>
                    <p className="text-slate-600">Usually within 24 hours</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-200">
                <h3 className="font-semibold text-slate-900 mb-4">
                  Connect With Me
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://www.linkedin.com/in/david-freixes"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-white transition-colors"
                  >
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <a
                    href="https://github.com/davidfreixes"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-slate-800 hover:bg-slate-900 rounded-full flex items-center justify-center text-white transition-colors"
                  >
                    <Github className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="glass-panel rounded-2xl p-8 shadow-[0_24px_50px_rgba(15,23,42,0.12)] hover:shadow-[0_30px_60px_rgba(15,23,42,0.18)] transition-all duration-300">
              <h3 className="text-xl font-bold text-slate-900 mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <a
                  href="mailto:dfreixes32@gmail.com?subject=Project Inquiry"
                  className="flex items-center gap-3 p-4 rounded-lg glow-border bg-white/70 text-slate-900 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_12px_28px_rgba(79,70,229,0.15)]"
                >
                  <Mail className="w-5 h-5 text-blue-600" />
                  <span className="font-medium text-slate-900">Send Email</span>
                </a>
                <a
                  href="/cv/david-freixes-cv.pdf"
                  download
                  className="flex items-center gap-3 p-4 rounded-lg glow-border bg-white/70 text-slate-900 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_12px_28px_rgba(34,211,238,0.18)]"
                >
                  <ExternalLink className="w-5 h-5 text-green-600" />
                  <span className="font-medium text-slate-900">
                    Download CV
                  </span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-panel rounded-2xl p-8 shadow-[0_24px_50px_rgba(15,23,42,0.12)] hover:shadow-[0_30px_60px_rgba(15,23,42,0.18)] transition-all duration-300">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                Send a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-600 text-slate-900"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-slate-700 mb-2"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-600 text-slate-900"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-slate-700 mb-2"
                  >
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-600 text-slate-900"
                    placeholder="Project inquiry, collaboration, etc."
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-slate-700 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-600 text-slate-900"
                    placeholder="Tell me about your project, timeline, and how I can help..."
                  />
                </div>
                {feedback && (
                  <div
                    className={`p-4 rounded-lg border text-sm font-medium ${
                      status === "success"
                        ? "bg-green-50 border-green-200 text-green-800"
                        : status === "error"
                        ? "bg-red-50 border-red-200 text-red-800"
                        : ""
                    }`}
                  >
                    {feedback}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className={`cursor-pointer w-full flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 text-white font-semibold shadow-[0_18px_40px_rgba(79,70,229,0.32)] transform transition-all duration-300 ${
                    status === "submitting"
                      ? "opacity-70 cursor-not-allowed"
                      : "hover:-translate-y-0.5 hover:shadow-[0_24px_55px_rgba(14,165,233,0.35)]"
                  }`}
                >
                  <Send className="w-5 h-5" />
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="glass-panel rounded-2xl p-8 shadow-[0_24px_55px_rgba(79,70,229,0.18)]">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Whether you need a full-stack web application, a modern website,
              or technical consultation, I'm here to help bring your vision to
              reality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:dfreixes32@gmail.com?subject=Project Discussion"
                className="inline-flex items-center px-8 py-4 rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 text-white font-semibold shadow-[0_18px_40px_rgba(79,70,229,0.32)] hover:-translate-y-0.5 hover:shadow-[0_24px_55px_rgba(14,165,233,0.35)] transition-all duration-300"
              >
                <Mail className="w-5 h-5 mr-2" />
                Start Discussion
              </a>
              <a
                href={NAVIGATION_LINKS.LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 rounded-full glow-border bg-white/90 text-slate-900 font-semibold shadow-[0_15px_35px_rgba(79,70,229,0.25)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <Linkedin className="w-5 h-5 mr-2" />
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
