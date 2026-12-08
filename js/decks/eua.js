/* Baralho "Viagem aos EUA". Hotel, restaurante, conta e gorjeta, café e fast food, transporte,
   papo rápido, problemas no quarto, pedidos especiais e entender direções (viagem de maio de 2027).
   Cada chunk: [id, categoria, português, inglês, frase de exemplo, variações].
   O id NUNCA deve mudar nem ser reaproveitado: é nele que o progresso de cada pessoa fica gravado. */
window.CS_DECKS = window.CS_DECKS || {};
CS_DECKS.eua = {
  name: 'Viagem aos EUA',
  cats: [
  {key:'e_checkin', label:'Check-in no Hotel', level:'A1', cando:'Fazer check-in e check-out e perguntar o que o hotel oferece'},
  {key:'e_hotel', label:'Pedidos no Hotel', level:'A1', cando:'Pedir toalha, senha do wi-fi, despertador e guardar a bagagem'},
  {key:'e_mesa', label:'Pedindo no Restaurante', level:'A1', cando:'Pedir mesa, pedir recomendação e fazer o pedido'},
  {key:'e_conta', label:'Conta e Gorjeta', level:'A1', cando:'Pedir a conta, dividir, pagar e entender a gorjeta'},
  {key:'e_cafe', label:'Café e Fast Food', level:'A1', cando:'Pedir num balcão de café ou fast food sem travar'},
  {key:'e_transporte', label:'Uber, Metrô e Ônibus', level:'A1', cando:'Pegar metrô, ônibus e Uber e perguntar quanto tempo leva'},
  {key:'e_papo', label:'Papo Rápido', level:'A1', cando:'Puxar e manter uma conversa curta com quem você conhece na viagem'},
  {key:'e_quarto', label:'Problemas no Quarto', level:'A2', cando:'Reclamar de um problema no quarto e pedir uma solução'},
  {key:'e_restaurante2', label:'Pedidos Especiais', level:'A2', cando:'Avisar sobre alergia e ajustar o prato do seu jeito'},
  {key:'e_direcoes', label:'Entendendo Direções', level:'A2', cando:'Entender a explicação de caminho que um americano te dá'}
  ],
  chunks: [
  ['v1','e_checkin','Tenho uma reserva no nome de...','I have a reservation under...','Hi, I have a reservation under Felipe Souza.', [
    ['I have a reservation under my wife’s name.','Tenho uma reserva no nome da minha esposa.'],
    ['I have a reservation under Souza, for three nights.','Tenho uma reserva no nome de Souza, para três noites.']
  ]],
  ['v2','e_checkin','Vim fazer o check-in','I’m checking in','Hi there, I’m checking in for four nights.', [
    ['I’m checking in a little early, is that okay?','Vim fazer o check-in um pouco cedo, tudo bem?'],
    ['We’re checking in, it’s under Felipe.','Viemos fazer o check-in, está no nome do Felipe.']
  ]],
  ['v3','e_checkin','Que horas é o check-out?','What time is checkout?','Thanks. And what time is checkout?', [
    ['What time is check-in tomorrow?','Que horas é o check-in amanhã?'],
    ['What time is checkout on Sunday?','Que horas é o check-out no domingo?']
  ]],
  ['v4','e_checkin','O café da manhã está incluso?','Is breakfast included?','Is breakfast included in the rate?', [
    ['Is parking included?','O estacionamento está incluso?'],
    ['Is the Wi-Fi included in the price?','O wi-fi está incluso no preço?']
  ]],
  ['v5','e_checkin','O hotel tem piscina?','Does the hotel have a pool?','Does the hotel have a pool for the kids?', [
    ['Does the hotel have a gym?','O hotel tem academia?'],
    ['Does the hotel have a shuttle to the airport?','O hotel tem transfer para o aeroporto?']
  ]],
  ['v6','e_checkin','Queria fazer o check-out','I’d like to check out','Good morning, I’d like to check out, please.', [
    ['I’d like to check out of room 304.','Queria fazer o check-out do quarto 304.'],
    ['We’d like to check out a day early.','Queríamos fazer o check-out um dia antes.']
  ]],

  ['v7','e_hotel','Pode me arrumar mais toalhas?','Could I get some extra towels?','Hi, could I get some extra towels in 512?', [
    ['Could I get some extra pillows?','Pode me arrumar mais travesseiros?'],
    ['Could I get an extra blanket, please?','Pode me arrumar mais um cobertor, por favor?']
  ]],
  ['v8','e_hotel','Qual é a senha do wi-fi?','What’s the Wi-Fi password?','Sorry, what’s the Wi-Fi password again?', [
    ['What’s the code for the gym?','Qual é o código da academia?'],
    ['What’s the Wi-Fi network called?','Qual é o nome da rede do wi-fi?']
  ]],
  ['v9','e_hotel','Dá para fazer um check-out mais tarde?','Can I get a late checkout?','Our flight is at night. Can I get a late checkout?', [
    ['Can I get a late checkout, like two o’clock?','Dá para sair mais tarde, tipo duas horas?'],
    ['Can we get an early check-in?','Dá para fazer o check-in mais cedo?']
  ]],
  ['v10','e_hotel','Queria que me acordassem','I’d like a wake-up call','I’d like a wake-up call at six, please.', [
    ['I’d like a wake-up call at 7:30 tomorrow.','Queria que me ligassem para acordar às 7h30 amanhã.'],
    ['We’d like a taxi at five in the morning.','Queríamos um táxi às cinco da manhã.']
  ]],
  ['v11','e_hotel','Que horas é servido o café da manhã?','What time is breakfast served?','What time is breakfast served on weekends?', [
    ['What time is breakfast served until?','Até que horas é servido o café da manhã?'],
    ['What time is the pool open?','Que horas a piscina abre?']
  ]],
  ['v12','e_hotel','Pode guardar minhas malas?','Can you hold my bags?','We already checked out. Can you hold my bags until three?', [
    ['Can you hold my bags for a couple of hours?','Pode guardar minhas malas por umas duas horas?'],
    ['Can you hold this package for me?','Pode guardar esse pacote para mim?']
  ]],

  ['v13','e_mesa','Mesa para dois, por favor','Table for two, please','Hi, table for two, please.', [
    ['Table for four, please.','Mesa para quatro, por favor.'],
    ['Table for three, outside if possible.','Mesa para três, lá fora se der.']
  ]],
  ['v14','e_mesa','Pode trazer os cardápios?','Can we get some menus?','Hi, can we get some menus, please?', [
    ['Can we get a kids’ menu too?','Pode trazer um cardápio infantil também?'],
    ['Can we get some napkins?','Pode trazer uns guardanapos?']
  ]],
  ['v15','e_mesa','Vou querer o...','I’ll have the...','I’ll have the cheeseburger, please.', [
    ['I’ll have the chicken salad.','Vou querer a salada de frango.'],
    ['I’ll have the same, thanks.','Vou querer o mesmo, obrigado.']
  ]],
  ['v16','e_mesa','O que você recomenda?','What do you recommend?','It all looks good. What do you recommend?', [
    ['What do you recommend for dessert?','O que você recomenda de sobremesa?'],
    ['What do you recommend for kids?','O que você recomenda para criança?']
  ]],
  ['v17','e_mesa','Só água para mim','Just water for me','Just water for me, thanks.', [
    ['Just a Coke for me.','Só uma Coca para mim.'],
    ['Just coffee for her, please.','Só café para ela, por favor.']
  ]],
  ['v18','e_mesa','Já podemos fazer o pedido','We’re ready to order','Excuse me, we’re ready to order.', [
    ['I think we’re ready to order now.','Acho que já podemos pedir.'],
    ['We’re not ready yet, a few more minutes.','Ainda não decidimos, mais uns minutinhos.']
  ]],

  ['v19','e_conta','Pode trazer a conta?','Can I get the check?','Excuse me, can I get the check, please?', [
    ['Can we get the check when you have a second?','Pode trazer a conta quando der?'],
    ['Can I get the check for table six?','Pode trazer a conta da mesa seis?']
  ]],
  ['v20','e_conta','Dá para dividir?','Can we split it?','Can we split it down the middle?', [
    ['Can we split it three ways?','Dá para dividir em três?'],
    ['Can we split it between two cards?','Dá para dividir em dois cartões?']
  ]],
  ['v21','e_conta','A gorjeta já está incluída?','Is the tip included?','Sorry, is the tip included in the total?', [
    ['Is the tip included for big groups?','A gorjeta está incluída para grupo grande?'],
    ['Is tax included in the price?','O imposto está incluído no preço?']
  ]],
  ['v22','e_conta','Pode ficar com o troco','Keep the change','Here’s forty. Keep the change.', [
    ['Keep the change, have a good one.','Pode ficar com o troco, até mais.'],
    ['Here’s twenty, keep the change.','Aqui tem vinte, pode ficar com o troco.']
  ]],
  ['v23','e_conta','Pode me dar uma embalagem para viagem?','Can I get a to-go box?','Can I get a to-go box for the rest?', [
    ['Can I get two to-go boxes?','Pode me dar duas embalagens para viagem?'],
    ['Can I get a bag for the leftovers?','Pode me dar uma sacola para as sobras?']
  ]],
  ['v24','e_conta','Passa tudo em um cartão só','Put it all on one card','That’s fine, just put it all on one card.', [
    ['Put the drinks on this card.','Passa as bebidas neste cartão.'],
    ['Put it on my room, please.','Coloca na conta do meu quarto, por favor.']
  ]],

  ['v25','e_cafe','Para comer aqui ou para levar?','For here or to go?','Hi! For here or to go?', [
    ['To go, please.','Para levar, por favor.'],
    ['For here, thanks.','Para comer aqui, obrigado.']
  ]],
  ['v26','e_cafe','Vou querer um médio','I’ll get a medium','I’ll get a medium iced coffee.', [
    ['I’ll get a small hot chocolate.','Vou querer um chocolate quente pequeno.'],
    ['I’ll get a large latte with oat milk.','Vou querer um latte grande com leite de aveia.']
  ]],
  ['v27','e_cafe','O refil é de graça?','Are refills free?','Are refills free on the soda?', [
    ['Are refills free on coffee?','O refil de café é de graça?'],
    ['Is the water free?','A água é de graça?']
  ]],
  ['v28','e_cafe','Sem gelo, por favor','No ice, please','A Sprite, no ice, please.', [
    ['Light ice, please.','Pouco gelo, por favor.'],
    ['No whipped cream, please.','Sem chantili, por favor.']
  ]],
  ['v29','e_cafe','Nome para o pedido?','Name for the order?','Sure. And a name for the order?', [
    ['Name for the order? Felipe.','Nome para o pedido? Felipe.'],
    ['What name is the order under?','Em que nome está o pedido?']
  ]],
  ['v30','e_cafe','Dá para fazer o combo?','Can I make it a combo?','Can I make it a combo with fries?', [
    ['Can I make it a combo with a Coke?','Dá para fazer combo com Coca?'],
    ['Can I make it a large?','Dá para fazer grande?']
  ]],

  ['v31','e_transporte','Qual trem vai para...','Which train goes to...','Excuse me, which train goes to Times Square?', [
    ['Which train goes to the airport?','Qual trem vai para o aeroporto?'],
    ['Which bus goes to downtown?','Qual ônibus vai para o centro?']
  ]],
  ['v32','e_transporte','Pode me deixar...','You can drop me off...','You can drop me off at the corner, thanks.', [
    ['You can drop me off right here.','Pode me deixar bem aqui.'],
    ['You can drop us off at the main entrance.','Pode deixar a gente na entrada principal.']
  ]],
  ['v33','e_transporte','Uma passagem só de ida para...','A one-way ticket to...','Hi, a one-way ticket to Boston, please.', [
    ['Two one-way tickets to Philadelphia, please.','Duas passagens só de ida para Filadélfia, por favor.'],
    ['A round-trip ticket to New Haven.','Uma passagem de ida e volta para New Haven.']
  ]],
  ['v34','e_transporte','Qual é a próxima parada?','What’s the next stop?','Sorry, what’s the next stop?', [
    ['What’s the last stop on this line?','Qual é a última parada desta linha?'],
    ['What’s the closest stop to the museum?','Qual é a parada mais perto do museu?']
  ]],
  ['v35','e_transporte','Quanto tempo leva para...','How long does it take to...','How long does it take to get to the airport?', [
    ['How long does it take to walk there?','Quanto tempo leva para ir a pé?'],
    ['How long does it take by subway?','Quanto tempo leva de metrô?']
  ]],
  ['v36','e_transporte','Esse ônibus vai para...','Does this bus go to...','Excuse me, does this bus go to the zoo?', [
    ['Does this train go to Brooklyn?','Esse trem vai para o Brooklyn?'],
    ['Does this bus stop near the hotel?','Esse ônibus para perto do hotel?']
  ]],

  ['v37','e_papo','De onde você é?','Where are you from?','So, where are you from?', [
    ['Where are you from originally?','De onde você é, originalmente?'],
    ['Where in Texas are you from?','De que parte do Texas você é?']
  ]],
  ['v38','e_papo','Sou do Brasil','I’m from Brazil','I’m from Brazil, from São Paulo.', [
    ['We’re from Brazil, it’s our first trip here.','Somos do Brasil, é nossa primeira viagem para cá.'],
    ['I’m from Brazil, but I love the snow.','Sou do Brasil, mas adoro neve.']
  ]],
  ['v39','e_papo','É a minha primeira vez aqui','It’s my first time here','It’s my first time here, and I love it.', [
    ['It’s my first time in New York.','É a minha primeira vez em Nova York.'],
    ['It’s our second time in Florida.','É a nossa segunda vez na Flórida.']
  ]],
  ['v40','e_papo','E aí, tudo certo?','How’s it going?','Hey, how’s it going?', [
    ['How’s it going, man?','E aí, cara, tudo certo?'],
    ['How’s your day going?','Como está o seu dia?']
  ]],
  ['v41','e_papo','Que dia bonito, né?','Beautiful day, huh?','Wow, beautiful day, huh?', [
    ['Cold one today, huh?','Hoje está frio, né?'],
    ['Crazy weather, huh?','Que tempo maluco, né?']
  ]],
  ['v42','e_papo','Você trabalha com o quê?','What do you do?','So what do you do for work?', [
    ['What do you do here in Miami?','O que você faz aqui em Miami?'],
    ['What do you do for fun around here?','O que vocês fazem para se divertir por aqui?']
  ]],

  ['v43','e_quarto','O ar-condicionado não está funcionando','The AC isn’t working','Hi, the AC isn’t working in room 512.', [
    ['The TV isn’t working.','A TV não está funcionando.'],
    ['The shower isn’t working very well.','O chuveiro não está funcionando direito.']
  ]],
  ['v44','e_quarto','Nosso quarto não foi arrumado','Our room hasn’t been cleaned','Our room hasn’t been cleaned yet today.', [
    ['Our room hasn’t been cleaned since yesterday.','Nosso quarto não é arrumado desde ontem.'],
    ['The bathroom hasn’t been cleaned.','O banheiro não foi limpo.']
  ]],
  ['v45','e_quarto','Está muito barulhento no quarto ao lado','It’s really loud next door','Sorry to bother you, but it’s really loud next door.', [
    ['It’s really loud outside our window.','Está muito barulhento do lado de fora da janela.'],
    ['It’s really cold in our room.','Está muito frio no nosso quarto.']
  ]],
  ['v46','e_quarto','Meu cartão do quarto parou de funcionar','My key card stopped working','My key card stopped working, can you fix it?', [
    ['My son’s key card stopped working.','O cartão do meu filho parou de funcionar.'],
    ['The elevator stopped working.','O elevador parou de funcionar.']
  ]],
  ['v47','e_quarto','Dá para trocar de quarto?','Is it possible to switch rooms?','Is it possible to switch rooms tonight?', [
    ['Is it possible to switch to a quieter room?','Dá para trocar para um quarto mais silencioso?'],
    ['Is it possible to get a higher floor?','Dá para pegar um andar mais alto?']
  ]],
  ['v48','e_quarto','Pode mandar alguém subir?','Could you send someone up?','Could you send someone up to take a look?', [
    ['Could you send someone up with more towels?','Pode mandar alguém subir com mais toalhas?'],
    ['Could you send someone to fix the shower?','Pode mandar alguém arrumar o chuveiro?']
  ]],

  ['v49','e_restaurante2','Sou alérgico a...','I’m allergic to...','I’m allergic to peanuts. Is that okay?', [
    ['My son is allergic to shrimp.','Meu filho é alérgico a camarão.'],
    ['I’m allergic to dairy.','Sou alérgico a lactose.']
  ]],
  ['v50','e_restaurante2','O molho à parte, por favor','On the side, please','The dressing on the side, please.', [
    ['Sauce on the side, please.','O molho à parte, por favor.'],
    ['Can I get the cheese on the side?','Pode trazer o queijo à parte?']
  ]],
  ['v51','e_restaurante2','Ao ponto para mal passado, por favor','Medium-rare, please','I’ll have the steak, medium-rare, please.', [
    ['Medium, please.','Ao ponto, por favor.'],
    ['Well-done for my son, please.','Bem passado para o meu filho, por favor.']
  ]],
  ['v52','e_restaurante2','Pode vir sem cebola?','Can I get it without onions?','Can I get it without onions, please?', [
    ['Can I get it without cheese?','Pode vir sem queijo?'],
    ['Can I get the burger without pickles?','Pode vir o hambúrguer sem picles?']
  ]],
  ['v53','e_restaurante2','É apimentado?','Is it spicy?','Is it spicy? My son doesn’t like hot food.', [
    ['Is the chili spicy?','O chili é apimentado?'],
    ['Is it very sweet?','É muito doce?']
  ]],
  ['v54','e_restaurante2','Dá para trocar por uma salada?','Can I get a salad instead?','It comes with fries, but can I get a salad instead?', [
    ['Can I get sweet potato fries instead?','Dá para trocar por batata-doce frita?'],
    ['Can I get rice instead of beans?','Dá para trocar o feijão por arroz?']
  ]],

  ['v55','e_direcoes','Fica duas quadras para frente','It’s two blocks down','It’s two blocks down on Main Street.', [
    ['It’s three blocks down that way.','Fica três quadras naquela direção.'],
    ['It’s one block up, past the bank.','Fica uma quadra para cima, depois do banco.']
  ]],
  ['v56','e_direcoes','Vai ficar à sua esquerda','It’ll be on your left','Keep walking and it’ll be on your left.', [
    ['It’ll be on your right, next to the bank.','Vai ficar à sua direita, do lado do banco.'],
    ['The entrance will be on your left.','A entrada vai ficar à sua esquerda.']
  ]],
  ['v57','e_direcoes','Não tem como errar','You can’t miss it','It’s a big red building. You can’t miss it.', [
    ['It’s huge, you can’t miss it.','É enorme, não tem como errar.'],
    ['There’s a big sign, you can’t miss it.','Tem uma placa grande, não tem como errar.']
  ]],
  ['v58','e_direcoes','Fica bem do outro lado da rua','It’s right across the street','The pharmacy? It’s right across the street.', [
    ['It’s right across from the park.','Fica bem em frente ao parque.'],
    ['The station is right across the street.','A estação fica bem do outro lado da rua.']
  ]],
  ['v59','e_direcoes','Passa o...','Go past the...','Go past the park and turn right.', [
    ['Go past the gas station and turn left.','Passa o posto de gasolina e vira à esquerda.'],
    ['Go past the church, it’s right after.','Passa a igreja, fica logo depois.']
  ]],
  ['v60','e_direcoes','Dá uns dez minutos a pé','It’s about a ten-minute walk','The museum? It’s about a ten-minute walk from here.', [
    ['It’s about a five-minute walk from the hotel.','Dá uns cinco minutos a pé do hotel.'],
    ['It’s about a twenty-minute drive.','Dá uns vinte minutos de carro.']
  ]]
  ]
};

window.CS_DIALOGS = Object.assign(window.CS_DIALOGS || {}, {
  e_checkin: { titulo:'Chegando no hotel', usa:['v1','v2','v3','v4','v5'], falas:[
    ['outro','Hi, welcome! Are you checking in?','Oi, bem-vindo! Vai fazer o check-in?'],
    ['voce','Yes, I’m checking in. I have a reservation under Felipe Souza.','Sim, vim fazer o check-in. Tenho uma reserva no nome de Felipe Souza.'],
    ['outro','Got it, three nights. Can I see an ID and a card?','Achei, três noites. Posso ver um documento e um cartão?'],
    ['voce','Sure, here you go. Is breakfast included?','Claro, aqui está. O café da manhã está incluso?'],
    ['outro','Yes, from 6:30 to 10 in the lobby.','Sim, das 6h30 às 10h no lobby.'],
    ['voce','Great. Does the hotel have a pool? And what time is checkout?','Ótimo. O hotel tem piscina? E que horas é o check-out?'],
    ['outro','The pool is on the third floor, and checkout is at eleven.','A piscina fica no terceiro andar, e o check-out é às onze.']
  ]},
  e_hotel: { titulo:'Ligando para a recepção', usa:['v7','v8','v9','v10','v12'], falas:[
    ['outro','Front desk, this is Megan. How can I help?','Recepção, aqui é a Megan. Como posso ajudar?'],
    ['voce','Hi, this is room 512. Could I get some extra towels?','Oi, aqui é o quarto 512. Pode me arrumar mais toalhas?'],
    ['outro','Of course, I’ll send them right up.','Claro, já mando subir.'],
    ['voce','Thanks. And what’s the Wi-Fi password?','Obrigado. E qual é a senha do wi-fi?'],
    ['outro','It’s “sunshine” plus your room number.','É “sunshine” mais o número do quarto.'],
    ['voce','Perfect. Our flight is late tomorrow. Can I get a late checkout, or can you hold my bags?','Perfeito. Nosso voo é tarde amanhã. Dá para fazer o check-out mais tarde, ou vocês guardam minhas malas?'],
    ['outro','Checkout at one is fine, and we can hold your bags after that.','Check-out à uma está ok, e depois disso a gente guarda as malas.'],
    ['voce','Great. Oh, and I’d like a wake-up call at seven.','Ótimo. Ah, e queria que me ligassem para acordar às sete.']
  ]},
  e_mesa: { titulo:'Jantar num diner', usa:['v13','v15','v16','v17','v18'], falas:[
    ['outro','Hi guys! How many?','Oi, pessoal! Quantos?'],
    ['voce','Table for two, please.','Mesa para dois, por favor.'],
    ['outro','Right this way. Can I start you off with some drinks?','Por aqui. Querem começar com alguma bebida?'],
    ['voce','Just water for me, thanks. What do you recommend?','Só água para mim, obrigado. O que você recomenda?'],
    ['outro','The burgers are really popular, and the pancakes are great too.','Os hambúrgueres saem muito, e as panquecas também são ótimas.'],
    ['voce','Okay, we’re ready to order. I’ll have the cheeseburger.','Beleza, já podemos pedir. Vou querer o cheeseburger.'],
    ['outro','Great choice. I’ll put that right in.','Ótima escolha. Já vou fazer o pedido.']
  ]},
  e_conta: { titulo:'Pagando a conta', usa:['v19','v21','v23','v24'], falas:[
    ['voce','Excuse me, can I get the check, please?','Com licença, pode trazer a conta, por favor?'],
    ['outro','Sure! Is it all together, or do you want to split it?','Claro! É tudo junto ou vão dividir?'],
    ['voce','Put it all on one card. Is the tip included?','Passa tudo em um cartão só. A gorjeta já está incluída?'],
    ['outro','No, it’s not. You can add it on the screen.','Não, não está. Você pode colocar na maquininha.'],
    ['voce','Got it. Can I get a to-go box for the rest?','Entendi. Pode me dar uma embalagem para viagem para o resto?'],
    ['outro','Absolutely, I’ll bring one right over.','Claro, já trago.']
  ]},
  e_cafe: { titulo:'Pedido no balcão do café', usa:['v25','v26','v28','v29','v30'], falas:[
    ['outro','Hi! What can I get you?','Oi! O que vai ser?'],
    ['voce','I’ll get a medium iced coffee and a turkey sandwich.','Vou querer um café gelado médio e um sanduíche de peru.'],
    ['outro','Sure. For here or to go?','Claro. Para comer aqui ou para levar?'],
    ['voce','To go. Can I make it a combo with chips? And no ice, please.','Para levar. Dá para fazer o combo com batatinha? E sem gelo, por favor.'],
    ['outro','You got it. Name for the order?','Pode deixar. Nome para o pedido?'],
    ['voce','Felipe. F-E-L-I-P-E.','Felipe. F-E-L-I-P-E.']
  ]},
  e_transporte: { titulo:'Metrô e ônibus em Nova York', usa:['v31','v34','v35','v36'], falas:[
    ['voce','Excuse me, which train goes to Times Square?','Com licença, qual trem vai para a Times Square?'],
    ['outro','Take the 1 train uptown, right over there.','Pega o trem 1 sentido norte, ali.'],
    ['voce','Thanks. How long does it take to get there?','Obrigado. Quanto tempo leva para chegar lá?'],
    ['outro','About fifteen minutes. The bus is slower.','Uns quinze minutos. O ônibus é mais lento.'],
    ['voce','And later, does this bus go to Central Park?','E mais tarde, esse ônibus vai para o Central Park?'],
    ['outro','Yep, the M10 goes right along the park.','Vai, o M10 passa bem do lado do parque.'],
    ['voce','Great. On the train, sorry, what’s the next stop?','Ótimo. Já no trem: desculpa, qual é a próxima parada?'],
    ['outro','Next stop is 42nd Street. That’s yours!','Próxima parada é a rua 42. É a sua!']
  ]},
  e_papo: { titulo:'Conversa na fila do museu', usa:['v37','v38','v39','v40','v41','v42'], falas:[
    ['outro','Hey, how’s it going? Beautiful day, huh?','Oi, tudo certo? Que dia bonito, né?'],
    ['voce','Good, thanks! Yeah, it’s perfect.','Tudo, obrigado! É, está perfeito.'],
    ['outro','So, where are you from?','E aí, de onde você é?'],
    ['voce','I’m from Brazil. It’s my first time here.','Sou do Brasil. É a minha primeira vez aqui.'],
    ['outro','No way! Welcome! I’m Jake, I live in Brooklyn.','Que legal! Bem-vindo! Eu sou o Jake, moro no Brooklyn.'],
    ['voce','Nice to meet you, Jake. What do you do?','Prazer, Jake. Você trabalha com o quê?'],
    ['outro','I’m a teacher. And you, Felipe?','Sou professor. E você, Felipe?'],
    ['voce','I have a company that sells medical equipment.','Tenho uma empresa que vende equipamento médico.']
  ]},
  e_quarto: { titulo:'Reclamando na recepção', usa:['v43','v45','v46','v47','v48'], falas:[
    ['outro','Good evening, how can I help you?','Boa noite, como posso ajudar?'],
    ['voce','Hi, I’m in room 512. My key card stopped working.','Oi, estou no quarto 512. Meu cartão do quarto parou de funcionar.'],
    ['outro','Sorry about that. Let me make you a new one.','Desculpa por isso. Vou fazer um novo.'],
    ['voce','Thanks. Also, the AC isn’t working. Could you send someone up?','Obrigado. Além disso, o ar-condicionado não está funcionando. Pode mandar alguém subir?'],
    ['outro','Of course. Anything else?','Claro. Mais alguma coisa?'],
    ['voce','Yes, it’s really loud next door. Is it possible to switch rooms?','Sim, está muito barulhento no quarto ao lado. Dá para trocar de quarto?'],
    ['outro','Let me check. I have a quiet room on the ninth floor.','Deixa eu ver. Tenho um quarto silencioso no nono andar.']
  ]},
  e_restaurante2: { titulo:'Pedido do jeito certo', usa:['v49','v50','v51','v52','v53'], falas:[
    ['outro','Are you ready to order?','Estão prontos para pedir?'],
    ['voce','Yes. I’ll have the steak, medium-rare, please.','Sim. Vou querer o bife, ao ponto para mal passado, por favor.'],
    ['outro','Great. It comes with a house salad.','Ótimo. Vem com uma salada da casa.'],
    ['voce','Dressing on the side, please. And can I get it without onions?','Molho à parte, por favor. E pode vir sem cebola?'],
    ['outro','No problem. Anything for your son?','Sem problema. E para o seu filho?'],
    ['voce','The chicken wings. Is it spicy? And he’s allergic to peanuts. I’m allergic to shellfish, too.','As asinhas de frango. É apimentado? E ele é alérgico a amendoim. Eu sou alérgico a frutos do mar também.'],
    ['outro','They’re mild, and no peanuts. I’ll let the kitchen know.','São suaves e sem amendoim. Vou avisar a cozinha.']
  ]},
  e_direcoes: { titulo:'Perguntando o caminho', usa:['v55','v56','v57','v59','v60'], falas:[
    ['voce','Excuse me, how do I get to the Art Museum?','Com licença, como chego ao Museu de Arte?'],
    ['outro','Sure! It’s about a ten-minute walk.','Claro! Dá uns dez minutos a pé.'],
    ['voce','Okay. Which way?','Tá. Para que lado?'],
    ['outro','Go past the park, then it’s two blocks down.','Passa o parque, aí fica duas quadras para frente.'],
    ['voce','Past the park, two blocks down. Got it.','Passa o parque, duas quadras. Entendi.'],
    ['outro','Yep, it’ll be on your left. It’s huge, you can’t miss it.','Isso, vai ficar à sua esquerda. É enorme, não tem como errar.'],
    ['voce','Thank you so much!','Muito obrigado!']
  ]}
});
