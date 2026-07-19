"use client";

import { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
  faLocationDot,
  faPaperPlane,
  faBolt,
  faPuzzlePiece,
  faFileLines,
  faPaperclip,
  faUser,
  faShieldHalved,
  faCommentDots,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { FiverrIcon, UpworkIcon } from "./icons/BrandIcons";
import VerticalLabel from "./ui/VerticalLabel";
import { Contact as ContactData, PersonalInfo } from "../types/portfolio";
import { links } from "../lib/links";

interface ContactProps {
  contact: ContactData;
  personalInfo: PersonalInfo;
}

const whyHireIcons = [faBolt, faPuzzlePiece, faFileLines];

export default function Contact({ contact, personalInfo }: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
    captchaAnswer: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error" | null; message: string }>({
    type: null,
    message: "",
  });

  // Generated client-side only (after mount) to avoid an SSR/client
  // hydration mismatch, since the numbers are random.
  const [captcha, setCaptcha] = useState({ a: 0, b: 0 });
  useEffect(() => {
    setCaptcha({ a: Math.floor(Math.random() * 10) + 1, b: Math.floor(Math.random() * 10) + 1 });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] ?? null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (parseInt(formData.captchaAnswer, 10) !== captcha.a + captcha.b) {
      setSubmitStatus({ type: "error", message: `Incorrect answer to ${captcha.a} + ${captcha.b}. Please try again.` });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const body = new FormData();
      body.append("name", formData.name);
      body.append("email", formData.email);
      body.append("subject", formData.subject);
      body.append("message", formData.message);
      body.append("honeypot", formData.honeypot);
      body.append("captchaA", String(captcha.a));
      body.append("captchaB", String(captcha.b));
      body.append("captchaAnswer", formData.captchaAnswer);
      if (file) body.append("attachment", file);

      const res = await fetch("/api/contact", { method: "POST", body });
      const responseData = await res.json();

      if (res.ok) {
        setSubmitStatus({ type: "success", message: responseData.message || "Message sent successfully!" });
        setFormData({ name: "", email: "", subject: "", message: "", honeypot: "", captchaAnswer: "" });
        setFile(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
      } else {
        setSubmitStatus({ type: "error", message: responseData.error || "Failed to send message. Please try again." });
      }
    } catch {
      setSubmitStatus({ type: "error", message: "Network error. Please check your connection and try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="flex items-start gap-6">
            <VerticalLabel text="CONTACT" />
            <div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">{contact.formTitle}</h2>
            <p className="text-slate-300 leading-relaxed mb-8">{contact.formDescription}</p>

            <div className="space-y-4 mb-10">
              <div className="flex items-center">
                <FontAwesomeIcon icon={faLocationDot} className="text-accent text-xl mr-4 w-5" />
                <div>
                  <div className="text-navy font-semibold text-sm">Address</div>
                  <div className="text-slate-300">{personalInfo.location}</div>
                </div>
              </div>
              <div className="flex items-center">
                <FontAwesomeIcon icon={faEnvelope} className="text-accent text-xl mr-4 w-5" />
                <div>
                  <div className="text-navy font-semibold text-sm">Email</div>
                  <div className="text-slate-300">{personalInfo.email}</div>
                </div>
              </div>
              <div className="flex items-center">
                <FontAwesomeIcon icon={faPhone} className="text-accent text-xl mr-4 w-5" />
                <div>
                  <div className="text-navy font-semibold text-sm">Phone</div>
                  <div className="text-slate-300">{personalInfo.phone}</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-10">
              <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-10 h-10 rounded-full bg-background-alt flex items-center justify-center text-slate-400 hover:text-accent transition-colors">
                <FontAwesomeIcon icon={faGithub} />
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-background-alt flex items-center justify-center text-slate-400 hover:text-accent transition-colors">
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
              <a href={links.fiverr} target="_blank" rel="noopener noreferrer" aria-label="Fiverr" className="w-10 h-10 rounded-full bg-background-alt flex items-center justify-center text-slate-400 hover:text-accent transition-colors">
                <FiverrIcon className="w-4 h-4" />
              </a>
              <a href={links.upwork} target="_blank" rel="noopener noreferrer" aria-label="Upwork" className="w-10 h-10 rounded-full bg-background-alt flex items-center justify-center text-slate-400 hover:text-accent transition-colors">
                <UpworkIcon className="w-4 h-4" />
              </a>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-bold text-navy mb-4">{contact.whyHireMeHeading}</h3>
              <ul className="space-y-3">
                {contact.whyHireMe.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-300 text-sm leading-relaxed">
                    <FontAwesomeIcon icon={whyHireIcons[index] ?? faBolt} className="text-accent mt-1" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            </div>
          </div>

          <div className="card p-8">
            <h3 className="text-2xl font-bold text-navy mb-6">{contact.messageTitle}</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              {submitStatus.type && (
                <div
                  className={`p-4 rounded-lg border text-sm font-medium ${
                    submitStatus.type === "success"
                      ? "bg-accent/10 border-accent/30 text-accent"
                      : "bg-red-500/10 border-red-500/30 text-red-400"
                  }`}
                >
                  {submitStatus.message}
                </div>
              )}

              {/* Honeypot field — hidden from real users, bots tend to fill every input */}
              <input
                type="text"
                name="honeypot"
                value={formData.honeypot}
                onChange={handleChange}
                className="sr-only"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                  <div className="relative">
                    <FontAwesomeIcon icon={faUser} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      required
                      className="form-input w-full pl-11 pr-4 py-3 bg-background-alt border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-accent"
                      placeholder="Your Name"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                  <div className="relative">
                    <FontAwesomeIcon icon={faEnvelope} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      required
                      className="form-input w-full pl-11 pr-4 py-3 bg-background-alt border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-accent"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  required
                  className="form-input w-full px-4 py-3 bg-background-alt border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-accent"
                  placeholder="Project Inquiry"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                <div className="relative">
                  <FontAwesomeIcon icon={faCommentDots} className="absolute left-4 top-4 text-slate-400" />
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                    className="form-input w-full pl-11 pr-4 py-3 bg-background-alt border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-accent resize-none"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>
              </div>

              <div>
                <label htmlFor="attachment" className="block text-sm font-medium text-slate-300 mb-2">
                  <FontAwesomeIcon icon={faPaperclip} className="mr-1" />
                  Project Brief <span className="text-slate-400 font-normal">(PDF, Word, PNG, or JPG — max 5MB, optional)</span>
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  id="attachment"
                  name="attachment"
                  accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                  onChange={handleFileChange}
                  disabled={isSubmitting}
                  className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-background-alt file:text-navy file:font-medium"
                />
              </div>

              <div>
                <label htmlFor="captchaAnswer" className="block text-sm font-medium text-slate-300 mb-2">
                  Captcha — what is {captcha.a} + {captcha.b}?
                </label>
                <div className="relative">
                  <FontAwesomeIcon icon={faShieldHalved} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    inputMode="numeric"
                    id="captchaAnswer"
                    name="captchaAnswer"
                    value={formData.captchaAnswer}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                    className="form-input w-full pl-11 pr-4 py-3 bg-background-alt border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-accent"
                    placeholder="Enter the answer above"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-lg bg-white text-background font-bold uppercase tracking-wide transition-all hover:bg-slate-100 disabled:opacity-60"
              >
                <FontAwesomeIcon icon={faPaperPlane} className={`mr-2 ${isSubmitting ? "animate-pulse" : ""}`} />
                {isSubmitting ? "Sending..." : "Send"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
