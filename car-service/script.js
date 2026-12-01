document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) window.lucide.createIcons();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const visual = document.querySelector('.hero-visual');
  if (visual && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    visual.addEventListener('pointermove', event => {
      if (reducedMotion.matches) return;
      const rect = visual.getBoundingClientRect();
      visual.style.setProperty('--tilt-y', `${((event.clientX - rect.left) / rect.width - .5) * 10}deg`);
      visual.style.setProperty('--tilt-x', `${(.5 - (event.clientY - rect.top) / rect.height) * 7}deg`);
    });
    visual.addEventListener('pointerleave', () => {
      visual.style.removeProperty('--tilt-x');
      visual.style.removeProperty('--tilt-y');
    });
  }

  const serviceData = {
    maintenance: { label: 'Плановое ТО', price: 4500, time: '2–3 часа' },
    diagnostics: { label: 'Компьютерная диагностика', price: 1800, time: '30 минут' },
    engine: { label: 'Двигатель и КПП', price: 8500, time: 'после осмотра' },
    electric: { label: 'Автоэлектрика', price: 2500, time: 'после осмотра' },
    suspension: { label: 'Ремонт ходовой', price: 6500, time: '4–6 часов' },
    brakes: { label: 'Тормозная система', price: 5200, time: '3–4 часа' },
    detailing: { label: 'Детейлинг', price: 12500, time: '1–2 дня' }
  };
  const totalPrice = document.querySelector('#total-price');
  const totalTime = document.querySelector('#total-time');
  const selectedList = document.querySelector('#selected-list');
  const formatPrice = value => new Intl.NumberFormat('ru-RU').format(value);
  function updateEstimate() {
    const car = document.querySelector('input[name="car"]:checked');
    const service = serviceData[document.querySelector('input[name="service"]:checked').value];
    const extras = [...document.querySelectorAll('.extra input:checked')].map(input => ({ name: input.dataset.name, price: Number(input.dataset.price), time: input.dataset.time }));
    const items = [{ name: service.label, price: service.price }, ...extras];
    const subtotal = items.reduce((sum, item) => sum + item.price, 0);
    const multiplier = Number(car.dataset.mult);
    const total = Math.round(subtotal * multiplier);
    totalPrice.innerHTML = `${formatPrice(total)} <small>₽</small>`;
    totalTime.textContent = service.time === 'после осмотра' ? 'после осмотра' : `${service.time}${extras.length ? ` + ${extras.map(item => item.time).join(' + ')}` : ''}`;
    selectedList.replaceChildren();
    [...items.map(item => [item.name, `${formatPrice(item.price)} ₽`]), ['Сумма до коэффициента', `${formatPrice(subtotal)} ₽`], [`Класс автомобиля: ${car.closest('.choice').querySelectorAll('span')[1].textContent}`, `× ${multiplier.toLocaleString('ru-RU')}`]].forEach(([name, value]) => {
      const row = document.createElement('div');
      row.className = 'selected-item';
      const label = document.createElement('span');
      const amount = document.createElement('b');
      label.textContent = name;
      amount.textContent = value;
      row.append(label, amount);
      selectedList.append(row);
    });
  }
  document.querySelectorAll('input[name="car"], input[name="service"], .extra input').forEach(input => input.addEventListener('change', updateEstimate));
  document.querySelectorAll('.choice').forEach(choice => {
    const input = choice.querySelector('input');
    input.addEventListener('change', () => {
      document.querySelectorAll(`input[name="${input.name}"]`).forEach(item => item.closest('.choice')?.classList.toggle('active', item.checked));
    });
  });
  document.querySelectorAll('.add-service').forEach(button => button.addEventListener('click', () => {
    const serviceInput = document.querySelector(`input[name="service"][value="${button.closest('.service-card').dataset.service}"]`);
    if (serviceInput) { serviceInput.checked = true; serviceInput.dispatchEvent(new Event('change', { bubbles: true })); }
    document.querySelector('#calculator').scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  }));

  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  menuToggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('mobile-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('mobile-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));
  const revealSections = document.querySelectorAll('main > section');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    document.body.classList.add('js-enabled');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.05 });
    revealSections.forEach(section => observer.observe(section));
  }
  updateEstimate();
});
