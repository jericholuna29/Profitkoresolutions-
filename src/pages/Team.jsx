import React from 'react';
import { TrendingUp, Users, Zap, Award, MapPin, Clock, CheckCircle2, DollarSign, Rocket, Target, ArrowRight } from 'lucide-react';

export default function Team() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero" style={{ minHeight: '70vh', paddingTop: '140px' }}>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge__dot" />
              <span>Top Sales Agents</span>
            </div>
            <h1 style={{ marginBottom: '1rem' }}>Join Our <span style={{ background: 'linear-gradient(135deg, #1E88E5, #64B5F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Winning Team</span></h1>
            <p className="lead">The opportunity is now. Don't miss out. Become an AI Business Consultant and earn uncapped commissions with residual income.</p>
            
            <a href="#request" className="cta-button" style={{ marginTop: '2.5rem', display: 'inline-flex', gap: '0.75rem' }}>
              REQUEST OPPORTUNITY PACKAGE
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* The Opportunity Section */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">How It Works</span>
            <h2>The Opportunity That Works For You</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '3rem', maxWidth: '1000px', margin: '3.5rem auto 0', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {[
                { icon: Target, title: 'We Train You', desc: 'Proven systems and coaching to set you up for success' },
                { icon: Users, title: 'You Consult', desc: 'Consult with business owners who need our solutions' },
                { icon: Zap, title: 'We Implement', desc: 'Our team onboards and implements for your clients' },
                { icon: TrendingUp, title: 'You Earn', desc: 'Top commissions + residuals + bonuses' }
              ].map((step, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '56px',
                    height: '56px',
                    background: 'linear-gradient(135deg, rgba(30,136,229,0.2), rgba(100,181,246,0.1))',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent)',
                    flexShrink: 0,
                    border: '1px solid rgba(30,136,229,0.3)'
                  }}>
                    <step.icon size={28} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--white)' }}>{step.title}</h4>
                    <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: 'linear-gradient(135deg, var(--accent), var(--primary))', padding: '3rem', borderRadius: '24px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-40%', right: '-20%', width: '350px', height: '350px', background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
              
              <div style={{ position: 'relative', zIndex: 1 }}>
                <h3 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', color: 'var(--white)', lineHeight: '1.3' }}>
                  Unmatched Earnings Potential
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)', marginBottom: '0.5rem', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase' }}>NO UPFRONT COSTS</div>
                    <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1rem', lineHeight: '1.6' }}>
                      You do not ever pay to be a partner. We pay you.
                    </p>
                  </div>

                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '1.5rem' }}>
                    <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)', marginBottom: '0.5rem', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase' }}>WE BUILD LONG-TERM PARTNERSHIPS</div>
                    <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1rem', lineHeight: '1.6' }}>
                      Together. Your success is our success.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section style={{ background: 'linear-gradient(135deg, rgba(30,136,229,0.08) 0%, rgba(30,136,229,0.02) 100%)', paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.5rem', maxWidth: '1050px', margin: '0 auto' }}>
            <div className="glass-card" style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                background: 'rgba(30, 136, 229, 0.15)', 
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                color: '#1E88E5'
              }}>
                <Zap size={40} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: 'var(--white)' }}>AI-Powered Solutions</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Proven solutions that drive real results for your clients.</p>
            </div>

            <div className="glass-card" style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                background: 'rgba(76, 175, 80, 0.15)', 
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                color: '#4CAF50'
              }}>
                <DollarSign size={40} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: 'var(--white)' }}>High Commissions</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Top-tier commissions with uncapped income potential plus residuals.</p>
            </div>

            <div className="glass-card" style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                background: 'rgba(255, 152, 0, 0.15)', 
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                color: '#FF9800'
              }}>
                <Award size={40} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: 'var(--white)' }}>You Close. You Earn.</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>We handle onboarding and implementation. You focus on selling.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Full Support Section */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">What You Get</span>
            <h2>Full Support, <span className="text-gradient">Zero Tech Stress</span></h2>
            <p style={{ marginTop: '1rem', fontSize: '1.05rem' }}>Our expert implementation teams handle everything from onboarding to ongoing support.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', marginTop: '3.5rem' }}>
            {[
              { icon: CheckCircle2, title: 'Real Results For Clients', desc: 'More leads, more conversions, more revenue for every client you bring.' },
              { icon: Rocket, title: 'Proven Systems', desc: 'Battle-tested processes and proven systems to close deals fast.' },
              { icon: Users, title: 'Expert Support Team', desc: 'Our implementation teams handle onboarding and ongoing client support.' },
              { icon: TrendingUp, title: 'Ongoing Coaching', desc: 'Continuous training and coaching to help you reach your goals.' }
            ].map((item, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', padding: '2rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', borderLeft: '3px solid var(--accent)' }}>
                <div style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '2px' }}>
                  <item.icon size={32} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--white)' }}>{item.title}</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agent Benefits Section */}
      <section style={{ background: 'linear-gradient(135deg, rgba(30,136,229,0.08) 0%, rgba(30,136,229,0.02) 100%)', paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Agent Advantages</span>
            <h2>What You Get As A PKS <span className="text-gradient">Agent</span></h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginTop: '3.5rem', maxWidth: '1100px', margin: '3.5rem auto 0' }}>
            {[
              { icon: DollarSign, title: 'High Commissions', desc: 'Top-tier commissions with uncapped earning potential.' },
              { icon: MapPin, title: '100% Remote', desc: 'Work from anywhere in the U.S. on your schedule.' },
              { icon: Award, title: 'High-Ticket Opportunity', desc: 'Help businesses invest in solutions that transform and grow.' },
              { icon: TrendingUp, title: 'High Income Potential', desc: 'Uncapped earning potential with recurring revenue and bonuses.' },
              { icon: Rocket, title: 'Training Provided', desc: 'Proven systems, coaching, and ongoing support included.' },
              { icon: Zap, title: 'Tech Handled', desc: 'Expert tech teams onboard and implement. You focus on selling.' },
              { icon: Clock, title: 'P/T or F/T Flexibility', desc: 'Choose your goals. We\'ll help you achieve them.' },
              { icon: Users, title: 'Partnership Mentality', desc: 'We build long-term partnerships—together we succeed.' }
            ].map((benefit, idx) => (
              <div key={idx} className="glass-card" style={{ textAlign: 'center' }}>
                <div style={{ 
                  width: '64px', 
                  height: '64px', 
                  background: 'rgba(30, 136, 229, 0.15)',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  color: 'var(--accent)'
                }}>
                  <benefit.icon size={32} />
                </div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem', color: 'var(--white)' }}>{benefit.title}</h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* We're Looking For Section */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">The Ideal Fit</span>
            <h2>We're Looking For <span className="text-gradient">Self-Motivated Overachievers</span></h2>
            <p style={{ marginTop: '1rem', fontSize: '1.05rem' }}>Coachable. Driven. Competitive. B2B. Ready to win.</p>
          </div>

          <div style={{ maxWidth: '800px', margin: '3.5rem auto 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
              {[
                'Self-motivated and driven',
                'Comfortable with B2B sales',
                'Coachable mindset',
                'Competitive nature',
                'Sales experience preferred',
                'Ready to win'
              ].map((trait, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1.5rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px' }}>
                  <CheckCircle2 size={24} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  <span style={{ fontSize: '1.05rem', color: 'var(--panel-light)' }}>{trait}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Be Part of Something Bigger */}
      <section style={{ background: 'linear-gradient(135deg, rgba(30,136,229,0.08) 0%, rgba(30,136,229,0.02) 100%)', paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.5rem', lineHeight: '1.2' }}>
              Be Part of Something <span className="text-gradient">Bigger</span>
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.9', marginBottom: '2rem' }}>
              Join the PKS Team Today! More Freedom. More Income. More Impact. More You.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '3rem' }}>
              {[
                { label: 'MORE FREEDOM', icon: Rocket },
                { label: 'MORE INCOME', icon: DollarSign },
                { label: 'MORE IMPACT', icon: TrendingUp },
                { label: 'MORE YOU', icon: Users }
              ].map((item, idx) => (
                <div key={idx} style={{ padding: '2rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(30,136,229,0.3)', borderRadius: '16px' }}>
                  <item.icon size={32} style={{ color: 'var(--accent)', margin: '0 auto 1rem' }} />
                  <div style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--white)', letterSpacing: '1px' }}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section style={{ paddingTop: '3.5rem', paddingBottom: '3.5rem' }}>
        <div className="container">
          <div className="final-cta">
            <div className="final-cta__inner">
              <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}>Ready to Join the Team?</h2>
              <p style={{ fontSize: '1.05rem', marginBottom: '2.5rem' }}>Don't miss this opportunity. Request your opportunity package today and start your journey to uncapped income potential.</p>
              <div className="final-cta__buttons">
                <a href="#enroll" className="cta-button" style={{ display: 'inline-flex', gap: '0.75rem' }}>
                  ENROLL NOW
                  <ArrowRight size={18} />
                </a>
                <a href="/contact" className="cta-button cta-button--outline">
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
