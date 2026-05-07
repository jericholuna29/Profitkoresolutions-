import React from 'react';
import { Bot, PhoneCall, Cog, Rocket, TrendingUp, AlertTriangle, Clock, Users, Wrench, Sparkles, Activity, Key, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            {/* Status Badge */}
            <div className="hero-badge">
              <span className="hero-badge__dot" />
              <span>AI-Powered &middot; Always Online</span>
            </div>

            <h1>Your Business <span>Never Sleeps.</span></h1>
            <h2>Now Neither Do Your Calls.</h2>
            <p className="lead">ProfitKORE's Front Desk answers every call, qualifies every lead, books more jobs, and follows up automatically.</p>

            {/* Dual CTA */}
            <div className="hero-cta-row">
              <a href="#test" className="cta-button">
                <Bot size={20} />
                Test Our AI Agent
              </a>
              <a href="#consultation" className="cta-button cta-button--outline">
                Schedule a Call
              </a>
            </div>

            {/* Trust Stats */}
            <div className="hero-stats">
              <div className="hero-stat">
                <strong>24/7</strong>
                <span>Availability</span>
              </div>
              <div className="hero-stat__divider" />
              <div className="hero-stat">
                <strong>&lt; 1s</strong>
                <span>Response Time</span>
              </div>
              <div className="hero-stat__divider" />
              <div className="hero-stat">
                <strong>100%</strong>
                <span>Calls Answered</span>
              </div>
            </div>

            {/* Testimonial Cards */}
            <div className="hero-quotes">
              <div className="hero-quote-card">
                <ShieldCheck size={20} className="hero-quote-icon" />
                <p>"Your business runs on conversations. We make sure every one of them counts."</p>
              </div>
              <div className="hero-quote-card">
                <ShieldCheck size={20} className="hero-quote-icon" />
                <p>"Every call is handled. Every opportunity is captured. Without adding more to your plate."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">How It Works</span>
            <h2>A Smarter System. <span className="text-gradient">Real Results.</span></h2>
            <p>Our AI Front Desk handles the busywork so you can focus on what you do best — serving your clients.</p>
          </div>
          
          <div className="process-grid">
            <div className="glass-card process-card">
              <span className="process-step">01</span>
              <div className="icon-wrapper"><PhoneCall size={28} /></div>
              <h3>Discovery Call</h3>
              <p>We understand your business and goals.</p>
            </div>
            <div className="glass-card process-card">
              <span className="process-step">02</span>
              <div className="icon-wrapper"><Cog size={28} /></div>
              <h3>Custom Setup</h3>
              <p>We build and tailor your AI assistant.</p>
            </div>
            <div className="glass-card process-card">
              <span className="process-step">03</span>
              <div className="icon-wrapper"><Rocket size={28} /></div>
              <h3>Go Live</h3>
              <p>Launch your automated system quickly.</p>
            </div>
            <div className="glass-card process-card">
              <span className="process-step">04</span>
              <div className="icon-wrapper"><TrendingUp size={28} /></div>
              <h3>Scale &amp; Optimize</h3>
              <p>We continuously improve performance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Problems & Solutions */}
      <section>
        <div className="container">
          <div className="section-header">
            <span className="section-label">The Problem</span>
            <h2>Why Businesses <span className="text-gradient">Lose Clients</span></h2>
          </div>
          <div className="problem-solution-grid">
            <div className="problems-list">
              <div className="problem-item">
                <div className="problem-icon"><AlertTriangle size={24} /></div>
                <div>
                  <h4>Missed Opportunities</h4>
                  <p>When calls are missed, potential clients call the next number — and book with your competitor.</p>
                </div>
              </div>
              <div className="problem-item">
                <div className="problem-icon"><Clock size={24} /></div>
                <div>
                  <h4>Slow Response Times</h4>
                  <p>Even when you return calls, they have usually already booked with your competitor.</p>
                </div>
              </div>
              <div className="problem-item">
                <div className="problem-icon"><Users size={24} /></div>
                <div>
                  <h4>Overwhelmed Teams</h4>
                  <p>Immediate responses suffer when your team has too much on their plate.</p>
                </div>
              </div>
            </div>
            <div className="solution-box">
              <div className="solution-box__glow" />
              <h3>Never again lose your hard earned clients to the competition.</h3>
              <p>Test Our AI Support Agent Powered by ProfitKore Solutions</p>
              <div style={{ marginTop: '2rem' }}>
                <a href="#test" className="cta-button cta-button--light">
                  <Bot size={18} />
                  Test Our AI Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="process-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Industries</span>
            <h2>Industries We <span className="text-gradient">Supercharge</span></h2>
            <p>Tailored AI solutions that understand the specific needs and nuances of your field.</p>
          </div>
          <div className="industry-grid">
            <div className="glass-card industry-card industry-card--blue">
              <span className="industry-tag"><Wrench size={16} /> Home Services</span>
              <h3>Even if every missed call isn't a high ticket job, the numbers add up fast.</h3>
              <p>Some days it's smaller service calls, other times it's larger installs and even a few missed opportunities each week can turn into tens of thousands in lost revenue over time.</p>
              <p>When you're on a job, you can't always answer the phone—and that's where opportunities are lost. We step in as your 24/7 front desk.</p>
            </div>
            <div className="glass-card industry-card industry-card--purple">
              <span className="industry-tag"><Sparkles size={16} /> Beauty &amp; Wellness</span>
              <h3>Not every missed call is your highest priced service but your business runs on consistent bookings.</h3>
              <p>A few missed calls each day creates gaps in your schedule, and over time, those empty spots quietly add up to thousands in lost revenue.</p>
              <p>When the phone rings during an appointment, there's no good option. We take that off your plate by answering every call instantly.</p>
            </div>
            <div className="glass-card industry-card industry-card--teal">
               <span className="industry-tag"><Activity size={16} /> Medical Professionals</span>
               <h3>Not every call turns into a high value procedure, but many become long-term patients.</h3>
               <p>Even a few missed calls each week can mean lost appointments, missed treatments, and ongoing revenue that never has a chance to build.</p>
               <p>Your front desk can only handle so much. We answer every call, schedule appointments, and provide a seamless experience.</p>
            </div>
            <div className="glass-card industry-card industry-card--amber">
               <span className="industry-tag"><Key size={16} /> Rental &amp; Fleet</span>
               <h3>Not every call is a long-term or high-dollar rental, but every booking keeps your fleet producing.</h3>
               <p>Miss a few calls here and there, and those open time slots add up leaving vehicles or equipment sitting idle instead of generating consistent revenue.</p>
               <p>Every missed call is a rental that never happens. We handle every inquiry, lock in bookings, and keep your fleet producing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Imagine Section */}
      <section>
         <div className="container">
           <div className="section-header">
             <span className="section-label">The Vision</span>
             <h2>Now imagine <span className="text-gradient">this:</span></h2>
             <p>No stress. No missed opportunities. No wasted leads.</p>
           </div>
           <div className="imagine-grid">
              <div className="glass-card imagine-card">
                <div className="icon-wrapper"><PhoneCall size={28} /></div>
                <p className="imagine-text">Every call is answered instantly.</p>
              </div>
              <div className="glass-card imagine-card">
                <div className="icon-wrapper"><Users size={28} /></div>
                <p className="imagine-text">Multiple callers handled at the same time.</p>
              </div>
              <div className="glass-card imagine-card">
                <div className="icon-wrapper"><Clock size={28} /></div>
                <p className="imagine-text">Appointments booked automatically.</p>
              </div>
              <div className="glass-card imagine-card">
                <div className="icon-wrapper"><Bot size={28} /></div>
                <p className="imagine-text">Questions answered without interrupting your day.</p>
              </div>
           </div>
         </div>
      </section>

      {/* Final CTA Section */}
      <section className="process-section">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="section-header">
            <span className="section-label">Get Started</span>
            <h2>AI Powered Voice Assistant <span className="text-gradient">&amp; Chat</span></h2>
            <p>Customized and working for your business 24/7/365</p>
          </div>

          <div className="highlight-row">
            <div className="highlight-item">
              <h4>24/7/365</h4>
              <p>Always Working For You.</p>
            </div>
            <div className="highlight-item">
               <h4>100%</h4>
               <p>Customizable</p>
            </div>
            <div className="highlight-item">
               <h4>Simple</h4>
               <p>More Calls. More Leads. More Revenue.</p>
            </div>
          </div>

          <div className="final-cta">
            <div className="final-cta__inner">
              <h2>Ready to Capture Every Opportunity?</h2>
              <p>
                Adopting AI powered automation for your business is not an "if", it's a "when". Will you take your business to the next level and lead your competition, or follow and play catch up?
              </p>
              <div className="final-cta__buttons">
                <a href="#consultation" className="cta-button">
                  <Bot size={18} />
                  Schedule a Consultation
                </a>
                <a href="#test" className="cta-button cta-button--outline">
                  Try a Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
