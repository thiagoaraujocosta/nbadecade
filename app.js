// Data
const champions = [
  { year: 2015, winner: 'Golden State Warriors', runner_up: 'Cleveland Cavaliers', score: '4-2', description: 'A era dos Warriors começou aqui com Steph Curry, Klay Thompson e Draymond Green destruindo a NBA com um basquete rápido e cheio de bolas de três.' },
  { year: 2016, winner: 'Cleveland Cavaliers', runner_up: 'Golden State Warriors', score: '4-3', description: 'A MAIOR VIRADA DA HISTÓRIA! Depois de estar perdendo por 3-1 para um time de 73 vitórias, LeBron e Kyrie Irving fizeram o impossível.' },
  { year: 2017, winner: 'Golden State Warriors', runner_up: 'Cleveland Cavaliers', score: '4-1', description: 'Kevin Durant chegou aos Warriors. KD foi o MVP das Finais, e os Warriors fizeram 16-1 nos playoffs.' },
  { year: 2018, winner: 'Golden State Warriors', runner_up: 'Cleveland Cavaliers', score: '4-0', description: 'Outra final, mesma história: Warriors dominando. KD ganhou seu segundo MVP das Finais consecutivo.' },
  { year: 2019, winner: 'Toronto Raptors', runner_up: 'Golden State Warriors', score: '4-2', description: 'Plot twist! Kawhi Leonard levou Toronto ao seu PRIMEIRO título da NBA! Os Raptors aproveitaram as lesões dos Warriors.' },
  { year: 2020, winner: 'Los Angeles Lakers', runner_up: 'Miami Heat', score: '4-2', description: 'A bolha da Disney! LeBron conquistou seu quarto anel (o primeiro pelos Lakers desde Kobe) e seu quarto MVP das Finais.' },
  { year: 2021, winner: 'Milwaukee Bucks', runner_up: 'Phoenix Suns', score: '4-2', description: 'Giannis fez 50 pontos no Jogo 6 para fechar a série! O Greek Freak trouxe o título para Milwaukee pela primeira vez em 50 anos.' },
  { year: 2022, winner: 'Golden State Warriors', runner_up: 'Boston Celtics', score: '4-2', description: 'Steph Curry finalmente ganhou seu PRIMEIRO MVP das Finais! Warriors conquistam seu quarto anel da dinastia.' },
  { year: 2023, winner: 'Denver Nuggets', runner_up: 'Miami Heat', score: '4-1', description: 'Nikola Jokić e os Nuggets conquistaram o PRIMEIRO título da franquia! O Joker foi absolutamente dominante.' },
  { year: 2024, winner: 'Boston Celtics', runner_up: 'Dallas Mavericks', score: '4-1', description: 'Os Celtics conquistaram seu 18º título! Jaylen Brown foi o MVP das Finais, consolidando a dinastia verde.' },
  { year: 2025, winner: 'Oklahoma City Thunder', runner_up: 'Indiana Pacers', score: '4-3', description: 'Em um Jogo 7 épico, SGA liderou o Thunder ao título! O primeiro desde que a franquia se mudou para Oklahoma City.' }
];

const mvpAwards = [
  { year: 2015, winner: 'Stephen Curry', team: 'Warriors', notes: 'Primeira vez de Steph como MVP' },
  { year: 2016, winner: 'Stephen Curry', team: 'Warriors', notes: 'Único MVP UNÂNIME da história!' },
  { year: 2017, winner: 'Russell Westbrook', team: 'Thunder', notes: 'Média de triple-double na temporada' },
  { year: 2018, winner: 'James Harden', team: 'Rockets', notes: '30.4 pontos por jogo' },
  { year: 2019, winner: 'Giannis Antetokounmpo', team: 'Bucks', notes: '' },
  { year: 2020, winner: 'Giannis Antetokounmpo', team: 'Bucks', notes: 'Bicampeão' },
  { year: 2021, winner: 'Nikola Jokić', team: 'Nuggets', notes: 'Começo da era Jokić' },
  { year: 2022, winner: 'Nikola Jokić', team: 'Nuggets', notes: '' },
  { year: 2023, winner: 'Joel Embiid', team: '76ers', notes: '' },
  { year: 2024, winner: 'Nikola Jokić', team: 'Nuggets', notes: 'Tricampeão!' },
  { year: 2025, winner: 'Shai Gilgeous-Alexander', team: 'Thunder', notes: '32.7 ppg!' }
];

const rookieOfYear = [
  { year: 2015, winner: 'Andrew Wiggins', team: 'Timberwolves', notes: '' },
  { year: 2016, winner: 'Karl-Anthony Towns', team: 'Timberwolves', notes: '' },
  { year: 2017, winner: 'Malcolm Brogdon', team: 'Bucks', notes: '' },
  { year: 2018, winner: 'Ben Simmons', team: '76ers', notes: '' },
  { year: 2019, winner: 'Luka Dončić', team: 'Mavericks', notes: 'Se tornou um dos melhores da liga rapidamente' },
  { year: 2020, winner: 'Ja Morant', team: 'Grizzlies', notes: '' },
  { year: 2021, winner: 'LaMelo Ball', team: 'Hornets', notes: '' },
  { year: 2022, winner: 'Scottie Barnes', team: 'Raptors', notes: '' },
  { year: 2023, winner: 'Paolo Banchero', team: 'Magic', notes: '' },
  { year: 2024, winner: 'Victor Wembanyama', team: 'Spurs', notes: 'Mudando o jogo com talento único' },
  { year: 2025, winner: 'Stephon Castle', team: 'Spurs', notes: '' }
];

const dpoyAwards = [
  { year: 2015, winner: 'Kawhi Leonard', team: 'Spurs', notes: '' },
  { year: 2016, winner: 'Kawhi Leonard', team: 'Spurs', notes: 'Bicampeão' },
  { year: 2017, winner: 'Draymond Green', team: 'Warriors', notes: '' },
  { year: 2018, winner: 'Rudy Gobert', team: 'Jazz', notes: 'Começo do domínio' },
  { year: 2019, winner: 'Rudy Gobert', team: 'Jazz', notes: '' },
  { year: 2020, winner: 'Giannis Antetokounmpo', team: 'Bucks', notes: '' },
  { year: 2021, winner: 'Rudy Gobert', team: 'Jazz', notes: 'Terceiro prêmio' },
  { year: 2022, winner: 'Marcus Smart', team: 'Celtics', notes: 'Raro armador a ganhar' },
  { year: 2023, winner: 'Jaren Jackson Jr.', team: 'Grizzlies', notes: '' },
  { year: 2024, winner: 'Rudy Gobert', team: 'Timberwolves', notes: 'Quarto prêmio!' },
  { year: 2025, winner: 'Evan Mobley', team: 'Cavaliers', notes: '' }
];

const iconicMoments = [
  { title: 'O Bloco e O Arremesso (2016)', description: 'O Jogo 7 das Finais teve TUDO. LeBron deu aquele toco absurdo em Andre Iguodala, salvando a bola. Logo depois, Kyrie Irving acertou uma bola de três gelada por cima de Curry. Cleveland virou de 3-1!' },
  { title: 'Kawhi e os Quatro Quiques (2019)', description: 'Jogo 7 das semifinais, 4.2 segundos, Kawhi solta uma bola impossível. A bola quica NA BORDA quatro vezes antes de cair. Foi o PRIMEIRO game-winner de Jogo 7 da história!' },
  { title: 'Kobe: Mamba Out (2016)', description: 'Aos 37 anos, Kobe marcou 60 pontos e virou o jogo no último quarto. Após a vitória, ele disse: "Mamba out." O fim de uma era.' },
  { title: 'A Bolha da Disney (2020)', description: 'Quando a pandemia pausou a temporada, a NBA criou uma "bolha" na Disney World onde 22 times jogaram sem torcida. LeBron e os Lakers venceram o título mais único da história.' },
  { title: 'Giannis 50 pontos nas Finais (2021)', description: 'Giannis igualou Bob Pettit (1958) ao marcar 50 pontos em um jogo decisivo de Finais. Acertou 17 de 19 lances livres!' }
];

const playersHighlight = [
  { name: 'LeBron James', title: 'O Rei Imortal', description: 'LeBron começou a década com 30 anos e CONTINUA jogando aos 40! Conquistou títulos com três franquias, foi para oito Finais consecutivas, e se tornou o MAIOR PONTUADOR da história da NBA.' },
  { name: 'Stephen Curry', title: 'O Revolucionário', description: 'Steph mudou o jogo para sempre. Bicampeão de MVP, quatro títulos, quebrou recorde de bolas de três em carreira, e finalmente ganhou seu MVP das Finais em 2022.' },
  { name: 'Giannis Antetokounmpo', title: 'O Greek Freak', description: 'De um garoto da Grécia a um dos dominadores da liga. Dois MVPs, um DPOY, e o tão sonhado título em 2021 com 50 pontos.' },
  { name: 'Nikola Jokić', title: 'O Joker Sério', description: 'TRICAMPEÃO de MVP! Levou Denver ao primeiro título em 2023. Redefiniu o que um pivô pode fazer com passes impossíveis e visão de quadra absurda.' },
  { name: 'Kevin Durant', title: 'O Eterno Artilheiro', description: 'Dois títulos e dois MVPs das Finais com os Warriors. Seu jogo é arte: 2,11m atirando por cima de qualquer um.' },
  { name: 'Kawhi Leonard', title: 'A Máquina Silenciosa', description: 'Dois DPOYs, dois títulos, dois MVPs das Finais. Primeiro a ganhar o prêmio em ambas as conferências.' },
  { name: 'Shai Gilgeous-Alexander', title: 'A Nova Estrela', description: 'MVP da temporada regular, MVP das Finais, líder de pontuação e campeão — tudo ao mesmo tempo! Apenas o quarto jogador da história a fazer isso.' }
];

// Render Champions Timeline
function renderChampions() {
  const timeline = document.getElementById('championsTimeline');
  timeline.innerHTML = champions.map(champ => `
    <div class="timeline-item">
      <div class="timeline-year">${champ.year}</div>
      <div class="timeline-content">
        <div class="timeline-header">
          <div class="timeline-winner">🏆 ${champ.winner}</div>
          <div class="timeline-matchup">
            <span>${champ.winner}</span>
            <span>vs</span>
            <span>${champ.runner_up}</span>
            <span class="timeline-score">${champ.score}</span>
          </div>
        </div>
        <p class="timeline-description">${champ.description}</p>
      </div>
    </div>
  `).join('');
}

// Render Awards
function renderAwards(awards, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = awards.map(award => `
    <div class="award-card">
      <div class="award-year">${award.year}</div>
      <div class="award-winner">${award.winner}</div>
      <div class="award-team">${award.team}</div>
      ${award.notes ? `<div class="award-notes">${award.notes}</div>` : ''}
    </div>
  `).join('');
}

// Render Iconic Moments
function renderMoments() {
  const grid = document.getElementById('momentsGrid');
  grid.innerHTML = iconicMoments.map(moment => `
    <div class="moment-card">
      <h3 class="moment-title">${moment.title}</h3>
      <p class="moment-description">${moment.description}</p>
    </div>
  `).join('');
}

// Render Players
function renderPlayers() {
  const grid = document.getElementById('playersGrid');
  grid.innerHTML = playersHighlight.map(player => `
    <div class="player-card">
      <h3 class="player-name">${player.name}</h3>
      <h4 class="player-title">${player.title}</h4>
      <p class="player-description">${player.description}</p>
    </div>
  `).join('');
}

// Tab functionality
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      // Remove active class from all buttons and panels
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      // Add active class to clicked button and corresponding panel
      btn.classList.add('active');
      document.getElementById(targetTab).classList.add('active');
    });
  });
}

// Navigation functionality
function initNavigation() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Toggle mobile menu
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  // Close menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      
      // Update active state
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Update active link on scroll
  window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('.section, .hero');

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.pageYOffset >= sectionTop - 100) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// Initialize everything
function init() {
  renderChampions();
  renderAwards(mvpAwards, 'mvpGrid');
  renderAwards(rookieOfYear, 'rookieGrid');
  renderAwards(dpoyAwards, 'dpoyGrid');
  renderMoments();
  renderPlayers();
  initTabs();
  initNavigation();
}

// Run on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}