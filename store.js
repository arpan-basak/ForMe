
const products = [
  { id: 'poplin', name: 'Striped Poplin Shirt', color: 'Sky Blue', price: 68, department: 'Women', type: 'Tops', description: 'Crisp cotton poplin with a fine blue stripe. Cut for an oversized fit with dropped shoulders and a curved hem.' },
  { id: 'polo', name: 'Open Knit Polo', color: 'Ecru', price: 78, department: 'Men', type: 'Tops', description: 'An airy, open stitch in soft cotton yarn. The relaxed collar and ribbed edges give this short-sleeve polo its shape.' },
  { id: 'drape', name: 'Draped Midi Dress', color: 'Black', price: 118, department: 'Women', type: 'Dresses', description: 'Soft stretch jersey with a high boat neckline and a gently gathered waist. The skirt falls to mid-calf.' },
  { id: 'tee', name: 'Boxy Cotton Tee', color: 'Espresso', price: 42, department: 'Men', type: 'Tops', description: 'A heavyweight cotton jersey tee with a wide silhouette, dropped sleeves and a close ribbed neckline.' },
  { id: 'linen', name: 'Wide Leg Linen Pants', color: 'Ivory', price: 98, department: 'Women', type: 'Bottoms', description: 'High-waisted linen pants with pressed front pleats, side pockets and a full-length wide leg. Belt sold separately.' },
  { id: 'jeans', name: 'Relaxed Fit Jeans', color: 'Washed Blue', price: 88, department: 'Men', type: 'Bottoms', description: 'Washed cotton denim with a relaxed rise, a roomy leg and five-pocket construction. Designed to stack softly over shoes.' },
  { id: 'vest', name: 'Tailored Vest', color: 'Butter Yellow', price: 72, department: 'Women', type: 'Tops', description: 'A lined, fitted vest with a V-neck and tonal buttons. The pointed hem meets the waistband of high-rise trousers.' },
  { id: 'rugby', name: 'Striped Rugby Shirt', color: 'Forest Green', price: 84, department: 'Men', type: 'Tops', description: 'Broad stripes in substantial cotton jersey with an ivory twill collar and long, cuffed sleeves. Cut loose for layering.' },
  { id: 'halter', name: 'Halter Maxi Dress', color: 'Paprika', price: 128, department: 'Women', type: 'Dresses', description: 'Gathers at the halter neckline open into a sweeping skirt. Lightweight linen blend with a tie fastening at the back.' },
  { id: 'blouson', name: 'Zip Blouson Jacket', color: 'Charcoal', price: 148, department: 'Men', type: 'Outerwear', description: 'A lightweight shell with a pointed collar and a zip front. Elastic at the cuffs and hem gives the jacket a rounded silhouette.' }
];

const $ = selector => document.querySelector(selector);
const icons = {
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  bag: '<path d="M4 7h16l1 14H3L4 7Zm4 1V6a4 4 0 0 1 8 0v2"/>',
  heart: '<path d="M12 21 3.9 13C-2.6 6.5 6.2-.9 12 5.9 17.8-.9 26.6 6.5 20.1 13Z"/>',
  arrow: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
  down: '<path d="m5 9 7 7 7-7"/>',
  filter: '<path d="M2 7h4m5 0h11M2 17h11m5 0h4"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  menu: '<path d="M2 6h20M2 12h20M2 18h20"/>'
};
const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true">' + icons[name] + '</svg>';
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));

const campaigns = [
  { title: 'Summer Edit', shop: 'all', action: 'Shop Now' },
  { title: 'Women’s Edit', shop: 'Women', action: 'Shop Women' },
  { title: 'Men’s Edit', shop: 'Men', action: 'Shop Men' }
];
let slide = 0;
function showSlide(index) {
  slide = (index + campaigns.length) % campaigns.length;
  const campaign = campaigns[slide];
  document.querySelectorAll('.hero img').forEach((img, i) => {
    img.classList.toggle('active', i === slide);
    img.setAttribute('aria-hidden', i !== slide);
  });
  document.querySelectorAll('.progress button').forEach((btn, i) => btn.setAttribute('aria-pressed', i === slide));
  $('h1').textContent = campaign.title;
  $('.cta').innerHTML = campaign.action + icon('arrow');
  $('.cta').dataset.shop = campaign.shop;
}
showSlide(0);
$('.arrows button:first-child').onclick = () => showSlide(slide - 1);
$('.arrows button:last-child').onclick = () => showSlide(slide + 1);
let touchStart;
$('.hero').ontouchstart = event => touchStart = event.touches[0];
$('.hero').ontouchend = event => {
  const end = event.changedTouches[0];
  const distance = end.clientX - touchStart.clientX;
  if (Math.abs(distance) > Math.max(50, Math.abs(end.clientY - touchStart.clientY))) {
    showSlide(slide + (distance < 0 ? 1 : -1));
  }
};
function toggleEdits(open) {
  $('#edits').hidden = !open;
  $('#collections').setAttribute('aria-expanded', open);
}
$('#collections').onclick = () => toggleEdits($('#edits').hidden);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') toggleEdits(false);
});

const dialog = $('dialog');
const panel = $('#panel');
function openPanel(title, content, back) {
  $('#panel-title').textContent = title;
  $('#back').hidden = !back;
  $('#back').onclick = back || null;
  panel.innerHTML = content;
  panel.scrollTop = 0;
  if (!dialog.open) dialog.showModal();
  $('#close').focus({ preventScroll: true });
}
dialog.onclick = event => {
  if (event.target === dialog && event.clientX < dialog.getBoundingClientRect().left) dialog.close();
};
$('#close').onclick = () => dialog.close();
dialog.onclose = () => {
  if (!dialog.open) panel.replaceChildren();
};
$('#menu').onclick = () => {
  const links = [...document.querySelectorAll('nav > button')].map(button => button.outerHTML).join('');
  openPanel('Menu', '<div class="links">' + links + '<h3>Collections</h3>' + $('#edits').innerHTML + '</div>');
};

function readList(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; }
  catch { return []; }
}
const saved = new Set(readList('forme.saved'));
let bag = readList('forme.bag');
const productById = id => products.find(product => product.id === id);
function updateHeader() {
  $('#count').textContent = bag.reduce((sum, line) => sum + line.quantity, 0);
  $('#saved').classList.toggle('filled', saved.size > 0);
  try {
    localStorage.setItem('forme.saved', JSON.stringify([...saved]));
    localStorage.setItem('forme.bag', JSON.stringify(bag));
  } catch {
    // Keep the in-memory bag when browser storage is disabled.
  }
}
updateHeader();

function favorite(product) {
  return `<button class="favorite" aria-label="Save ${product.name}" data-save="${product.id}"
    aria-pressed="${saved.has(product.id)}">${icon('heart')}</button>`;
}
function cards(items) {
  return items.map(p => `
    <article>
      <button class="product" data-product="${p.id}">
        <span class="photo"><img loading="lazy" src="images/${p.id}.webp" alt=""></span>
        <span>${p.name}</span><span>$${p.price}</span>
        <small>${p.color}</small>
      </button>
      ${favorite(p)}
    </article>`).join('');
}


const groups = {
  department: ['Women', 'Men'],
  type: ['Tops', 'Bottoms', 'Dresses', 'Outerwear'],
  price: ['Under $75', '$75 – $100', 'Over $100']
};
let filters = [];
const sort = $('.sort select');
function matches(selected) {
  return products.filter(p => {
    const range = groups.price[p.price < 75 ? 0 : p.price <= 100 ? 1 : 2];
    return Object.values(groups).every(group => {
      const values = group.filter(value => selected.includes(value));
      return !values.length || values.some(value => [p.department, p.type, range].includes(value));
    });
  });
}
function renderCatalog() {
  const items = matches(filters);
  if (sort.value === 'low') items.sort((a, b) => a.price - b.price);
  if (sort.value === 'high') items.sort((a, b) => b.price - a.price);
  if (sort.value === 'name') items.sort((a, b) => a.name.localeCompare(b.name));
  const departments = groups.department.filter(value => filters.includes(value));
  $('#heading').textContent = departments.length === 1 ? departments[0] : 'New Arrivals';
  $('#grid').innerHTML = cards(items);
  $('#chips').innerHTML = filters.map(value =>
    `<button data-remove="${value}" aria-label="Remove ${value} filter">${value} ${icon('close')}</button>`
  ).join('');
  $('.sort span').textContent = ['Sort by', 'Price ↑', 'Price ↓', 'A–Z'][sort.selectedIndex];
}
sort.onchange = renderCatalog;
renderCatalog();
document.querySelectorAll('.logo').forEach(link => {
  link.onclick = () => {
    showSlide(0);
    filters = [];
    sort.value = 'featured';
    renderCatalog();
  };
});

$('#filter').onclick = () => {
  const fields = Object.entries(groups).map(([name, options]) => `
    <fieldset><legend>${name === 'type' ? 'Category' : name}</legend>
      ${options.map(value => `<label><input type="checkbox" name="filter" value="${value}"
        ${filters.includes(value) ? 'checked' : ''}>${value}</label>`).join('')}
    </fieldset>`).join('');
  openPanel('Filter', `<form id="filters">${fields}
    <button class="primary"></button><button type="button" id="clear">Clear all</button></form>`);
  const form = $('#filters');
  const selected = () => new FormData(form).getAll('filter');
  function count() {
    const total = matches(selected()).length;
    $('#filters .primary').disabled = !total;
    $('#filters .primary').textContent = total ? 'Show ' + total + (total === 1 ? ' item' : ' items') : 'No matches';
  }
  form.onchange = count;
  count();
  $('#clear').onclick = () => {
    form.querySelectorAll('input').forEach(el => el.checked = false);
    count();
  };
  form.onsubmit = event => {
    event.preventDefault();
    filters = selected();
    renderCatalog();
    dialog.close();
  };
};

function empty(message) {
  return `<div class="empty"><p>${message}</p><button class="primary" data-shop="all">Shop new arrivals</button></div>`;
}
function showSaved() {
  const items = products.filter(p => saved.has(p.id));
  openPanel('Wishlist', items.length ? `<div class="results" id="wishlist">${cards(items)}</div>` : empty('Your wishlist is empty.'));
}
$('#saved').onclick = showSaved;
function search(query = '') {
  openPanel('Search', `<input type="search" id="query" aria-label="Search products" placeholder="Search clothing, colors and styles">
    <div class="results" aria-live="polite"></div>`);
  const input = $('#query');
  input.value = query;
  input.focus();
  input.oninput = () => {
    const words = input.value.toLowerCase().trim().split(/\s+/);
    const items = products.filter(p => {
      const text = [p.name, p.color, p.type, p.department, p.description].join(' ').toLowerCase().split(/[^a-z]+/);
      return words.every(word => text.some(term => term.startsWith(word)));
    });
    $('.results').innerHTML = cards(items) || '<p>No matches. Try another search.</p>';
  };
  input.oninput();
}
$('#search').onclick = () => search();

function details(p) {
  let back;
  if ($('#wishlist')) back = showSaved;
  if ($('#query')) {
    const query = $('#query').value;
    back = () => search(query);
  }
  const sizes = p.id === 'jeans' ? ['28','30','32','34','36'] : ['XS','S','M','L','XL'];
  openPanel('Product details', `
    <article class="detail"><img src="images/${p.id}.webp" alt="${p.name}">${favorite(p)}</article>
    <div class="row"><h3>${p.name}</h3><span>$${p.price}</span></div>
    <p class="muted">${p.color}</p>
    <form id="add">
      <fieldset><legend>${p.id === 'jeans' ? 'Waist (inches)' : 'Select size'}</legend>
        <div class="sizes">${sizes.map(size => `<label><input type="radio" name="size" value="${size}" required><span>${size}</span></label>`).join('')}</div>
      </fieldset>
      <button class="primary">Add to bag</button>
    </form>
    <p class="description">${p.description}</p>`, back);
  $('#add').onsubmit = event => {
    event.preventDefault();
    const size = new FormData(event.target).get('size');
    const existing = bag.find(line => line.id === p.id && line.size === size);
    if (existing) existing.quantity++;
    else bag.push({ id: p.id, size, quantity: 1 });
    updateHeader();
    showBag();
  };
}

const total = () => bag.reduce((sum, line) => sum + productById(line.id).price * line.quantity, 0);
function showBag() {
  if (!bag.length) return openPanel('Shopping bag', empty('Your shopping bag is empty.'));
  const lines = bag.map(({ id, size, quantity }, index) => {
    const p = productById(id);
    return `<div class="line">
      <img src="images/${id}.webp" alt="">
      <div><strong>${p.name}</strong><p class="muted">${p.color} · ${size}</p>
        <div class="stepper">
          <button data-minus="${index}" aria-label="Decrease quantity" ${quantity === 1 ? 'disabled' : ''}>−</button>
          ${quantity}
          <button data-plus="${index}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div>$${quantity * p.price}<button data-delete="${index}">Remove</button></div>
    </div>`;
  }).join('');
  openPanel('Shopping bag', `${lines}<div class="row"><h3>Subtotal</h3><span>$${total()}</span></div>
    <button id="checkout" class="primary">Checkout ${icon('arrow')}</button>
    <button id="continue">Continue shopping</button>`);
  $('#continue').onclick = () => dialog.close();
  $('#checkout').onclick = checkout;
}

$('#bag').onclick = showBag;
function checkout() {
  openPanel('Checkout', `<form id="order">
    <p class="notice">Demo checkout. Use sample details. No payment or delivery will be made.</p>
    <label>Email<input type="email" required></label>
    <label>Full name<input required pattern=".*\\S.*"></label>
    <label>Street address<input required pattern=".*\\S.*"></label>
    <label>City<input required pattern=".*\\S.*"></label>
    <label>Postal code<input required pattern=".*\\S.*"></label>
    <label>Country<input required pattern=".*\\S.*"></label>
    <div class="row"><small>Standard shipping</small><small>Free</small></div>
    <div class="row"><h3>Total (USD)</h3><span>$${total()}</span></div>
    <button class="primary">Place demo order</button>
  </form>`, showBag);
  $('#order').onsubmit = event => {
    event.preventDefault();
    openPanel('Demo order complete', empty('Your sample order of $' + total() + ' is complete. No payment was taken.'));
    bag = [];
    updateHeader();
  };
}

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button !== $('#collections')) toggleEdits(false);
  if (!button) return;
  const data = button.dataset;
  if (data.shop) {
    dialog.close();
    filters = data.shop === 'all' ? [] : [data.shop];
    sort.value = 'featured';
    renderCatalog();
    $('#catalog').scrollIntoView();
  }
  if (data.slide) {
    dialog.close();
    showSlide(Number(data.slide));
    window.scrollTo(0, 0);
  }
  if (data.product) details(productById(data.product));
  if (data.save) {
    if (saved.has(data.save)) saved.delete(data.save);
    else saved.add(data.save);
    updateHeader();
    document.querySelectorAll('[data-save="' + data.save + '"]').forEach(el => el.setAttribute('aria-pressed', saved.has(data.save)));
    if ($('#wishlist')) showSaved();
  }
  if (data.remove) {
    filters = filters.filter(value => value !== data.remove);
    renderCatalog();
  }
  if (data.plus || data.minus || data.delete) {
    if (data.plus) bag[data.plus].quantity++;
    if (data.minus) bag[data.minus].quantity--;
    if (data.delete) bag.splice(Number(data.delete), 1);
    updateHeader();
    const scroll = panel.scrollTop;
    showBag();
    panel.scrollTop = scroll;
  }
});
