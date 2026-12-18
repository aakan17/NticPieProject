const rooms = [
  {id:1,name:'Salle de formation A',type:'Salle',capacity:24,description:'Espace idéal pour cours, ateliers et présentations.',icon:'▤',tone:'blue'},
  {id:2,name:'Salle de réunion',type:'Réunion',capacity:12,description:'Un espace calme pour vos réunions de projet.',icon:'▥',tone:'green'},
  {id:3,name:'Laboratoire informatique',type:'Informatique',capacity:20,description:'Postes informatiques pour travaux pratiques.',icon:'▣',tone:'gray'},
  {id:4,name:'Salle polyvalente',type:'Salle',capacity:35,description:'Pour événements, clubs et activités collectives.',icon:'▦',tone:'green'},
  {id:5,name:'Espace collaboratif',type:'Réunion',capacity:8,description:'Un espace de travail en petit groupe.',icon:'◇',tone:'blue'},
  {id:6,name:'Atelier numérique',type:'Informatique',capacity:16,description:'Espace dédié aux projets et à la création.',icon:'⌘',tone:'gray'}
];
let activeFilter = 'Tous';
let requests = JSON.parse(localStorage.getItem('pieRequests') || '[]');
const roomGrid = document.getElementById('roomGrid');
const dialog = document.getElementById('bookingDialog');
const dateInput = document.getElementById('bookingDate');
dateInput.min = new Date().toISOString().slice(0,10);
function renderRooms(){
  const q = document.getElementById('searchInput').value.toLowerCase();
  const filtered = rooms.filter(r => (activeFilter==='Tous'||r.type===activeFilter) && r.name.toLowerCase().includes(q));
  roomGrid.innerHTML = filtered.map(r => `<article class="room-card"><div class="room-visual ${r.tone}"><span class="room-type">${r.type}</span>${r.icon}</div><div class="room-info"><h3>${r.name}</h3><p>${r.description}</p><div class="room-meta"><span>♙ Capacité : ${r.capacity} personnes</span><span>● Disponible*</span></div><button class="primary-button" data-book="${r.id}">Réserver cet espace →</button></div></article>`).join('') || '<div class="empty-state">Aucun espace trouvé.</div>';
  roomGrid.querySelectorAll('[data-book]').forEach(btn=>btn.addEventListener('click',()=>openBooking(Number(btn.dataset.book))));
}
function openBooking(id){const room=rooms.find(r=>r.id===id);document.getElementById('selectedRoom').value=id;document.getElementById('selectedRoomLabel').textContent=room.name;dialog.showModal();}
function renderRequests(){document.getElementById('requestCount').textContent=requests.length;const list=document.getElementById('requestsList');list.innerHTML=requests.length?requests.slice().reverse().map(r=>`<div class="request-item"><div><strong>${r.room}</strong><small>${r.name} · ${r.date} à ${r.time} · ${r.reason}</small></div><span class="status">En attente</span></div>`).join(''):'<div class="empty-state">Aucune demande pour le moment. Choisissez un espace pour commencer.</div>';}
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');activeFilter=btn.dataset.filter;renderRooms();}));
document.getElementById('searchInput').addEventListener('input',renderRooms);
document.getElementById('closeDialog').addEventListener('click',()=>dialog.close());
document.getElementById('showRequests').addEventListener('click',()=>document.getElementById('mes-demandes').scrollIntoView({behavior:'smooth'}));
document.getElementById('bookingForm').addEventListener('submit',e=>{e.preventDefault();const room=rooms.find(r=>r.id===Number(document.getElementById('selectedRoom').value));requests.push({room:room.name,name:document.getElementById('studentName').value,date:dateInput.value,time:document.getElementById('bookingTime').value,reason:document.getElementById('bookingReason').value,status:'pending'});localStorage.setItem('pieRequests',JSON.stringify(requests));renderRequests();dialog.close();e.target.reset();alert('Votre demande de démonstration a été enregistrée.');});
renderRooms();renderRequests();
