/* Perfis da família. Para incluir alguém novo, basta acrescentar uma linha aqui:
   o seletor do topo, o carregamento e o salvamento leem desta lista.
   "decks" define os baralhos da pessoa. O conteúdo novo sai por nível (A1, A2, B1),
   alternando esses baralhos na ordem da lista.
   Tirar um baralho daqui não apaga o progresso dele: volta se ele voltar à lista. */
window.CS_PROFILES = [
  { key:'felipe', name:'Felipe', decks:['viagem','eua','eua2'] },   // foco: viagem aos EUA em maio de 2027; negocios/negocios2 fora por enquanto
  { key:'arthur', name:'Arthur', decks:['viagem','games','games2'] },
  { key:'dayane', name:'Dayane', decks:['viagem','cultura','cultura2'] }
];
