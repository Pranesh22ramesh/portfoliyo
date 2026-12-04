export const neighbors = [
  {name:'Nila',role:'Security guard',line:'I guard the network and the front door. Somehow the front door still gets more bug reports.',x:8.6,z:41,motion:'stand',color:'#536f77',skin:'#a87153',outfit:7},
  {name:'Maya',role:'Cafe owner',line:'The espresso machine is back up. It needed a hard reset and a good talking-to.',x:34.4,z:-54.1,motion:'stand',color:'#bf8453',skin:'#b97f66',outfit:5},
  {name:'Sanjay',role:'Gardener',line:'You can fix most things with water, sunlight, and removing one dependency.',x:55.3,z:-22.5,motion:'stand',color:'#66896a',skin:'#885943',outfit:6},
  {name:'Anu',role:'Librarian',line:'You can borrow up to five books. Documentation debt is unlimited, apparently.',x:-26.7,z:-50,motion:'stand',color:'#836987',skin:'#c19376',outfit:8},
  {name:'Dev',role:'Photographer',line:'I call this angle the production build. Everything looks better from a safe distance.',x:47.6,z:-25.7,motion:'stand',color:'#ad795c',skin:'#9f694d',outfit:2},
  {name:'Isha',role:'Student',line:'My research method is one coffee, three tabs, and the wrong PDF.',x:-22,z:-40,motion:'walk',color:'#a889bb',skin:'#d3a47e',outfit:4},
  {name:'Ravi',role:'Office employee',line:'I blocked out ten minutes for a quick sync. That was three meetings ago.',x:7.5,z:-20.2,motion:'walk',color:'#69979a',skin:'#815743',outfit:7},
  {name:'Vik',role:'Delivery worker',line:'This parcel is marked urgent, which usually means it has waited three weeks.',x:52.2,z:39.4,motion:'walk',color:'#b97254',skin:'#9b6651',outfit:9},
  {name:'Meera',role:'Shopkeeper',line:'We accept cash, card, and compelling pull request descriptions.',x:-34.5,z:-21,motion:'stand',color:'#968cb6',skin:'#bc8263',outfit:5},
  {name:'Pavi',role:'Park visitor',line:'The duck knows more about debugging than my entire group project.',x:66,z:-36,motion:'sit',color:'#dc947f',skin:'#936849',outfit:3},
  {name:'Kiran',role:'Cyclist',line:'I switched to two wheels after the GPS sent me through a fountain.',x:22,z:22,motion:'walk',color:'#649c9c',skin:'#c19067',outfit:6},
  {name:'Leela',role:'Museum visitor',line:'I came for the awards. I stayed for the air conditioning.',x:22,z:-21.8,motion:'walk',color:'#ad8075',skin:'#8b5f4d',outfit:8},
  {name:'Tara',role:'Trail steward',line:'Follow the path up to the pond lookout. Across the north road, the Research Center has an exhibit on machine learning.',x:53.8,z:-66.5,motion:'stand',color:'#baa16d',skin:'#96664e',outfit:6},
  {name:'Arul',role:'Fisherman',line:'An hour beside the river beats refreshing the build logs.',x:33.4,z:8.8,motion:'work',color:'#587980',skin:'#9a674e',outfit:1},
  {name:'Yazhini',role:'Street artist',line:'The Garage looks different before sunset. I keep running out of ochre.',x:8.8,z:35,motion:'work',color:'#ab695e',skin:'#a97253',outfit:8},
  {name:'Sofia',role:'Tourist',line:'I came for the museum and somehow ended up reviewing a case study.',x:36.7,z:-21.7,motion:'walk',color:'#80709b',skin:'#d19a83',outfit:4},
  {name:'Hema',role:'Pet owner',line:'Byte thinks a leash is a very long charging cable.',x:57.2,z:-34.4,motion:'stand',color:'#bc884f',skin:'#8d604e',outfit:3},
  {name:'Mani',role:'Street musician',line:'I play by the cafe because the espresso machine keeps good time.',x:32.6,z:-51.8,motion:'work',color:'#557766',skin:'#85523e',outfit:9},
] as const;

export type Neighbor = typeof neighbors[number];
