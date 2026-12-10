"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faArrowUpRightFromSquare, faCertificate, faGraduationCap } from "@fortawesome/free-solid-svg-icons";
import SectionHeading from "./ui/SectionHeading";
import {
  Certification,
  CertificationCourse,
  Credential as CredentialData,
  Education as EducationData,
} from "../types/portfolio";

interface EducationProps {
  education: EducationData[];
  certifications: Certification[];
}

const cardMotion = (index: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay: index * 0.08 },
  viewport: { once: true },
});

function SubsectionTitle({ icon, title }: { icon: IconDefinition; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <FontAwesomeIcon icon={icon} className="text-accent" />
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <span className="flex-1 h-px bg-white/10" aria-hidden="true"></span>
    </div>
  );
}

/** Credential ID plus a mandatory, always-visible Verify button. */
function Credential({ credentialId, verifyUrl, label }: CredentialData & { label: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
      <span className="text-xs text-slate-500">
        Credential ID: <span className="font-mono text-slate-400">{credentialId}</span>
      </span>
      <a
        href={verifyUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Verify ${label} credential`}
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs font-semibold hover:bg-accent/20 transition-colors"
      >
        Verify
        <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-[10px]" />
      </a>
    </div>
  );
}

function CourseTile({ course }: { course: CertificationCourse }) {
  return (
    <li className="rounded-xl border border-white/10 bg-white/[0.02] p-4 flex flex-col gap-3">
      <div>
        <p className="text-sm font-semibold text-slate-200 leading-snug">{course.name}</p>
        <p className="text-xs text-slate-500 mt-0.5">{course.date}</p>
      </div>
      <div className="mt-auto">
        <Credential credentialId={course.credentialId} verifyUrl={course.verifyUrl} label={course.name} />
      </div>
    </li>
  );
}

function CertificationCard({ cert, index }: { cert: Certification; index: number }) {
  const inProgress = "status" in cert;
  const courses = cert.courses ?? [];

  return (
    <motion.div {...cardMotion(index)} className="card card-hover p-6 md:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center gap-6">
        {cert.badge ? (
          // Earned badge as the card's showcase: large enough for its own text to be readable.
          <div className="relative shrink-0 self-center sm:self-auto">
            <div className="absolute inset-4 bg-accent/15 rounded-full blur-2xl" aria-hidden="true"></div>
            <Image
              src={cert.badge}
              alt={`${cert.name} badge`}
              width={160}
              height={160}
              className="relative w-36 h-36 md:w-40 md:h-40 object-contain drop-shadow-xl"
            />
          </div>
        ) : (
          <div className="icon-badge w-14 h-14 rounded-xl shrink-0">
            <FontAwesomeIcon icon={faCertificate} className="text-xl" />
          </div>
        )}

        <div className="flex-1 min-w-0">
          <h4 className="text-lg md:text-2xl font-bold text-white leading-snug mb-1">{cert.name}</h4>
          <p className="text-slate-400 text-sm">
            {cert.issuer}
            {!inProgress && <span className="text-slate-500"> · {cert.date}</span>}
          </p>
          <span
            className={`inline-block mt-3 text-xs font-semibold px-3 py-1 rounded-full ${
              inProgress ? "bg-white/10 text-slate-300" : "bg-accent/10 border border-accent/30 text-accent"
            }`}
          >
            {inProgress ? cert.status : "Completed"}
          </span>

          {!inProgress && (
            <div className="mt-4 max-w-md">
              <Credential credentialId={cert.credentialId} verifyUrl={cert.verifyUrl} label={cert.name} />
            </div>
          )}
        </div>
      </div>

      {courses.length > 0 && (
        <div className="mt-6 pt-6 border-t border-white/10">
          <p className="text-xs font-semibold tracking-wider uppercase text-slate-500 mb-4">
            {inProgress ? "Completed courses" : `Includes ${courses.length} courses`}
          </p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((course) => (
              <CourseTile key={course.credentialId} course={course} />
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
}

export default function Education({ education, certifications }: EducationProps) {
  return (
    <section id="education" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          kicker="EDUCATION"
          title="Education & Certifications"
          subtitle="A software engineering degree and ongoing professional certifications."
        />

        <div className="mb-14">
          <SubsectionTitle icon={faGraduationCap} title="Education" />
          <div className="grid gap-6">
            {education.map((item, index) => (
              <motion.div
                key={item.degree}
                {...cardMotion(index)}
                className="card card-hover p-6 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className="icon-badge w-11 h-11 rounded-xl shrink-0">
                  <FontAwesomeIcon icon={faGraduationCap} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white leading-snug mb-1">{item.degree}</h4>
                  <p className="text-slate-400 text-sm">{item.institution}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <SubsectionTitle icon={faCertificate} title="Certifications" />
          <div className="grid gap-6">
            {certifications.map((cert, index) => (
              <CertificationCard key={cert.name} cert={cert} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
