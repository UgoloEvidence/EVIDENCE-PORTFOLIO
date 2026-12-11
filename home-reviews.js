const homeReviewList = document.getElementById("home-review-list");
const homeReviewControls = document.getElementById("home-review-controls");
const homeReviewPosition = document.getElementById("home-review-position");
const hasHomeSupabase = window.SUPABASE_URL && window.SUPABASE_ANON_KEY && !window.SUPABASE_URL.includes("YOUR_") && !window.SUPABASE_ANON_KEY.includes("YOUR_");

function showHomeReviewPrompt() {
  if (!homeReviewList) return;
  homeReviewList.innerHTML = '<article class="home-review-prompt"><div class="home-review-stars">★★★★★</div><p class="eyebrow">YOUR EXPERIENCE MATTERS</p><h3>Be the first to share your feedback.</h3><p>Have worked with me? Your honest review can help others understand what it is like to work together.</p><a class="button button-primary" href="reviews.html#review-form">Share Your Review <span>→</span></a></article>';
  if (homeReviewControls) homeReviewControls.hidden = true;
}

async function loadHomeReviews() {
  if (!homeReviewList || !hasHomeSupabase || !window.supabase) return showHomeReviewPrompt();
  const client = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
  const { data, error } = await client.from("customer_reviews").select("customer_name, rating, review_text, created_at").eq("status", "approved").order("rating", { ascending: false }).order("created_at", { ascending: false });
  if (error || !data || data.length === 0) return showHomeReviewPrompt();
  homeReviewList.replaceChildren();
  data.forEach((review, index) => {
    const card = document.createElement("article");
    card.className = "home-review-card" + (index === 0 ? " active" : "");
    const stars = document.createElement("div"); stars.className = "home-review-stars"; stars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    const quote = document.createElement("p"); quote.className = "home-review-quote"; quote.textContent = "“" + review.review_text + "”";
    const name = document.createElement("h3"); name.textContent = review.customer_name;
    const date = document.createElement("small"); date.textContent = new Date(review.created_at).toLocaleDateString();
    card.append(stars, quote, name, date); homeReviewList.append(card);
  });
  if (homeReviewControls) homeReviewControls.hidden = data.length < 2;
  let active = 0;
  const cards = Array.from(homeReviewList.querySelectorAll(".home-review-card"));
  const show = (next) => { cards[active].classList.remove("active"); active = (next + cards.length) % cards.length; cards[active].classList.add("active"); if (homeReviewPosition) homeReviewPosition.textContent = (active + 1) + " / " + cards.length; };
  if (homeReviewPosition) homeReviewPosition.textContent = "1 / " + cards.length;
  document.getElementById("home-review-prev")?.addEventListener("click", () => show(active - 1));
  document.getElementById("home-review-next")?.addEventListener("click", () => show(active + 1));
  if (cards.length > 1) setInterval(() => show(active + 1), 6000);
}
loadHomeReviews();
