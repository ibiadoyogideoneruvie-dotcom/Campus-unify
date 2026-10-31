import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { DELTA_INSTITUTIONS } from '../data/mockData';
import {
  Sparkles,
  Users,
  MessageCircle,
  ShoppingBag,
  Gamepad2,
  GraduationCap,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe,
  Heart,
  Award,
} from 'lucide-react';

export const LandingPage = ({ onEnterApp }) => {
  const { openAuth } = useAuth();
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const FAQS = [
    {
      q: 'Which institutions are currently supported on CampusUnify?',
      a: 'CampusUnify natively supports all public, state, federal, and accredited private tertiary institutions across Delta State, including DELSU (Abraka & Oleh), FUPRE (Effurun), Dennis Osadebay University (Asaba), DSUST (Ozoro), UNIDEL (Agbor), Delta State Poly Otefe and Ogwashi-Uku, COE Warri, PTI Effurun, and more. Architecture is built for expansion nationwide.',
    },
    {
      q: 'Can aspirants and newly admitted freshmen join the platform?',
      a: 'Absolutely! CampusUnify features dedicated channels and guidance specifically for aspirants (JAMB cut-offs, post-UTME screening past questions, admission status updates) and newly admitted students (acceptance fee payment guides, clearance procedures, accommodation guides).',
    },
    {
      q: 'How does the student marketplace handle buyer/seller safety?',
      a: 'Listings are linked directly to verified student profiles and campuses. Students can chat in real-time, view the seller’s verified university department, and arrange safe in-person campus pickups without intermediary fees.',
    },
    {
      q: 'Are the games in the Gaming Zone actually playable?',
      a: 'Yes! You can play interactive live games right inside the platform: General Knowledge Trivia (Delta State history and Nigerian culture), Word Challenge (Campus anagrams), and Mathematics Challenge. Winning games directly earns you points on the statewide Leaderboard!',
    },
    {
      q: 'Is my student email or phone number public?',
      a: 'No. CampusUnify gives every student granular privacy controls in their Settings. You can choose whether your phone number or email is visible to peers, or communicate entirely through end-to-end platform messaging.',
    },
  ];

  const TESTIMONIALS = [
    {
      name: 'Ejiro Oghenekaro',
      school: 'Delta State University, Abraka (DELSU)',
      level: '300L Computer Science',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
      text: 'CampusUnify completely changed how tech students collaborate across DELSU campuses. I met my hackathon teammates and found a great room near Site III in two days!',
    },
    {
      name: 'Blessing Chukwuma',
      school: 'Federal University of Petroleum Resources (FUPRE)',
      level: '400L Petroleum Engineering',
      avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&auto=format&fit=crop&q=80',
      text: 'The academic hub and research grants shared here helped me secure my final-year project sponsorship. Having verified student profiles makes trading textbooks and gear 100% safe.',
    },
    {
      name: 'Kome Asagba',
      school: 'Dennis Osadebay University (DOU), Asaba',
      level: '200L Mass Communication',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
      text: 'From streaming campus radio updates to organizing inter-varsity football debates, CampusUnify feels like a modern tech startup built by Nigerian students for Nigerian students.',
    },
  ];

  return (
    <div style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)', minHeight: '100vh' }}>
      {/* 1. HERO SECTION */}
      <section
        style={{
          position: 'relative',
          padding: '100px 24px 80px',
          textAlign: 'center',
          overflow: 'hidden',
          background: 'radial-gradient(circle at 50% 20%, rgba(58, 134, 255, 0.15) 0%, rgba(8, 12, 22, 0) 70%)',
        }}
      >
        <div style={{ maxWidth: '960px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
          {/* Top Pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(58, 134, 255, 0.12)',
              border: '1px solid rgba(58, 134, 255, 0.3)',
              marginBottom: '24px',
              fontSize: '0.82rem',
              fontWeight: 600,
              color: 'var(--accent-cyan)',
            }}
          >
            <Sparkles size={14} />
            <span>The Premier Student Social Ecosystem of Delta State, Nigeria</span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              marginBottom: '20px',
            }}
          >
            Your Campus. Your Community.{' '}
            <span className="gradient-text">Your World.</span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              color: 'var(--text-secondary)',
              maxWidth: '720px',
              margin: '0 auto 36px',
              lineHeight: 1.6,
            }}
          >
            Connect with students, discover opportunities, share experiences, learn new skills, play interactive games, trade on campus, and explore a community built specifically for students across Delta State.
          </p>

          {/* Call to Actions */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '14px',
              flexWrap: 'wrap',
              marginBottom: '48px',
            }}
          >
            <button
              onClick={() => openAuth('register')}
              className="btn-primary"
              style={{ padding: '14px 30px', fontSize: '1rem' }}
            >
              <span>✨ Create Student Account</span>
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => openAuth('login')}
              className="btn-secondary"
              style={{ padding: '14px 26px', fontSize: '1rem' }}
            >
              <Zap size={18} color="var(--primary)" />
              <span>Student Sign In</span>
            </button>
            <button
              onClick={() => openAuth('admin')}
              className="btn-primary"
              style={{
                padding: '14px 24px',
                fontSize: '1rem',
                background: 'linear-gradient(135deg, var(--accent-pink), #ff6f91)',
                color: '#fff',
                border: 'none',
              }}
              aria-label="Admin Sign In"
            >
              <ShieldCheck size={18} />
              <span>Admin Sign In</span>
            </button>
          </div>

          {/* Social Proof Stats */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '20px',
              maxWidth: '820px',
              margin: '0 auto',
            }}
          >
            {[
              { label: 'Registered Students', val: '38,400+' },
              { label: 'Delta Institutions', val: '15 Campuses' },
              { label: 'Marketplace Volume', val: '₦14.8M+' },
              { label: 'Community Posts', val: '120k+' },
            ].map((stat, i) => (
              <div
                key={i}
                className="glass-panel"
                style={{
                  padding: '16px',
                  textAlign: 'center',
                  background: 'rgba(14, 21, 38, 0.6)',
                }}
              >
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff' }}>
                  {stat.val}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. PLATFORM INTERACTIVE PREVIEW MOCKUP */}
      <section style={{ padding: '20px 24px 80px', maxWidth: '1100px', margin: '0 auto' }}>
        <div
          className="glass-panel"
          style={{
            padding: '28px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-glow)',
            boxShadow: 'var(--shadow-glow)',
            position: 'relative',
          }}
        >
          {/* Mockup Header Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '16px',
              borderBottom: '1px solid var(--border-color)',
              marginBottom: '20px',
            }}
          >
            <div style={{ display: 'flex', gap: '6px' }}>
              <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }} />
              <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#f59e0b' }} />
              <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10b981' }} />
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              campusunify.ng • Delta State Unified Ecosystem
            </span>
            <span className="badge badge-blue">LIVE APP PREVIEW</span>
          </div>

          {/* Mockup Grid Body */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px',
            }}
          >
            {/* Feed Snippet */}
            <div style={{ background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', padding: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80"
                  alt="avatar"
                  style={{ width: '36px', height: '36px', borderRadius: '50%' }}
                />
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>Ejiro Oghenekaro (DELSU)</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Computer Science • 300L</div>
                </div>
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                🚀 Wrapped up the DELSU Hackathon 2026! Prototype testing at Site III theatre went great.
              </p>
              <div style={{ display: 'flex', gap: '6px' }}>
                <span className="badge badge-purple" style={{ fontSize: '0.65rem' }}>#DELSUHacks</span>
                <span className="badge badge-blue" style={{ fontSize: '0.65rem' }}>#TechStudents</span>
              </div>
            </div>

            {/* Marketplace Snippet */}
            <div style={{ background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span className="badge badge-green" style={{ fontSize: '0.7rem' }}>Campus Trade</span>
                <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '0.9rem' }}>₦320,000</span>
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '4px' }}>
                HP Pavilion 15 (Core i5 11th Gen)
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Seller: Blessing (FUPRE Campus, Effurun)
              </div>
              <button
                onClick={onEnterApp}
                className="btn-primary"
                style={{ width: '100%', marginTop: '12px', padding: '6px 12px', fontSize: '0.78rem' }}
              >
                Contact Seller via Chat
              </button>
            </div>

            {/* Gaming Snippet */}
            <div style={{ background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', padding: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <Gamepad2 size={18} color="var(--accent-gold)" />
                <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>Live Trivia Challenge</span>
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                "In what year was Delta State created out of former Bendel State?"
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                <span style={{ background: 'var(--bg-secondary)', padding: '6px', borderRadius: '4px', fontSize: '0.75rem', textAlign: 'center' }}>1987</span>
                <span style={{ background: 'rgba(16, 185, 129, 0.25)', border: '1px solid #10b981', color: '#10b981', padding: '6px', borderRadius: '4px', fontSize: '0.75rem', textAlign: 'center', fontWeight: 700 }}>1991 ✓</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SUPPORTED DELTA STATE INSTITUTIONS */}
      <section style={{ padding: '60px 24px', background: 'var(--bg-secondary)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '12px' }}>
            Connecting Delta State's Leading Higher Institutions
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '32px' }}>
            From universities to polytechnics and specialized colleges, our network unifies students everywhere.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '16px',
            }}
          >
            {DELTA_INSTITUTIONS.slice(0, 8).map((inst) => (
              <div
                key={inst.id}
                style={{
                  background: 'var(--bg-primary)',
                  padding: '16px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  textAlign: 'left',
                }}
              >
                <span style={{ fontSize: '1.8rem' }}>{inst.logo}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{inst.abbreviation}</div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{inst.name}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--primary)', marginTop: '2px' }}>
                    📍 {inst.city} • {inst.studentCount.toLocaleString()} Students
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CORE FEATURES OVERVIEW */}
      <section style={{ padding: '80px 24px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '14px' }}>
            Built for Every Aspect of Student Life
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '640px', margin: '0 auto' }}>
            No more switching between 6 disconnected apps. Everything you need to thrive on campus in one unified dashboard.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}
        >
          {[
            {
              icon: Users,
              title: 'Personalized Social Community',
              desc: 'Tailored feed aligned with your department and selected interests (Tech, Football, Music, Business). Like, comment, share, and build your student audience.',
              color: '#3a86ff',
            },
            {
              icon: MessageCircle,
              title: 'Real-Time Campus Messaging',
              desc: 'Chat 1-on-1 or join inter-university groups. Send files, images, voice notes, and enjoy typing indicators and online badges.',
              color: '#4cc9f0',
            },
            {
              icon: ShoppingBag,
              title: 'Student Marketplace (₦)',
              desc: 'Buy and sell gadgets, laptops, accommodation lodges, drawing boards, and provisions in Naira with direct verified student chat.',
              color: '#10b981',
            },
            {
              icon: Gamepad2,
              title: 'Playable Gaming Zone',
              desc: 'Interactive General Knowledge Trivia, Word Challenge, and Math sprints. Earn ranking points and climb the statewide university leaderboard.',
              color: '#f59e0b',
            },
            {
              icon: GraduationCap,
              title: 'Tutorial & Learning Hub',
              desc: 'Access curated courses, coding tutorials, graphics design guides, and downloadable past questions prepared by approved tutors.',
              color: '#7209b7',
            },
            {
              icon: Building2,
              title: 'School Information Centre',
              desc: 'Categorized bulletins for Aspirants (cut-offs & screenings), Freshers (clearance fees), Returning, and Final-Year graduating students.',
              color: '#f72585',
            },
          ].map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div
                key={i}
                className="glass-panel"
                style={{
                  padding: '24px',
                  background: 'var(--bg-secondary)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    background: `${feat.color}22`,
                    border: `1px solid ${feat.color}44`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={24} color={feat.color} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{feat.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section style={{ padding: '60px 24px', background: 'var(--bg-secondary)' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '36px' }}>
            How CampusUnify Works in 3 Simple Steps
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '24px',
              textAlign: 'left',
            }}
          >
            {[
              {
                step: '01',
                title: 'Register & Select Campus',
                desc: 'Sign up with your student email, pick your Delta State institution (DELSU, FUPRE, DOU, etc.), faculty, and admission status.',
              },
              {
                step: '02',
                title: 'Personalize Your Interests',
                desc: 'Select from Technology, Football, Fashion, Business, Music, and more. Our engine instantly adapts your feeds and suggested peers.',
              },
              {
                step: '03',
                title: 'Connect, Trade, Learn & Play',
                desc: 'Chat with friends, publish posts, list items on the marketplace, take tutorials, and earn badges on the student leaderboard.',
              },
            ].map((st, i) => (
              <div
                key={i}
                style={{
                  background: 'var(--bg-primary)',
                  padding: '24px',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-color)',
                  position: 'relative',
                }}
              >
                <span
                  style={{
                    fontSize: '2.5rem',
                    fontWeight: 800,
                    color: 'var(--primary)',
                    opacity: 0.3,
                    display: 'block',
                    marginBottom: '8px',
                  }}
                >
                  {st.step}
                </span>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>
                  {st.title}
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. STUDENT TESTIMONIALS */}
      <section style={{ padding: '80px 24px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '12px' }}>
            Loved by Students Across Delta State
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Here is what active students and student leaders have to say.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
          }}
        >
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="glass-panel"
              style={{
                padding: '24px',
                background: 'var(--bg-secondary)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontStyle: 'italic', lineHeight: 1.6 }}>
                "{t.text}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img
                  src={t.avatar}
                  alt={t.name}
                  style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{t.name}</div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{t.school}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--primary)' }}>{t.level}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section style={{ padding: '60px 24px 80px', background: 'var(--bg-secondary)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>
              Frequently Asked Questions
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Everything you need to know about joining and using CampusUnify.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  style={{
                    background: 'var(--bg-primary)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    overflow: 'hidden',
                  }}
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      padding: '16px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      textAlign: 'left',
                      color: 'var(--text-primary)',
                      fontWeight: 600,
                      fontSize: '0.95rem',
                    }}
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && (
                    <div
                      style={{
                        padding: '0 20px 16px',
                        color: 'var(--text-secondary)',
                        fontSize: '0.88rem',
                        lineHeight: 1.6,
                      }}
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer
        style={{
          padding: '60px 24px 30px',
          background: 'var(--bg-primary)',
          borderTop: '1px solid var(--border-color)',
        }}
      >
        <div
          style={{
            maxWidth: '1100px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '36px',
            marginBottom: '40px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'var(--grad-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontWeight: 800,
                }}
              >
                CU
              </div>
              <span style={{ fontSize: '1.2rem', fontWeight: 800 }}>CampusUnify</span>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              The digital home and premier student social ecosystem connecting university and college students across Delta State, Nigeria.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '14px' }}>Ecosystem</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <li><a href="#feed" onClick={onEnterApp}>Social Community</a></li>
              <li><a href="#marketplace" onClick={onEnterApp}>Student Marketplace</a></li>
              <li><a href="#gaming" onClick={onEnterApp}>Gaming Zone</a></li>
              <li><a href="#learning" onClick={onEnterApp}>Tutorial Centre</a></li>
              <li><a href="#school-info" onClick={onEnterApp}>School Bulletins</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '14px' }}>Supported Campuses</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <li>DELSU Abraka & Oleh</li>
              <li>FUPRE Effurun</li>
              <li>Dennis Osadebay University Asaba</li>
              <li>DSUST Ozoro & UNIDEL Agbor</li>
              <li>Delta Poly Otefe & Ogwashi-Uku</li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '14px' }}>Safety & Privacy</h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '12px' }}>
              Built with Supabase PostgreSQL Row Level Security (RLS) and strict anti-impersonation safeguards.
            </p>
            <button
              onClick={() => openAuth('register')}
              className="btn-primary"
              style={{ width: '100%', padding: '10px 16px', fontSize: '0.85rem' }}
            >
              Join the Network
            </button>
          </div>
        </div>

        <div
          style={{
            maxWidth: '1100px',
            margin: '0 auto',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
            gap: '12px',
          }}
        >
          <span>© 2026 CampusUnify. Built for students across Delta State, Nigeria.</span>
          <div style={{ display: 'flex', gap: '16px' }}>
            <span>Privacy Policy</span>
            <span>Terms of Community</span>
            <span>Code of Conduct</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
