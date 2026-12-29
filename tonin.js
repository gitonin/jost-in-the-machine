// Textes propres à la version de Tonin (la page du fantôme ne charge pas ce fichier).
self.TONIN = {
  insta: 'instatonin',
  // bonnes réponses, dans toutes les langues
  ok: { ville: /calais|加来/i, sante: /pieds?\b|\bfeet\b|\bfoot\b|脚/i, plat: /frite|(^|[^bB])(œ|oe)uf|\beuf|\b(fries|chips|eggs?)\b|薯条|煎蛋|鸡蛋/i },
  fr: {
    intro: ['Une IA m’a dématérialisé…', 'Je suis coincé dans l’internet, et en plus le wifi est naze ici !'],
    perso: {
      ville: { q: 'Première question : dans quelle ville je suis né ?', h: 'Elle abrite six bourgeois célèbres.', y: 'Calais ! Les six bourgeois te saluent.', sol: 'je suis né à Calais', back: 'Alors, ma ville de naissance ?' },
      sante: { fixe: true, q: 'Quand quelqu’un lève son verre et dit santé, je réponds quoi à chaque fois ?', h: 'Ça parle d’une partie du corps qui ne sent pas toujours la rose.', y: 'Voilà ! Santé… mais pas des pieds !', sol: 'santé, mais pas des pieds', back: 'Et donc, je réponds quoi quand on dit santé ?' },
      plat: { q: 'Dernier verrou : c’est quoi mon plat préféré ?', h: 'C’est doré, c’est croustillant, et il y a du jaune au milieu.', y: 'Frites, œuf au plat… ça y est, je sens mon ventre revenir !', sol: 'frites et œuf au plat', back: 'Et mon plat préféré, alors ?' },
    },
    note: 'Tu parles à une IA qui joue le rôle de Tonin.',
    q1: 'Ah, enfin un humain ! Moi c’est Tonin. Et toi, c’est quoi ton prénom ?',
    y1: (n) => `Enchanté ${n} ! Chaque bonne réponse me rend un bout de corps.`,
    final: 'Ah, je sens que ça fonctionne… Je me rematérialise dans le monde réel ! Je vois Luka !!! Youpiiiiii ! Envoie-moi un texto pour t’assurer que je suis bien revenu dans le monde physique.',
    // enregistrement : robot -> vraie voix. Chaque morceau de texte, avec son début et sa fin en secondes.
    voix: {
      url: 'final-fr.mp3?v=1', fin: 10.95,
      cues: [['Ah, ', 0.13, 0.42], ['je sens que ça fonctionne… ', 0.75, 1.85], ['Je me rematérialise dans le monde réel ! ', 2.55, 4.44],
        ['Je vois Luka !!! ', 5.0, 5.95], ['Youpiiiiii ! ', 6.38, 7.02], ['Envoie-moi un texto pour t’assurer que je suis bien revenu dans le monde physique.', 7.5, 10.65]],
    },
    finalPublic: (n) => `Ah, je sens que ça fonctionne… Je me rematérialise dans le monde réel ! Youpiiiiii ! Merci ${n}, et très belle année 2027 !`,
    end: (n) => `Bonne année${n ? ' ' + n : ''}, et merci de m’avoir sorti de là.`,
    sms: 'Envoyer un texto à Tonin', smsBody: 'Tonin, tu es bien revenu dans le monde physique ? Bonne année 2027 !',
    share: 'Envoyer mes vœux à quelqu’un',
  },
  en: {
    intro: ['An AI dematerialised me…', 'I’m stuck inside the internet, and the wifi in here is terrible!'],
    perso: {
      ville: { q: 'First question: which city was I born in?', h: 'It’s home to six famous burghers.', y: 'Calais! The six burghers say hello.', sol: 'I was born in Calais', back: 'So, which city was I born in?' },
      sante: { fixe: true, q: 'When someone raises a glass and says santé, French for cheers, what do I always answer?', h: 'It’s about a part of the body that doesn’t always smell like roses.', y: 'That’s it! Santé… but not the feet!', sol: 'santé, but not the feet', back: 'So, what do I answer when someone says santé?' },
      plat: { q: 'Last lock: what’s my favourite dish?', h: 'It’s golden, it’s crispy, and there’s something yellow in the middle.', y: 'Fries and a fried egg… here it comes, I can feel my stomach again!', sol: 'fries and a fried egg', back: 'So, what’s my favourite dish?' },
    },
    note: 'You’re talking to an AI playing Tonin.',
    q1: 'Ah, a human at last! I’m Tonin. And you, what’s your first name?',
    y1: (n) => `Nice to meet you, ${n}! Every right answer gives me back a bit of my body.`,
    final: 'Oh, I can feel it working… I’m coming back to the real world! I can see Luka!!! Woohooooo! Text me, to make sure I really made it back to the physical world.',
    finalPublic: (n) => `Oh, I can feel it working… I’m coming back to the real world! Woohooooo! Thank you ${n}, and have a wonderful 2027!`,
    end: (n) => `Happy New Year${n ? ' ' + n : ''}, and thanks for getting me out of there.`,
    sms: 'Text Tonin', smsBody: 'Tonin, did you make it back to the physical world? Happy New Year 2027!',
    share: 'Send my wishes to someone',
  },
  zh: {
    intro: ['AI把我数字化了……', '我被困在互联网里，而且这里的Wi-Fi还特别烂！'],
    perso: {
      ville: { q: '第一个问题：我出生在哪座城市？', h: '那里有六位著名的义民雕像。', y: '加来！六位义民向你问好。', sol: '我出生在法国的加来', back: '所以，我出生在哪座城市？' },
      sante: { fixe: true, q: '每次有人举杯说Santé，也就是干杯，我总会接一句什么？', h: '和身体的一个部位有关，那里不一定很香。', y: '没错！Santé……但是脚除外！', sol: '干杯，但是脚除外', back: '所以，别人说干杯的时候，我会接什么？' },
      plat: { q: '最后一道锁：我最喜欢吃什么？', h: '金黄酥脆，中间还有一点黄色。', y: '薯条配煎蛋……来了来了，我感觉到肚子了！', sol: '薯条配煎蛋', back: '所以，我最喜欢吃什么？' },
    },
    note: '你正在和一个扮演Tonin的AI聊天。',
    q1: '啊，终于来了个真人！我是Tonin。你呢，你叫什么名字？',
    y1: (n) => `很高兴认识你，${n}！每答对一题，我就能找回一点身体。`,
    final: '啊，我感觉起作用了……我正在回到现实世界！我看见Luka了！！！太棒啦！给我发条短信，确认一下我真的回到了现实世界。',
    finalPublic: (n) => `啊，我感觉起作用了……我正在回到现实世界！太棒啦！谢谢你，${n}，祝你2027年快乐！`,
    end: (n) => `${n ? n + '，' : ''}新年快乐！谢谢你救我出来。`,
    sms: '给Tonin发短信', smsBody: 'Tonin，你真的回到现实世界了吗？2027新年快乐！',
    share: '把祝福送给别人',
  },
};
