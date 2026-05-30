// ═══════════════════════════════════════
// FIXFIT REDESIGN JAVASCRIPT
// ═══════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    initCursor();
    initNavbar();
    initEstimator();
    initHowItWorks();
    initFaq();
    initWAClock();
  });
  // 1. CUSTOM CURSOR
  function initCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const ring = document.querySelector('.custom-cursor-ring');
    
    if (!cursor || !ring) return;
    
    let posX = 0, posY = 0;
    let ringX = 0, ringY = 0;
    
    document.addEventListener('mousemove', (e) => {
      posX = e.clientX;
      posY = e.clientY;
      
      // Move dot instantly
      cursor.style.left = `${posX}px`;
      cursor.style.top = `${posY}px`;
    });
    
    // Smooth follow for the ring
    function animRing() {
      ringX += (posX - ringX) * 0.15;
      ringY += (posY - ringY) * 0.15;
      
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      
      requestAnimationFrame(animRing);
    }
    animRing();
  }
  // 2. NAVBAR SCROLL EFFECT
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }
  // 3. FIX ESTIMATOR LOGIC
  const pricingData = {
    saree: {
      zip: { price: 399, time: "2–3 hrs", tier: "QuickFix", icon: "🚗", desc: "Premium saree zip repair & replacement." },
      seam: { price: 149, time: "30 min", tier: "SpotFix", icon: "⚡", desc: "Torn seam under 5cm, fixed at your door." },
      hem: { price: 399, time: "Same day", tier: "ScheduleFix", icon: "📅", desc: "Complete saree fall stitching & edge finish." },
      fitting: { price: 349, time: "Same day", tier: "ScheduleFix", icon: "📅", desc: "Saree drape fitting adjustment and adjustments." },
      hook: { price: 99, time: "30 min", tier: "SpotFix", icon: "⚡", desc: "Saree border hook / buckle reattachment." }
    },
    blouse: {
      zip: { price: 299, time: "2–3 hrs", tier: "QuickFix", icon: "🚗", desc: "Side or back zip replacement by tailors." },
      seam: { price: 149, time: "30 min", tier: "SpotFix", icon: "⚡", desc: "Small shoulder or side seam repair at door." },
      hem: { price: 199, time: "2–3 hrs", tier: "QuickFix", icon: "🚗", desc: "Drape hem stitch & lining correction." },
      fitting: { price: 599, time: "Same day", tier: "ScheduleFix", icon: "📅", desc: "Full tailored blouse fitting to your size." },
      hook: { price: 99, time: "30 min", tier: "SpotFix", icon: "⚡", desc: "Complete hook series (4-5 hooks) replaced." }
    },
    salwar: {
      zip: { price: 299, time: "2–3 hrs", tier: "QuickFix", icon: "🚗", desc: "Salwar bottom/pant zip replacement." },
      seam: { price: 199, time: "2–3 hrs", tier: "QuickFix", icon: "🚗", desc: "Leg/inseam or sleeve joint tear repair." },
      hem: { price: 249, time: "2–3 hrs", tier: "QuickFix", icon: "🚗", desc: "Salwar bottom / Kurta length shortening." },
      fitting: { price: 399, time: "Same day", tier: "ScheduleFix", icon: "📅", desc: "Kurta body / bust resizing on both sides." },
      hook: { price: 99, time: "30 min", tier: "SpotFix", icon: "⚡", desc: "Dori tassel or neck hook reattachment." }
    },
    trousers: {
      zip: { price: 299, time: "2–3 hrs", tier: "QuickFix", icon: "🚗", desc: "Trousers/Jeans standard zip replacement." },
      seam: { price: 199, time: "2–3 hrs", tier: "QuickFix", icon: "🚗", desc: "Crotch or side pocket seam split repair." },
      hem: { price: 199, time: "2–3 hrs", tier: "QuickFix", icon: "🚗", desc: "Trouser cuff length shortening." },
      fitting: { price: 299, time: "Same day", tier: "ScheduleFix", icon: "📅", desc: "Waist take-in or leg tapering alteration." },
      hook: { price: 99, time: "30 min", tier: "SpotFix", icon: "⚡", desc: "Trouser waist slide button / hook reattachment." }
    },
    other: {
      zip: { price: 349, time: "2–3 hrs", tier: "QuickFix", icon: "🚗", desc: "Full dress or jacket zip replacement." },
      seam: { price: 199, time: "2–3 hrs", tier: "QuickFix", icon: "🚗", desc: "Standard tear/joint stitch repair." },
      hem: { price: 199, time: "2–3 hrs", tier: "QuickFix", icon: "🚗", desc: "Hem repair or shortening stitch." },
      fitting: { price: 299, time: "Same day", tier: "ScheduleFix", icon: "📅", desc: "Standard sizing / alteration request." },
      hook: { price: 99, time: "30 min", tier: "SpotFix", icon: "⚡", desc: "Button or fastener reattachment." }
    }
  };
  const garmentNames = {
    saree: "Saree",
    blouse: "Blouse",
    salwar: "Salwar / Kurta",
    trousers: "Trousers / Skirt",
    other: "Garment"
  };
  const issueNames = {
    zip: "Broken Zip",
    seam: "Torn Seam",
    hem: "Fallen Hem / Stitch",
    fitting: "Alteration / Fitting",
    hook: "Hook / Button Issue"
  };
  function initEstimator() {
    const garmentCards = document.querySelectorAll('.garment-card');
    const issueButtons = document.querySelectorAll('.issue-btn');
    
    const labelGarment = document.getElementById('selected-garment');
    const labelIssue = document.getElementById('selected-issue');
    const valPrice = document.getElementById('estimate-price');
    const valTime = document.getElementById('estimate-time');
    const badgeTier = document.getElementById('estimate-tier');
    const valDesc = document.getElementById('estimate-desc');
    const btnEstimateCta = document.getElementById('estimate-cta');
    
    let selectedGarment = 'blouse';
    let selectedIssue = 'fitting';
    
    function updateEstimate() {
      const data = pricingData[selectedGarment]?.[selectedIssue];
      if (!data) return;
      
      // Update active visual elements
      garmentCards.forEach(c => {
        c.classList.toggle('active', c.getAttribute('data-garment') === selectedGarment);
      });
      
      issueButtons.forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-issue') === selectedIssue);
      });
      
      // Update textual output
      if (labelGarment) labelGarment.textContent = garmentNames[selectedGarment];
      if (labelIssue) labelIssue.textContent = issueNames[selectedIssue].toLowerCase();
      if (valPrice) valPrice.textContent = `₹${data.price}`;
      if (valTime) valTime.textContent = data.time;
      if (valDesc) valDesc.textContent = data.desc;
      
      if (badgeTier) {
        badgeTier.textContent = `${data.icon} ${data.tier}`;
        // Clear previous classes
        badgeTier.className = 'result-tier-badge';
        if (data.tier === 'SpotFix') badgeTier.classList.add('tier-spot');
        else if (data.tier === 'QuickFix') badgeTier.classList.add('tier-quick');
        else badgeTier.classList.add('tier-sched');
      }
      
      // Update WhatsApp link
      if (btnEstimateCta) {
        const text = `Hi FixFit! I have a clothing emergency. My ${garmentNames[selectedGarment]} has a ${issueNames[selectedIssue].toLowerCase()}. Can you help? [Estimate: ${data.tier} - ₹${data.price}]`;
        btnEstimateCta.href = `https://wa.me/917019318325?text=${encodeURIComponent(text)}`;
      }
    }
    
    garmentCards.forEach(card => {
      card.addEventListener('click', () => {
        selectedGarment = card.getAttribute('data-garment');
        updateEstimate();
      });
    });
    
    issueButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        selectedIssue = btn.getAttribute('data-issue');
        updateEstimate();
      });
    });
    
    // Initial calculation run
    updateEstimate();
  }
  // 4. HOW IT WORKS (Timeline step highlight & WhatsApp simulation link)
  const chatStages = {
    default: [
      { type: 'in', text: 'Hi! My silk salwar has a torn seam. I have a function at 7pm 😟', delay: 100 },
      { type: 'photo', url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=320&h=180&q=80&fit=crop', text: 'Photo sent — right seam, approx 8cm', delay: 400 },
      { type: 'in', text: "I'm in Sector 4, HSR Layout", delay: 700 }
    ],
    1: [
      { type: 'in', text: 'Hi! My silk salwar has a torn seam. I have a function at 7pm 😟', delay: 100 },
      { type: 'photo', url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=320&h=180&q=80&fit=crop', text: 'Photo sent — right seam, approx 8cm', delay: 400 },
      { type: 'in', text: "I'm in Sector 4, HSR Layout", delay: 700 }
    ],
    2: [
      { type: 'in', text: 'Hi! My silk salwar has a torn seam. I have a function at 7pm 😟', delay: 100 },
      { type: 'out', text: "Hi! Got your photo 👍<br><br>This is a <strong>QuickFix</strong> — silk salwar, right seam, 8cm.<br><br>Cost: ₹249. Our Style Executive Priya will collect, fix, and deliver back within 2–3 hours. Confirm?", delay: 500 }
    ],
    3: [
      { type: 'out', text: 'Priya has been assigned! 👩 She is heading to your door in Sector 4.', delay: 200 },
      { type: 'out', text: 'Priya has arrived at your door. Please check her ID card (FX-BLR-001) before handing over the garment.', delay: 600 }
    ],
    4: [
      { type: 'out', text: '📸 Garment collected! Priya has checked it and taken photos before leaving your building.', delay: 200 },
      { type: 'out', text: '🪡 Fix complete at our partnered tailor! Priya has approved the quality check.', delay: 700 }
    ],
    5: [
      { type: 'out', text: '🚗 Priya is back with your salwar. Please inspect it!', delay: 200 },
      { type: 'in', text: 'Wow, it is perfect! Thank you so much! Paid via UPI. 🙏❤️', delay: 700 }
    ]
  };
  function initHowItWorks() {
    const stepItems = document.querySelectorAll('.step-item');
    const chatThread = document.querySelector('.chat-thread');
    let currentActiveStep = 1;
    let typingTimeout = null;
    
    function renderChatStage(stageId) {
      if (!chatThread) return;
      
      // Clear previous thread
      chatThread.innerHTML = '';
      
      // Clear typing indicator timeouts
      if (typingTimeout) clearTimeout(typingTimeout);
      
      const messages = chatStages[stageId];
      if (!messages) return;
      
      messages.forEach((msg, idx) => {
        // Create typing state first to feel active
        setTimeout(() => {
          const typingIndicator = document.createElement('div');
          typingIndicator.className = 'typing-indicator';
          typingIndicator.innerHTML = '<span></span><span></span><span></span>';
          chatThread.appendChild(typingIndicator);
          chatThread.scrollTop = chatThread.scrollHeight;
          
          // Replace typing indicator with actual message after a small delay
          typingTimeout = setTimeout(() => {
            typingIndicator.remove();
            
            const bubble = document.createElement('div');
            bubble.className = `bubble ${msg.type === 'in' ? 'bubble-in' : 'bubble-out'}`;
            
            if (msg.type === 'photo') {
              bubble.innerHTML = `
                <div class="bubble-image">
                  <img src="${msg.url}" alt="${msg.text}">
                </div>
                <span class="bubble-meta">${msg.text}</span>
              `;
            } else {
              bubble.innerHTML = `
                ${msg.text}
                <span class="bubble-meta">FixFit · Just now</span>
              `;
            }
            
            chatThread.appendChild(bubble);
            chatThread.scrollTop = chatThread.scrollHeight;
          }, 600);
          
        }, msg.delay);
      });
    }
    
    // Highlight steps on scroll or click
    stepItems.forEach(item => {
      item.addEventListener('click', () => {
        const stepNum = parseInt(item.getAttribute('data-step'));
        if (stepNum === currentActiveStep) return;
        
        stepItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        currentActiveStep = stepNum;
        
        renderChatStage(stepNum);
      });
    });
    
    // Intersection Observer to auto-play steps on scroll
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -40% 0px',
      threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const stepNum = parseInt(entry.target.getAttribute('data-step'));
          if (stepNum && stepNum !== currentActiveStep) {
            stepItems.forEach(i => i.classList.remove('active'));
            entry.target.classList.add('active');
            currentActiveStep = stepNum;
            renderChatStage(stepNum);
          }
        }
      });
    }, observerOptions);
    
    stepItems.forEach(item => observer.observe(item));
    
    // Load initial stage
    renderChatStage('default');
  }
  // 5. FAQ ACCORDION
  function initFaq() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all other items
        faqItems.forEach(i => {
          i.classList.remove('active');
          i.querySelector('.faq-answer').style.maxHeight = null;
          i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        });
        
        // Toggle current item
        if (!isActive) {
          item.classList.add('active');
          const answer = item.querySelector('.faq-answer');
          answer.style.maxHeight = `${answer.scrollHeight + 24}px`;
          question.setAttribute('aria-expanded', 'true');
        }
      });
      
      // Add accessibility support for keyboard entry
      question.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          question.click();
        }
      });
    });
  }
  // 6. WHATSAPP LIVE TIMESTAMP
  function initWAClock() {
    const clockEl = document.getElementById('wa-clock-display');
    if (!clockEl) return;
    
    function updateClock() {
      const now = new Date();
      const hrs = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      clockEl.textContent = `${hrs}:${mins}`;
    }
    
    updateClock();
    setInterval(updateClock, 30000);
  }
  