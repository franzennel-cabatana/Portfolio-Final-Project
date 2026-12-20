'use strict';
const collectionNames = ['artwork', 'cosplay'];
function galleryCard(item) {
  if (!item || typeof item.title !== 'string' || typeof item.image !== 'string') return null;
  const imageUrl = new URL(item.image, document.baseURI);
  if (imageUrl.origin !== location.origin || !['https:', 'http:'].includes(imageUrl.protocol)) return null;
  const figure = document.createElement('figure');
  const image = document.createElement('img');
  image.src = imageUrl.href;
  image.alt = item.alt || item.title;
  image.loading = 'lazy';
  const caption = document.createElement('figcaption');
  const title = document.createElement('h3');
  title.textContent = item.title;
  caption.append(title);
  for (const value of [item.caption, item.credit]) {
    if (!value) continue;
    const line = document.createElement('p');
    line.textContent = value;
    caption.append(line);
  }
  figure.append(image, caption);
  return figure;
}
async function renderCreativeGallery() {
  try {
    const response = await fetch('data/portfolio.json');
    if (!response.ok) throw new Error('Gallery data unavailable');
    const {creativeWork = {}} = await response.json();
    for (const name of collectionNames) {
      const entries = Array.isArray(creativeWork[name]) ? creativeWork[name] : [];
      const cards = entries.map(galleryCard).filter(Boolean);
      if (cards.length) document.getElementById(name + '-gallery').replaceChildren(...cards);
    }
  } catch {
    document.getElementById('gallery-status').textContent = 'The gallery couldn’t load. Refresh to try again.';
  }
}
renderCreativeGallery();
