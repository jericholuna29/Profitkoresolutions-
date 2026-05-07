import React, { useState } from 'react';
import { Phone, MessageSquare, Calendar, BarChart3, Zap, CheckCircle2, Clock, Users, TrendingUp, Shield, Smartphone, ArrowRight } from 'lucide-react';

export default function Service() {
  const [billingAnnual, setBillingAnnual] = useState(false);

  return (
    <main>
      {/* Hero Section */}
      <section className="hero" style={{ minHeight: '65vh', paddingTop: '140px' }}>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge__dot" />
              <span>Powerful Automation Solutions</span>
            </div>
            <h1>Service & <span style={{ background: 'linear-gradient(135deg, #1E88E5, #64B5F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Pricing</span></h1>
            <p className="lead">Streamline your operations and increase revenue with intelligent automation designed specifically for small businesses.</p>
          </div>
        </div>
      </section>

      {/* Service Overview Section */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.5rem', marginBottom: '5rem', maxWidth: '1050px', margin: '0 auto 5rem' }}>
            <div style={{ textAlign: 'center' }}>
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
                <Users size={40} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: 'var(--white)' }}>Focus on Customers</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Spend your time where it matters most—growing your business and serving clients.</p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                background: 'rgba(33, 150, 243, 0.15)', 
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                color: '#2196F3'
              }}>
                <Clock size={40} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: 'var(--white)' }}>Save Time</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Automate 40+ hours of work every week with intelligent systems.</p>
            </div>

            <div style={{ textAlign: 'center' }}>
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
                <TrendingUp size={40} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', color: 'var(--white)' }}>Increase Conversions</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>Never miss an opportunity and convert more leads into customers.</p>
            </div>
          </div>

          <div style={{ background: 'linear-gradient(135deg, rgba(30,136,229,0.15), rgba(100,181,246,0.05))', padding: '3rem', borderRadius: '20px', border: '1px solid rgba(30,136,229,0.2)', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--white)' }}>You take care of business</h3>
            <p style={{ fontSize: '1.15rem', color: 'var(--panel-light)', lineHeight: '1.8' }}>
              We take care of the calls. We help ensure every opportunity is captured the moment it comes in. With intelligent automation working behind the scenes, your business stays responsive, professional, and always one step ahead.
            </p>
          </div>
        </div>
      </section>

      {/* AI Is Here Section */}
      <section style={{ background: 'linear-gradient(135deg, rgba(30,136,229,0.08) 0%, rgba(30,136,229,0.02) 100%)', paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', textAlign: 'center', marginBottom: '1.5rem', lineHeight: '1.2' }}>
              <span style={{ background: 'linear-gradient(135deg, #1E88E5, #64B5F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>AI Is Here</span>
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', textAlign: 'center', lineHeight: '1.9', marginBottom: '3rem' }}>
              AI is no longer the future—it's the standard. Businesses using it are moving faster, capturing more opportunities, and leaving competitors behind. You can choose to lead or follow.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
              <div className="glass-card">
                <Clock size={40} style={{ color: 'var(--accent)', marginBottom: '1.5rem' }} />
                <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>24/7 Availability</h3>
                <p>Never miss another call or message. Our AI works around the clock.</p>
              </div>

              <div className="glass-card">
                <Phone size={40} style={{ color: 'var(--accent)', marginBottom: '1.5rem' }} />
                <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>No Missed Calls</h3>
                <p>Every call is answered instantly with a professional greeting.</p>
              </div>

              <div className="glass-card">
                <Users size={40} style={{ color: 'var(--accent)', marginBottom: '1.5rem' }} />
                <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>Customer Satisfaction</h3>
                <p>Improve satisfaction with instant responses and professional service.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Flexible Plans</span>
            <h2>Choose Your Automation Package</h2>
            <p style={{ marginTop: '1rem', fontSize: '1.05rem' }}>Every package includes white-glove setup, training, and support. Start capturing every lead and saving 40+ hours per week.</p>
          </div>

          {/* Pricing Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '3rem', maxWidth: '1000px', margin: '3.5rem auto 0' }}>
            {/* Lead Capture System */}
            <div className="glass-card" style={{ 
              padding: '2.5rem', 
              border: '1px solid rgba(30, 136, 229, 0.15)',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column'
            }}>
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--white)' }}>Lead Capture System</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Website conversion & lead capture</p>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: '800', background: 'linear-gradient(135deg, #1E88E5, #64B5F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' }}>
                  $297<span style={{ fontSize: '1.5rem', color: 'var(--text-muted)' }}>/month</span>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  Startup Fee <span style={{ color: 'var(--white)', fontWeight: '600' }}>Starting at $497</span>
                </p>
              </div>

              <div style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>Includes:</p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {['AI Chat Assistant (Website & SMS)', 'Lead Qualification & Capture', 'Smart Calendar Integrations', 'Basic Automation Flows', 'CRM Access & Contact Management', 'Website Hosting & Performance', 'Relationship Management'].map((item, idx) => (
                    <li key={idx} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.95rem', color: 'var(--panel-light)' }}>
                      <CheckCircle2 size={16} style={{ color: 'var(--accent)', marginTop: '2px', flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '2rem', textAlign: 'center', fontStyle: 'italic' }}>
                Best For: Businesses wanting website conversion and lead capture without phone automation
              </p>

              <a href="#enroll" className="cta-button" style={{ marginTop: 'auto', justifyContent: 'center', width: '100%' }}>
                ENROLL NOW
              </a>
            </div>

            {/* AI Front Desk System */}
            <div className="glass-card" style={{ 
              padding: '2.5rem', 
              border: '2px solid var(--accent)',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              background: 'linear-gradient(135deg, rgba(30,136,229,0.2), rgba(100,181,246,0.08))',
              boxShadow: '0 0 30px rgba(30, 136, 229, 0.2)'
            }}>
              <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg, var(--accent), #64B5F6)', color: 'white', padding: '0.5rem 1.5rem', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '1px' }}>
                POPULAR
              </div>

              <div style={{ marginBottom: '2rem', marginTop: '1rem' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--white)' }}>AI Front Desk System</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Complete automation with voice</p>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: '800', background: 'linear-gradient(135deg, #1E88E5, #64B5F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' }}>
                  $497<span style={{ fontSize: '1.5rem', color: 'var(--text-muted)' }}>/month</span>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  Startup Fee <span style={{ color: 'var(--white)', fontWeight: '600' }}>Starting at $997</span>
                </p>
              </div>

              <div style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>Everything in Lead Capture +</p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {['AI Voice Receptionist', 'Website Voice Chat', 'Simultaneous Call Handling', 'Missed Call Recovery', 'Call-Based Workflow Triggers', 'Calendar + CRM Integration'].map((item, idx) => (
                    <li key={idx} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.95rem', color: 'var(--panel-light)' }}>
                      <CheckCircle2 size={16} style={{ color: 'var(--accent)', marginTop: '2px', flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '2rem', textAlign: 'center', fontStyle: 'italic' }}>
                Best For: Complete automation with voice handling and scheduling
              </p>

              <a href="#enroll" className="cta-button" style={{ marginTop: 'auto', justifyContent: 'center', width: '100%' }}>
                ENROLL NOW
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ background: 'linear-gradient(135deg, rgba(30,136,229,0.08) 0%, rgba(30,136,229,0.02) 100%)', paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">What We Offer</span>
            <h2>Everything You Need to Automate and Grow</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', marginTop: '3.5rem' }}>
            {[
              { icon: Phone, title: 'AI Call Handling', desc: 'Our AI is completely customizable to sound natural, trained for your business. Answers multiple calls instantly with a professional experience every time.' },
              { icon: Smartphone, title: 'AI Voice & Smart Websites', desc: 'Upgrade your website with AI voice integration or build a new one. Create an interactive talking website that engages your customers.' },
              { icon: Calendar, title: 'Appointment Scheduling', desc: 'Never miss bookings. We schedule, follow up, handle cancellations and re-bookings with built-in or integrated calendars.' },
              { icon: BarChart3, title: 'CRM Integration', desc: 'All your data automatically syncs. Track and manage leads effortlessly with complete visibility.' },
              { icon: TrendingUp, title: 'Analytics & Insights', desc: 'Gain visibility into call performance, customer behavior, and conversion rates with detailed reporting.' },
              { icon: Zap, title: 'Custom Workflows', desc: 'Every business is different. We tailor automation to fit your exact needs and workflow requirements.' }
            ].map((feature, idx) => (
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
                  <feature.icon size={32} />
                </div>
                <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>{feature.title}</h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What It Does For You */}
      <section style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">The Impact</span>
            <h2>What It Does For <span className="text-gradient">You!</span></h2>
            <p style={{ marginTop: '1rem', fontSize: '1.05rem' }}>Never lose another opportunity. Let our team show you how to stay ahead.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.75rem', marginTop: '3.5rem', maxWidth: '1050px', margin: '3.5rem auto 0' }}>
            {[
              'Answers every incoming call instantly',
              'Engages customers with natural conversations',
              'Qualifies leads based on your criteria',
              'Books appointments directly into your calendar',
              'Sends real-time notifications to keep you updated',
              'Integrates seamlessly with your existing tools',
              'Turns your website into an interactive talking website',
              'Increases your available time',
              'Gives you back the quality of life you deserve',
              'Works 24/7/365'
            ].map((benefit, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '1.5rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', borderLeft: '3px solid var(--accent)' }}>
                <CheckCircle2 size={24} style={{ color: 'var(--accent)', marginTop: '2px', flexShrink: 0 }} />
                <span style={{ fontSize: '1.05rem', color: 'var(--panel-light)', lineHeight: '1.6' }}>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Run Your Business Smarter */}
      <section style={{ background: 'linear-gradient(135deg, rgba(30,136,229,0.08) 0%, rgba(30,136,229,0.02) 100%)', paddingTop: '5rem', paddingBottom: '5rem' }}>
        <div className="container">
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', textAlign: 'center', marginBottom: '1.5rem', lineHeight: '1.2' }}>
              <span style={{ background: 'linear-gradient(135deg, #1E88E5, #64B5F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Run Your Business Smarter</span>
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', textAlign: 'center', lineHeight: '1.9', marginBottom: '1.5rem' }}>
              Running a business is already demanding enough without constantly worrying about missed calls, unanswered messages, and inconsistent follow-up.
            </p>
            <p style={{ fontSize: '1.05rem', color: 'var(--panel-light)', textAlign: 'center', lineHeight: '1.8' }}>
              ProfitKORE Solutions helps businesses stay responsive 24/7 with intelligent systems that answer inquiries, capture opportunities, and handle follow-up consistently — so you can reduce stress, lower overhead, and stay focused on serving your customers and growing your business. <strong>This means you can focus on building your business.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section style={{ paddingTop: '3.5rem', paddingBottom: '3.5rem' }}>
        <div className="container">
          <div className="final-cta">
            <div className="final-cta__inner">
              <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}>Let's Build a System That Works for You</h2>
              <p style={{ fontSize: '1.05rem', marginBottom: '2.5rem' }}>Stop letting valuable leads slip through the cracks. With our AI-powered automation, ensure every call is answered, every lead is captured, and every opportunity is maximized.</p>
              <div className="final-cta__buttons">
                <a href="/contact" className="cta-button" style={{ display: 'inline-flex', gap: '0.75rem' }}>
                  Get Started
                  <ArrowRight size={18} />
                </a>
                <a href="#pricing" className="cta-button cta-button--outline">
                  View Plans
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
