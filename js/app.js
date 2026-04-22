/* ============================================================
   DESTINATION2 — App JS
   Handles hotel card rendering and all interactive behaviours
   ============================================================ */

// ── Hotel data ──────────────────────────────────────────────────
const HOTELS = [
  {
    id: 1,
    name: 'Grand Hyatt Dubai Resort & Waterpark',
    location: 'Dubai — United Arab Emirates',
    stars: 5,
    googleRating: 4.6,
    reviewCount: '16,227',
    pricePp: '£1,441pp',
    priceTotal: '£2,882',
    includes: 'Includes Flight & Hotel',
    boardOptions: 2,
    roomOptions: 6,
    tags: ['£60pp deposit', 'Free cancellation'],
    gradient: 'linear-gradient(135deg, #b8d4f0 0%, #d4e8f8 100%)',
  },
  {
    id: 2,
    name: 'Sofitel Dubai Jumeirah Beach Hotel',
    location: 'Dubai — United Arab Emirates',
    stars: 5,
    googleRating: 4.5,
    reviewCount: '8,412',
    pricePp: '£1,254pp',
    priceTotal: '£2,508',
    includes: 'Includes Flight & Hotel',
    boardOptions: 4,
    roomOptions: 24,
    tags: ['£60pp deposit'],
    gradient: 'linear-gradient(135deg, #c4dde8 0%, #d8eef6 100%)',
  },
  {
    id: 3,
    name: 'Atlantis The Palm',
    location: 'Dubai — United Arab Emirates',
    stars: 5,
    googleRating: 4.4,
    reviewCount: '22,891',
    pricePp: '£1,788pp',
    priceTotal: '£3,576',
    includes: 'Includes Flight & Hotel',
    boardOptions: 3,
    roomOptions: 12,
    tags: ['Free cancellation', 'Book with confidence'],
    gradient: 'linear-gradient(135deg, #a0c8e0 0%, #c0ddf0 100%)',
  },
  {
    id: 4,
    name: 'One&Only Royal Mirage',
    location: 'Dubai — United Arab Emirates',
    stars: 5,
    googleRating: 4.7,
    reviewCount: '5,204',
    pricePp: '£2,199pp',
    priceTotal: '£4,398',
    includes: 'Includes Flight & Hotel',
    boardOptions: 2,
    roomOptions: 8,
    tags: ['£60pp deposit', 'Free cancellation'],
    gradient: 'linear-gradient(135deg, #d4c4b0 0%, #e8ddd0 100%)',
  },
  {
    id: 5,
    name: 'Burj Al Arab Jumeirah',
    location: 'Dubai — United Arab Emirates',
    stars: 5,
    googleRating: 4.8,
    reviewCount: '11,033',
    pricePp: '£3,450pp',
    priceTotal: '£6,900',
    includes: 'Includes Flight & Hotel',
    boardOptions: 2,
    roomOptions: 4,
    tags: ['Luxury'],
    gradient: 'linear-gradient(135deg, #c8b8d4 0%, #ddd0e8 100%)',
  },
  {
    id: 6,
    name: 'JW Marriott Marquis Hotel Dubai',
    location: 'Dubai — United Arab Emirates',
    stars: 5,
    googleRating: 4.5,
    reviewCount: '7,654',
    pricePp: '£1,099pp',
    priceTotal: '£2,198',
    includes: 'Includes Flight & Hotel',
    boardOptions: 2,
    roomOptions: 18,
    tags: ['£60pp deposit', 'Free cancellation'],
    gradient: 'linear-gradient(135deg, #b0c8c0 0%, #c8ddd8 100%)',
  },
];

// ── SVG icon helpers ────────────────────────────────────────────
const SVG = {
  starFilled: `<svg width="12" height="12" viewBox="0 0 24 24" fill="#FBB231"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`,
  starEmpty:  `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FBB231" stroke-width="2"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`,
  starLg:     `<svg width="13" height="13" viewBox="0 0 24 24" fill="#FBB231"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`,
  heart:      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#444" stroke-width="2"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"/></svg>`,
  restaurant: `<svg width="15" height="15" viewBox="0 0 24 24" fill="#0C0C0D"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/></svg>`,
  hotel:      `<svg width="15" height="15" viewBox="0 0 24 24" fill="#0C0C0D"><path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/></svg>`,
};

function renderStars(rating) {
  const filled = Math.round(rating);
  return [1,2,3,4,5].map(n => n <= filled ? SVG.starFilled : SVG.starEmpty).join('');
}

// ── Hotel card template ─────────────────────────────────────────
function renderHotelCard(hotel) {
  const tags = hotel.tags.map(t => `<span class="hotel-card__tag">${t}</span>`).join('');
  return `
    <article class="hotel-card">
      <div class="hotel-card__img-wrap" style="background:${hotel.gradient}">
        <button class="hotel-card__wishlist" aria-label="Save holiday">${SVG.heart}</button>
      </div>
      <div class="hotel-card__title-row">
        <div class="hotel-card__name">${hotel.name}</div>
        <div class="hotel-card__stars-col">${hotel.stars} ${SVG.starLg}</div>
      </div>
      <div class="hotel-card__location">${hotel.location}</div>
      <div class="hotel-card__google-rating">
        <img src="assets/google-favicon.png" width="14" height="14" style="object-fit:contain" alt="Google">
        <span class="hotel-card__rating-score">${hotel.googleRating}</span>
        <div class="hotel-card__rating-stars">${renderStars(hotel.googleRating)}</div>
        <span class="hotel-card__review-count">(${hotel.reviewCount})</span>
      </div>
      <div class="hotel-card__price">
        <div class="hotel-card__price-from">From</div>
        <div class="hotel-card__price-row">
          <span class="hotel-card__price-pp">${hotel.pricePp}</span>
          <span class="hotel-card__price-dot"></span>
          <span class="hotel-card__price-total">${hotel.priceTotal} total</span>
        </div>
      </div>
      <div class="hotel-card__includes">${hotel.includes}</div>
      <div class="hotel-card__meta">
        <div class="hotel-card__meta-item">${SVG.restaurant} ${hotel.boardOptions} board options</div>
        <div class="hotel-card__meta-item">${SVG.hotel} ${hotel.roomOptions} room options</div>
      </div>
      <div class="hotel-card__tags">${tags}</div>
    </article>
  `;
}

// ── Init ────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  // Render hotel grid (results page)
  const grid = document.getElementById('hotel-grid');
  if (grid) {
    grid.innerHTML = HOTELS.map(renderHotelCard).join('');
  }

  // Search tab switching (homepage)
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.toggle('tab--active',   t === tab);
        t.classList.toggle('tab--inactive', t !== tab);
      });
    });
  });

  // Filter section accordion (results page)
  document.querySelectorAll('.filter-section__toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      toggle.closest('.filter-section').classList.toggle('filter-section--collapsed');
    });
  });

  // Star rating pills toggle (results page)
  document.querySelectorAll('.star-pill').forEach(pill => {
    pill.addEventListener('click', () => pill.classList.toggle('is-selected'));
  });

  // Price range slider (results page)
  const slider     = document.getElementById('price-slider');
  const priceLabel = document.getElementById('price-display');
  if (slider && priceLabel) {
    const fmt = v => Number(v).toLocaleString('en-GB');
    slider.addEventListener('input', () => {
      priceLabel.textContent = `£500 – £${fmt(slider.value)}`;
    });
  }

  // Filter "Clear all" (results page)
  const clearBtn = document.querySelector('.filter-panel__clear');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      document.querySelectorAll('.star-pill.is-selected').forEach(p => p.classList.remove('is-selected'));
      document.querySelectorAll('.checkbox-item input').forEach(cb => { cb.checked = false; });
      if (slider && priceLabel) {
        slider.value = 3000;
        priceLabel.textContent = '£500 – £3,000';
      }
    });
  }
});
