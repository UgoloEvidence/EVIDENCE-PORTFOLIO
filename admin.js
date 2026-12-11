const configured = window.SUPABASE_URL && window.SUPABASE_ANON_KEY &&
  !window.SUPABASE_URL.includes("YOUR_") && !window.SUPABASE_ANON_KEY.includes("YOUR_");
const statusNode = document.getElementById("admin-status");
const loginForm = document.getElementById("admin-login");
const panel = document.getElementById("admin-panel");
const rows = document.getElementById("pending-reviews");
let client = configured && window.supabase ? window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY) : null;
function message(text, type) { statusNode.textContent = text; statusNode.className = "review-notice " + (type || ""); }
function escapeText(value) { return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char])); }
async function loadQueue() {
  const { data, error } = await client.from("customer_reviews").select("*").eq("status", "pending").order("created_at", {ascending:false});
  if (error) { message("Could not load the approval queue. Confirm this account has the admin role.", "error"); return; }
  rows.replaceChildren();
  if (!data.length) { rows.innerHTML = '<p class="review-empty">There are no reviews waiting for approval.</p>'; return; }
  data.forEach(item => {
    const article = document.createElement("article");
    article.className = "admin-review";
    article.innerHTML = '<div><strong>' + escapeText(item.customer_name) + '</strong><span class="review-stars">' + "★".repeat(item.rating) + "☆".repeat(5-item.rating) + '</span><p>' + escapeText(item.review_text) + '</p><small>' + new Date(item.created_at).toLocaleString() + '</small></div><div class="admin-actions"><button class="button button-primary" data-id="' + item.id + '" data-status="approved">Approve</button><button class="button button-outline" data-id="' + item.id + '" data-status="rejected">Reject</button></div>';
    rows.append(article);
  });
}
loginForm?.addEventListener("submit", async event => {
  event.preventDefault();
  if (!client) { message("Supabase is not configured yet. Add the project URL and anon key first.", "error"); return; }
  const data = new FormData(loginForm);
  const { error } = await client.auth.signInWithPassword({ email: data.get("email"), password: data.get("password") });
  if (error) { message("Sign-in failed. Check your credentials.", "error"); return; }
  const { data: userData } = await client.auth.getUser();
  if (userData.user?.app_metadata?.role !== "admin") {
    await client.auth.signOut();
    message("This account does not have admin permission.", "error");
    return;
  }
  loginForm.hidden = true;
  panel.hidden = false;
  message("Signed in. Review each submission before approving it.", "success");
  loadQueue();
});
rows?.addEventListener("click", async event => {
  const button = event.target.closest("button[data-id]");
  if (!button) return;
  button.disabled = true;
  const { error } = await client.from("customer_reviews").update({status:button.dataset.status}).eq("id",button.dataset.id);
  if (error) { button.disabled = false; message("Could not update that review. Please try again.", "error"); return; }
  message("Review " + button.dataset.status + ".", "success");
  loadQueue();
});
document.getElementById("admin-signout")?.addEventListener("click", async () => {
  await client.auth.signOut();
  panel.hidden = true;
  loginForm.hidden = false;
  message("You have signed out.", "info");
});
if (!client) message("Admin preview: connect Supabase before using sign-in or approvals.", "info");
