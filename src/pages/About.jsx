import React from 'react';
import { Users, Heart, Target, Zap, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero" style={{ minHeight: '70vh', paddingTop: '140px' }}>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge__dot" />
              <span>Our Story & Mission</span>
            </div>
            <h1 style={{ marginBottom: '1rem' }}>About <span style={{ background: 'linear-gradient(135deg, #1E88E5, #64B5F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>ProfitKORE</span></h1>
            <p className="lead">We believe small businesses deserve access to the same powerful technology as large corporations—without the complexity or overwhelming cost.</p>
            
            <div style={{ display: 'flex', gap: '2rem', marginTop: '3rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: '800', background: 'linear-gradient(135deg, #1E88E5, #64B5F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Austin, TX</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Based</div>
              </div>
              <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }} />
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: '800', background: 'linear-gradient(135deg, #1E88E5, #64B5F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>2 Founders</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Family Team</div>
              </div>
              <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }} />
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: '800', background: 'linear-gradient(135deg, #1E88E5, #64B5F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>100%</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Committed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Story Section */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Journey</span>
            <h2>Built by Business Owners, <span className="text-gradient">For Business Owners</span></h2>
            <p style={{ marginTop: '1rem', fontSize: '1.05rem' }}>We've lived in the shoes of small business owners, and we understand the struggle.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3.5rem', alignItems: 'center', marginTop: '3.5rem' }}>
            <div>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: '1.9', marginBottom: '1.75rem' }}>
                Founded in the Austin, Texas area by Korey Reineke and KB Parker, our mission is simple: to help small businesses capture more opportunities, operate more efficiently, and increase profits through smart, affordable AI automation.
              </p>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: '1.9', marginBottom: '1.75rem' }}>
                We're passionate about giving business owners the ability to grow without the stress—so they can build their business and protect the quality of life they've worked so hard to create.
              </p>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: '1.9' }}>
                We also understand that AI automation is still new—and often misunderstood—for many small business owners. That's why we take the time to educate, demonstrate, and walk alongside each client step by step.
              </p>
            </div>

            <div style={{ position: 'relative' }}>
              <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '3.5rem 2.5rem', background: 'linear-gradient(135deg, rgba(30,136,229,0.15), rgba(100,181,246,0.05))', backdropFilter: 'blur(12px)', border: '1px solid rgba(30,136,229,0.25)' }}>
                <div style={{ 
                  width: '64px', 
                  height: '64px', 
                  background: 'var(--accent)', 
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.75rem'
                }}>
                  <Users size={32} color="var(--primary-dark)" strokeWidth={1.5} />
                </div>
                <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem', color: 'var(--white)' }}>Why We Started</h3>
                <p style={{ color: 'var(--panel-light)', lineHeight: '1.8', fontSize: '1rem' }}>
                  We're a family-run business, mother and son, and we've spent our lives in and around family businesses. We understand what it's like to be busy, pulled in every direction, and still trying to keep up with everything.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Challenge Section */}
      <section style={{ background: 'linear-gradient(135deg, rgba(30,136,229,0.08) 0%, rgba(30,136,229,0.02) 100%)', paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">The Reality</span>
            <h2>The Challenge Small Businesses Face</h2>
            <p style={{ marginTop: '1rem', fontSize: '1.05rem' }}>Today's competitive landscape requires more than just hard work.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2.5rem', maxWidth: '1000px', margin: '3.5rem auto 0' }}>
            <div className="glass-card" style={{ borderLeft: '3px solid #1E88E5', textAlign: 'left', padding: '2.5rem' }}>
              <div className="icon-wrapper" style={{ background: 'rgba(30,136,229,0.15)', color: '#1E88E5', width: '56px', height: '56px', margin: '0 0 1.5rem 0' }}>
                <Zap size={28} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Larger Companies Move Faster</h3>
              <p>They're leveraging AI and automation to respond instantly and dominate markets.</p>
            </div>

            <div className="glass-card" style={{ borderLeft: '3px solid #FF9800', textAlign: 'left', padding: '2.5rem' }}>
              <div className="icon-wrapper" style={{ background: 'rgba(255,152,0,0.15)', color: '#FF9800', width: '56px', height: '56px', margin: '0 0 1.5rem 0' }}>
                <Target size={28} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Owners Are Left Behind</h3>
              <p>Without the time, tools, or technical knowledge needed to compete effectively.</p>
            </div>

            <div className="glass-card" style={{ borderLeft: '3px solid #F44336', textAlign: 'left', padding: '2.5rem' }}>
              <div className="icon-wrapper" style={{ background: 'rgba(244,67,54,0.15)', color: '#F44336', width: '56px', height: '56px', margin: '0 0 1.5rem 0' }}>
                <AlertTriangle size={28} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>DIY Tools Fall Short</h3>
              <p>Complicated, disconnected, and time-consuming. Real solutions are expensive.</p>
            </div>

            <div className="glass-card" style={{ borderLeft: '3px solid #4CAF50', textAlign: 'left', padding: '2.5rem' }}>
              <div className="icon-wrapper" style={{ background: 'rgba(76,175,80,0.15)', color: '#4CAF50', width: '56px', height: '56px', margin: '0 0 1.5rem 0' }}>
                <CheckCircle2 size={28} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>That's Where We Come In</h3>
              <p>Built specifically for small businesses working hard every day.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Promise Section */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Commitment</span>
            <h2>Our <span className="text-gradient">Promise</span></h2>
          </div>

          <div style={{ 
            background: 'linear-gradient(135deg, var(--accent), var(--primary))',
            padding: 'clamp(2.5rem, 5vw, 4rem)',
            borderRadius: '24px',
            marginTop: '3.5rem',
            marginBottom: '3.5rem',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ position: 'absolute', top: '-50%', right: '-10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
            
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h3 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', marginBottom: '1.5rem', color: 'var(--white)', lineHeight: '1.3' }}>
                We Don't Just Install Automation
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.95)', fontSize: '1.05rem', marginBottom: '1.5rem', lineHeight: '1.8', maxWidth: '700px' }}>
                We build systems that genuinely make a difference in your business and your life. When you work with us, you're not just getting a service, you're gaining a partner who is invested in your success.
              </p>
              <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1rem', lineHeight: '1.8' }}>
                Every missed call could be a lost customer. Every delay could mean lost revenue. That's why we care deeply about what we do. Our goal is simple: to help you capture every opportunity, serve every customer with professionalism, and give you back the time and peace of mind you deserve.
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.75rem' }}>
            <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', padding: '2rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', transition: 'all 0.3s' }} className="hover-lift">
              <div style={{ 
                background: 'rgba(233, 30, 99, 0.15)',
                color: '#E91E63',
                padding: '1rem',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                width: '56px',
                height: '56px'
              }}>
                <Heart size={28} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', color: 'var(--white)' }}>We Understand Your Pressure</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.6' }}>
                  We've been there. We know what it's like to be busy, pulled in every direction, and still trying to keep up with calls, customers, and everything else.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', padding: '2rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', transition: 'all 0.3s' }} className="hover-lift">
              <div style={{ 
                background: 'rgba(76, 175, 80, 0.15)',
                color: '#4CAF50',
                padding: '1rem',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                width: '56px',
                height: '56px'
              }}>
                <Target size={28} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', color: 'var(--white)' }}>We Build For You, Not Against You</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.6' }}>
                  We take the time to understand your business, your goals, and how you want to serve your customers. Then we build systems that work for you quietly and reliably in the background.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', padding: '2rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', transition: 'all 0.3s' }} className="hover-lift">
              <div style={{ 
                background: 'rgba(255, 193, 7, 0.15)',
                color: '#FFC107',
                padding: '1rem',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                width: '56px',
                height: '56px'
              }}>
                <Zap size={28} />
              </div>
              <div>
                <h4 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', color: 'var(--white)' }}>We Deliver Real Results</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.6' }}>
                  If your phone is constantly ringing, your team is stretched thin, or you know you're missing opportunities—we're here to fix that and help you compete.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section style={{ background: 'linear-gradient(135deg, rgba(30,136,229,0.08) 0%, rgba(30,136,229,0.02) 100%)', paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Difference</span>
            <h2>Why Choose <span className="text-gradient">ProfitKORE?</span></h2>
            <p style={{ marginTop: '1rem', fontSize: '1.05rem' }}>What truly sets us apart from the competition.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', marginTop: '3.5rem', maxWidth: '1050px', margin: '3.5rem auto 0' }}>
            <div className="glass-card" style={{ textAlign: 'center' }}>
              <div className="icon-wrapper" style={{ background: 'rgba(33, 150, 243, 0.2)', color: '#2196F3', width: '72px', height: '72px', margin: '0 auto 1.75rem' }}>
                <Users size={36} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>Family-Run Business</h3>
              <p style={{ fontSize: '1rem' }}>Mother and son team that understands the real challenges of running a business—because we've lived it every day.</p>
            </div>

            <div className="glass-card" style={{ textAlign: 'center' }}>
              <div className="icon-wrapper" style={{ background: 'rgba(76, 175, 80, 0.2)', color: '#4CAF50', width: '72px', height: '72px', margin: '0 auto 1.75rem' }}>
                <CheckCircle2 size={36} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>Real-World Experience</h3>
              <p style={{ fontSize: '1rem' }}>Years of actual business experience inform everything we do. We know what works and what doesn't work in the real world.</p>
            </div>

            <div className="glass-card" style={{ textAlign: 'center' }}>
              <div className="icon-wrapper" style={{ background: 'rgba(255, 152, 0, 0.2)', color: '#FF9800', width: '72px', height: '72px', margin: '0 auto 1.75rem' }}>
                <Zap size={36} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>Solutions That Work</h3>
              <p style={{ fontSize: '1rem' }}>Not complicated. Not out of reach. Just technology that works for you and your business from day one.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values Section */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
            <div>
              <span className="section-label">Our Direction</span>
              <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', marginBottom: '2rem', lineHeight: '1.2' }}>Our <span className="text-gradient">Mission</span></h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: '1.9', marginBottom: '1.75rem' }}>
                Our mission is to help business owners build something that actually works for them—something steady, intentional, and built to last the test of time.
              </p>
              <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
                We take care of the technology, the calls, and the follow-up happening in the background, so you can stay focused on your customers, your business, and the time that matters most outside of it.
              </p>
            </div>

            <div style={{ background: 'linear-gradient(135deg, rgba(30,136,229,0.15), rgba(100,181,246,0.05))', padding: '3rem', borderRadius: '20px', border: '1px solid rgba(30,136,229,0.15)' }}>
              <h3 style={{ fontSize: '1.75rem', marginBottom: '2.5rem', color: 'var(--white)' }}>We Deliver!</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {[
                  'Proven automation strategies',
                  'Tailored solutions for every business',
                  'Affordable pricing options',
                  'Fast and seamless implementation',
                  'Ongoing support and optimization'
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                    <div style={{ 
                      background: 'linear-gradient(135deg, var(--accent), #64B5F6)',
                      borderRadius: '50%',
                      width: '28px',
                      height: '28px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: '1px'
                    }}>
                      <CheckCircle2 size={16} color="var(--primary-dark)" strokeWidth={2.5} />
                    </div>
                    <span style={{ fontSize: '1.05rem', color: 'var(--panel-light)', lineHeight: '1.5' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section style={{ paddingTop: '3.5rem', paddingBottom: '3.5rem' }}>
        <div className="container">
          <div className="final-cta">
            <div className="final-cta__inner">
              <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}>Ready to Transform Your Business?</h2>
              <p style={{ fontSize: '1.05rem', marginBottom: '2.5rem' }}>Let's talk about how ProfitKORE can help you capture more opportunities, reduce stress, and grow without the overwhelm.</p>
              <div className="final-cta__buttons">
                <a href="/contact" className="cta-button" style={{ display: 'inline-flex', gap: '0.75rem' }}>
                  Get Started Today
                  <ArrowRight size={18} />
                </a>
                <a href="/service" className="cta-button cta-button--outline">
                  View Pricing
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
