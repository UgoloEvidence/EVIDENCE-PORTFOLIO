const SUPABASE_READY = window.SUPABASE_URL && window.SUPABASE_ANON_KEY &&
  !window.SUPABASE_URL.includes("YOUR_") && !window.SUPABASE_ANON_KEY.includes("YOUR_");
let supabaseClient = null;
if (SUPABASE_READY && window.supabase) {
  supabaseClient = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
}
const notice = document.getElementById("review-notice");
const form = document.getElementById("review-form");
const list = document.getElementById("review-list");
const average = document.getElementById("average-rating");
const count = document.getElementById("review-count");
function showNotice(message, kind) {
  if (!notice) return;
  notice.textContent = message;
  notice.className = "review-notice " + (kind || "");
}
function renderReviews(reviews) {
  list.replaceChildren();
  if (!reviews.length) {
    list.innerHTML = '<div class="review-empty"><span class="empty-stars">★★★★★</span><h3>Your experience matters.</h3><p>Be the first customer to share genuine feedback. Approved reviews will appear here.</p></div>';
    average.textContent = "—";
    count.textContent = "No approved reviews yet";
    return;
  }
  const total = reviews.reduce((sum, item) => sum + item.rating, 0);
  average.textContent = (total / reviews.length).toFixed(1);
  count.textContent = reviews.length + (reviews.length === 1 ? " approved review" : " approved reviews");
  reviews.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "review-card" + (index === 0 ? " active" : "");
    const stars = document.createElement("div");
    stars.className = "review-stars";
    stars.textContent = "★".repeat(item.rating) + "☆".repeat(5 - item.rating);
    const quote = document.createElement("p");
    quote.className = "review-quote";
    quote.textContent = item.review_text;
    const name = document.createElement("h3");
    name.textContent = item.customer_name;
    const date = document.createElement("small");
    date.textContent = new Date(item.created_at).toLocaleDateString();
    card.append(stars, quote, name, date);
    list.append(card);
  });
  startCarousel();
}
let carouselTimer;
function startCarousel() {
  clearInterval(carouselTimer);
  const cards = [...list.querySelectorAll(".review-card")];
  if (cards.length < 2) return;
  let active = 0;
  carouselTimer = setInterval(() => {
    cards[active].classList.remove("active");
    active = (active + 1) % cards.length;
    cards[active].classList.add("active");
  }, 5500);
}
async function loadReviews() {
  if (!supabaseClient) {
    showNotice("Reviews are in preview mode. The owner still needs to connect the Supabase project before submissions and live reviews can be enabled.", "info");
    renderReviews([]);
    return;
  }
  const { data, error } = await supabaseClient.from("customer_reviews")
    .select("id, customer_name, rating, review_text, created_at")
    .eq("status", "approved").order("rating", { ascending: false }).order("created_at", { ascending: false });
  if (error) {
    showNotice("Reviews could not be loaded. Please try again later.", "error");
    renderReviews([]);
    return;
  }
  renderReviews(data || []);
}
form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseClient) {
    showNotice("The review service is not connected yet. Please try again later.", "error");
    return;
  }
  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  submit.textContent = "Submitting…";
  const values = new FormData(form);
  const { error } = await supabaseClient.from("customer_reviews").insert({
    customer_name: String(values.get("customer_name")).trim(),
    rating: Number(values.get("rating")),
    review_text: String(values.get("review_text")).trim(),
    status: "pending"
  });
  submit.disabled = false;
  submit.textContent = "Submit for approval";
  if (error) {
    showNotice("Your review could not be submitted. Please check your details and try again.", "error");
    return;
  }
  form.reset();
  showNotice("Thank you. Your review has been submitted and is waiting for approval. It is not public yet.", "success");
});
document.getElementById("previous-review")?.addEventListener("click", () => stepCarousel(-1));
document.getElementById("next-review")?.addEventListener("click", () => stepCarousel(1));
function stepCarousel(direction) {
  const cards = [...list.querySelectorAll(".review-card")];
  if (cards.length < 2) return;
  const current = cards.findIndex(card => card.classList.contains("active"));
  cards[current].classList.remove("active");
  cards[(current + direction + cards.length) % cards.length].classList.add("active");
}
loadReviews();
