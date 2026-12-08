/* Baralho "Filmes, Séries e Cultura 2" (Dayane). Programas, TV, animação, famosos, premiações,
   festivais, culinária, fotos e redes, turismo cultural e comparações.
   Cada chunk: [id, categoria, português, inglês, frase de exemplo, variações].
   O id NUNCA deve mudar nem ser reaproveitado: é nele que o progresso de cada pessoa fica gravado.
   Pode acrescentar, reordenar ou corrigir texto à vontade sem perder histórico. */
window.CS_DECKS = window.CS_DECKS || {};
CS_DECKS.cultura2 = {
  name: 'Filmes, Séries e Cultura 2',
  cats: [
  {key:'c2_programa', label:'Combinando um Programa', level:'A1', cando:'Combinar um programa: dia, horário e lugar'},
  {key:'c2_tv', label:'TV e Reality Shows', level:'A1', cando:'Falar do que está passando na TV e comentar um reality show'},
  {key:'c2_animacao', label:'Desenhos e Animações', level:'A1', cando:'Comentar desenhos e animações com a família'},
  {key:'c2_famosos', label:'Atores e Famosos', level:'A2', cando:'Falar dos seus atores favoritos e dos filmes em que eles aparecem'},
  {key:'c2_premios', label:'Oscar e Premiações', level:'A2', cando:'Comentar uma premiação: indicados, vencedores e tapete vermelho'},
  {key:'c2_festivais', label:'Festivais e Eventos', level:'A2', cando:'Pedir informação sobre um evento e combinar como ir'},
  {key:'c2_cozinha', label:'Culinária e Programas de Cozinha', level:'A2', cando:'Falar de programas de culinária e pedir uma receita'},
  {key:'c2_fotos', label:'Fotos e Redes Sociais', level:'A2', cando:'Pedir uma foto e comentar posts e stories'},
  {key:'c2_lugares', label:'Turismo Cultural', level:'B1', cando:'Planejar e comentar visitas a lugares históricos e de filmes'},
  {key:'c2_comparar', label:'Comparando e Discutindo', level:'B1', cando:'Comparar versões de uma história e discutir opiniões com educação'}
  ],
  chunks: [
  ['d61','c2_programa','O que você vai fazer no fim de semana?','What are you doing this weekend?','Hey, what are you doing this weekend? Any plans?', [
    ['What are you doing tonight?','O que você vai fazer hoje à noite?'],
    ['What are you doing on Sunday afternoon?','O que você vai fazer domingo à tarde?']
  ]],
  ['d62','c2_programa','Bora no cinema?','Let’s go to the movies','Let’s go to the movies on Friday night.', [
    ['Let’s go to the movies after lunch.','Bora no cinema depois do almoço.'],
    ['Let’s go to the movies with the kids.','Bora levar as crianças no cinema.']
  ]],
  ['d63','c2_programa','Estou livre no sábado','I’m free on Saturday','I’m free on Saturday, if you want to go.', [
    ['I’m free on Sunday afternoon.','Estou livre domingo à tarde.'],
    ['My sister is free on Saturday morning.','Minha irmã está livre no sábado de manhã.']
  ]],
  ['d64','c2_programa','Que horário fica bom pra você?','What time works for you?','What time works for you, six or seven?', [
    ['What time works for your husband?','Que horário fica bom pro seu marido?'],
    ['What day works for you?','Que dia fica bom pra você?']
  ]],
  ['d65','c2_programa','Te encontro lá','I’ll meet you there','I’ll meet you there at seven, okay?', [
    ['I’ll meet you there after work.','Te encontro lá depois do trabalho.'],
    ['We’ll meet you there in ten minutes.','A gente te encontra lá em dez minutos.']
  ]],
  ['d66','c2_programa','Pra mim está ótimo','Sounds good to me','Seven o’clock? Sounds good to me.', [
    ['Pizza after the movie? Sounds good to me.','Pizza depois do filme? Pra mim está ótimo.'],
    ['Sunday at noon sounds good to me.','Domingo ao meio-dia está ótimo pra mim.']
  ]],

  ['d67','c2_tv','O que está passando na TV?','What’s on TV?','Honey, what’s on TV tonight?', [
    ['What’s on TV this afternoon?','O que está passando na TV hoje à tarde?'],
    ['What’s on TV after the news?','O que passa na TV depois do jornal?']
  ]],
  ['d68','c2_tv','Eu vejo toda semana','I watch it every week','I watch it every week with my mom.', [
    ['We watch it every Sunday night.','A gente vê todo domingo à noite.'],
    ['My husband watches it every week.','Meu marido vê toda semana.']
  ]],
  ['d69','c2_tv','Quem você acha que vai ganhar?','Who do you think will win?','Who do you think will win this season?', [
    ['Who do you think will win the final?','Quem você acha que vai ganhar a final?'],
    ['Who do you think will go home tonight?','Quem você acha que vai sair hoje?']
  ]],
  ['d70','c2_tv','Muda de canal','Change the channel','Can you change the channel? This is boring.', [
    ['Please don’t change the channel yet.','Por favor, não muda de canal ainda.'],
    ['Can you change the channel to the game?','Pode mudar pro canal do jogo?']
  ]],
  ['d71','c2_tv','Ele foi eliminado','He got voted off','I can’t believe he got voted off last night.', [
    ['She got voted off this week.','Ela foi eliminada essa semana.'],
    ['My favorite got voted off again.','Meu favorito foi eliminado de novo.']
  ]],
  ['d72','c2_tv','Que horas passa?','What time is it on?','What time is it on tonight, nine?', [
    ['What time is the show on?','Que horas passa o programa?'],
    ['What channel is it on?','Passa em que canal?']
  ]],

  ['d73','c2_animacao','É pra todas as idades','It’s for all ages','Don’t worry, it’s for all ages.', [
    ['The show is for all ages.','O programa é pra todas as idades.'],
    ['This movie is for all ages too.','Esse filme também é pra todas as idades.']
  ]],
  ['d74','c2_animacao','Era o meu desenho favorito','It was my favorite cartoon','It was my favorite cartoon when I was a kid.', [
    ['It was my brother’s favorite cartoon.','Era o desenho favorito do meu irmão.'],
    ['It’s my daughter’s favorite cartoon now.','Agora é o desenho favorito da minha filha.']
  ]],
  ['d75','c2_animacao','As crianças adoraram','The kids loved it','We saw it on Sunday, and the kids loved it.', [
    ['My nephews loved it.','Meus sobrinhos adoraram.'],
    ['The kids loved the songs.','As crianças adoraram as músicas.']
  ]],
  ['d76','c2_animacao','Me fez rir','It made me laugh','It’s a kids’ movie, but it made me laugh a lot.', [
    ['The little dog made me laugh so much.','O cachorrinho me fez rir muito.'],
    ['The ending made me cry.','O final me fez chorar.']
  ]],
  ['d77','c2_animacao','A animação é linda','The animation is beautiful','The story is simple, but the animation is beautiful.', [
    ['The animation is beautiful in 3D.','A animação fica linda em 3D.'],
    ['The music is beautiful too.','A música também é linda.']
  ]],
  ['d78','c2_animacao','Quem faz a voz dela?','Who does her voice?','Who does her voice in the English version?', [
    ['Who does the dog’s voice?','Quem faz a voz do cachorro?'],
    ['Who does his voice in Portuguese?','Quem faz a voz dele em português?']
  ]],

  ['d79','c2_famosos','Ela é minha atriz favorita','She’s my favorite actress','She’s my favorite actress, I watch everything she does.', [
    ['He’s my favorite actor.','Ele é meu ator favorito.'],
    ['She’s my mom’s favorite actress.','Ela é a atriz favorita da minha mãe.']
  ]],
  ['d80','c2_famosos','Ele faz o personagem principal','He plays the main character','He plays the main character in the new series.', [
    ['She plays the main character’s mother.','Ela faz a mãe do personagem principal.'],
    ['He plays the villain in this one.','Ele faz o vilão nesse aqui.']
  ]],
  ['d81','c2_famosos','Já vi ele em alguma coisa','I’ve seen him in something','Wait, I’ve seen him in something before, but I can’t remember what.', [
    ['I’ve seen her in something on Netflix.','Já vi ela em alguma coisa na Netflix.'],
    ['I’ve seen them in something together.','Já vi os dois juntos em alguma coisa.']
  ]],
  ['d82','c2_famosos','Ela está num filme novo','She’s in a new movie','She’s in a new movie about a family in Italy.', [
    ['He’s in a new series this year.','Ele está numa série nova este ano.'],
    ['They’re in a new movie together.','Eles estão juntos num filme novo.']
  ]],
  ['d83','c2_famosos','Ele é muito talentoso','He’s so talented','He sings, he dances, he’s so talented.', [
    ['She’s so talented, and so young.','Ela é muito talentosa, e tão nova.'],
    ['The whole cast is so talented.','O elenco inteiro é muito talentoso.']
  ]],
  ['d84','c2_famosos','Como é o nome daquele ator?','What’s that actor’s name?','What’s that actor’s name? The tall one with the beard.', [
    ['What’s that actress’s name again?','Como é mesmo o nome daquela atriz?'],
    ['What’s that singer’s name?','Como é o nome daquele cantor?']
  ]],

  ['d85','c2_premios','Ganhou o Oscar de melhor filme','It won best picture','It won best picture last year, remember?', [
    ['It won best animated feature.','Ganhou o Oscar de melhor animação.'],
    ['She won best actress this year.','Ela ganhou o Oscar de melhor atriz este ano.']
  ]],
  ['d86','c2_premios','Ela mereceu ganhar','She deserved to win','She deserved to win, her performance was perfect.', [
    ['He deserved to win this time.','Ele mereceu ganhar dessa vez.'],
    ['The Brazilian movie deserved to win.','O filme brasileiro mereceu ganhar.']
  ]],
  ['d87','c2_premios','Quem foi indicado?','Who was nominated?','Who was nominated for best actor?', [
    ['Who was nominated for best song?','Quem foi indicado a melhor canção?'],
    ['Who else was nominated?','Quem mais foi indicado?']
  ]],
  ['d88','c2_premios','Eu vi o tapete vermelho','I watched the red carpet','I watched the red carpet before the show started.', [
    ['We watched the red carpet together.','A gente viu o tapete vermelho junto.'],
    ['I watched the red carpet on my phone.','Eu vi o tapete vermelho no celular.']
  ]],
  ['d89','c2_premios','Estou torcendo por ela','I’m rooting for her','I’m rooting for her, she’s amazing in that role.', [
    ['I’m rooting for the Brazilian movie.','Estou torcendo pelo filme brasileiro.'],
    ['We’re rooting for him this year.','A gente está torcendo por ele este ano.']
  ]],
  ['d90','c2_premios','Que vestido lindo!','What a beautiful dress!','Look at her! What a beautiful dress!', [
    ['What a beautiful speech!','Que discurso lindo!'],
    ['What a beautiful song!','Que música linda!']
  ]],

  ['d91','c2_festivais','É um evento gratuito','It’s a free event','Let’s go, it’s a free event downtown.', [
    ['It’s a free event for kids.','É um evento gratuito pra crianças.'],
    ['It’s a free event every Sunday.','É um evento gratuito todo domingo.']
  ]],
  ['d92','c2_festivais','É ao ar livre?','Is it outdoors?','Is it outdoors? Should I bring a jacket?', [
    ['Is the concert outdoors?','O show é ao ar livre?'],
    ['Is the movie night outdoors?','A sessão de cinema é ao ar livre?']
  ]],
  ['d93','c2_festivais','Vamos chegar cedo','Let’s get there early','Let’s get there early to find a good spot.', [
    ['Let’s get there early for parking.','Vamos chegar cedo pra conseguir estacionar.'],
    ['Let’s get there before noon.','Vamos chegar antes do meio-dia.']
  ]],
  ['d94','c2_festivais','Estava lotado','It was packed','We left at ten because it was packed.', [
    ['The park was packed on Saturday.','O parque estava lotado no sábado.'],
    ['The food area was packed.','A praça de alimentação estava lotada.']
  ]],
  ['d95','c2_festivais','Precisa comprar ingresso antes?','Do we need tickets in advance?','Do we need tickets in advance, or can we buy them there?', [
    ['Do we need to book in advance?','Precisa reservar antes?'],
    ['Do kids need tickets in advance?','Criança precisa de ingresso antes?']
  ]],
  ['d96','c2_festivais','Tem comida lá?','Is there food there?','Is there food there, or should we eat first?', [
    ['Is there parking there?','Tem estacionamento lá?'],
    ['Is there a restroom there?','Tem banheiro lá?']
  ]],

  ['d97','c2_cozinha','Adoro programa de culinária','I love cooking shows','I love cooking shows, especially the competitions.', [
    ['My dad loves cooking shows.','Meu pai adora programa de culinária.'],
    ['I love baking shows too.','Também adoro programa de confeitaria.']
  ]],
  ['d98','c2_cozinha','Qual é a receita?','What’s the recipe?','This cake is amazing! What’s the recipe?', [
    ['What’s the recipe for this sauce?','Qual é a receita desse molho?'],
    ['What’s your grandma’s recipe?','Qual é a receita da sua avó?']
  ]],
  ['d99','c2_cozinha','Parece uma delícia','It looks delicious','Wow, it looks delicious on the show.', [
    ['Your pie looks delicious.','Sua torta está com uma cara ótima.'],
    ['The pasta looks delicious.','O macarrão parece uma delícia.']
  ]],
  ['d100','c2_cozinha','Você me ensina?','Can you teach me?','Can you teach me how to make it?', [
    ['Can you teach me to make bread?','Você me ensina a fazer pão?'],
    ['Can you teach my son how to bake?','Você ensina meu filho a fazer bolo?']
  ]],
  ['d101','c2_cozinha','Vamos tentar fazer em casa','Let’s try making it at home','Let’s try making it at home this weekend.', [
    ['Let’s try making pizza at home.','Vamos tentar fazer pizza em casa.'],
    ['Let’s try making it for dinner.','Vamos tentar fazer pro jantar.']
  ]],
  ['d102','c2_cozinha','Queimou um pouquinho','It’s a little burned','Sorry, it’s a little burned on the bottom.', [
    ['The bread is a little burned.','O pão queimou um pouquinho.'],
    ['It’s a little salty, but it’s good.','Ficou um pouco salgado, mas está bom.']
  ]],

  ['d103','c2_fotos','Pode tirar uma foto da gente?','Can you take a picture of us?','Excuse me, can you take a picture of us, please?', [
    ['Can you take a picture of me here?','Pode tirar uma foto minha aqui?'],
    ['Can you take one more picture of us?','Pode tirar mais uma foto da gente?']
  ]],
  ['d104','c2_fotos','Eu postei','I posted it','I posted it on Instagram last night.', [
    ['I posted it on my story.','Eu postei no meu story.'],
    ['She posted it this morning.','Ela postou hoje de manhã.']
  ]],
  ['d105','c2_fotos','Eu sigo ela','I follow her','I follow her, she posts great recipes.', [
    ['I follow him on TikTok.','Eu sigo ele no TikTok.'],
    ['My daughter follows her too.','Minha filha também segue ela.']
  ]],
  ['d106','c2_fotos','Você viu meu story?','Did you see my story?','Did you see my story from the concert?', [
    ['Did you see her story today?','Você viu o story dela hoje?'],
    ['Did you see my last post?','Você viu meu último post?']
  ]],
  ['d107','c2_fotos','Me marca na foto','Tag me in the photo','Tag me in the photo when you post it.', [
    ['Tag me in the video too.','Me marca no vídeo também.'],
    ['Tag my sister in the photo.','Marca minha irmã na foto.']
  ]],
  ['d108','c2_fotos','Saí de olho fechado nessa','My eyes are closed in this one','Let’s take another one, my eyes are closed in this one.', [
    ['His eyes are closed in this one.','Ele saiu de olho fechado nessa.'],
    ['My eyes are closed in every picture!','Eu saio de olho fechado em toda foto!']
  ]],

  ['d109','c2_lugares','É imperdível','It’s a must-see','If you go to New York, it’s a must-see.', [
    ['The old town is a must-see.','O centro histórico é imperdível.'],
    ['This museum is a must-see for kids.','Esse museu é imperdível pra criança.']
  ]],
  ['d110','c2_lugares','Foi filmado aqui','It was filmed here','It was filmed here, on this exact street.', [
    ['The last scene was filmed here.','A última cena foi filmada aqui.'],
    ['Part of the series was filmed in Scotland.','Parte da série foi filmada na Escócia.']
  ]],
  ['d111','c2_lugares','A arquitetura é linda','The architecture is beautiful','The architecture is beautiful, look at those windows.', [
    ['The architecture in Lisbon is beautiful.','A arquitetura de Lisboa é linda.'],
    ['The old church’s architecture is beautiful.','A arquitetura da igreja antiga é linda.']
  ]],
  ['d112','c2_lugares','Eu adoraria visitar','I’d love to visit','I’d love to visit Paris one day.', [
    ['I’d love to visit the castle from the movie.','Eu adoraria visitar o castelo do filme.'],
    ['My mom would love to visit Rome.','Minha mãe adoraria visitar Roma.']
  ]],
  ['d113','c2_lugares','Vale a pena fazer a visita guiada?','Is the guided tour worth it?','Is the guided tour worth it, or should we go on our own?', [
    ['Is the boat tour worth it?','Vale a pena o passeio de barco?'],
    ['Is the night tour worth it?','Vale a pena a visita noturna?']
  ]],
  ['d114','c2_lugares','Tem muita história por trás','There’s a lot of history behind it','It looks simple, but there’s a lot of history behind it.', [
    ['There’s a lot of history behind this bridge.','Tem muita história por trás dessa ponte.'],
    ['There’s a funny story behind that statue.','Tem uma história engraçada por trás daquela estátua.']
  ]],

  ['d115','c2_comparar','O original era melhor','The original was better','Honestly, the original was better than the remake.', [
    ['The first season was better.','A primeira temporada era melhor.'],
    ['The old version was better, I think.','A versão antiga era melhor, eu acho.']
  ]],
  ['d116','c2_comparar','O remake é bem bom','The remake is pretty good','I was worried, but the remake is pretty good.', [
    ['The new version is pretty good.','A versão nova é bem boa.'],
    ['The sequel is pretty good too.','A continuação também é bem boa.']
  ]],
  ['d117','c2_comparar','É diferente do livro','It’s different from the book','It’s different from the book, but I still liked it.', [
    ['The ending is different from the book.','O final é diferente do livro.'],
    ['The movie is different from the comic.','O filme é diferente do quadrinho.']
  ]],
  ['d118','c2_comparar','Entendo seu ponto','I see your point','I see your point, but I still prefer the first one.', [
    ['I see your point about the ending.','Entendo seu ponto sobre o final.'],
    ['I see her point, but I disagree.','Entendo o ponto dela, mas discordo.']
  ]],
  ['d119','c2_comparar','Vou dar uma chance','I’ll give it a chance','Okay, I’ll give it a chance this weekend.', [
    ['I’ll give the new season a chance.','Vou dar uma chance pra temporada nova.'],
    ['Give it a chance, you might like it.','Dá uma chance, você pode gostar.']
  ]],
  ['d120','c2_comparar','Depende do que você gosta','It depends on what you like','Which one is better? It depends on what you like.', [
    ['It depends on what the kids like.','Depende do que as crianças gostam.'],
    ['It depends on what you’re in the mood for.','Depende do que você está a fim de ver.']
  ]]
  ]
};

window.CS_DIALOGS = Object.assign(window.CS_DIALOGS || {}, {
  c2_programa: { titulo:'Bora no cinema?', usa:['d61','d62','d63','d64','d65','d66'], falas:[
    ['outro','Hey, what are you doing this weekend?','Oi, o que você vai fazer no fim de semana?'],
    ['voce','Nothing yet. Let’s go to the movies!','Nada ainda. Bora no cinema!'],
    ['outro','Great idea. When are you free?','Ótima ideia. Quando você está livre?'],
    ['voce','I’m free on Saturday. What time works for you?','Estou livre no sábado. Que horário fica bom pra você?'],
    ['outro','How about seven? There’s a show at the mall.','Que tal às sete? Tem uma sessão no shopping.'],
    ['voce','Sounds good to me. I’ll meet you there.','Pra mim está ótimo. Te encontro lá.']
  ]},
  c2_tv: { titulo:'Noite de reality', usa:['d67','d68','d69','d70','d71'], falas:[
    ['outro','What’s on TV tonight?','O que está passando na TV hoje?'],
    ['voce','My cooking reality show. I watch it every week.','Meu reality de culinária. Eu vejo toda semana.'],
    ['outro','Oh, I saw the last one. He got voted off, right?','Ah, eu vi o último. Ele foi eliminado, né?'],
    ['voce','Yes, I can’t believe he got voted off! He was so good.','Sim, não acredito que ele foi eliminado! Ele era muito bom.'],
    ['outro','So, who do you think will win?','E aí, quem você acha que vai ganhar?'],
    ['voce','The girl from Texas. Now please don’t change the channel!','A menina do Texas. Agora, por favor, não muda de canal!']
  ]},
  c2_animacao: { titulo:'Sessão em família', usa:['d73','d74','d75','d76','d78'], falas:[
    ['outro','Is the new animated movie okay for my kids?','O filme de animação novo serve pros meus filhos?'],
    ['voce','Yes, it’s for all ages. We saw it on Sunday, and the kids loved it.','Sim, é pra todas as idades. A gente viu no domingo e as crianças adoraram.'],
    ['outro','Is it funny for adults too?','É engraçado pra adulto também?'],
    ['voce','Totally. It made me laugh a lot. And it was my favorite cartoon when I was a kid.','Muito. Me fez rir bastante. E era o meu desenho favorito quando eu era criança.'],
    ['outro','Really? Who does the main voice?','Sério? Quem faz a voz principal?'],
    ['voce','I don’t know! Who does her voice? Let’s check after the movie.','Não sei! Quem faz a voz dela? Vamos ver depois do filme.']
  ]},
  c2_famosos: { titulo:'Quem é esse ator?', usa:['d79','d80','d81','d82','d84'], falas:[
    ['voce','Wait, what’s that actor’s name? I’ve seen him in something.','Espera, como é o nome daquele ator? Já vi ele em alguma coisa.'],
    ['outro','That’s Daniel Reed. He plays the main character in the new spy series.','É o Daniel Reed. Ele faz o personagem principal na série nova de espião.'],
    ['voce','Oh, right! And the woman next to him?','Ah, é! E a mulher do lado dele?'],
    ['outro','That’s Clara Lane. She’s in a new movie too.','É a Clara Lane. Ela está num filme novo também.'],
    ['voce','I love her! She’s my favorite actress.','Eu amo ela! Ela é minha atriz favorita.'],
    ['outro','Mine too. She’s so talented.','A minha também. Ela é muito talentosa.']
  ]},
  c2_premios: { titulo:'Noite do Oscar', usa:['d85','d86','d87','d88','d90'], falas:[
    ['outro','Did you watch the awards last night?','Você viu a premiação ontem à noite?'],
    ['voce','Of course! I watched the red carpet too.','Claro! Eu vi o tapete vermelho também.'],
    ['outro','Did you see the Brazilian actress in the blue dress?','Você viu a atriz brasileira de vestido azul?'],
    ['voce','Yes! What a beautiful dress! And she won best actress.','Vi! Que vestido lindo! E ela ganhou o Oscar de melhor atriz.'],
    ['outro','Wow! Who was nominated with her?','Nossa! Quem foi indicada junto com ela?'],
    ['voce','Four great actresses, but she deserved to win.','Quatro atrizes ótimas, mas ela mereceu ganhar.'],
    ['outro','And I heard her movie won best picture too.','E ouvi dizer que o filme dela ganhou o Oscar de melhor filme também.'],
    ['voce','It did! It won best picture. What a night!','Ganhou! Ganhou o Oscar de melhor filme. Que noite!']
  ]},
  c2_festivais: { titulo:'Festival no parque', usa:['d91','d92','d93','d94','d96'], falas:[
    ['outro','There’s a music festival in the park on Saturday.','Vai ter um festival de música no parque no sábado.'],
    ['voce','Nice! How much is it?','Que legal! Quanto custa?'],
    ['outro','Nothing. It’s a free event.','Nada. É um evento gratuito.'],
    ['voce','Is it outdoors? Is there food there?','É ao ar livre? Tem comida lá?'],
    ['outro','Yes, and lots of food trucks. But last year it was packed.','Sim, e vários food trucks. Mas ano passado estava lotado.'],
    ['voce','Then let’s get there early.','Então vamos chegar cedo.']
  ]},
  c2_cozinha: { titulo:'O bolo da Mia', usa:['d97','d98','d99','d100','d101'], falas:[
    ['outro','I made the chocolate cake from that baking show.','Eu fiz aquele bolo de chocolate do programa de confeitaria.'],
    ['voce','I love cooking shows! It looks delicious.','Adoro programa de culinária! Parece uma delícia.'],
    ['outro','Thanks! It was easy, actually.','Obrigada! Na verdade foi fácil.'],
    ['voce','What’s the recipe? Can you teach me?','Qual é a receita? Você me ensina?'],
    ['outro','Sure! Come over on Sunday.','Claro! Vem aqui em casa no domingo.'],
    ['voce','Perfect. And then let’s try making it at home with my kids.','Perfeito. E depois vamos tentar fazer em casa com meus filhos.']
  ]},
  c2_fotos: { titulo:'Foto na praia', usa:['d103','d104','d106','d107','d108'], falas:[
    ['voce','Excuse me, can you take a picture of us?','Com licença, pode tirar uma foto da gente?'],
    ['outro','Sure! Okay, one, two, three!','Claro! Tá, um, dois, três!'],
    ['voce','Thank you! Oh no, my eyes are closed in this one.','Obrigada! Ah não, saí de olho fechado nessa.'],
    ['outro','No problem, I’ll take another one. There you go!','Sem problema, eu tiro outra. Pronto!'],
    ['voce','Perfect. I posted it already. Did you see my story?','Perfeito. Já postei. Você viu meu story?'],
    ['outro','I just saw it. It’s beautiful!','Acabei de ver. Ficou lindo!'],
    ['voce','Thanks! Tag me in the photo when you post yours.','Obrigada! Me marca na foto quando você postar a sua.']
  ]},
  c2_lugares: { titulo:'Cidade de cinema', usa:['d109','d110','d111','d112','d113'], falas:[
    ['outro','Welcome to the old town. Fun fact: a famous movie was filmed on this street.','Bem-vindos ao centro histórico. Curiosidade: um filme famoso foi gravado nesta rua.'],
    ['voce','Really? It was filmed here? That’s amazing.','Sério? Foi filmado aqui? Que incrível.'],
    ['outro','Yes. And the castle on the hill? It’s a must-see.','Sim. E o castelo no morro? É imperdível.'],
    ['voce','I’d love to visit it. Is the guided tour worth it?','Eu adoraria visitar. Vale a pena fazer a visita guiada?'],
    ['outro','Definitely. You learn a lot, and the views are great.','Com certeza. Você aprende muito, e a vista é ótima.'],
    ['voce','Great. The architecture is beautiful everywhere here.','Ótimo. A arquitetura é linda em todo canto aqui.']
  ]},
  c2_comparar: { titulo:'Original ou remake?', usa:['d115','d116','d117','d118','d119'], falas:[
    ['outro','Did you see the new remake? Honestly, the original was better.','Você viu o remake novo? Sinceramente, o original era melhor.'],
    ['voce','Really? I think the remake is pretty good.','Sério? Eu acho o remake bem bom.'],
    ['outro','Maybe, but it’s different from the book.','Pode ser, mas é diferente do livro.'],
    ['voce','I see your point, but the old one was different from the book too.','Entendo seu ponto, mas o antigo também era diferente do livro.'],
    ['outro','Ha, that’s true. Okay, I’ll give it a chance.','Rá, é verdade. Tá bom, vou dar uma chance.'],
    ['voce','Good! Then tell me what you think.','Boa! Depois me conta o que achou.']
  ]}
});
