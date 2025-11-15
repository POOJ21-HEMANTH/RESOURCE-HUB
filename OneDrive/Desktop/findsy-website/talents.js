// Fake Database (Later: MongoDB)
const talents = [
  {
    name: "Poo",
    skill: "Frontend Developer",
    desc: "React, Vue, Tailwind Expert. Building pixel-perfect UIs.",
    photo: "👩‍💻",
    profile: "poo.html"
  },
  {
    name: "Ravi",
    skill: "Graphic Designer",
    desc: "Logos, Branding, Illustrations. Adobe Suite Master.",
    photo: "🎨",
    profile: "ravi.html"
  },
  {
    name: "Neha",
    skill: "Photographer",
    desc: "Portraits, Events, Product Shoots. Canon & Lightroom.",
    photo: "📸",
    profile: "neha.html"
  }
];

// Render All Cards
function renderCards(data) {
  const grid = document.getElementById('cardsGrid');
  grid.innerHTML = '';

  if (data.length === 0) {
    grid.innerHTML = '<p style="text-align:center; color:#666;">No talents yet. Be the first to sign up!</p>';
    return;
  }

  data.forEach(talent => {
    const card = document.createElement('div');
    card.className = 'talent-card';
    card.innerHTML = `
      <div class="card-photo">Photo</div>
      <h3>${talent.name}</h3>
      <p class="skill">${talent.skill}</p>
      <p class="desc">${talent.bio}</p>
      <a href="/profile.html?id=${talent._id}" class="btn-view">View Profile →</a>
    `;
    grid.appendChild(card);
  });
}

// Live Search
document.getElementById('talentSearch').addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = talents.filter(t => 
    t.skill.toLowerCase().includes(query) || 
    t.name.toLowerCase().includes(query)
  );
  renderCards(filtered);
});

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
  renderCards(talents);
});