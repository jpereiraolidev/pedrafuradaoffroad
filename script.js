
(function() {
  // ============ DADOS DOS PONTOS TURÍSTICOS ============
  // Coordenadas reais aproximadas da Serra da Capivara e arredores
  const PLACES = [
    {
      id: 'pedra-furada',
      name: 'Pedra Furada',
      location: 'Parque Nacional Serra da Capivara',
      lat: -8.8297,
      lng: -42.5553,
      color: '#eab308',
      coord: '8°49\'47"S 42°33\'19"W',
      desc: 'Formação rochosa icônica com abertura natural esculpida pela erosão. Cartão-postal com vista espetacular para o vale.',
      features: ['Trilha guiada', 'Mirante', 'Fotografia', 'Geologia'],
      tags: ['Trilha', 'Mirante', '4x4'],
      svg: `<svg viewBox="0 0 100 100"><path d="M20 80 L50 20 L80 80 L20 80Z" fill="#d9b84b" stroke="#f5e6b0" stroke-width="3"/><circle cx="50" cy="55" r="12" fill="#2e4a2e" stroke="#eab308" stroke-width="2.5"/><path d="M40 80 L50 48 L60 80" stroke="#f5e6b0" stroke-width="2"/></svg>`
    },
    {
      id: 'pajucara',
      name: 'Toca do Pajuçara',
      location: 'Serra da Capivara',
      lat: -8.8111,
      lng: -42.5347,
      color: '#e67e22',
      coord: '8°48\'40"S 42°32\'05"W',
      desc: 'Sítio arqueológico com pinturas rupestres milenares e vestígios da megafauna. Um dos mais importantes das Américas.',
      features: ['Arqueologia', 'Pinturas rupestres', 'Guia local', 'Patrimônio'],
      tags: ['Arqueologia', 'Rupestre'],
      svg: `<svg viewBox="0 0 100 100"><rect x="25" y="30" width="50" height="45" rx="10" fill="#a57c4b" stroke="#e6c27a" stroke-width="3"/><circle cx="42" cy="52" r="8" fill="#1f2e1a" stroke="#eab308" stroke-width="2"/><circle cx="60" cy="52" r="8" fill="#1f2e1a" stroke="#eab308" stroke-width="2"/><path d="M35 70 L65 70" stroke="#f5e6b0" stroke-width="2.5"/></svg>`
    },
    {
      id: 'canion-viana',
      name: 'Cânion do Viana',
      location: 'Serra das Confusões',
      lat: -9.1069,
      lng: -43.0653,
      color: '#c0392b',
      coord: '9°06\'22"S 43°03\'55"W',
      desc: 'Paisagem deslumbrante de paredões avermelhados e vegetação de caatinga. Ideal para trilhas e banho de rio.',
      features: ['Cânion', 'Rio', 'Trilha', 'Observação de aves'],
      tags: ['Cânion', 'Aventura', 'Rio'],
      svg: `<svg viewBox="0 0 100 100"><path d="M15 70 L35 25 L55 55 L75 20 L90 70 L15 70Z" fill="#b55a3b" stroke="#f0b27a" stroke-width="3"/><path d="M10 82 Q50 72 90 82" stroke="#5b9bd5" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`
    },
    {
      id: 'olho-dagua',
      name: "Olho d'Água dos Bodes",
      location: 'Serra da Capivara',
      lat: -8.8528,
      lng: -42.5917,
      color: '#3498db',
      coord: '8°51\'10"S 42°35\'30"W',
      desc: 'Fonte natural de água cristalina cercada por formações rochosas. Um oásis no meio da caatinga.',
      features: ['Nascente', 'Banho', 'Trilha leve', 'Fotografia'],
      tags: ['Nascente', 'Banho'],
      svg: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="28" fill="#2d6a6a" stroke="#8fd6d6" stroke-width="3"/><path d="M50 25 L50 75 M25 50 L75 50" stroke="#c7f0f0" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="50" r="10" fill="#d4f0f0"/></svg>`
    },
    {
      id: 'baixao-pinturas',
      name: 'Baixão das Pinturas',
      location: 'Parque Nacional Serra da Capivara',
      lat: -8.8397,
      lng: -42.5681,
      color: '#9b59b6',
      coord: '8°50\'23"S 42°34\'05"W',
      desc: 'Conjunto de abrigos rochosos com painéis de pinturas rupestres em excelente estado de conservação.',
      features: ['Pinturas rupestres', 'Abrigos', 'Arqueologia', 'Guia'],
      tags: ['Rupestre', 'Arqueologia'],
      svg: `<svg viewBox="0 0 100 100"><path d="M20 65 Q50 25 80 65 L80 80 L20 80 Z" fill="#8e6e53" stroke="#d4a76a" stroke-width="3"/><circle cx="40" cy="60" r="4" fill="#e74c3c"/><circle cx="55" cy="55" r="4" fill="#e74c3c"/><circle cx="65" cy="62" r="4" fill="#e74c3c"/></svg>`
    },
    {
      id: 'serra-confusoes',
      name: 'Serra das Confusões',
      location: 'Parque Nacional',
      lat: -9.2167,
      lng: -43.4667,
      color: '#16a085',
      coord: '9°13\'00"S 43°28\'00"W',
      desc: 'Parque nacional vizinho com paisagens de caatinga preservada, cânions e formações rochosas únicas.',
      features: ['Caatinga', 'Cânions', 'Trilhas', 'Fauna'],
      tags: ['Parque', 'Caatinga'],
      svg: `<svg viewBox="0 0 100 100"><path d="M10 75 L30 30 L50 60 L70 25 L90 75 Z" fill="#2e7d5b" stroke="#7cd4a8" stroke-width="3"/><circle cx="30" cy="30" r="6" fill="#f5c542"/></svg>`
    }
  ];

  // ============ INICIALIZAÇÃO DO MAPA ============
  // Centro na Serra da Capivara
  const map = L.map('map', {
    center: [-8.92, -42.75],
    zoom: 10,
    zoomControl: true,
    scrollWheelZoom: true
  });

  // Tile layer - satélite + ruas (CartoDB Voyager para visual bonito)
  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap &copy; CARTO',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  // Marcadores e popups
  const markers = {};
  const routeLines = [];
  let activeId = null;

  // Função para criar ícone SVG customizado
  function createMarkerIcon(place, isActive = false) {
    const size = isActive ? 56 : 44;
    return L.divIcon({
      className: 'custom-marker',
      html: `
        <div class="marker-pin ${isActive ? 'active' : ''}" style="width:${size}px; height:${size * 1.2}px;">
          <div class="marker-pulse" style="background:${place.color}"></div>
          <svg viewBox="0 0 44 52" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22 0C9.85 0 0 9.85 0 22c0 16.5 22 30 22 30s22-13.5 22-30C44 9.85 34.15 0 22 0z" fill="${place.color}" stroke="#fff" stroke-width="2"/>
            <circle cx="22" cy="21" r="13" fill="#16261a" stroke="${isActive ? '#fff' : '#eab308'}" stroke-width="2"/>
            <g transform="translate(9, 8) scale(0.55)">${place.svg}</g>
          </svg>
        </div>
      `,
      iconSize: [size, size * 1.2],
      iconAnchor: [size / 2, size * 1.2],
      popupAnchor: [0, -size * 1.2 + 10]
    });
  }

  // Função para criar popup HTML
  function createPopupContent(place) {
    return `
      <div class="popup-header">
        <svg viewBox="0 0 100 100">${place.svg}</svg>
        <div>
          <h3>${place.name}</h3>
          <div class="popup-loc"><i class="fas fa-location-dot"></i> ${place.location}</div>
        </div>
      </div>
      <div class="popup-body">
        <p>${place.desc}</p>
        <div class="popup-features">
          ${place.features.map(f => `<span class="popup-feature"><i class="fas fa-check"></i>${f}</span>`).join('')}
        </div>
        <div class="popup-coord"><i class="fas fa-crosshairs"></i> ${place.coord}</div>
        <button class="popup-btn" onclick="window.traceRoute('${place.id}')">
          <i class="fas fa-route"></i> Traçar rota 4x4 até aqui
        </button>
      </div>
    `;
  }

  // Criar marcadores
  PLACES.forEach(place => {
    const marker = L.marker([place.lat, place.lng], {
      icon: createMarkerIcon(place)
    }).addTo(map);

    marker.bindPopup(createPopupContent(place), {
      maxWidth: 300,
      className: 'custom-popup',
      closeButton: true
    });

    marker.on('click', () => {
      setActive(place.id);
    });

    markers[place.id] = marker;
  });

  // ============ SIDEBAR CARDS ============
  const cardsList = document.getElementById('cardsList');

  PLACES.forEach(place => {
    const card = document.createElement('div');
    card.className = 'place-card';
    card.dataset.id = place.id;
    card.innerHTML = `
      <div class="place-icon" style="background:${place.color}20; border:1px solid ${place.color}40;">
        <svg viewBox="0 0 100 100">${place.svg}</svg>
      </div>
      <div class="place-info">
        <h3>${place.name}</h3>
        <div class="loc"><i class="fas fa-location-dot"></i> ${place.location}</div>
        <div class="place-tags">
          ${place.tags.map(t => `<span class="place-tag">${t}</span>`).join('')}
        </div>
      </div>
    `;

    card.addEventListener('click', () => {
      setActive(place.id);
      const marker = markers[place.id];
      map.flyTo([place.lat, place.lng], 13, { duration: 1.2 });
      setTimeout(() => marker.openPopup(), 800);
    });

    cardsList.appendChild(card);
  });

  // ============ LÓGICA DE SELEÇÃO ============
  function setActive(id) {
    activeId = id;

    // Atualiza cards
    document.querySelectorAll('.place-card').forEach(c => {
      c.classList.toggle('active', c.dataset.id === id);
    });

    // Atualiza marcadores (trocar ícone)
    PLACES.forEach(p => {
      const marker = markers[p.id];
      const isActive = p.id === id;
      marker.setIcon(createMarkerIcon(p, isActive));
      if (isActive) marker.setZIndexOffset(1000);
      else marker.setZIndexOffset(0);
    });

    // Atualiza chip do topo
    const place = PLACES.find(p => p.id === id);
    if (place) {
      document.getElementById('selectedName').textContent = place.name;
    }
  }

  // ============ TRAÇAR ROTA 4x4 ============
  // Ponto de partida fictício: centro de visitação (São Raimundo Nonato)
  const START_POINT = { lat: -9.0167, lng: -42.7000, name: 'São Raimundo Nonato' };

  window.traceRoute = function(destId) {
    const dest = PLACES.find(p => p.id === destId);
    if (!dest) return;

    // Limpa rotas anteriores
    routeLines.forEach(line => map.removeLayer(line));
    routeLines.length = 0;

    // Cria uma rota curva estilizada (Bezier) entre start e destino
    const start = START_POINT;
    const end = { lat: dest.lat, lng: dest.lng };

    // Ponto de controle para curva (deslocamento perpendicular)
    const midLat = (start.lat + end.lat) / 2 + 0.05;
    const midLng = (start.lng + end.lng) / 2 - 0.03;

    // Gera pontos ao longo da curva Bezier quadrática
    const points = [];
    const steps = 50;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const lat = (1 - t) * (1 - t) * start.lat + 2 * (1 - t) * t * midLat + t * t * end.lat;
      const lng = (1 - t) * (1 - t) * start.lng + 2 * (1 - t) * t * midLng + t * t * end.lng;
      points.push([lat, lng]);
    }

    // Linha de sombra (mais grossa)
    const shadowLine = L.polyline(points, {
      color: '#000',
      weight: 10,
      opacity: 0.3
    }).addTo(map);

    // Linha principal animada
    const mainLine = L.polyline(points, {
      color: '#3498db',
      weight: 5,
      opacity: 0.95,
      className: 'route-line',
      dashArray: '12, 8'
    }).addTo(map);

    routeLines.push(shadowLine, mainLine);

    // Marcador de partida
    const startMarker = L.circleMarker([start.lat, start.lng], {
      radius: 10,
      fillColor: '#3498db',
      color: '#fff',
      weight: 3,
      fillOpacity: 1
    }).addTo(map);
    startMarker.bindTooltip('Partida: ' + start.name, { permanent: false, direction: 'top' });
    routeLines.push(startMarker);

    // Ajusta o zoom para caber a rota
    const bounds = L.latLngBounds(points);
    map.flyToBounds(bounds, { padding: [80, 80], duration: 1.5 });

    // Mensagem
    setTimeout(() => {
      alert(`🚙 Rota 4x4 traçada: São Raimundo Nonato → ${dest.name}\n\nDistância aproximada: ${calculateDistance(start, end)} km\nDuração estimada: ${Math.round(calculateDistance(start, end) / 40 * 60)} min (off-road)`);
    }, 1000);
  };

  // Cálculo de distância (Haversine)
  function calculateDistance(p1, p2) {
    const R = 6371;
    const dLat = (p2.lat - p1.lat) * Math.PI / 180;
    const dLng = (p2.lng - p1.lng) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(p1.lat * Math.PI / 180) * Math.cos(p2.lat * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
  }

  // ============ INICIALIZAÇÃO ============
  // Ativa o primeiro ponto por padrão
  setTimeout(() => {
    setActive('pedra-furada');
    map.flyTo([-8.8297, -42.5553], 12, { duration: 1 });
  }, 500);

})();