document.addEventListener('DOMContentLoaded', () => {
  const main = document.getElementById('main');

const container = document.createElement('div');
  container.className = 'container';

  const header = document.createElement('header');
  header.className = 'header';

  
  const nav = document.createElement('nav');
  nav.className = 'nav';

  const menuItems = [
    'ГЛАВНАЯ',
    'КАТАЛОГ',
    'О КОМПАНИИ',
    'ОПЛАТА И ДОСТАВКА',
    'КОНТАКТЫ'
  ];

  menuItems.forEach(text => {
    const a = document.createElement('a');
    a.href = '#';
    a.textContent = text;
    nav.appendChild(a);
  });

  
  



  
  const brandDiv = document.createElement('div');
  brandDiv.className = 'brand';

  const logoImg = document.createElement('img');
  logoImg.src = 'img/logo.png';  

  const logo = document.createElement('div');
  logo.className = 'logo';
  logo.appendChild(logoImg);

  brandDiv.append(logo);
  header.append(brandDiv , nav );

  const headerContainer = container.cloneNode(true);
  headerContainer.appendChild(header);
  main.appendChild(headerContainer);

  const section = document.createElement('section');
  section.className = 'section recommended';

  const titleDiv = document.createElement('div');
  titleDiv.className = 'section-title';
  section.appendChild(titleDiv);

  const sectionTitle = document.createElement('h2');
  sectionTitle.textContent = 'РЕКОМЕНДУЕМОЕ ОБОРУДОВАНИЕ';
  titleDiv.appendChild(sectionTitle);

  const grid = document.createElement('div');
  grid.className = 'products-grid';

  const products = [
    {
      src: 'img/pic.png',
      title: 'Стальной канат для лифта GRS 9X21F(9Х17)-IWRC 1570',
      stock: ' В наличии 50 м.',
       stockImg: 'img/gotova.png',
      stockClass: 'green'
    },
    {
      src: 'img/pic3.png',
      title: 'Плоский тяговый ремень для лифта GRS AAA717X1 (12 кордов)',
      stock: 'Под заказ',
      stockImg: 'img/zakaz.png',
      stockClass: 'orange'
    },
    {
      src: 'img/pic1.png',
      title: 'Стальной канат для лифта GRS 8X19S-NFC 1570',
      stock: 'В наличии 50 м.',
       stockImg: 'img/gotova.png',
      stockClass: 'green'
    },
    {
      src: 'img/pic4.png',
      title: 'Стальной канат для лифта GRS 9X21F(9X17) 1570',
      stock: ' В наличии 50 м.',
      stockImg: 'img/gotova.png',
      stockClass: 'green'
    },
     {
      src: 'img/pic2.png',
      title: 'Стальной канат для лифта GRS 8X19W-CWC 1570',
       stock: ' В наличии 50 м.',
       stockImg: 'img/gotova.png',
      stockClass: 'green'
    },
    {
      src: 'img/pic5.png',
      title: 'Купить плоский тяговый ремень для лифта GRS AAA717AJ1(8 кордов)',
      stock: ' В наличии 50 м.',
      stockImg: 'img/gotova.png',
      stockClass: 'green'
    }
  ];

products.forEach(item => {
  const card = document.createElement('div');
  card.className = 'card';

 
  const imgDiv = document.createElement('div');
  imgDiv.className = 'card-image';

  const img = document.createElement('img');
  img.src = item.src;
  img.alt = item.title;
  imgDiv.appendChild(img);

  const content = document.createElement('div');
  content.className = 'card-content';


  const p = document.createElement('p');
  p.textContent = item.title;

  const titleDiv = document.createElement('div');
  titleDiv.className = 'card-title';
  titleDiv.appendChild(p);
  content.appendChild(titleDiv);

  const stockLine = document.createElement('div');
  stockLine.className = 'stock-line';


  if (item.stockImg) {
    const stockIcon = document.createElement('img');
    stockIcon.src = item.stockImg;
    stockIcon.alt = item.stockClass === 'green' ? 'В наличии' : 'Под заказ';
    stockLine.appendChild(stockIcon);
  }

  const stock = document.createElement('span');
  stock.className = 'stock ' + item.stockClass;
  stock.textContent = item.stock.trim(); 
  stockLine.appendChild(stock);

  content.appendChild(stockLine);

  const btn = document.createElement('a');
  btn.href = '#';
  btn.className = 'btn';
  btn.textContent = 'Подробнее';
  content.appendChild(btn);
  card.append( imgDiv , content);
  grid.appendChild(card);
});
  section.appendChild(grid);


  const catalogBtn = document.createElement('button');  
  catalogBtn.textContent = 'Перейти в каталог';
  catalogBtn.className = 'catalog-btn';  
  
const aboutSection = document.createElement('section');
aboutSection.className = 'about-section';

// Sarlavha
const title = document.createElement('h2');
title.className = 'section-title';
title.textContent = 'O KOMPANII';
aboutSection.appendChild(title);

// Grid asosiy bloki
const aboutGrid = document.createElement('div');
aboutGrid.className = 'about-grid';

// --- CHAP TOMON: Rasmlar galereyasi ---
const gallery = document.createElement('div');
gallery.className = 'image-gallery';

const images = [
    { src: 'img/image1.png', class: 'img-large' },
    { src: 'img/image.png', class: 'img-small' },
    { src: 'img/image2.png', class: 'img-small' }
];

images.forEach(imgData => {
    const div = document.createElement('div');
    div.className = imgData.class;
    const img = document.createElement('img');
    img.src = imgData.src;
    img.alt = 'Lift equipment';
    div.appendChild(img);
    gallery.appendChild(div);
});

const content = document.createElement('div');
content.className = 'about-content'; // CSS-da gap berilgan klas

content.innerHTML = `
    <h4 class="intro-text">
        Компания <strong>«SPARTSPRO»</strong> специализируется на поставках лифтового оборудования, 
        комплектующих и запчастей для лифтов и эскалаторов ведущих мировых и российских производителей.
    </h4>
    <ul class="features-list">
        <li> Гарантия качества – работаем только с проверенными производителями.</li>
        <li>Собственный склад – более 30 000 наименований в наличии для оперативных отгрузок.</li>
        <li>Соблюдение сроков – приоритет компании: быстрая обработка заказов и доставка без задержек.</li>
    </ul>
    <p class="cta-text">
        Мы обеспечиваем бесперебойные поставки для ваших проектов. Оставьте заявку – и получите коммерческое предложение в кратчайшие сроки!
    </p>
`;




const btn = document.createElement('button');
btn.className = 'btn-more';
btn.textContent = 'Podrobnee';
content.appendChild(btn);

// Hammasini yig'ish
aboutGrid.appendChild(gallery);
aboutGrid.appendChild(content);

aboutSection.appendChild(aboutGrid);

 
const sectionContainer = container.cloneNode(true);
sectionContainer.appendChild(section);
  sectionContainer.appendChild(catalogBtn);
  sectionContainer.appendChild(aboutSection);

  
main.appendChild(sectionContainer);
});