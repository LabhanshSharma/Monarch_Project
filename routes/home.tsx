import type { Route } from "./+types/home";
import { Link } from "react-router";
import {
  Camera,
  Video,
  PenTool,
  Calendar,
  Crown,
  Lightbulb,
  Palette,
  Scissors,
  CheckCircle,
  Users,
  Clock,
  TrendingUp,
  Infinity,
  Star,
} from "lucide-react";
import { PublicHeader } from "~/components/public-header";
import { PublicFooter } from "~/components/public-footer";
import styles from "./home.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Monarch - Content That Commands Attention" },
    {
      name: "description",
      content:
        "Professional content creation agency specializing in social media, video production, and digital marketing.",
    },
  ];
}

const portfolioItems = [
  {
    id: 1,
    title: "Fashion Brand Social Media Campaign",
    category: "Social Media",
    client: "StyleCraft Fashion",
    deliverables: "30 Instagram posts, 15 Reels, 20 Stories",
    results: "300% engagement increase",
    imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    title: "Tech Startup Product Launch Video",
    category: "Video Production",
    client: "TechFlow Solutions",
    deliverables: "2-minute product video, 5 short teasers",
    results: "1M+ views, 15% conversion rate",
    imageUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop",
  },
  {
    id: 3,
    title: "Fitness Influencer Content Package",
    category: "Full Service",
    client: "FitLife Pro",
    deliverables: "60-day content calendar, 90 pieces of content",
    results: "50K new followers in 2 months",
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop",
  },
  {
    id: 4,
    title: "Restaurant Social Media Management",
    category: "Social Media + Writing",
    client: "GourmetHub",
    deliverables: "Daily posts, stories, blog content",
    results: "200% increase in reservations",
    imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop",
  },
  {
    id: 5,
    title: "E-commerce Brand Paid Promotion",
    category: "Paid Promotions",
    client: "EcoWear",
    deliverables: "Influencer campaign with 10 creators",
    results: "₹50L in attributed sales",
    imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
  },
  {
    id: 6,
    title: "Corporate LinkedIn Content Series",
    category: "Content Writing",
    client: "FinServe",
    deliverables: "50 LinkedIn posts, 10 articles",
    results: "500% profile view increase",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
  },
];

const testimonials = [
  {
    id: 1,
    quote:
      "Monarch transformed our social media presence completely. Their creative approach and consistent delivery helped us grow from 5K to 100K followers in just 4 months. Highly recommended!",
    author: "Priya Sharma",
    role: "Founder @ StyleCraft Fashion",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "The video production quality is outstanding. They delivered our product launch video ahead of schedule and it exceeded all expectations. The ROI was incredible.",
    author: "Rahul Verma",
    role: "CEO @ TechFlow Solutions",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "Working with Monarch has been seamless. Their content writing team understands our brand voice perfectly, and the results speak for themselves - 3x increase in website traffic!",
    author: "Anjali Mehta",
    role: "Marketing Head @ FinServe",
    rating: 5,
  },
  {
    id: 4,
    quote:
      "Best decision we made was partnering with Monarch for our influencer campaign. They managed everything professionally and we saw immediate impact on sales.",
    author: "Karan Singh",
    role: "Brand Manager @ FitLife",
    rating: 5,
  },
  {
    id: 5,
    quote:
      "From strategy to execution, Monarch's team is top-notch. They don't just create content; they create content that converts. Our engagement rates have never been higher.",
    author: "Sneha Patel",
    role: "Social Media Manager @ GourmetHub",
    rating: 5,
  },
  {
    id: 6,
    quote:
      "Reliable, creative, and professional. Monarch handles our entire content calendar and we've been able to focus on other aspects of our business. Game-changer!",
    author: "Vikram Desai",
    role: "Founder @ EcoWear",
    rating: 5,
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <PublicHeader />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>MONARCH</h1>
          <p className={styles.heroSubtitle}>Content That Commands Attention</p>
          <p className={styles.heroDescription}>
            We are a team of content creators, video editors, writers, and social media specialists helping brands
            dominate digital platforms.
          </p>

          <div className={styles.heroStats}>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>500+</span>
              <span className={styles.statLabel}>Projects Delivered</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>200+</span>
              <span className={styles.statLabel}>Happy Clients</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>50+</span>
              <span className={styles.statLabel}>Active Creators</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>10+</span>
              <span className={styles.statLabel}>Platforms Covered</span>
            </div>
          </div>

          <div className={styles.heroButtons}>
            <a href="#portfolio">
              <button className={styles.primaryButton}>View Our Work</button>
            </a>
            <Link to="/contact">
              <button className={styles.secondaryButton}>Get Started</button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className={styles.services} id="services">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>What We Do</h2>
            <p className={styles.sectionSubtitle}>Full-service content creation for the digital age</p>
          </div>

          <div className={styles.servicesGrid}>
            <div className={styles.serviceCard}>
              <Camera className={styles.serviceIcon} />
              <h3 className={styles.serviceTitle}>Social Media Content</h3>
              <ul className={styles.serviceList}>
                <li>Platform-specific content creation</li>
                <li>Reels, Stories, Posts, Carousels</li>
                <li>Trend analysis and implementation</li>
                <li>Instagram, YouTube, LinkedIn, Twitter/X</li>
              </ul>
              <a href="#contact" className={styles.serviceLink}>
                Learn More →
              </a>
            </div>

            <div className={styles.serviceCard}>
              <Video className={styles.serviceIcon} />
              <h3 className={styles.serviceTitle}>Video Editing & Production</h3>
              <ul className={styles.serviceList}>
                <li>Professional video editing</li>
                <li>Motion graphics and animations</li>
                <li>Color grading and sound design</li>
                <li>YouTube videos, Reels, TikToks, Ads</li>
              </ul>
              <a href="#contact" className={styles.serviceLink}>
                Learn More →
              </a>
            </div>

            <div className={styles.serviceCard}>
              <PenTool className={styles.serviceIcon} />
              <h3 className={styles.serviceTitle}>Content Writing & Copywriting</h3>
              <ul className={styles.serviceList}>
                <li>Blog posts and articles</li>
                <li>Social media captions</li>
                <li>Script writing</li>
                <li>SEO-optimized content</li>
              </ul>
              <a href="#contact" className={styles.serviceLink}>
                Learn More →
              </a>
            </div>

            <div className={styles.serviceCard}>
              <Calendar className={styles.serviceIcon} />
              <h3 className={styles.serviceTitle}>Content Strategy & Planning</h3>
              <ul className={styles.serviceList}>
                <li>Content calendars</li>
                <li>Platform strategy</li>
                <li>Audience analysis</li>
                <li>Performance tracking</li>
              </ul>
              <a href="#contact" className={styles.serviceLink}>
                Learn More →
              </a>
            </div>

            <div className={styles.serviceCard}>
              <Crown className={styles.serviceIcon} />
              <h3 className={styles.serviceTitle}>Brand Development</h3>
              <ul className={styles.serviceList}>
                <li>Visual identity creation</li>
                <li>Brand voice development</li>
                <li>Style guide creation</li>
                <li>Consistent brand storytelling</li>
              </ul>
              <a href="#contact" className={styles.serviceLink}>
                Learn More →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className={styles.process}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>How We Work</h2>
            <p className={styles.sectionSubtitle}>From concept to delivery - our proven process</p>
          </div>

          <div className={styles.processTimeline}>
            <div className={styles.processStep}>
              <div className={styles.processIconWrapper}>
                <Lightbulb className={styles.processIcon} />
              </div>
              <h3 className={styles.processTitle}>Discovery & Strategy</h3>
              <p className={styles.processDescription}>
                Initial consultation, goals alignment, audience research, and platform selection
              </p>
              <span className={styles.processTimeline}>Day 1-2</span>
            </div>

            <div className={styles.processStep}>
              <div className={styles.processIconWrapper}>
                <Palette className={styles.processIcon} />
              </div>
              <h3 className={styles.processTitle}>Creative Ideation</h3>
              <p className={styles.processDescription}>
                Concept development, mood boards, script drafting, and style direction
              </p>
              <span className={styles.processTimeline}>Day 3-5</span>
            </div>

            <div className={styles.processStep}>
              <div className={styles.processIconWrapper}>
                <Camera className={styles.processIcon} />
              </div>
              <h3 className={styles.processTitle}>Production</h3>
              <p className={styles.processDescription}>
                Content filming, raw asset collection, photography, and resource gathering
              </p>
              <span className={styles.processTimeline}>Day 6-10</span>
            </div>

            <div className={styles.processStep}>
              <div className={styles.processIconWrapper}>
                <Scissors className={styles.processIcon} />
              </div>
              <h3 className={styles.processTitle}>Post-Production</h3>
              <p className={styles.processDescription}>
                Video editing, color grading, sound design, and copy refinement
              </p>
              <span className={styles.processTimeline}>Day 11-14</span>
            </div>

            <div className={styles.processStep}>
              <div className={styles.processIconWrapper}>
                <CheckCircle className={styles.processIcon} />
              </div>
              <h3 className={styles.processTitle}>Review & Delivery</h3>
              <p className={styles.processDescription}>
                Client review, revisions (up to 2 rounds), final delivery, and performance setup
              </p>
              <span className={styles.processTimeline}>Day 15-17</span>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className={styles.portfolio} id="portfolio">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Our Work</h2>
            <p className={styles.sectionSubtitle}>Creativity that converts</p>
          </div>

          <div className={styles.portfolioGrid}>
            {portfolioItems.map((item) => (
              <div key={item.id} className={styles.portfolioCard}>
                <img src={item.imageUrl} alt={item.title} className={styles.portfolioImage} />
                <div className={styles.portfolioContent}>
                  <span className={styles.portfolioBadge}>{item.category}</span>
                  <h3 className={styles.portfolioTitle}>{item.title}</h3>
                  <p className={styles.portfolioClient}>Client: {item.client}</p>
                  <p className={styles.portfolioDeliverables}>{item.deliverables}</p>
                  <p className={styles.portfolioResults}>📈 {item.results}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className={styles.testimonials}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>What Our Clients Say</h2>
            <p className={styles.sectionSubtitle}>Success stories from brands we've helped grow</p>
          </div>

          <div className={styles.testimonialsGrid}>
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className={styles.testimonialCard}>
                <p className={styles.testimonialQuote}>"{testimonial.quote}"</p>
                <div className={styles.testimonialAuthor}>
                  <div className={styles.testimonialAvatar}>{testimonial.author.charAt(0)}</div>
                  <div className={styles.testimonialInfo}>
                    <div className={styles.testimonialName}>{testimonial.author}</div>
                    <div className={styles.testimonialRole}>{testimonial.role}</div>
                    <div className={styles.testimonialRating}>
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className={styles.whyChoose}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Why Brands Choose Monarch</h2>
          </div>

          <div className={styles.reasonsGrid}>
            <div className={styles.reasonCard}>
              <Users className={styles.reasonIcon} />
              <h3 className={styles.reasonTitle}>Expert Team</h3>
              <p className={styles.reasonDescription}>
                50+ experienced creators, editors, and writers with proven track records across industries
              </p>
            </div>

            <div className={styles.reasonCard}>
              <Clock className={styles.reasonIcon} />
              <h3 className={styles.reasonTitle}>Fast Turnaround</h3>
              <p className={styles.reasonDescription}>
                Average delivery in 2-3 weeks with dedicated project management and clear communication
              </p>
            </div>

            <div className={styles.reasonCard}>
              <TrendingUp className={styles.reasonIcon} />
              <h3 className={styles.reasonTitle}>Results-Driven</h3>
              <p className={styles.reasonDescription}>
                We focus on metrics that matter - engagement, conversions, and ROI for your brand
              </p>
            </div>

            <div className={styles.reasonCard}>
              <Infinity className={styles.reasonIcon} />
              <h3 className={styles.reasonTitle}>End-to-End Service</h3>
              <p className={styles.reasonDescription}>
                From strategy to execution to performance tracking - we handle everything
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <h2 className={styles.ctaTitle}>Ready to Create Content That Converts?</h2>
          <p className={styles.ctaSubtitle}>Let's build something amazing together</p>
          <div className={styles.ctaButtons}>
            <Link to="/contact">
              <button className={styles.primaryButton}>Start Your Project</button>
            </Link>
            <Link to="/contact">
              <button className={styles.secondaryButton}>Schedule a Call</button>
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
