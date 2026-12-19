window.MK = {
  /* the scroll story: one chapter per part of the day */
  chapters: [
    { t: 'Hi. I\'m <em>Moko.</em>', d: 'A small companion with a face, for the kitchen, the desk and the bedside.', mode: 'idle', bg: ['#EFEAE2', '#E3DCD0'], say: '' },
    { t: 'It wakes when you <em>say its name.</em>', d: 'Two far-field microphones hear you across the room, even over the kettle.', mode: 'wake', bg: ['#F6E7D3', '#EBD3B6'], say: 'Morning! What can I do?' },
    { t: 'Timers you can <em>see.</em>', d: 'Pasta, laundry, the oven. Name them, stack them, glance at them.', mode: 'timer', bg: ['#F3E1CF', '#E7C9AE'], say: 'Pasta timer, nine minutes.' },
    { t: 'Music that <em>fills the room.</em>', d: 'A two inch driver and a passive radiator, tuned for voices and late-night jazz.', mode: 'music', bg: ['#E5E7DA', '#D3D9C2'], say: 'Slow piano, coming up.' },
    { t: 'The weather, <em>at a glance.</em>', d: 'Rain at four? Moko tells you before you leave the house.', mode: 'rain', bg: ['#DCE3E8', '#C6D2DB'], say: 'Light rain around four.' },
    { t: 'And when the day ends, <em>so does Moko.</em>', d: 'The screen fades to amber, alarms get gentle and it goes quiet until morning.', mode: 'sleep', bg: ['#2D2B3A', '#1E1D29'], say: 'Goodnight.' }
  ],
  talk: [
    { q: 'What\'s on today?', a: 'A call at ten, lunch with Sam at one, and the plants want water.', mode: 'happy' },
    { q: 'Set a 5 minute tea timer', a: 'Tea timer, five minutes. I\'ll chime when it\'s ready.', mode: 'timer5' },
    { q: 'Play something calm', a: 'Here\'s slow piano at thirty percent.', mode: 'music' },
    { q: 'Will it rain?', a: 'A light shower around four. Take the small umbrella.', mode: 'rain' },
    { q: 'Tell me a joke', a: 'I\'d tell you one about the fridge, but it\'s too cool for me.', mode: 'laugh' },
    { q: 'Goodnight, Moko', a: 'Goodnight. Alarm set for seven.', mode: 'sleep' }
  ],
  shells: [{ k: 'white', n: 'Cloud', c: '#F1EEE8', bg: '#EBE8E2' }, { k: 'sage', n: 'Sage', c: '#8FAF98', bg: '#CAD6C5' }, { k: 'coral', n: 'Coral', c: '#F08A72', bg: '#F4C8B8' }],
  specs: [['11×10×9', 'cm, palm sized'], ['420', 'grams'], ['3.2"', 'screen, 60 Hz'], ['6', 'hours off the stand'], ['2', 'mics with hardware cut-off'], ['4', 'languages at launch']],
  ship: '2027-03-15',
  faq: [['Does Moko need a subscription?', 'No. Timers, music, smart home and questions are free. An optional plan adds longer memory and family profiles.'], ['Can kids use it?', 'Yes. Kids mode filters answers and keeps music to an approved list.'], ['Which music services work?', 'The popular streaming services at launch, plus any phone over Bluetooth.'], ['Where is my voice processed?', 'Wake word and simple commands run on the device. Harder questions are sent encrypted and deleted after the answer.']]
};
