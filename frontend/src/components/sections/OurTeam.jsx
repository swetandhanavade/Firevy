import React from "react";
import { UserRound } from "lucide-react";
import { motion } from "framer-motion";
import SectionHead from "../common/SectionHead";
import { teamMembers } from "../../data/aboutData";

/**
 * Section 4: Editorial team showcase with verified photo support and
 * clearly marked editable placeholders.
 */
export default function OurTeam() {
  return (
    <section className="section about-team-section" id="our-team">
      <div className="container">
        <div className="about-team-header">
          <SectionHead
            eyebrow="OUR TEAM"
            title={
              <>
                Thoughtful teams.
                <br />
                <span>Practical outcomes.</span>
              </>
            }
            desc="The designers, engineers, and problem-solvers working together to turn ideas into dependable digital products."
          />
          <div className="team-placeholder-note">
            <span className="placeholder-badge">TEAM DIRECTORY PLACEHOLDER</span>
            <p>
              Replace the placeholder entries in{" "}
              <code>src/data/aboutData.js</code> with verified team photographs,
              names, and designations.
            </p>
          </div>
        </div>

        <div className="about-team-grid">
          {teamMembers.map((member, index) => (
            <motion.article
              key={member.id}
              className="team-profile"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <div className="team-portrait-frame">
                {member.imageUrl ? (
                  <img
                    src={member.imageUrl}
                    alt={`${member.name} — ${member.role}`}
                    className="team-portrait-img"
                    loading="lazy"
                  />
                ) : (
                  <div
                    className="team-portrait-placeholder"
                    role="img"
                    aria-label="Team member photograph placeholder"
                  >
                    <span className="portrait-index">{member.initials}</span>
                    <div className="portrait-avatar-ring">
                      <UserRound size={36} strokeWidth={1.5} />
                    </div>
                    <span className="portrait-caption">
                      PHOTOGRAPH PLACEHOLDER
                    </span>
                  </div>
                )}

                <div className="team-portrait-hover">
                  <p>{member.bio}</p>
                </div>
              </div>

              <div className="team-profile-meta">
                <h3>{member.name}</h3>
                <span>{member.role}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
