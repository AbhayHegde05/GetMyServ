import React, { useState } from 'react';
import { HowItWorksIllustration } from '../illustrations/EditorialIllustrations.jsx';

const STEPS = [
  {
    num: '01',
    title: 'Discover',
    description: 'Browse services available in your city.'
  },
  {
    num: '02',
    title: 'Compare',
    description: 'Explore ratings, prices and service details.'
  },
  {
    num: '03',
    title: 'Save',
    description: 'Keep your preferred professionals in one place.'
  }
];

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="how-section" aria-labelledby="how-heading">
      <div className="container">
        <div>
          <span className="eyebrow">How it works</span>
          <h2 id="how-heading" className="section-heading">
            Finding help is <span className="editorial-accent">simple.</span>
          </h2>
        </div>

        <div className="how-layout">
          <div className="how-visual-panel">
            <HowItWorksIllustration activeStep={activeStep} />
          </div>

          <div className="how-steps" role="tablist" aria-label="How GetMyServ works">
            {STEPS.map((step, index) => {
              const isActive = activeStep === index;
              return (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={isActive ? 'how-step is-active' : 'how-step'}
                  onClick={() => setActiveStep(index)}
                  onMouseEnter={() => setActiveStep(index)}
                >
                  <span className="how-step-num">{step.num}</span>
                  <div>
                    <h3 className="how-step-title">{step.title}</h3>
                    <p className="how-step-desc">{step.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
