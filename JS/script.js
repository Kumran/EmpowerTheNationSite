/*-- Code attributions
    Author:w3schools
    Title:JS
    Date punlished:Copyright 1999-2025
    Link:https://www.w3schools.com/js/default.asp 
    Date accessed:2025/11/07 --*/

// ================================================
// Course Data and Application Logic
// ================================================

// --- Course data with details and images ---
const courses = [
  {
    id: 'first-aid',
    title: 'First Aid',
    duration: '6 months',
    fee: 1500,
    img: '../assets/firstaid.avif',
    content: [
      'Wounds and bleeding',
      'Burns and fractures',
      'Emergency scene management',
      'CPR',
      'Respiratory distress'
    ]
  },
  {
    id: 'sewing',
    title: 'Sewing',
    duration: '6 months',
    fee: 1500,
    img: '../assets/sewing.avif',
    content: [
      'Types of stitches',
      'Threading a sewing machine',
      'Sewing buttons, zips, hems and seams',
      'Alterations',
      'Designing and sewing new garments'
    ]
  },
  {
    id: 'landscaping',
    title: 'Landscaping',
    duration: '6 months',
    fee: 1500,
    img: '../assets/landscaping.avif',
    content: [
      'Indigenous and exotic plants and trees',
      'Fixed structures (fountains, statues, benches, built-in braai)',
      'Balancing of plants and trees in a garden',
      'Aesthetics of plant shapes and colours',
      'Garden layout'
    ]
  },
  {
    id: 'life-skills',
    title: 'Life Skills',
    duration: '6 months',
    fee: 1500,
    img: '../assets/lifeskills.avif',
    content: [
      'Opening a bank account',
      'Basic labour law',
      'Basic reading and writing literacy',
      'Basic numeric literacy'
    ]
  },
  {
    id: 'child-minding',
    title: 'Child Minding',
    duration: '6 weeks',
    fee: 750,
    img: '../assets/childminding.avif',
    content: [
      'Birth to six-month old baby needs',
      'Seven-month to one year old needs',
      'Toddler needs',
      'Educational toys'
    ]
  },
  {
    id: 'cooking',
    title: 'Cooking',
    duration: '6 weeks',
    fee: 750,
    img: '../assets/cooking.avif',
    content: [
      'Nutritional requirements',
      'Types of protein, carbs, vegetables',
      'Planning meals',
      'Recipes',
      'Preparation and cooking'
    ]
  },
  {
    id: 'garden-maintenance',
    title: 'Garden Maintenance',
    duration: '6 weeks',
    fee: 750,
    img: '../assets/gardenmaintenance.avif',
    content: [
      'Water restrictions',
      'Pruning and propagation',
      'Planting techniques'
    ]
  }
];

// ================================================
// Render Courses Function
// ================================================

/**
 * Renders a grid of course cards into a given container.
 *
 * @param {string} containerId - ID of the target container element.
 * @param {string|null} durationFilter - Optional filter ("6 months" | "6 weeks").
 * @param {boolean} detailed - If true, includes outline and enroll button.
 */
function renderCourses(containerId, durationFilter = null, detailed = false) {
  const container = document.getElementById(containerId);
  if (!container) return; // Exit if target container not found
  container.innerHTML = ''; // Clear existing content

  // Filter courses based on duration if specified
  const list = courses.filter(c => durationFilter ? c.duration === durationFilter : true);

  // Build each course card dynamically
  list.forEach(c => {
    const card = document.createElement('div');
    card.className = 'card course stack';

    // Detailed view includes course topics
    const topics = detailed
      ? `<ul class="stack" style="margin:6px 0 0 16px">${c.content.map(i => `<li>${i}</li>`).join('')}</ul>`
      : '';

    // CTA (Enroll & Calculate) button appears only in detailed view
    const cta = detailed
      ? `<div class="stack">
           <a class="btn" href="calculate.html">Enroll & Calculate</a>
           <span class="fee" aria-label="Total fee">R${c.fee}</span>
         </div>`
      : `<span class="fee">R${c.fee}</span>`;

    // Inject course data into card template
    card.innerHTML = `
      <img class="thumb" src="${c.img}" alt="${c.title}">
      <div>
        <h3>${c.title}</h3>
        <div class="meta">
          <span class="badge">${c.duration}</span>
          ${cta}
        </div>
        ${topics}
      </div>
    `;
    container.appendChild(card);
  });
}

// ================================================
// Checkbox Builder (used on Calculate Page)
// ================================================

/**
 * Builds a list of checkboxes for each available course.
 * Used on the fee calculation page to allow multiple selections.
 *
 * @param {string} containerId - ID of the container element.
 */
function buildCourseCheckboxes(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  // Generate a checkbox per course
  courses.forEach(c => {
    const label = document.createElement('label');
    label.className = 'checkbox';
    label.innerHTML = `<input type="checkbox" name="courses" value="${c.id}"> ${c.title} (R${c.fee})`;
    container.appendChild(label);
  });
}

// ================================================
// Fee Calculation Logic
// ================================================

/**
 * Calculates total fee based on selected courses, promo codes,
 * and bundle discounts. Adds VAT and outputs an invoice.
 */
function calculateTotal() {
  // Gather selected checkboxes
  const selected = Array.from(document.querySelectorAll('input[name="courses"]:checked'));
  const promoCode = (document.getElementById('promo')?.value || '').trim().toUpperCase();

  let subtotal = 0;
  const lines = [];

  // 1) Calculate individual course fees
  selected.forEach(sel => {
    const c = courses.find(course => course.id === sel.value);
    if (!c) return;
    let fee = c.fee;

    // --- Optional promo code logic ---
    if (promoCode === 'SAVE10' && c.duration === '6 months') fee *= 0.90;
    if (promoCode === 'FAMILY20' && c.duration === '6 weeks') fee *= 0.80;
    if (promoCode === 'WORK15' && (c.id === 'life-skills' || c.id === 'child-minding')) fee *= 0.85;

    subtotal += fee;
    lines.push(`${c.title}: R${fee.toFixed(2)}`);
  });

  // 2) Bundle tier discount (based on number of courses)
  const count = selected.length;
  let tierPct = 0;
  if (count === 2) tierPct = 0.05;
  else if (count === 3) tierPct = 0.10;
  else if (count > 3) tierPct = 0.15;

  const bundleDiscount = subtotal * tierPct;
  const discountedSubtotal = subtotal - bundleDiscount;

  // 3) VAT (15%)
  const vat = discountedSubtotal * 0.15;
  const total = discountedSubtotal + vat;

  // 4) Render the invoice output
  const invoice = document.getElementById('invoice');
  if (invoice) {
    invoice.innerHTML = `
      <div class="invoice">
        <strong>Invoice:</strong><br>
        ${lines.join('<br>')}
        <hr style="border:0;border-top:1px solid #f0ead0;margin:10px 0">
        Subtotal: R${subtotal.toFixed(2)}<br>
        Bundle discount (${Math.round(tierPct * 100)}%): -R${bundleDiscount.toFixed(2)}<br>
        VAT (15%): R${vat.toFixed(2)}<br>
        <strong>Total (incl VAT): R${total.toFixed(2)}</strong>
      </div>
    `;
  }
}

// ================================================
// Navigation Highlight (Active Link)
// ================================================

/**
 * Automatically highlights the active navigation link
 * based on the current page's filename.
 */
(function highlightNav() {
  const path = location.pathname.split('/').pop();
  document.querySelectorAll('header nav a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
})();
