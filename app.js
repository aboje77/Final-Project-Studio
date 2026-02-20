let movies = [
  {id:1,title:'The Last Horizon',year:2023,rating:8.1,genres:['Sci-Fi','Drama'],desc:'A team explores the edge of human knowledge and the cost of discovery.',poster:'posters/the-last-horizon.svg'},
  {id:2,title:'Neon Nights',year:2021,rating:7.4,genres:['Crime','Thriller'],desc:'Under neon skies, a detective solves a series of impossible crimes.',poster:'posters/neon-nights.svg'},
  {id:3,title:'Wildflower',year:2019,rating:7.9,genres:['Drama','Romance'],desc:'Two strangers find each other on a cross-country journey.',poster:'posters/wildflower.svg'},
  {id:4,title:'Galactic Run',year:2020,rating:8.5,genres:['Action','Sci-Fi'],desc:'Racing through asteroid belts to save a colony.',poster:'posters/galactic-run.svg'},
  {id:5,title:'Paper Cities',year:2018,rating:7.2,genres:['Documentary'],desc:'A cinematic look at urban dreams and paper towns.',poster:'posters/paper-cities.svg'},
  {id:6,title:'Midnight Sonata',year:2022,rating:7.8,genres:['Mystery','Drama'],desc:'A pianist wakes to a mystery that plays itself through the night.',poster:'posters/midnight-sonata.svg'},
  {id:7,title:'Echoes of Tomorrow',year:2024,rating:8.7,genres:['Sci-Fi','Thriller'],desc:'Memory and time collide in a near-future metropolis.',poster:'posters/echoes-of-tomorrow.svg'},
  {id:8,title:'Hidden River',year:2017,rating:6.9,genres:['Adventure','Family'],desc:'Siblings discover a secret river that changes their lives.',poster:'posters/hidden-river.svg'}
];

const $movies = document.getElementById('movies');
const $search = document.getElementById('search');
const $sort = document.getElementById('sort');
const $modal = document.getElementById('modal');
const $modalClose = document.getElementById('modal-close');
const $modalPoster = document.getElementById('modal-poster');
const $modalTitle = document.getElementById('modal-title');
const $modalMeta = document.getElementById('modal-meta');
const $modalDesc = document.getElementById('modal-desc');
const $modalTrailer = document.getElementById('modal-trailer');
const $modalFav = document.getElementById('modal-fav');

let state = { query:'', sort:'default', favs: new Set(JSON.parse(localStorage.getItem('favs')||'[]')) };

function saveFavs(){
  localStorage.setItem('favs', JSON.stringify([...state.favs]));
}

function createCard(movie){
  const el = document.createElement('article');
  el.className = 'card';

  el.innerHTML = `
    <span class="badge">${movie.rating.toFixed(1)}</span>
    <button class="fav ${state.favs.has(movie.id)?'active':''}" data-id="${movie.id}">❤</button>
    <img class="poster" src="${movie.poster}" alt="${movie.title} poster" />
    <div class="meta">
      <h3 class="title">${movie.title}</h3>
      <div class="sub">${movie.genres.join(', ')} • ${movie.year}</div>
    </div>
  `;

  el.querySelector('.poster').addEventListener('click',()=>openModal(movie));
  el.querySelector('.title').addEventListener('click',()=>openModal(movie));
  el.querySelector('.fav').addEventListener('click',(e)=>{
    const id = Number(e.currentTarget.dataset.id);
    if(state.favs.has(id)) state.favs.delete(id); else state.favs.add(id);
    saveFavs();
    render();
  });

  return el;
}

function openModal(movie){
  $modalPoster.src = movie.poster;
  $modalTitle.textContent = movie.title;
  $modalMeta.textContent = `${movie.genres.join(' • ')} • ${movie.year} • Rating ${movie.rating}`;
  $modalDesc.textContent = movie.desc;
  $modalTrailer.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(movie.title+' trailer')}`;
  $modalFav.textContent = state.favs.has(movie.id)?'Unfavorite':'Add Favorite';
  $modalFav.onclick = ()=>{
    if(state.favs.has(movie.id)) state.favs.delete(movie.id); else state.favs.add(movie.id);
    saveFavs();
    $modalFav.textContent = state.favs.has(movie.id)?'Unfavorite':'Add Favorite';
    render();
  };
  $modal.classList.remove('hidden');
  $modal.setAttribute('aria-hidden','false');
}

function closeModal(){
  $modal.classList.add('hidden');
  $modal.setAttribute('aria-hidden','true');
}

function filterAndSort(list){
  const q = state.query.trim().toLowerCase();
  let out = list.filter(m=>{
    if(!q) return true;
    return (m.title+m.genres.join(' ')+m.year+m.desc).toLowerCase().includes(q);
  });

  switch(state.sort){
    case 'year_desc': out.sort((a,b)=>b.year-a.year); break;
    case 'year_asc': out.sort((a,b)=>a.year-b.year); break;
    case 'rating_desc': out.sort((a,b)=>b.rating-a.rating); break;
    case 'rating_asc': out.sort((a,b)=>a.rating-b.rating); break;
  }
  return out;
}

function render(){
  $movies.innerHTML = '';
  const list = filterAndSort(movies);
  for(const m of list){
    $movies.appendChild(createCard(m));
  }
}

// UI bindings
$search.addEventListener('input', e=>{ state.query = e.target.value; render(); });
$sort.addEventListener('change', e=>{ state.sort = e.target.value; render(); });
$modalClose.addEventListener('click', closeModal);
$modal.addEventListener('click', (e)=>{ if(e.target=== $modal) closeModal(); });

// initial render
render();
