const leaks = [
  {title: 'New Faction Mechanics', date: '2026-02-15T00:00:00Z', source: 'Discord Insider', description: 'Gangs will fight for territory dynamically without player intervention.', confidenceLevel: 'Unverified'},
  {title: 'Dynamic Hair Growth', date: '2026-03-10T00:00:00Z', source: 'Game Files', description: 'Similar to RDR2, hair and beard will grow dynamically over time.', confidenceLevel: 'Confirmed'},
  {title: 'Cross-play at Launch', date: '2026-04-01T00:00:00Z', source: 'Twitter Rumor', description: 'PS5 and Xbox Series X/S players can play Online together from day 1.', confidenceLevel: 'Likely'}
];

async function addLeaks() {
  for (const l of leaks) {
    await fetch('http://localhost:3001/api/leaks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(l)
    });
  }
  console.log('Added 3 test tiles');
}

addLeaks();
