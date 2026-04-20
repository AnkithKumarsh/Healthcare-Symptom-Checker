/* =====================================================
   MediGuide AI – Healthcare Assistant Logic
   ===================================================== */

'use strict';

/* ════════════════════════════════════════════════════
   MEDICAL KNOWLEDGE BASE
   ════════════════════════════════════════════════════ */

const MEDICAL_KB = {

  // ── Emergency Keywords ──
  emergencyKeywords: [
    'chest pain', 'chest tightness', 'heart attack', 'heart pain',
    'can\'t breathe', 'cannot breathe', 'difficulty breathing', 'shortness of breath',
    'trouble breathing', 'severe bleeding', 'unconscious', 'fainted', 'passed out',
    'stroke', 'face drooping', 'arm weakness', 'sudden numbness',
    'severe allergic reaction', 'anaphylaxis', 'swollen throat',
    'seizure', 'convulsion', 'coughing blood', 'vomiting blood',
    'suicidal', 'overdose', 'poisoning', 'severe abdominal pain with fever',
    'paralysis', 'sudden vision loss', 'severe headache sudden', 'worst headache',
    'stabbing pain in chest', 'crushing chest'
  ],

  // ── Symptom Categories ──
  symptomGroups: {
    respiratory: ['cough', 'sore throat', 'runny nose', 'nasal congestion', 'congestion', 'cold',
                  'sneezing', 'shortness of breath', 'wheezing', 'hoarse voice', 'hoarseness',
                  'mucus', 'phlegm', 'difficulty breathing', 'breathing problem'],
    fever: ['fever', 'high temperature', 'chills', 'night sweats', 'sweating'],
    digestive: ['nausea', 'vomiting', 'diarrhea', 'abdominal pain', 'stomach pain', 'stomach ache',
                'bloating', 'constipation', 'heartburn', 'indigestion', 'stomach cramps',
                'bowel', 'gas', 'flatulence', 'loss of appetite', 'food poisoning'],
    neurological: ['headache', 'migraine', 'dizziness', 'vertigo', 'brain fog', 'confusion',
                   'memory loss', 'numbness', 'tingling', 'blurred vision', 'double vision'],
    musculoskeletal: ['muscle pain', 'joint pain', 'back pain', 'neck pain', 'leg pain', 'arm pain',
                      'knee pain', 'arthritis', 'stiffness', 'muscle ache', 'body ache',
                      'weakness', 'cramps'],
    skin: ['rash', 'itching', 'hives', 'redness', 'swelling', 'blisters', 'peeling skin',
           'dry skin', 'acne', 'eczema', 'psoriasis'],
    general: ['fatigue', 'tiredness', 'weakness', 'malaise', 'weight loss', 'weight gain',
              'night sweats', 'loss of appetite', 'frequent urination', 'excessive thirst'],
    urinary: ['frequent urination', 'painful urination', 'burning urination', 'blood in urine',
              'cloudy urine', 'urinary tract infection', 'uti'],
    cardiac: ['chest pain', 'palpitations', 'irregular heartbeat', 'racing heart', 'heart fluttering'],
    mental: ['anxiety', 'panic attack', 'depression', 'mood swings', 'insomnia', 'sleep problems',
             'stress', 'irritability', 'restlessness']
  },

  // ── Condition Database ──
  conditions: {
    // ── Flu / Cold / Viral ──
    flu: {
      name: 'Influenza (Flu)',
      triggers: ['fever', 'body ache', 'muscle pain', 'fatigue', 'cough', 'sore throat',
                 'chills', 'headache', 'weakness', 'runny nose', 'loss of appetite'],
      description: 'May indicate influenza — a viral infection causing fever, body aches, fatigue, and respiratory symptoms. Usually resolves within 7–10 days.',
      weight: 0
    },
    commonCold: {
      name: 'Common Cold',
      triggers: ['runny nose', 'sneezing', 'sore throat', 'cough', 'congestion', 'mild fever',
                 'nasal', 'cold', 'headache', 'mild fatigue'],
      description: 'Could be related to a common cold — a mild viral infection affecting the upper respiratory tract, typically lasting 7–10 days.',
      weight: 0
    },
    covid: {
      name: 'COVID-19 / Viral Respiratory Infection',
      triggers: ['fever', 'cough', 'shortness of breath', 'fatigue', 'loss of taste', 'loss of smell',
                 'body ache', 'sore throat', 'headache', 'chills', 'difficulty breathing'],
      description: 'May indicate COVID-19 or a similar viral respiratory illness. Symptoms can range from mild to severe.',
      weight: 0
    },
    // ── Digestive ──
    gastroenteritis: {
      name: 'Gastroenteritis (Stomach Bug)',
      triggers: ['nausea', 'vomiting', 'diarrhea', 'stomach pain', 'abdominal pain', 'cramps',
                 'fever', 'nausea and vomiting', 'stomach ache', 'food poisoning'],
      description: 'Could be related to gastroenteritis — an intestinal infection causing nausea, vomiting, and diarrhea, often from a virus or bacteria.',
      weight: 0
    },
    gerd: {
      name: 'GERD / Acid Reflux',
      triggers: ['heartburn', 'indigestion', 'chest burning', 'acid', 'burning sensation',
                 'nausea', 'bloating', 'stomach discomfort after eating'],
      description: 'May indicate gastroesophageal reflux disease (GERD) — a condition where stomach acid frequently flows back into the esophagus.',
      weight: 0
    },
    ibs: {
      name: 'Irritable Bowel Syndrome (IBS)',
      triggers: ['abdominal pain', 'cramping', 'bloating', 'diarrhea', 'constipation',
                 'stomach pain', 'bowel changes', 'gas', 'discomfort'],
      description: 'Could be related to IBS — a common digestive disorder that affects the large intestine, causing cramping and bowel irregularities.',
      weight: 0
    },
    // ── Neurological ──
    tensionHeadache: {
      name: 'Tension Headache',
      triggers: ['headache', 'head pain', 'pressure in head', 'neck pain', 'stress',
                 'tight feeling in head', 'mild headache'],
      description: 'May indicate tension-type headaches — the most common type, often associated with stress, poor posture, or eye strain.',
      weight: 0
    },
    migraine: {
      name: 'Migraine',
      triggers: ['severe headache', 'throbbing headache', 'pulsating headache', 'migraine',
                 'nausea with headache', 'vomiting with headache', 'light sensitivity',
                 'sound sensitivity', 'blurred vision', 'aura'],
      description: 'Could be related to migraines — intense, recurrent headaches often accompanied by nausea, sensitivity to light or sound.',
      weight: 0
    },
    vertigo: {
      name: 'Vertigo / Vestibular Disorder',
      triggers: ['dizziness', 'vertigo', 'spinning sensation', 'loss of balance', 'lightheaded',
                 'nausea with dizziness', 'room spinning'],
      description: 'May indicate vestibular dysfunction or vertigo — a feeling that you or your environment is spinning, often inner ear-related.',
      weight: 0
    },
    // ── Respiratory ──
    asthma: {
      name: 'Asthma / Bronchospasm',
      triggers: ['wheezing', 'shortness of breath', 'chest tightness', 'cough',
                 'difficulty breathing', 'breathing problem', 'tight chest'],
      description: 'Could be related to asthma — a condition that causes airways to narrow and swell, producing difficulty breathing and wheezing.',
      weight: 0
    },
    sinusitis: {
      name: 'Sinusitis',
      triggers: ['sinus', 'congestion', 'headache', 'facial pain', 'runny nose',
                 'pressure in face', 'stuffed nose', 'postnasal drip', 'thick mucus'],
      description: 'May indicate sinusitis — inflammation of the sinuses causing congestion, facial pressure, and headache.',
      weight: 0
    },
    // ── Musculoskeletal ──
    muscleFatigue: {
      name: 'Muscle Fatigue / Overexertion',
      triggers: ['muscle pain', 'muscle ache', 'body ache', 'soreness', 'weakness',
                 'fatigue', 'tired muscles', 'joint pain'],
      description: 'Could be related to muscle fatigue or overexertion — physical stress on muscles causing pain and weakness.',
      weight: 0
    },
    fibromyalgia: {
      name: 'Fibromyalgia',
      triggers: ['widespread pain', 'muscle pain', 'fatigue', 'sleep problems', 'brain fog',
                 'tenderness', 'stiffness', 'chronic pain'],
      description: 'May indicate fibromyalgia — a chronic condition causing widespread musculoskeletal pain, fatigue, and cognitive difficulties.',
      weight: 0
    },
    // ── Skin ──
    allergicReaction: {
      name: 'Allergic Reaction / Urticaria',
      triggers: ['rash', 'hives', 'itching', 'swelling', 'redness', 'skin reaction',
                 'allergic', 'itchy skin', 'blisters'],
      description: 'Could be related to an allergic reaction — the immune system responding to a trigger causing skin rash, itching, or hives.',
      weight: 0
    },
    eczema: {
      name: 'Eczema / Dermatitis',
      triggers: ['itching', 'rash', 'dry skin', 'eczema', 'inflamed skin', 'red skin',
                 'flaky skin', 'peeling', 'skin irritation'],
      description: 'May indicate eczema — a chronic inflammatory skin condition causing itchy, dry, inflamed skin patches.',
      weight: 0
    },
    // ── Urinary ──
    uti: {
      name: 'Urinary Tract Infection (UTI)',
      triggers: ['frequent urination', 'painful urination', 'burning urination', 'cloudy urine',
                 'blood in urine', 'urinary', 'uti', 'burning when urinating'],
      description: 'Could be related to a urinary tract infection — a bacterial infection causing painful, frequent urination and pelvic discomfort.',
      weight: 0
    },
    // ── Cardiac ──
    hypertension: {
      name: 'Hypertension / High Blood Pressure',
      triggers: ['headache', 'dizziness', 'blurred vision', 'chest discomfort', 'shortness of breath',
                 'fatigue', 'palpitations'],
      description: 'May indicate elevated blood pressure — a common condition where the force of blood against artery walls is consistently too high.',
      weight: 0
    },
    // ── Mental Health ──
    anxiety: {
      name: 'Anxiety / Panic Disorder',
      triggers: ['anxiety', 'panic', 'racing heart', 'shortness of breath', 'sweating',
                 'trembling', 'fear', 'worry', 'restlessness', 'insomnia', 'dizziness'],
      description: 'Could be related to anxiety or panic disorder — a mental health condition causing excessive worry, physical symptoms, and panic episodes.',
      weight: 0
    },
    anemia: {
      name: 'Anemia',
      triggers: ['fatigue', 'weakness', 'pale skin', 'dizziness', 'shortness of breath',
                 'cold hands', 'cold feet', 'headache', 'lightheaded'],
      description: 'May indicate anemia — a condition where the body lacks enough red blood cells to carry adequate oxygen, causing fatigue and weakness.',
      weight: 0
    },
    dehydration: {
      name: 'Dehydration',
      triggers: ['dizziness', 'headache', 'dry mouth', 'thirst', 'fatigue', 'dark urine',
                 'weakness', 'lightheaded', 'confusion'],
      description: 'Could be related to dehydration — insufficient fluid intake or excessive fluid loss causing various symptoms.',
      weight: 0
    },
    diabetes: {
      name: 'Diabetes / Blood Sugar Imbalance',
      triggers: ['frequent urination', 'excessive thirst', 'weight loss', 'fatigue', 'blurred vision',
                 'slow healing', 'tingling', 'numbness in feet', 'hunger'],
      description: 'May indicate blood sugar imbalance or diabetes — a metabolic condition affecting how your body uses glucose.',
      weight: 0
    },
    thyroid: {
      name: 'Thyroid Disorder',
      triggers: ['fatigue', 'weight gain', 'weight loss', 'hair loss', 'constipation', 'cold sensitivity',
                 'heat sensitivity', 'heart palpitations', 'anxiety', 'depression', 'dry skin'],
      description: 'Could be related to thyroid dysfunction (hypo- or hyperthyroidism) — affecting metabolism, energy levels, and many body systems.',
      weight: 0
    }
  },

  // ── Severity Rules ──
  severityRules: {
    severe: {
      triggers: ['chest pain', 'difficulty breathing', 'shortness of breath', 'coughing blood',
                 'severe bleeding', 'unconscious', 'stroke', 'seizure', 'vomiting blood',
                 'paralysis', 'sudden vision loss', 'worst headache', 'severe chest', 'crushing pain'],
      label: 'Severe',
      icon: '🔴',
      reason: 'Symptoms reported include potentially serious signs that require prompt medical evaluation.'
    },
    moderate: {
      triggers: ['fever', 'persistent headache', 'nausea', 'vomiting', 'diarrhea', 'dizziness',
                 'fatigue', 'body ache', 'moderate pain', 'sore throat', 'rash', 'cough',
                 'abdominal pain', 'wheezing', 'palpitations'],
      label: 'Moderate',
      icon: '🟡',
      reason: 'Symptoms are notable and may worsen without proper care. Monitoring and possible medical consultation is advised.'
    },
    mild: {
      label: 'Mild',
      icon: '🟢',
      reason: 'Symptoms appear mild and may resolve on their own with proper rest, hydration, and home care.'
    }
  },

  // ── Next Steps Templates ──
  nextSteps: {
    general: [
      'Rest and get adequate sleep (7–9 hours) to allow your body to recover.',
      'Stay well-hydrated — drink 8–10 glasses of water or clear fluids daily.',
      'Monitor your symptoms closely and note any changes in severity or new symptoms.',
      'Maintain a balanced diet with fruits, vegetables, and easily digestible foods.',
      'Avoid strenuous physical activity until symptoms improve.'
    ],
    fever: [
      'Use a cool damp cloth on your forehead to help reduce fever comfort.',
      'Over-the-counter pain relievers (such as acetaminophen or ibuprofen) may help manage fever — follow package directions.',
      'Wear light, breathable clothing and keep room temperature comfortable.',
      'Seek medical care if fever exceeds 103°F (39.4°C) or lasts more than 3 days.'
    ],
    respiratory: [
      'Use a humidifier to keep air moist and ease congestion.',
      'Gargle warm salt water to soothe a sore throat.',
      'Honey and warm tea may help relieve cough symptoms (do not give honey to children under 1 year).',
      'Over-the-counter decongestants or antihistamines may provide relief — read labels carefully.',
      'Practice good hand hygiene to prevent spreading illness.'
    ],
    digestive: [
      'Follow the BRAT diet (bananas, rice, applesauce, toast) for an upset stomach.',
      'Avoid dairy, fatty, spicy, or highly processed foods until feeling better.',
      'Take small, frequent sips of clear fluids — water, broth, or electrolyte drinks.',
      'Oral rehydration solutions can help replace lost electrolytes from vomiting or diarrhea.',
      'Probiotics may support gut recovery after a stomach illness.'
    ],
    headache: [
      'Rest in a quiet, dark room if you have a headache or migraine.',
      'Apply a cold or warm compress to your head or neck.',
      'Over-the-counter pain relievers may help — avoid overuse to prevent rebound headaches.',
      'Stay hydrated, as dehydration is a common headache trigger.',
      'Identify and avoid potential triggers such as stress, caffeine, or bright screens.'
    ],
    skin: [
      'Avoid scratching the affected area to prevent infection.',
      'Apply a cold compress to relieve itching or reduce swelling.',
      'Over-the-counter hydrocortisone cream may help with mild rashes.',
      'Keep the skin clean and moisturized with fragrance-free products.',
      'Avoid known allergens or irritants that may be triggering the skin reaction.'
    ]
  },

  // ── Doctor Visit Rules ──
  doctorVisit: [
    'Symptoms persist for more than 5–7 days without improvement.',
    'Fever exceeds 103°F (39.4°C) or does not respond to over-the-counter medication.',
    'Symptoms are getting progressively worse over time.',
    'You experience new or unexpected symptoms alongside existing ones.',
    'You have a chronic medical condition (e.g., diabetes, asthma, heart disease) and develop new symptoms.',
    'You are pregnant, elderly, or have a weakened immune system.',
    'Symptoms significantly interfere with daily activities or sleep.',
    'You develop signs of infection: increasing redness, warmth, pus, or red streaks.'
  ]
};

/* ════════════════════════════════════════════════════
   ANALYSIS ENGINE
   ════════════════════════════════════════════════════ */

function analyzeSymptoms(rawInput) {
  const input = rawInput.toLowerCase().trim();
  const words = input.split(/\s+|,|;|\./);

  // 1. Emergency check
  const isEmergency = MEDICAL_KB.emergencyKeywords.some(kw => input.includes(kw));

  // 2. Match conditions
  const scored = [];
  for (const [id, cond] of Object.entries(MEDICAL_KB.conditions)) {
    let score = 0;
    for (const trigger of cond.triggers) {
      if (input.includes(trigger)) {
        score += trigger.split(' ').length > 1 ? 2 : 1;
      }
    }
    if (score > 0) {
      scored.push({ id, name: cond.name, description: cond.description, score });
    }
  }
  scored.sort((a, b) => b.score - a.score);
  const topConditions = scored.slice(0, 5);

  // Fallback if no conditions matched
  if (topConditions.length === 0) {
    topConditions.push({
      name: 'Non-Specific Symptoms',
      description: 'The symptoms described could not be clearly mapped to a specific condition. This may indicate a general viral illness, stress, or nutritional deficiency. A healthcare professional can provide a proper evaluation.',
      score: 1
    });
  }

  // 3. Severity
  const { severe, moderate } = MEDICAL_KB.severityRules;
  let severity = 'mild';
  let severityReason = MEDICAL_KB.severityRules.mild.reason;

  if (isEmergency || severe.triggers.some(t => input.includes(t))) {
    severity = 'severe';
    severityReason = severe.reason;
  } else if (moderate.triggers.some(t => input.includes(t))) {
    severity = 'moderate';
    severityReason = moderate.reason;
  }

  // 4. Next Steps
  const steps = new Set(MEDICAL_KB.nextSteps.general);
  const detectedGroups = Object.entries(MEDICAL_KB.symptomGroups)
    .filter(([, keywords]) => keywords.some(kw => input.includes(kw)))
    .map(([group]) => group);

  if (detectedGroups.includes('fever')) MEDICAL_KB.nextSteps.fever.forEach(s => steps.add(s));
  if (detectedGroups.includes('respiratory')) MEDICAL_KB.nextSteps.respiratory.forEach(s => steps.add(s));
  if (detectedGroups.includes('digestive')) MEDICAL_KB.nextSteps.digestive.forEach(s => steps.add(s));
  if (detectedGroups.includes('neurological')) MEDICAL_KB.nextSteps.headache.forEach(s => steps.add(s));
  if (detectedGroups.includes('skin')) MEDICAL_KB.nextSteps.skin.forEach(s => steps.add(s));

  // Limit to 6 most relevant steps
  const finalSteps = [...steps].slice(0, 6);

  // 5. Doctor Visit Points
  const doctorPoints = [...MEDICAL_KB.doctorVisit];

  return {
    isEmergency,
    severity,
    severityReason,
    severityIcon: MEDICAL_KB.severityRules[severity]?.icon || '🟡',
    severityLabel: MEDICAL_KB.severityRules[severity]?.label || 'Moderate',
    conditions: topConditions,
    steps: finalSteps,
    doctorPoints
  };
}

/* ════════════════════════════════════════════════════
   DOM & UI CONTROLLER
   ════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Elements ──
  const symptomsInput  = document.getElementById('symptoms-input');
  const charCount      = document.getElementById('char-count');
  const analyzeBtn     = document.getElementById('analyze-btn');
  const clearBtn       = document.getElementById('clear-btn');
  const btnText        = document.getElementById('btn-text');
  const btnSpinner     = document.getElementById('btn-spinner');
  const btnArrow       = document.getElementById('btn-arrow');
  const printBtn       = document.getElementById('print-btn');
  const newCheckBtn    = document.getElementById('new-check-btn');

  const resultsPlaceholder = document.getElementById('results-placeholder');
  const resultsLoading     = document.getElementById('results-loading');
  const resultsContent     = document.getElementById('results-content');

  const emergencyBanner   = document.getElementById('emergency-banner');
  const severityBadge     = document.getElementById('severity-badge');
  const severityIcon      = document.getElementById('severity-icon');
  const severityLabel     = document.getElementById('severity-label');
  const severityReason    = document.getElementById('severity-reason');
  const conditionsList    = document.getElementById('conditions-list');
  const stepsList         = document.getElementById('steps-list');
  const doctorList        = document.getElementById('doctor-list');

  const quickTags = document.querySelectorAll('.quick-tag');

  // ── Character Counter ──
  symptomsInput.addEventListener('input', () => {
    const len = symptomsInput.value.length;
    charCount.textContent = len;
    if (len > 900) charCount.style.color = 'var(--rose)';
    else if (len > 700) charCount.style.color = 'var(--amber)';
    else charCount.style.color = 'var(--text-muted)';
  });

  // ── Quick Tags ──
  quickTags.forEach(tag => {
    tag.addEventListener('click', () => {
      const symptom = tag.dataset.symptom;
      const current = symptomsInput.value.trim();
      const alreadySelected = tag.classList.contains('selected');

      if (alreadySelected) {
        // Remove symptom
        const regex = new RegExp(',?\\s*' + symptom + ',?\\s*', 'gi');
        symptomsInput.value = symptomsInput.value.replace(regex, ', ').replace(/^,\s*|,\s*$/g, '').trim();
        tag.classList.remove('selected');
      } else {
        // Add symptom
        symptomsInput.value = current ? `${current}, ${symptom}` : symptom;
        tag.classList.add('selected');
      }

      symptomsInput.dispatchEvent(new Event('input'));
    });
  });

  // ── Clear Button ──
  clearBtn.addEventListener('click', () => {
    symptomsInput.value = '';
    charCount.textContent = '0';
    charCount.style.color = 'var(--text-muted)';
    quickTags.forEach(t => t.classList.remove('selected'));
    showPlaceholder();
    symptomsInput.focus();
  });

  // ── Analyze Button ──
  analyzeBtn.addEventListener('click', runAnalysis);
  symptomsInput.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') runAnalysis();
  });

  // ── Print ──
  printBtn.addEventListener('click', () => window.print());

  // ── New Check ──
  newCheckBtn.addEventListener('click', () => {
    symptomsInput.value = '';
    charCount.textContent = '0';
    charCount.style.color = 'var(--text-muted)';
    quickTags.forEach(t => t.classList.remove('selected'));
    showPlaceholder();
    document.getElementById('symptom-checker').scrollIntoView({ behavior: 'smooth' });
    symptomsInput.focus();
  });

  // ── Header scroll effect ──
  const siteHeader = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      siteHeader.style.boxShadow = '0 2px 20px rgba(0,0,0,0.4)';
    } else {
      siteHeader.style.boxShadow = 'none';
    }
  });

  /* ── State Helpers ── */
  function showPlaceholder() {
    resultsPlaceholder.classList.remove('hidden');
    resultsLoading.classList.add('hidden');
    resultsContent.classList.add('hidden');
  }
  function showLoading() {
    resultsPlaceholder.classList.add('hidden');
    resultsLoading.classList.remove('hidden');
    resultsContent.classList.add('hidden');
  }
  function showResults() {
    resultsPlaceholder.classList.add('hidden');
    resultsLoading.classList.add('hidden');
    resultsContent.classList.remove('hidden');
  }

  /* ── Main Run ── */
  function runAnalysis() {
    const input = symptomsInput.value.trim();
    if (!input || input.length < 3) {
      pulseInput();
      return;
    }

    // Button loading state
    btnText.textContent = 'Analyzing…';
    btnSpinner.classList.remove('hidden');
    btnArrow.classList.add('hidden');
    analyzeBtn.disabled = true;

    showLoading();

    // Simulate processing delay for UX
    const delay = 1400 + Math.random() * 600;
    setTimeout(() => {
      try {
        const result = analyzeSymptoms(input);
        renderResults(result, input);
      } catch (err) {
        console.error('Analysis error:', err);
        showError();
      } finally {
        btnText.textContent = 'Analyze Symptoms';
        btnSpinner.classList.add('hidden');
        btnArrow.classList.remove('hidden');
        analyzeBtn.disabled = false;
      }
    }, delay);
  }

  /* ── Render Results ── */
  function renderResults(result, input) {
    // Emergency
    if (result.isEmergency) {
      emergencyBanner.classList.remove('hidden');
    } else {
      emergencyBanner.classList.add('hidden');
    }

    // Severity
    severityIcon.textContent = result.severityIcon;
    severityLabel.textContent = result.severityLabel;
    severityBadge.className = `severity-badge ${result.severity}`;
    severityReason.textContent = result.severityReason;

    // Conditions
    conditionsList.innerHTML = '';
    result.conditions.slice(0, 5).forEach((cond, i) => {
      const item = document.createElement('div');
      item.className = 'condition-item';
      item.style.animationDelay = `${i * 0.08}s`;
      item.innerHTML = `
        <div class="condition-name">${escapeHtml(cond.name)}</div>
        <div class="condition-desc">${escapeHtml(cond.description)}</div>
      `;
      conditionsList.appendChild(item);
    });

    // Next Steps
    stepsList.innerHTML = '';
    result.steps.forEach((step, i) => {
      const li = document.createElement('li');
      li.textContent = step;
      li.style.animationDelay = `${i * 0.06}s`;
      stepsList.appendChild(li);
    });

    // Doctor visit
    doctorList.innerHTML = '';
    result.doctorPoints.slice(0, 6).forEach((point, i) => {
      const li = document.createElement('li');
      li.textContent = point;
      doctorList.appendChild(li);
    });

    showResults();

    // Scroll to results
    setTimeout(() => {
      document.getElementById('results-content').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }

  /* ── Helpers ── */
  function pulseInput() {
    symptomsInput.style.borderColor = 'var(--rose)';
    symptomsInput.style.boxShadow = '0 0 0 3px rgba(251, 113, 133, 0.2)';
    symptomsInput.focus();
    setTimeout(() => {
      symptomsInput.style.borderColor = '';
      symptomsInput.style.boxShadow = '';
    }, 1500);
  }

  function showError() {
    resultsPlaceholder.classList.remove('hidden');
    resultsLoading.classList.add('hidden');
    resultsContent.classList.add('hidden');
    resultsPlaceholder.innerHTML = `
      <div class="placeholder-icon">⚠️</div>
      <h3>Analysis Error</h3>
      <p>Something went wrong while analyzing your symptoms. Please try again.</p>
    `;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ── Intersection Observer (Scroll Animations) ── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.step-card, .feature-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  console.log('%c🩺 MediGuide AI', 'font-size:18px;font-weight:bold;color:#38bdf8;');
  console.log('%cFor educational purposes only. Not a medical diagnosis.', 'color:#94a3b8;font-size:12px;');
});
