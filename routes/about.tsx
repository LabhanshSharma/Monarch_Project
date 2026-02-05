import type { Route } from "./+types/about";
import { PublicHeader } from "~/components/public-header";
import { PublicFooter } from "~/components/public-footer";
import styles from "./about.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About Us - Monarch" },
    {
      name: "description",
      content: "Learn about Monarch's mission, team, and values in content creation.",
    },
  ];
}

const teamMembers = [
  {
    id: 1,
    role: "Founder & Creative Director",
    description: "Visionary leader with 10+ years in content creation",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    role: "Head of Video Production",
    description: "Award-winning editor with Netflix/Amazon credits",
    imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    role: "Social Media Strategist",
    description: "Ex-agency expert with 500M+ views managed",
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    role: "Lead Writer & Copywriter",
    description: "Published author and brand storytelling specialist",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    role: "Motion Graphics Designer",
    description: "3D animation expert with global brand experience",
    imageUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop",
  },
  {
    id: 6,
    role: "Project Manager",
    description: "Organized, efficient, and client-focused",
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
];

export default function About() {
  return (
    <div className={styles.page}>
      <PublicHeader />

      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>About Monarch</h1>
        <p className={styles.heroSubtitle}>Where creativity meets strategy</p>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Story</h2>
          <div className={styles.story}>
            <p>
              Monarch was born from a simple belief: <strong>great content can transform brands</strong>.
            </p>
            <p>
              We started as a small team of passionate creators who saw brands struggling to keep up with the fast-paced
              digital landscape. From crafting viral social media campaigns to producing cinematic brand videos, we
              realized that content isn't just about aesthetics—it's about impact.
            </p>
            <p>
              Today, Monarch is a full-service content creation agency with 50+ talented creators, editors, writers, and
              strategists. We've helped over 200 brands across industries dominate their digital presence.
            </p>
            <p>
              Our mission is simple: <strong>Create content that commands attention and drives results</strong>.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section} style={{ background: "var(--color-neutral-2)" }}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Meet The Team</h2>
          <div className={styles.teamGrid}>
            {teamMembers.map((member) => (
              <div key={member.id} className={styles.teamCard}>
                <img src={member.imageUrl} alt={member.role} className={styles.teamImage} />
                <div className={styles.teamContent}>
                  <h3 className={styles.teamRole}>{member.role}</h3>
                  <p className={styles.teamDescription}>{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Values</h2>
          <div className={styles.valuesGrid}>
            <div className={styles.valueCard}>
              <h3 className={styles.valueTitle}>Creativity First</h3>
              <p className={styles.valueDescription}>We push boundaries and explore new ideas</p>
            </div>
            <div className={styles.valueCard}>
              <h3 className={styles.valueTitle}>Results-Driven</h3>
              <p className={styles.valueDescription}>Every piece of content has a purpose and measurable outcome</p>
            </div>
            <div className={styles.valueCard}>
              <h3 className={styles.valueTitle}>Client Partnership</h3>
              <p className={styles.valueDescription}>Your success is our success</p>
            </div>
            <div className={styles.valueCard}>
              <h3 className={styles.valueTitle}>Continuous Innovation</h3>
              <p className={styles.valueDescription}>We stay ahead of trends and platform updates</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} style={{ background: "var(--color-neutral-2)" }}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Achievements</h2>
          <div className={styles.achievementsGrid}>
            <div className={styles.achievementCard}>
              <span className={styles.achievementNumber}>500+</span>
              <span className={styles.achievementLabel}>Projects Completed</span>
            </div>
            <div className={styles.achievementCard}>
              <span className={styles.achievementNumber}>200+</span>
              <span className={styles.achievementLabel}>Satisfied Clients</span>
            </div>
            <div className={styles.achievementCard}>
              <span className={styles.achievementNumber}>10M+</span>
              <span className={styles.achievementLabel}>Total Content Views</span>
            </div>
            <div className={styles.achievementCard}>
              <span className={styles.achievementNumber}>50+</span>
              <span className={styles.achievementLabel}>Platforms Covered</span>
            </div>
            <div className={styles.achievementCard}>
              <span className={styles.achievementNumber}>15+</span>
              <span className={styles.achievementLabel}>Industries Served</span>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
