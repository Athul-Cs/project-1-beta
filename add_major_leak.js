const majorLeak = {
  title: 'Next-Gen NPC AI & Dialogue System',
  date: '2026-04-01T00:00:00Z',
  source: 'Multiple Insider Reports',
  description: 'Massive reports indicate an overhaul of NPC AI featuring "Dialogue Decay" to prevent repetitions, situational awareness, and over 35,000 new voice lines recorded. The release date is heavily rumored to be November 19, 2026.',
  confidenceLevel: 'Unverified'
};

fetch('http://localhost:3001/api/leaks', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(majorLeak)
}).then(() => console.log('Successfully added major leak!'));
