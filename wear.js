/* "What wearers say" on product pages, plus the new-arrivals sign-up box.
   Every entry is a summary, in our own words, of real public reviews.
   Sources are linked from /guides/arabian-perfume-reviews (not from product pages).
   Never add an entry without a real source. Perfumes with no entry show "No wearer reviews yet". */
window.WEAR = {
 "afnan-9am-dive-unisex-eau-de-parfum-100ml": {
  "src": "Notino UK buyer reviews: 3.7 out of 5 from 11 ratings (longevity 3.3 out of 5)",
  "pts": [
   [
    "Longevity",
    "Mixed. Several get around 6 hours and a few say all day, but others say it fades fast."
   ],
   [
    "Projection",
    "Medium to good. Easy to overdo in a small room."
   ],
   [
    "Liked",
    "The fresh, aquatic opening with a sweet apple side, and the value for money."
   ],
   [
    "Watch out for",
    "The sweetness builds in the middle, and a few found it overhyped."
   ],
   [
    "Best for",
    "Spring and summer."
   ]
  ]
 },
 "mohra-by-lattafa-unisex-eau-de-parfum-100ml": {
  "src": "Notino buyer reviews: 3.7 out of 5 from 11 ratings (longevity 3.7 out of 5)",
  "pts": [
   [
    "Longevity",
    "Split. Some get 5 to 6 hours, others say it fades quickly."
   ],
   [
    "Projection",
    "Subtle but noticeable, a close scent rather than a loud one."
   ],
   [
    "Liked",
    "The scent itself, and the heavy, good-looking bottle."
   ],
   [
    "Watch out for",
    "It takes a few sprays, and the dark bottle hides how much is left."
   ],
   [
    "Best for",
    "Cooler weather."
   ]
  ]
 },
 "choco-musk-marshmallow-by-al-rehab-unisex-eau-de-parfum-50ml": {
  "src": "Parfumo member ratings: longevity 7.0 out of 10 (26 ratings), sillage 6.2 (25), value 8.7 (24), scent 5.9 (32)",
  "pts": [
   [
    "Longevity",
    "Fairly good for the price. One wearer reports 6 to 8 hours."
   ],
   [
    "Projection",
    "Moderate."
   ],
   [
    "Liked",
    "Sweet, creamy and cosy once it settles, and very good value."
   ],
   [
    "Watch out for",
    "A sharp, peppery opening that takes a while to calm down. Some find the marshmallow faint."
   ]
  ]
 },
 "hawas-black-by-rasasi-mens-eau-de-parfum-100ml": {
  "src": "3 wearer reviews on Parfumo and Perfume.com",
  "pts": [
   [
    "Longevity",
    "Very strong. One wearer says it stays on clothes until they are washed."
   ],
   [
    "Projection",
    "Strong. All three say a few sprays is plenty."
   ],
   [
    "Liked",
    "Dry, woody and a little spicy with a fresh green edge. Works for the office."
   ],
   [
    "Watch out for",
    "A harsh opening for the first 20 to 30 minutes, and a stiff sprayer."
   ]
  ]
 },
 "bleu-darabie-by-adyan-unisex-extrait-de-parfum-100ml": {
  "src": "1 Parfumo member review so far",
  "pts": [
   [
    "Longevity",
    "Rated 8 out of 10 by that reviewer."
   ],
   [
    "Projection",
    "Rated 8 out of 10."
   ],
   [
    "Liked",
    "Strong performance for the price. They call it a summer scent."
   ]
  ]
 }
};

(function () {
  var css = ".wearers{border:1px solid var(--line);border-radius:8px;padding:14px 16px;margin:18px 0}" +
    ".wearers h2{font-size:1.15rem;margin:0 0 4px}.wearers .src{font-size:.9rem;color:var(--mute);margin:0 0 10px}" +
    ".wearers dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:6px 14px}.wearers dt{font-weight:600}.wearers dd{margin:0}" +
    ".wearers .more{font-size:.9rem;margin:10px 0 0}" +
    ".ppjoin{background:var(--petal-2);border:1px solid var(--line);border-radius:8px;padding:14px 16px;margin:18px 0}" +
    ".ppjoin h2{font-size:1.15rem;margin:0 0 4px}.ppjoin p{margin:0 0 10px}" +
    ".ppjoin form{display:flex;flex-wrap:wrap;gap:8px}.ppjoin input[type=email]{flex:1 1 200px}";
  try { var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st); } catch (e) {}

  function e(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }

  window.wearBox = function (p) {
    var w = window.WEAR[p.s];
    if (!w) {
      return '<div class="wearers"><h2>What wearers say</h2><p class="src">No wearer reviews yet. Bought this one? Rate it in the scent scorecard on this page. It helps the next buyer.</p></div>';
    }
    return '<div class="wearers"><h2>What wearers say</h2><p class="src">Summary of ' + e(w.src) + '.</p><dl>' +
      w.pts.map(function (x) { return '<dt>' + e(x[0]) + '</dt><dd>' + e(x[1]) + '</dd>'; }).join("") +
      '</dl><p class="more"><a href="/guides/arabian-perfume-reviews">More wearer reviews</a></p></div>';
  };

  window.joinBox = function () {
    return '<div class="ppjoin"><h2>Be first to the rare bottles</h2><p>Most bottles are one-offs. Join the new arrivals list and get <b>5% off your first order</b> of £27 or more.</p>' +
      '<form data-news novalidate><input type="email" placeholder="Your email address" aria-label="Email address" autocomplete="email"><button class="btn solid" type="submit">Join the list</button>' +
      '<label class="consent" style="flex:1 1 100%;display:flex;gap:10px;align-items:flex-start;font-size:.9rem;color:var(--mute);cursor:pointer"><input type="checkbox" style="flex:0 0 auto;width:18px;height:18px;margin-top:2px;padding:0;border-radius:4px;accent-color:var(--saf,#a8500a)"> <span>Yes, email me new arrivals and offers from Saffron &amp; Still. I can unsubscribe at any time. See our <a href="#privacy">privacy policy</a>.</span></label></form><div class="msg" role="status"></div></div>';
  };
})();
