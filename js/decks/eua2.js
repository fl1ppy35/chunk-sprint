/* Baralho "Viagem aos EUA 2". Voo, carro, farmácia e mercado, passeios, conhecer pessoas,
   combinar programas, manter a conversa, opinião, imprevistos e reclamar com educação.
   Cada chunk: [id, categoria, português, inglês, frase de exemplo, variações].
   O id NUNCA deve mudar nem ser reaproveitado: é nele que o progresso de cada pessoa fica gravado. */
window.CS_DECKS = window.CS_DECKS || {};
CS_DECKS.eua2 = {
  name: 'Viagem aos EUA 2',
  cats: [
  {key:'e_voo', label:'Voo e Conexão', level:'A2', cando:'Fazer o check-in, escolher assento e se virar com portão, atraso e conexão'},
  {key:'e_carro', label:'Carro e Posto', level:'A2', cando:'Alugar um carro, abastecer, estacionar e devolver o carro'},
  {key:'e_mercado', label:'Farmácia e Mercado', level:'A2', cando:'Comprar remédio simples e se virar no caixa do mercado'},
  {key:'e_passeios', label:'Passeios e Ingressos', level:'A2', cando:'Comprar ingresso, perguntar sobre passeios e pedir uma foto'},
  {key:'e_conhecer', label:'Conhecendo Pessoas', level:'A2', cando:'Falar de você, da família, do trabalho e do que gosta de fazer'},
  {key:'e_planos', label:'Combinando Programas', level:'A2', cando:'Convidar, marcar hora e lugar, e aceitar ou recusar com jeito'},
  {key:'e_conversa', label:'Mantendo a Conversa', level:'B1', cando:'Reagir ao que o outro diz e manter a conversa andando'},
  {key:'e_opiniao', label:'Opinião Casual', level:'B1', cando:'Dizer o que está achando da cidade, da comida e das diferenças com o Brasil'},
  {key:'e_imprevistos', label:'Imprevistos', level:'B1', cando:'Pedir ajuda quando algo dá errado: perda, roubo ou problema de saúde'},
  {key:'e_resolver', label:'Resolvendo com Educação', level:'B1', cando:'Reclamar com educação e resolver cobrança ou pedido errado'}
  ],
  chunks: [
  ['v61','e_voo','Quero fazer o check-in do meu voo','I’d like to check in for my flight','Hi, I’d like to check in for my flight to Orlando.', [
    ['I’d like to check in for my flight to Chicago.','Quero fazer o check-in do meu voo para Chicago.'],
    ['Hi, we’d like to check in for our flight. Here are our passports.','Oi, queremos fazer o check-in do nosso voo. Aqui estão os passaportes.']
  ]],
  ['v62','e_voo','Pode ser na janela?','Can I get a window seat?','Can I get a window seat, please?', [
    ['Can I get an aisle seat instead?','Pode ser no corredor?'],
    ['Can we get seats together? We’re a family of four.','Dá para a gente sentar junto? Somos uma família de quatro.']
  ]],
  ['v63','e_voo','O voo está no horário?','Is the flight on time?','Excuse me, is the flight on time?', [
    ['Is the flight to Denver still on time?','O voo para Denver continua no horário?'],
    ['Is the six o’clock flight on time?','O voo das seis está no horário?']
  ]],
  ['v64','e_voo','Perdi minha conexão','I missed my connection','My first flight was late, and I missed my connection.', [
    ['I missed my connection to Las Vegas. What can I do?','Perdi minha conexão para Las Vegas. O que eu faço?'],
    ['We missed our connection because of the delay.','Perdemos a conexão por causa do atraso.']
  ]],
  ['v65','e_voo','Qual é o portão?','What gate is it?','Flight 482 to Boston. What gate is it?', [
    ['The flight to New York? What gate is it now?','O voo para Nova York? Qual é o portão agora?'],
    ['They changed our gate. What gate is it?','Mudaram nosso portão. Qual é o portão?']
  ]],
  ['v66','e_voo','O embarque já começou?','Has boarding started yet?','Excuse me, has boarding started yet for this flight?', [
    ['Has boarding started yet for the flight to Dallas?','O embarque para Dallas já começou?'],
    ['Has boarding started yet for Group 4?','O embarque do grupo 4 já começou?']
  ]],

  ['v67','e_carro','Vim retirar um carro','I’m here to pick up a car','Hi, I’m here to pick up a car. The reservation is under Felipe.', [
    ['I’m here to pick up a car I booked online.','Vim retirar um carro que reservei pela internet.'],
    ['We’re here to pick up a minivan for five days.','Viemos retirar uma minivan para cinco dias.']
  ]],
  ['v68','e_carro','O seguro está incluso?','Is insurance included?','How much is it per day? Is insurance included?', [
    ['Is insurance included in this price?','O seguro está incluso nesse preço?'],
    ['Is the GPS included, or is it extra?','O GPS está incluso ou é à parte?']
  ]],
  ['v69','e_carro','Quarenta dólares na bomba cinco','Forty on pump five','Hi, forty on pump five, please.', [
    ['Twenty on pump three, please.','Vinte dólares na bomba três, por favor.'],
    ['Can I get fifty on pump two?','Pode colocar cinquenta dólares na bomba dois?']
  ]],
  ['v70','e_carro','Preciso encher o tanque','I need to fill up the tank','I need to fill up the tank before we hit the road.', [
    ['We need to fill up the tank before the airport.','A gente precisa encher o tanque antes do aeroporto.'],
    ['I need to fill up the tank. Is there a gas station near here?','Preciso encher o tanque. Tem posto aqui perto?']
  ]],
  ['v71','e_carro','Onde posso estacionar?','Where can I park?','Excuse me, where can I park around here?', [
    ['Where can I park for the night?','Onde posso estacionar para passar a noite?'],
    ['Where can I park near the stadium?','Onde posso estacionar perto do estádio?']
  ]],
  ['v72','e_carro','Vim devolver o carro','I’m returning the car','Hi, I’m returning the car. Where should I leave it?', [
    ['I’m returning the car a day early.','Vou devolver o carro um dia antes.'],
    ['We’re returning the car at the airport, not here.','Vamos devolver o carro no aeroporto, não aqui.']
  ]],

  ['v73','e_mercado','Tem alguma coisa para dor de cabeça?','Do you have anything for a headache?','Excuse me, do you have anything for a headache?', [
    ['Do you have anything for a sore throat?','Tem alguma coisa para dor de garganta?'],
    ['Do you have anything for allergies?','Tem alguma coisa para alergia?']
  ]],
  ['v74','e_mercado','Precisa de receita?','Do I need a prescription?','Is this over the counter, or do I need a prescription?', [
    ['Do I need a prescription for this cream?','Preciso de receita para essa pomada?'],
    ['For antibiotics, do I need a prescription here?','Para antibiótico, aqui precisa de receita?']
  ]],
  ['v75','e_mercado','Quantos eu devo tomar?','How many should I take?','How many should I take a day?', [
    ['How many should I give my son?','Quantos eu devo dar para o meu filho?'],
    ['How many should I take before bed?','Quantos eu devo tomar antes de dormir?']
  ]],
  ['v76','e_mercado','Onde encontro protetor solar?','Where can I find sunscreen?','Excuse me, where can I find sunscreen?', [
    ['Where can I find the baby food?','Onde encontro a comida de bebê?'],
    ['Where can I find toothpaste in this store?','Onde encontro pasta de dente nesta loja?']
  ]],
  ['v77','e_mercado','Pode me dar uma sacola?','Can I get a bag?','Can I get a bag for these, please?', [
    ['Can I get a bigger bag?','Pode me dar uma sacola maior?'],
    ['Can I get two bags, please?','Pode me dar duas sacolas, por favor?']
  ]],
  ['v78','e_mercado','Pode me ajudar no autoatendimento?','Can you help me with the self-checkout?','Excuse me, can you help me with the self-checkout?', [
    ['Can you help me with this machine? It’s not reading my card.','Pode me ajudar com essa máquina? Não está lendo meu cartão.'],
    ['Can you help me scan this item?','Pode me ajudar a passar esse produto?']
  ]],

  ['v79','e_passeios','Dois adultos e uma criança, por favor','Two adults and one child, please','Hi, two adults and one child, please. For the three o’clock tour.', [
    ['Two adults and two kids, please.','Dois adultos e duas crianças, por favor.'],
    ['One adult and one student, please.','Um adulto e um estudante, por favor.']
  ]],
  ['v80','e_passeios','Tem visita guiada?','Is there a guided tour?','Is there a guided tour in Spanish?', [
    ['Is there a guided tour in the morning?','Tem visita guiada de manhã?'],
    ['Is there a boat tour around the island?','Tem passeio de barco em volta da ilha?']
  ]],
  ['v81','e_passeios','A fila está de quanto tempo?','How long is the line?','How long is the line for the roller coaster?', [
    ['How long is the line to get in?','Quanto tempo de fila para entrar?'],
    ['How long is the line right now?','Quanto tempo está a fila agora?']
  ]],
  ['v82','e_passeios','O que vale a pena ver por aqui?','What’s worth seeing around here?','We only have one day. What’s worth seeing around here?', [
    ['What’s worth seeing in Chicago?','O que vale a pena ver em Chicago?'],
    ['What’s worth seeing at the museum?','O que vale a pena ver no museu?']
  ]],
  ['v83','e_passeios','Pode tirar uma foto nossa?','Could you take our picture?','Excuse me, could you take our picture with the bridge behind us?', [
    ['Could you take our picture in front of the sign?','Pode tirar uma foto nossa na frente da placa?'],
    ['Could you take one more, please? My eyes were closed.','Pode tirar mais uma, por favor? Fechei o olho.']
  ]],
  ['v84','e_passeios','Precisa reservar com antecedência?','Do I need to book in advance?','For the Statue of Liberty, do I need to book in advance?', [
    ['Do we need to book the tour in advance?','A gente precisa reservar o passeio com antecedência?'],
    ['Do I need to book in advance for the show?','Preciso reservar com antecedência para o show?']
  ]],

  ['v85','e_conhecer','Trabalho com equipamento médico','I work in medical equipment','I work in medical equipment. I have a small company in Brazil.', [
    ['I work in sales at a tech company.','Trabalho com vendas numa empresa de tecnologia.'],
    ['My wife works in a hospital in São Paulo.','Minha esposa trabalha num hospital em São Paulo.']
  ]],
  ['v86','e_conhecer','Estou aqui de férias','I’m here on vacation','I’m here on vacation with my family.', [
    ['I’m here on vacation for two weeks.','Estou aqui de férias por duas semanas.'],
    ['We’re here on vacation from Brazil.','Estamos aqui de férias, viemos do Brasil.']
  ]],
  ['v87','e_conhecer','Tenho dois filhos','I have two kids','I have two kids, a boy and a girl.', [
    ['I have two kids, and they’re both teenagers.','Tenho dois filhos, os dois adolescentes.'],
    ['My sister has three kids.','Minha irmã tem três filhos.']
  ]],
  ['v88','e_conhecer','O que você faz para se divertir?','What do you do for fun?','So, what do you do for fun on the weekends?', [
    ['What do you guys do for fun around here?','O que vocês fazem para se divertir por aqui?'],
    ['What does your son do for fun?','O que o seu filho faz para se divertir?']
  ]],
  ['v89','e_conhecer','Sempre quis vir para cá','I’ve always wanted to come here','I’ve always wanted to come here. It’s my first time in the US.', [
    ['I’ve always wanted to see the Grand Canyon.','Sempre quis conhecer o Grand Canyon.'],
    ['My son has always wanted to visit New York.','Meu filho sempre quis conhecer Nova York.']
  ]],
  ['v90','e_conhecer','Eu curto muito futebol','I’m really into soccer','I’m really into soccer, and my son loves video games.', [
    ['I’m really into cooking.','Eu curto muito cozinhar.'],
    ['My wife is really into movies and TV shows.','Minha esposa curte muito filmes e séries.']
  ]],

  ['v91','e_planos','Bora comer alguma coisa?','Want to grab a bite?','I’m starving. Want to grab a bite?', [
    ['Want to grab a coffee later?','Bora tomar um café mais tarde?'],
    ['Want to grab a bite after the game?','Bora comer alguma coisa depois do jogo?']
  ]],
  ['v92','e_planos','Está livre hoje à noite?','Are you free tonight?','Hey, are you free tonight after work?', [
    ['Are you free tomorrow morning?','Está livre amanhã de manhã?'],
    ['Are you guys free on Saturday?','Vocês estão livres no sábado?']
  ]],
  ['v93','e_planos','Vamos nos encontrar no hotel','Let’s meet at the hotel','Let’s meet at the hotel lobby at seven.', [
    ['Let’s meet at the entrance at noon.','Vamos nos encontrar na entrada ao meio-dia.'],
    ['Let’s meet at the coffee shop on the corner.','Vamos nos encontrar no café da esquina.']
  ]],
  ['v94','e_planos','Estou atrasado','I’m running late','Sorry, I’m running late. I’ll be there in ten minutes.', [
    ['I’m running a little late, the traffic is crazy.','Estou um pouco atrasado, o trânsito está uma loucura.'],
    ['We’re running late, start without us.','Estamos atrasados, podem começar sem a gente.']
  ]],
  ['v95','e_planos','Combinado','Sounds good','Seven o’clock? Sounds good to me.', [
    ['Sounds good, see you there.','Combinado, te vejo lá.'],
    ['Pizza tonight? Sounds good!','Pizza hoje à noite? Fechado!']
  ]],
  ['v96','e_planos','Fica para a próxima','Maybe next time','I can’t tonight, but maybe next time.', [
    ['Thanks, but maybe next time. I’m really tired.','Obrigado, mas fica para a próxima. Estou muito cansado.'],
    ['Maybe next time we can go to the beach.','Quem sabe da próxima vez a gente vai à praia.']
  ]],

  ['v97','e_conversa','Não acredito!','No way!','No way! You’ve been to Brazil?', [
    ['No way! You live in Orlando?','Não acredito! Você mora em Orlando?'],
    ['No way, that’s my favorite team too!','Não acredito, esse também é meu time favorito!']
  ]],
  ['v98','e_conversa','Faz sentido','That makes sense','Oh, that makes sense. Thanks for explaining.', [
    ['That makes sense, I didn’t know that.','Faz sentido, eu não sabia disso.'],
    ['Oh, now that makes sense!','Ah, agora faz sentido!']
  ]],
  ['v99','e_conversa','Como assim?','What do you mean?','Wait, what do you mean? The store is closed?', [
    ['Sorry, what do you mean by “tailgate”?','Desculpa, o que você quer dizer com “tailgate”?'],
    ['What do you mean, it’s free?','Como assim, é de graça?']
  ]],
  ['v100','e_conversa','Eu também','Same here','Same here, I’m a big coffee person.', [
    ['Same here, I can’t sleep on planes.','Eu também, não consigo dormir no avião.'],
    ['Oh, same here! I love this city.','Ah, eu também! Adoro essa cidade.']
  ]],
  ['v101','e_conversa','E você?','How about you?','I’m from São Paulo. How about you?', [
    ['I love it here. How about you?','Estou adorando aqui. E você?'],
    ['I’m having the burger. How about you?','Vou pedir o hambúrguer. E você?']
  ]],
  ['v102','e_conversa','Que loucura!','That’s crazy','Wow, that’s crazy! Three hours in traffic?', [
    ['That’s crazy, it was sunny an hour ago.','Que loucura, uma hora atrás estava sol.'],
    ['That’s crazy, we were in the same hotel!','Que loucura, a gente estava no mesmo hotel!']
  ]],

  ['v103','e_opiniao','Estou gostando muito daqui','I really like it here','I really like it here. People are so friendly.', [
    ['My kids really like it here.','Meus filhos estão gostando muito daqui.'],
    ['I really like it here, especially the parks.','Estou gostando muito daqui, principalmente dos parques.']
  ]],
  ['v104','e_opiniao','É bem maior do que eu esperava','It’s way bigger than I expected','This airport? It’s way bigger than I expected.', [
    ['It’s way colder than I expected.','Está bem mais frio do que eu esperava.'],
    ['The portions are way bigger than I expected.','As porções são bem maiores do que eu esperava.']
  ]],
  ['v105','e_opiniao','A comida aqui é ótima','The food here is amazing','The food here is amazing, but the portions are huge.', [
    ['The coffee here is really good.','O café aqui é muito bom.'],
    ['The food here is a little too sweet for me.','A comida aqui é um pouco doce demais para mim.']
  ]],
  ['v106','e_opiniao','Não estou acostumado com o frio','I’m not used to the cold','I’m not used to the cold. It’s never like this in Brazil.', [
    ['I’m not used to driving on these highways.','Não estou acostumado a dirigir nessas estradas.'],
    ['My son isn’t used to the time difference yet.','Meu filho ainda não se acostumou com o fuso.']
  ]],
  ['v107','e_opiniao','Comparado com o Brasil','Compared to Brazil','Compared to Brazil, everything here is so organized.', [
    ['Compared to São Paulo, the traffic here is easy.','Comparado com São Paulo, o trânsito aqui é tranquilo.'],
    ['Compared to Brazil, people here have dinner really early.','Comparado com o Brasil, aqui o pessoal janta muito cedo.']
  ]],
  ['v108','e_opiniao','É meio caro','It’s a bit pricey','It’s a bit pricey, but the view is worth it.', [
    ['The hotel is a bit pricey for us.','O hotel é meio caro para a gente.'],
    ['It’s a bit pricey here. Let’s look somewhere else.','Aqui é meio caro. Vamos procurar outro lugar.']
  ]],

  ['v109','e_imprevistos','Perdi meu celular','I lost my phone','I think I lost my phone on the bus.', [
    ['I lost my wallet at the mall.','Perdi minha carteira no shopping.'],
    ['My son lost his backpack on the train.','Meu filho perdeu a mochila no trem.']
  ]],
  ['v110','e_imprevistos','Preciso ver um médico','I need to see a doctor','I don’t feel well. I need to see a doctor.', [
    ['My daughter needs to see a doctor today.','Minha filha precisa ver um médico hoje.'],
    ['I need to see a dentist. It really hurts.','Preciso ver um dentista. Está doendo muito.']
  ]],
  ['v111','e_imprevistos','Pode chamar uma ambulância?','Could you call an ambulance?','Please, could you call an ambulance? He fell.', [
    ['Could you call the police, please?','Pode chamar a polícia, por favor?'],
    ['Could you call my wife? My phone is dead.','Pode ligar para a minha esposa? Meu celular descarregou.']
  ]],
  ['v112','e_imprevistos','Onde fica o pronto-atendimento mais próximo?','Where’s the nearest urgent care?','Excuse me, where’s the nearest urgent care?', [
    ['Where’s the nearest pharmacy that’s open now?','Onde fica a farmácia mais próxima que está aberta agora?'],
    ['Where’s the nearest police station?','Onde fica a delegacia mais próxima?']
  ]],
  ['v113','e_imprevistos','Levaram minha bolsa','Someone took my bag','Someone took my bag while I was eating.', [
    ['Someone took my wallet on the subway.','Levaram minha carteira no metrô.'],
    ['Someone took my phone from the table.','Pegaram meu celular de cima da mesa.']
  ]],
  ['v114','e_imprevistos','É uma emergência','It’s an emergency','Please help, it’s an emergency!', [
    ['It’s an emergency. My son is having an allergic reaction.','É uma emergência. Meu filho está tendo uma reação alérgica.'],
    ['Sorry to interrupt, but it’s an emergency.','Desculpa interromper, mas é uma emergência.']
  ]],

  ['v115','e_resolver','Acho que tem um erro','I think there’s a mistake','Excuse me, I think there’s a mistake on the bill.', [
    ['I think there’s a mistake on my receipt.','Acho que tem um erro no meu recibo.'],
    ['I think there’s a mistake with our reservation.','Acho que tem um erro na nossa reserva.']
  ]],
  ['v116','e_resolver','Fui cobrado duas vezes','I was charged twice','I checked my card, and I was charged twice.', [
    ['I was charged twice for the parking.','Fui cobrado duas vezes pelo estacionamento.'],
    ['I think we were charged twice for the tickets.','Acho que cobraram duas vezes os ingressos.']
  ]],
  ['v117','e_resolver','Pode dar uma olhada?','Could you take a look?','Could you take a look at the receipt, please?', [
    ['Could you take a look at the car? It’s making a noise.','Pode dar uma olhada no carro? Está fazendo um barulho.'],
    ['Could you take a look when you have a minute?','Pode dar uma olhada quando tiver um minutinho?']
  ]],
  ['v118','e_resolver','Não foi isso que eu pedi','This isn’t what I ordered','Sorry, this isn’t what I ordered. I asked for chicken.', [
    ['Excuse me, this isn’t what I ordered online.','Com licença, não foi isso que eu pedi pela internet.'],
    ['I’m sorry, but this isn’t what my son ordered.','Desculpa, mas não foi isso que meu filho pediu.']
  ]],
  ['v119','e_resolver','Gostaria de falar com o gerente','I’d like to speak to the manager','If possible, I’d like to speak to the manager.', [
    ['I’d like to speak to someone at the front desk.','Gostaria de falar com alguém da recepção.'],
    ['I’d like to speak to a supervisor, please.','Gostaria de falar com um supervisor, por favor.']
  ]],
  ['v120','e_resolver','Agradeço sua ajuda','I appreciate your help','Thank you so much. I appreciate your help.', [
    ['I appreciate your patience.','Agradeço sua paciência.'],
    ['We really appreciate your help, Jessica.','A gente agradece muito sua ajuda, Jessica.']
  ]]
  ]
};

window.CS_DIALOGS = Object.assign(window.CS_DIALOGS || {}, {
  e_voo: { titulo:'No balcão da companhia aérea', usa:['v61','v62','v63','v65'], falas:[
    ['voce','Hi, I’d like to check in for my flight to Orlando.','Oi, quero fazer o check-in do meu voo para Orlando.'],
    ['outro','Sure. Can I see your passport? Any bags to check?','Claro. Posso ver seu passaporte? Vai despachar mala?'],
    ['voce','Just one. Can I get a window seat?','Só uma. Pode ser na janela?'],
    ['outro','Let me check. Yes, 14A. Here’s your boarding pass.','Deixa eu ver. Sim, 14A. Aqui está seu cartão de embarque.'],
    ['voce','Thanks. Is the flight on time?','Obrigado. O voo está no horário?'],
    ['outro','Right now, yes. Boarding starts at 9:40.','Por enquanto, sim. O embarque começa às 9h40.'],
    ['voce','Great. What gate is it?','Ótimo. Qual é o portão?'],
    ['outro','Gate B12. It’s on your boarding pass.','Portão B12. Está no seu cartão de embarque.']
  ]},
  e_carro: { titulo:'Na locadora de carros', usa:['v67','v68','v70','v72'], falas:[
    ['outro','Hi there! How can I help you?','Olá! Como posso ajudar?'],
    ['voce','Hi, I’m here to pick up a car. The reservation is under Felipe.','Oi, vim retirar um carro. A reserva está no nome do Felipe.'],
    ['outro','Got it. A midsize for five days. Would you like to add insurance?','Certo. Um médio por cinco dias. Quer incluir seguro?'],
    ['voce','Is insurance included in the price?','O seguro está incluso no preço?'],
    ['outro','Basic coverage is included. Full coverage is twenty dollars a day.','A cobertura básica está inclusa. A completa custa vinte dólares por dia.'],
    ['voce','Basic is fine. And when I’m returning the car, do I need to fill up the tank?','A básica está bom. E quando eu for devolver o carro, preciso encher o tanque?'],
    ['outro','Yes, please, or we’ll charge you for the gas.','Sim, por favor, senão a gente cobra a gasolina.']
  ]},
  e_mercado: { titulo:'Na farmácia', usa:['v73','v74','v75','v77'], falas:[
    ['voce','Excuse me, do you have anything for a headache?','Com licença, tem alguma coisa para dor de cabeça?'],
    ['outro','Sure, aisle five. Tylenol or Advil both work.','Claro, corredor cinco. Tylenol ou Advil, os dois funcionam.'],
    ['voce','Do I need a prescription?','Precisa de receita?'],
    ['outro','No, they’re over the counter.','Não, são de venda livre.'],
    ['voce','Great. How many should I take?','Ótimo. Quantos eu devo tomar?'],
    ['outro','Check the box, but it’s usually one or two. Anything else?','Confere na caixa, mas normalmente é um ou dois. Mais alguma coisa?'],
    ['voce','Yes, can I get a bag, please?','Sim, pode me dar uma sacola, por favor?']
  ]},
  e_passeios: { titulo:'Na bilheteria', usa:['v79','v80','v81','v83'], falas:[
    ['voce','Hi, two adults and one child, please.','Oi, dois adultos e uma criança, por favor.'],
    ['outro','Sure, that’s seventy-five dollars. Anything else?','Claro, são setenta e cinco dólares. Mais alguma coisa?'],
    ['voce','Is there a guided tour today?','Tem visita guiada hoje?'],
    ['outro','Yes, at two o’clock. It’s included in the ticket.','Tem, às duas. Está incluída no ingresso.'],
    ['voce','Great. And how long is the line for the boat?','Ótimo. E a fila do barco está de quanto tempo?'],
    ['outro','About thirty minutes right now.','Uns trinta minutos agora.'],
    ['voce','Perfect. Could you take our picture before we go in?','Perfeito. Pode tirar uma foto nossa antes de a gente entrar?']
  ]},
  e_conhecer: { titulo:'Papo na piscina do hotel', usa:['v85','v86','v87','v88','v89','v90'], falas:[
    ['outro','So, what brings you to Orlando?','E aí, o que te traz a Orlando?'],
    ['voce','I’m here on vacation with my family. I have two kids.','Estou aqui de férias com a minha família. Tenho dois filhos.'],
    ['outro','Nice! And what do you do back home?','Legal! E o que você faz lá no Brasil?'],
    ['voce','I work in medical equipment. I have a small company.','Trabalho com equipamento médico. Tenho uma empresa pequena.'],
    ['outro','Cool. What do you do for fun?','Bacana. O que você faz para se divertir?'],
    ['voce','I’m really into soccer. And I’ve always wanted to come here!','Eu curto muito futebol. E sempre quis vir para cá!']
  ]},
  e_planos: { titulo:'Marcando um jantar', usa:['v91','v92','v93','v95','v96'], falas:[
    ['outro','Hey Felipe, are you free tonight?','Oi Felipe, está livre hoje à noite?'],
    ['voce','Yes, I am. Want to grab a bite?','Estou, sim. Bora comer alguma coisa?'],
    ['outro','Sure! There’s a great taco place near your hotel.','Claro! Tem um lugar de taco ótimo perto do seu hotel.'],
    ['voce','Sounds good. Let’s meet at the hotel at seven.','Combinado. Vamos nos encontrar no hotel às sete.'],
    ['outro','Perfect. Is your wife coming too?','Perfeito. Sua esposa vem também?'],
    ['voce','She’s a little tired today. Maybe next time!','Ela está meio cansada hoje. Fica para a próxima!']
  ]},
  e_conversa: { titulo:'Conversa no lobby', usa:['v97','v100','v101','v102'], falas:[
    ['outro','I went to Brazil last year, actually.','Eu fui ao Brasil ano passado, na verdade.'],
    ['voce','No way! Where did you go?','Não acredito! Para onde você foi?'],
    ['outro','Rio and São Paulo. I drove from one to the other, and it took eight hours.','Rio e São Paulo. Fui de carro de um para o outro e levou oito horas.'],
    ['voce','That’s crazy! The traffic, right?','Que loucura! O trânsito, né?'],
    ['outro','Totally. But I love big cities.','Total. Mas eu adoro cidade grande.'],
    ['voce','Same here! I live in São Paulo. How about you?','Eu também! Moro em São Paulo. E você?'],
    ['outro','I live in a small town about an hour from here. Pretty quiet.','Moro numa cidade pequena a uma hora daqui. Bem tranquila.']
  ]},
  e_opiniao: { titulo:'O que está achando?', usa:['v103','v104','v105','v106','v107'], falas:[
    ['outro','So, how do you like the US so far?','E aí, o que está achando dos Estados Unidos?'],
    ['voce','I really like it here. It’s way bigger than I expected.','Estou gostando muito daqui. É bem maior do que eu esperava.'],
    ['outro','Ha! Everything’s big here. What about the food?','Haha! Aqui tudo é grande. E a comida?'],
    ['voce','The food here is amazing, but the portions are huge.','A comida aqui é ótima, mas as porções são enormes.'],
    ['outro','And the weather? It got cold last night.','E o tempo? Esfriou ontem à noite.'],
    ['voce','I’m not used to the cold! Compared to Brazil, it’s freezing.','Não estou acostumado com o frio! Comparado com o Brasil, está congelando.']
  ]},
  e_imprevistos: { titulo:'Pedindo ajuda na recepção', usa:['v109','v110','v112','v114'], falas:[
    ['voce','Excuse me, it’s an emergency. I fell on the stairs and hurt my arm.','Com licença, é uma emergência. Caí na escada e machuquei o braço.'],
    ['outro','Oh no! Do you want me to call 911?','Ah, não! Quer que eu ligue para o 911?'],
    ['voce','I don’t think so, but I need to see a doctor. Where’s the nearest urgent care?','Acho que não precisa, mas preciso ver um médico. Onde fica o pronto-atendimento mais próximo?'],
    ['outro','There’s one two blocks away. I can call you a taxi.','Tem um a duas quadras daqui. Posso chamar um táxi para você.'],
    ['voce','Thank you. Oh no, I lost my phone too. I think it fell on the stairs.','Obrigado. Ah, não, perdi meu celular também. Acho que caiu na escada.'],
    ['outro','Don’t worry, I’ll ask security to check.','Fica tranquilo, vou pedir para a segurança dar uma olhada.']
  ]},
  e_resolver: { titulo:'Conferindo a conta do hotel', usa:['v115','v116','v117','v120'], falas:[
    ['voce','Hi, I think there’s a mistake on my bill.','Oi, acho que tem um erro na minha conta.'],
    ['outro','I’m sorry about that. What seems to be the problem?','Sinto muito. Qual é o problema?'],
    ['voce','I was charged twice for the parking. Could you take a look?','Fui cobrado duas vezes pelo estacionamento. Pode dar uma olhada?'],
    ['outro','You’re right, I see two charges. I’ll take one off right now.','Você tem razão, estou vendo duas cobranças. Vou tirar uma agora mesmo.'],
    ['voce','Thank you so much. I appreciate your help.','Muito obrigado. Agradeço sua ajuda.'],
    ['outro','No problem, Felipe. Have a safe trip home!','Imagina, Felipe. Boa viagem de volta!']
  ]}
});
