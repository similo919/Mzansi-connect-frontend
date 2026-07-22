import React from 'react';
import bgImage from '../../assets/EzEvog9W8AEOGqH.jpg';

export default function SafetyTipsPage() {
  const tips = [
    {
      title: "Avoid Distractions",
      desc: "As with other busy taxi ranks, it’s crucial to stay aware of your surroundings. Keep your phone and valuables hidden to avoid attracting attention from potential thieves. Do not get distracted by your phone or other devices."
    },
    {
      title: "Stick to Official Taxi Services",
      desc: "Opt for official taxis at the rank rather than accepting offers from unmarked or unofficial vehicles. Official taxis are more likely to follow safety protocols."
    },
    {
      title: "Stay in Well-Lit Areas",
      desc: "Ensure that you remain in well-lit and busy areas, especially if you’re there during evening or night hours. Criminals are less likely to target passengers in places with high foot traffic and visibility."
    },
    {
      title: "Be Cautious with Strangers",
      desc: "As with other taxi ranks, avoid engaging with random people offering unsolicited help or asking for directions. If you need assistance, look for a queue marshal or an official taxi driver."
    },
    {
      title: "Travel in Groups",
      desc: "If possible, try to visit the rank with a companion. Traveling in groups can deter potential criminals from targeting you."
    },
    {
      title: "Use Reputable Transport Apps",
      desc: "If you prefer not to use the rank itself, consider using reputable transport apps (like Uber or Bolt), which may offer safer alternatives for getting to and from the location."
    }
  ];

  return (
    <div style={{ 
      minHeight: '85vh', 
      padding: '40px 20px', 
      background: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${bgImage}) center/cover no-repeat` 
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ color: '#ffffff', marginBottom: '8px', textShadow: '0 2px 4px rgba(0,0,0,0.3)', textAlign: 'center' }}>Commuter Safety Tips</h1>
        <p style={{ color: '#f3f4f6', textAlign: 'center', marginBottom: '30px', textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>
          Your safety matters. Follow these guidelines when navigating taxi ranks and traveling.
        </p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {tips.map((tip, index) => (
            <div key={index} style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(8px)', padding: '24px', borderRadius: '12px', boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '8px', color: '#1f2937' }}>
                {index + 1}. {tip.title}
              </h3>
              <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.95rem', margin: 0 }}>
                {tip.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}