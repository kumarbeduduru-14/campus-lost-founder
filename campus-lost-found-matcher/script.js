const STORAGE_KEY = "campusFindItItems";
const $ = (id) => document.getElementById(id);
let items = loadItems();
let selectedPhoto = "";

function loadItems() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
}
function saveItems() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); }
  catch { showToast("Storage is full. Try a smaller photo."); }
}
function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function tokens(text) {
  return String(text).toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 2);
}
function findMatches(item) {
  const words = new Set(tokens([item.name, item.tags, item.category, item.location].join(" ")));
  return items.filter(other => {
    if (other.id === item.id || other.type === item.type) return false;
    const otherWords = new Set(tokens([other.name, other.tags, other.category, other.location].join(" ")));
    const overlap = [...words].filter(word => otherWords.has(word));
    return overlap.length >= 2 || (overlap.length === 1 && overlap[0].length >= 6);
  });
}
function render() {
  $("totalCount").textContent = items.length;
  $("lostCount").textContent = items.filter(x => x.type === "lost").length;
  $("foundCount").textContent = items.filter(x => x.type === "found").length;
  const search = $("searchInput").value.trim().toLowerCase();
  const type = $("typeFilter").value;
  const category = $("categoryFilter").value;
  const visible = items.filter(item => {
    const haystack = [item.name,item.tags,item.location,item.description,item.category].join(" ").toLowerCase();
    return (!search || haystack.includes(search)) && (type === "all" || item.type === type) && (category === "all" || item.category === category);
  }).sort((a,b) => b.createdAt - a.createdAt);
  $("itemGrid").innerHTML = visible.map(item => `
    <article class="item-card">
      <div class="item-photo">${item.photo ? `<img src="${item.photo}" alt="${escapeHTML(item.name)}">` : "📦"}</div>
      <div class="item-content">
        <div class="item-top"><span class="pill ${item.type}">${item.type.toUpperCase()}</span><span class="category">${escapeHTML(item.category)}</span></div>
        <h3>${escapeHTML(item.name)}</h3>
        <p>${escapeHTML(item.description || "No extra details provided.")}</p>
        <div class="item-meta">📍 ${escapeHTML(item.location)}</div>
        <div class="item-meta">👤 ${escapeHTML(item.ownerName)}</div>
        <div class="item-tags">${tokens(item.tags).slice(0,5).map(tag => `<span>#${escapeHTML(tag)}</span>`).join("")}</div>
        <a class="contact-link" href="mailto:${encodeURIComponent(item.ownerContact)}?subject=${encodeURIComponent("CampusFindIt: " + item.name)}">Contact poster ↗</a>
      </div>
    </article>`).join("");
  $("emptyState").hidden = visible.length !== 0;
}
function showToast(message) {
  const toast = $("toast"); toast.textContent = message; toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2800);
}
$("itemPhoto").addEventListener("change", event => {
  const file = event.target.files[0];
  if (!file) { selectedPhoto = ""; $("photoPreview").hidden = true; return; }
  if (!file.type.startsWith("image/")) { showToast("Please choose an image file."); event.target.value = ""; return; }
  if (file.size > 2 * 1024 * 1024) { showToast("Please choose an image under 2 MB."); event.target.value = ""; return; }
  const reader = new FileReader();
  reader.onload = () => { selectedPhoto = reader.result; $("photoPreview").src = selectedPhoto; $("photoPreview").hidden = false; };
  reader.readAsDataURL(file);
});
$("itemForm").addEventListener("submit", event => {
  event.preventDefault();
  const item = {
    id: Date.now().toString(), type: $("itemType").value, category: $("itemCategory").value,
    name: $("itemName").value.trim(), tags: $("itemTags").value.trim(),
    location: $("itemLocation").value.trim(), description: $("itemDescription").value.trim(),
    ownerName: $("ownerName").value.trim(), ownerContact: $("ownerContact").value.trim(),
    photo: selectedPhoto, createdAt: Date.now()
  };
  if (!item.name || !item.tags || !item.location || !item.ownerName || !item.ownerContact) return;
  items.push(item); saveItems();
  const matches = findMatches(item);
  $("itemForm").reset(); selectedPhoto = ""; $("photoPreview").hidden = true;
  $("formMessage").textContent = matches.length
    ? `Listing published! We found ${matches.length} possible matching ${matches.length === 1 ? "post" : "posts"} on this board.`
    : "Listing published! We'll compare it with future posts on this board.";
  if (matches.length) {
    $("matchNotice").hidden = false;
    $("matchNotice").innerHTML = `✨ <b>Possible match found!</b> Your post may match: ${matches.map(m => escapeHTML(m.name)).join(", ")}. Check the board and contact the poster to verify.`;
  }
  render(); $("board").scrollIntoView({behavior:"smooth"}); showToast("Your listing is live on this device!");
});
["searchInput","typeFilter","categoryFilter"].forEach(id => $(id).addEventListener(id === "searchInput" ? "input" : "change", render));
render();