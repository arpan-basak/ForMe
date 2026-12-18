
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
  facebook: '<path fill="currentColor" stroke="none" d="M14 22V13h3l.5-3.5H14V7.3c0-1 .4-1.8 1.9-1.8H18V2.3c-.7-.1-1.8-.3-3.1-.3C11.7 2 10 4 10 7v2.5H7V13h3v9z"/>',
  x: '<path d="M3 3h5l13 18h-5zM21 3l-7.6 8.3M3 21l7.6-8.3"/>',
  pin: '<circle cx="12" cy="12" r="10"/><path d="M8 21l3.3-11M7 14c-3-5 2-10 7-8 5 2 4 9 0 10-2 .5-4-1-3.5-3"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
  link: '<path d="m10 14 4-4m-4-2 4-4a4.25 4.25 0 0 1 6 6l-4 4m-2 2-4 4a4.25 4.25 0 0 1-6-6l4-4"/>',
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
      <a class="product" href="#product/${p.id}" data-product="${p.id}">
        <span class="photo"><img loading="lazy" src="images/${p.id}.webp" alt=""></span>
        <span>${p.name}</span><span>$${p.price}</span>
        <small>${p.color}</small>
      </a>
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
  const category = filters.length === 1 && groups.type.includes(filters[0]) ? filters[0] : 'New Arrivals';
  $('#heading').textContent = departments.length === 1 ? departments[0] : category;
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


const garmentNotes = {
  poplin: {
    color: '#9eb8d6',
    styling: 'Wear the shirt open over a white tank, or tuck one side into high-rise linen pants. Roll the cuffs twice to bring the sleeve just below the elbow.',
    fit: 'The shoulder seam sits low on the arm. Choose your usual size for the loose silhouette or one size down for a closer fit.',
    care: 'Cotton poplin. Wash with light colors on a cool cycle. Smooth the collar while damp and press with a warm iron.'
  },
  polo: {
    color: '#efe4d2',
    styling: 'The open placket sits flat against the chest. Wear it on its own for an airy finish or layer it over a tonal tank for more coverage.',
    fit: 'Relaxed through the chest with sleeves that finish above the elbow. The ribbed hem sits at the hip.',
    care: 'Cotton knit. Hand wash in cool water, reshape and dry flat. Store folded to keep the shoulders in shape.'
  },
  drape: {
    color: '#171717',
    styling: 'Gentle folds fall from one side of the waist into a fluid skirt. Pair the clean neckline with a short chain or wear it bare with statement earrings.',
    fit: 'Close through the bodice with room to move through the skirt. Choose your size by your bust and waist measurements.',
    care: 'Stretch jersey. Wash inside out on a cold delicate cycle. Dry away from direct sunlight and steam lightly on the reverse.'
  },
  tee: {
    color: '#553b32',
    styling: 'The rich brown shade works especially well with chalky neutrals and faded denim. Wear it untucked so the straight hem holds its boxy shape.',
    fit: 'Wide through the body with a dropped shoulder and elbow-length sleeves. Size down for a more traditional crew neck fit.',
    care: 'Heavy cotton jersey. Wash inside out with similar colors in cold water and line dry in the shade.'
  },
  linen: {
    color: '#f5f1e9',
    styling: 'The front pleats open as you walk and fall straight when you stand. Pair with a fitted vest or tuck in a striped cotton shirt to show the waistband.',
    fit: 'Designed to sit at the natural waist. The leg falls wide from the hip to the floor. Choose by waist measurement.',
    care: 'Linen. Wash gently in cool water and hang promptly. Press while slightly damp for a crisp crease.'
  },
  jeans: {
    color: '#8196a8',
    styling: 'Fading through the thighs brings out the grain of the denim. Balance the generous leg with a tucked tee or a jacket that ends at the hip.',
    fit: 'Roomy through the seat and thigh. Sizes indicate waist circumference in inches. Measure a favorite pair laid flat and double the waistband width.',
    care: 'Cotton denim. Turn inside out, fasten the fly and wash cold with similar shades. Air dry to preserve the wash.'
  },
  vest: {
    color: '#f5dd95',
    styling: 'Wear it buttoned as a sleeveless top with ivory trousers. For cooler evenings, leave it open over a fine cotton tee.',
    fit: 'Shaped at the waist with a deep V neckline. If you plan to layer underneath, allow extra room through the chest.',
    care: 'Lined tailoring. Spot clean small marks and use a professional cleaner for a full clean. Hang on a shaped hanger.'
  },
  rugby: {
    color: '#264031',
    styling: 'The contrast collar frames the face and the broad stripes give the shirt a vintage sportswear feel. Pair it with plain shorts or loose denim.',
    fit: 'Oversized through the shoulders and chest with a straight hem. Take your regular size for the intended fit.',
    care: 'Cotton jersey with a twill collar. Wash cold with similar colors. Reshape the collar and dry away from direct sun.'
  },
  halter: {
    color: '#ce4d2d',
    styling: 'A full skirt catches the breeze with each step. Tie the neckline at the back and finish the look with flat leather sandals or a slim heel.',
    fit: 'Adjust the ties to position the neckline comfortably. The body falls loose from the bust with plenty of room at the hips.',
    care: 'Linen blend. Loosen the neck ties before a gentle cold wash. Hang to dry and steam the skirt from the inside.'
  },
  blouson: {
    color: '#464549',
    styling: 'The softly crinkled shell adds texture over a plain tee. Wear it open for a straight line or zip it to bring the hem in at the waist.',
    fit: 'Relaxed sleeves and a short, rounded body leave room for a light knit. Choose your usual outerwear size.',
    care: 'Lightweight woven shell. Close the zip before washing on a cold gentle cycle. Hang dry and avoid direct heat.'
  }
};

const productPage = $('#product-page');
const homeTitle = document.title;
const views = [
  { suffix: '', label: 'Front view' },
  { suffix: '-back', label: 'Back view' },
  { suffix: '-detail', label: 'Fabric detail' }
];

function gallery(p) {
  const photos = views.map(view => ({ ...view, src: `images/${p.id}${view.suffix}.webp` }));
  return `<div class="gallery" aria-label="Product photos">
    <div class="stage">
      <div class="slides" tabindex="0" aria-label="Scroll for more views">
        ${photos.map(photo => `<img src="${photo.src}" alt="${p.name}, ${photo.label.toLowerCase()}">`).join('')}
      </div>
      <button class="prev" aria-label="Previous photo">${icon('arrow')}</button>
      <button class="next" aria-label="Next photo">${icon('arrow')}</button>
      <span class="photo-count" aria-live="polite">1 / ${photos.length}</span>
    </div>
    <div class="thumbnails">
      ${photos.map((photo, i) => `<button aria-label="${photo.label}" aria-pressed="${i === 0}">
        <img src="${photo.src}" alt=""></button>`).join('')}
    </div>
  </div>`;
}

function setupGallery() {
  const slides = $('.slides');
  const thumbs = [...document.querySelectorAll('.thumbnails button')];
  const current = () => Math.round(slides.scrollLeft / slides.clientWidth);
  function move(index) {
    const next = (index + thumbs.length) % thumbs.length;
    slides.scrollTo({ left: next * slides.clientWidth });
  }
  $('.prev').onclick = () => move(current() - 1);
  $('.next').onclick = () => move(current() + 1);
  thumbs.forEach((button, i) => button.onclick = () => move(i));
  slides.onscroll = () => {
    const index = current();
    thumbs.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
    $('.photo-count').textContent = `${index + 1} / ${thumbs.length}`;
  };
}

function details(p) {
  const notes = garmentNotes[p.id];
  const sizes = p.id === 'jeans' ? ['28','30','32','34','36'] : ['XS','S','M','L','XL'];
  const related = products.filter(item => item.department === p.department && item.id !== p.id);
  document.title = `${p.name} — FORME`;
  productPage.innerHTML = `
    <div class="crumbs">
      <button data-shop="all">New Arrivals</button> / <button data-shop="${p.department}">${p.department}</button> / <span>${p.name}</span>
    </div>
    <div class="product-layout">
      ${gallery(p)}
      <div class="product-info">
        <div class="product-heading"><h1>${p.name}</h1>${favorite(p)}</div>
        <p class="price">$${p.price}</p>
        <p class="description">${p.description}</p>
        <p class="shade"><i style="background:${notes.color}"></i>${p.color}</p>
        <form id="add">
          <fieldset><legend>${p.id === 'jeans' ? 'Waist (inches)' : 'Select size'}</legend>
            <button type="button" data-info="fit">Size guide</button>
            <div class="sizes">${sizes.map(size => `<label><input type="radio" name="size" value="${size}" required><span>${size}</span></label>`).join('')}</div>
          </fieldset>
          <div class="purchase">
            <button class="primary outline">Add to bag</button>
            <button class="primary" id="buy">Buy now ${icon('arrow')}</button>
          </div>
        </form>
        <details open><summary>Product description</summary><p>${notes.styling}</p></details>
        <details><summary>Size &amp; fit</summary><p>${notes.fit}</p></details>
        <details><summary>Fabric &amp; care</summary><p>${notes.care}</p></details>
      </div>
    </div>
    <section class="related">
      <h2>Products you may like</h2>
      <div class="recommendations">${cards(related)}</div>
    </section>`;
  setupGallery();
  $('#add').onsubmit = event => {
    event.preventDefault();
    const size = new FormData(event.target).get('size');
    const selection = { id: p.id, size, quantity: 1 };
    if (event.submitter === $('#buy')) {
      checkout(selection);
      return;
    }
    const existing = bag.find(line => line.id === p.id && line.size === size);
    if (existing) existing.quantity++;
    else bag.push(selection);
    updateHeader();
    showBag();
  };
}

function renderPage() {
  const product = productById(location.hash.slice('#product/'.length));
  dialog.close();
  productPage.hidden = !product;
  $('.hero').hidden = $('#catalog').hidden = Boolean(product);
  if (product) {
    details(product);
  } else {
    productPage.replaceChildren();
    document.title = homeTitle;
  }
  setShareLinks(product);
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function goHome() {
  dialog.close();
  if (location.hash) {
    history.pushState(null, '', location.pathname + location.search);
    renderPage();
  }
}

const total = (items = bag) => items.reduce((sum, line) => sum + productById(line.id).price * line.quantity, 0);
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
  $('#checkout').onclick = () => checkout();
}

$('#bag').onclick = showBag;
function checkout(selection) {
  const items = selection ? [selection] : bag;
  const amount = total(items);
  const summary = items.map(line => {
    const p = productById(line.id);
    return `<div class="order-item"><img src="images/${p.id}.webp" alt="">
      <div><strong>${p.name}</strong><p class="muted">${p.color} · ${line.size} × ${line.quantity}</p></div>
      <span>$${p.price * line.quantity}</span></div>`;
  }).join('');
  openPanel('Checkout', `<form id="order">
    ${summary}
    <p class="notice">Demo checkout. Use sample details. No payment or delivery will be made.</p>
    <label>Email<input type="email" required></label>
    <label>Full name<input required pattern=".*\\S.*"></label>
    <label>Street address<input required pattern=".*\\S.*"></label>
    <label>City<input required pattern=".*\\S.*"></label>
    <label>Postal code<input required pattern=".*\\S.*"></label>
    <label>Country<input required pattern=".*\\S.*"></label>
    <div class="row"><small>Standard shipping</small><small>Free</small></div>
    <div class="row"><h3>Total (USD)</h3><span>$${amount}</span></div>
    <button class="primary">Place demo order</button>
  </form>`, selection ? () => dialog.close() : showBag);
  $('#order').onsubmit = event => {
    event.preventDefault();
    openPanel('Demo order complete', empty('Your sample order of $' + amount + ' is complete. No payment was taken.'));
    if (!selection) bag = [];
    updateHeader();
  };
}

document.addEventListener('click', event => {
  const link = event.target.closest('a.product');
  if (link && link.hash === location.hash) {
    dialog.close();
    window.scrollTo(0, 0);
  }
  const button = event.target.closest('button');
  if (button !== $('#collections')) toggleEdits(false);
  if (!button) return;
  const data = button.dataset;
  if (data.shop) {
    goHome();
    filters = data.shop === 'all' ? [] : [data.shop];
    sort.value = 'featured';
    renderCatalog();
    $('#catalog').scrollIntoView();
  }
  if (data.slide) {
    goHome();
    showSlide(Number(data.slide));
    window.scrollTo(0, 0);
  }
  if (data.open) $('#' + data.open).click();
  if (data.info) {
    const [title, content] = info[data.info];
    openPanel(title, '<div class="guide">' + content + '</div>');
  }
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


const info = {
  about: ['About FORME', '<p>FORME is a ten-piece summer collection built around relaxed shapes and light layers. The palette pairs coastal blues and soft neutrals with forest green and paprika.</p><button class="primary" data-shop="all">Explore the collection</button>'],
  fit: ['Size guide', `<h3>How to measure</h3>
    <p>Keep the tape level and comfortably snug. For tops and dresses, measure around the fullest part of your chest. For trousers, measure your natural waist and the widest part of your hips.</p>
    <h3>Choosing a size</h3>
    <p>Start with your usual letter size. For a more relaxed look between sizes, choose the larger one. Jeans use waist sizes in inches.</p>
    <p>See Size &amp; fit on each product page for individual cuts and sizing tips.</p>`],
  orders: ['Shipping & returns', '<p>FORME is a demo store. Checkout simulates free standard shipping. Orders, payments and returns are simulated.</p><p>Use sample details to try checkout. You can remove items from your bag at any time.</p>'],
  privacy: ['Privacy', '<p>Your wishlist and shopping bag are saved in this browser. You can remove individual items or clear site data in your browser settings.</p><p>Checkout and newsletter previews run locally. The store does not submit the information you enter to a server.</p>'],
  faq: ['FAQs', `<h3>How do I save an item?</h3><p>Tap the heart on a product. Open the heart in the header to see your wishlist on this browser.</p>
    <h3>What does Buy now do?</h3><p>Choose a size and tap Buy now to try checkout for that item. Everything in your bag stays there for later.</p>
    <h3>Can I place a real order?</h3><p>Checkout is a demonstration. No payments are collected or orders shipped.</p>`]
};
function setShareLinks(product) {
  const url = encodeURIComponent(location.href);
  const title = encodeURIComponent(document.title);
  const image = new URL('images/' + (product?.id || 'summer') + '.webp', location.href);
  $('.share [data-icon=facebook]').href = 'https://www.facebook.com/sharer/sharer.php?u=' + url;
  $('.share [data-icon=x]').href = 'https://twitter.com/intent/tweet?url=' + url + '&text=' + title;
  $('.share [data-icon=pin]').href = 'https://www.pinterest.com/pin/create/button/?url=' + url + '&media=' + encodeURIComponent(image.href) + '&description=' + title;
  $('.share [data-icon=mail]').href = 'mailto:?subject=' + title + '&body=' + url;
  $('.share small').textContent = '';
}
$('#copy-link').onclick = async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    $('.share small').textContent = 'Link copied';
  } catch {
    openPanel('Copy link', '<input id="share-url" aria-label="Page link" readonly>');
    $('#share-url').value = location.href;
    $('#share-url').select();
  }
};
$('#top').onclick = () => window.scrollTo(0, 0);
$('#newsletter').onsubmit = event => {
  event.preventDefault();
  event.target.reset();
  openPanel('The FORME Letter', `<div class="guide"><img src="images/summer.webp" alt="Summer collection">
    <h3>Summer layers</h3>
    <p>For an easy beach layer, leave the poplin shirt open and roll the sleeves. For dinner, tuck it into wide-leg linen pants and add a slim belt.</p>
    <div class="results">${cards([productById('poplin'), productById('linen')])}</div>
    <p class="muted">Demo preview only. Your email was discarded.</p></div>`);
};
const wideFooter = matchMedia('(min-width: 901px)');
function setFooterLayout() {
  document.querySelectorAll('footer details').forEach(group => group.open = wideFooter.matches);
}
setFooterLayout();
wideFooter.addEventListener('change', setFooterLayout);
window.addEventListener('hashchange', renderPage);
renderPage();
