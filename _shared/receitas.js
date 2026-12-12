// ===== Receitas e ingredientes (comum às ferramentas) =====
// Ingrediente: n nome na lista de compras · c seção (car, hor, lat, con, mer) · b unidade da receita (g, ml, un)
//   e tamanho da embalagem na unidade b, u nome da embalagem · p:1 vendido a peso (kg)
//   d nome na receita (g/ml) · dn [singular, plural] para itens contados · r mostra na receita em embalagens (lata, caixa)
const ING_CATS=[['i_car','Carnes e frios'],['i_hor','Hortifrúti'],['i_lat','Laticínios e ovos'],['i_con','Confeitaria'],['i_mer','Mercearia']];
const INGR={
  leite_cond:{n:'Leite condensado 395 g',c:'con',b:'g',e:395,u:'lata',r:'lata',d:'leite condensado'},
  creme_leite:{n:'Creme de leite 200 g',c:'lat',b:'g',e:200,u:'caixa',r:'caixa',d:'creme de leite'},
  manteiga:{n:'Manteiga 200 g',c:'lat',b:'g',e:200,u:'pote',d:'manteiga'},
  leite:{n:'Leite integral 1 L',c:'lat',b:'ml',e:1000,u:'caixa',d:'leite'},
  ovos:{n:'Ovos',c:'lat',b:'un',e:12,u:'dúzia',dn:['ovo','ovos']},
  requeijao:{n:'Requeijão cremoso 200 g',c:'lat',b:'g',e:200,u:'copo',r:'copo',d:'requeijão cremoso'},
  choc_po:{n:'Chocolate em pó 50% 200 g',c:'con',b:'g',e:200,u:'pct',d:'chocolate em pó 50%'},
  granulado:{n:'Chocolate granulado 500 g',c:'con',b:'g',e:500,u:'pct',d:'chocolate granulado'},
  coco:{n:'Coco ralado 100 g',c:'con',b:'g',e:100,u:'pct',d:'coco ralado'},
  amendoim:{n:'Amendoim torrado e moído 500 g',c:'con',b:'g',e:500,u:'pct',d:'amendoim torrado e moído'},
  gelatina:{n:'Gelatina sabor morango',c:'con',b:'un',e:1,u:'caixinha',dn:['caixinha de gelatina de morango','caixinhas de gelatina de morango']},
  fermento:{n:'Fermento químico em pó 100 g',c:'con',b:'g',e:100,u:'lata',d:'fermento químico em pó'},
  acucar:{n:'Açúcar refinado 1 kg',c:'mer',b:'g',e:1000,u:'pct',d:'açúcar'},
  acucar_crist:{n:'Açúcar cristal 1 kg',c:'mer',b:'g',e:1000,u:'pct',d:'açúcar cristal'},
  farinha:{n:'Farinha de trigo 1 kg',c:'mer',b:'g',e:1000,u:'pct',d:'farinha de trigo'},
  amido:{n:'Amido de milho 500 g',c:'mer',b:'g',e:500,u:'caixa',d:'amido de milho'},
  farinha_rosca:{n:'Farinha de rosca 500 g',c:'mer',b:'g',e:500,u:'pct',d:'farinha de rosca'},
  farinha_mand:{n:'Farinha de mandioca 500 g',c:'mer',b:'g',e:500,u:'pct',d:'farinha de mandioca'},
  oleo:{n:'Óleo de soja 900 ml',c:'mer',b:'ml',e:900,u:'garrafa',d:'óleo'},
  azeite:{n:'Azeite de oliva 500 ml',c:'mer',b:'ml',e:500,u:'garrafa',d:'azeite de oliva'},
  vinagre:{n:'Vinagre 750 ml',c:'mer',b:'ml',e:750,u:'garrafa',d:'vinagre'},
  sal:{n:'Sal 1 kg',c:'mer',b:'g',e:1000,u:'pct',d:'sal'},
  caldo:{n:'Caldo de galinha em tablete (6 un.)',c:'mer',b:'un',e:6,u:'caixa',dn:['tablete de caldo de galinha','tabletes de caldo de galinha']},
  arroz:{n:'Arroz 1 kg',c:'mer',b:'g',e:1000,u:'pct',d:'arroz'},
  lentilha:{n:'Lentilha 500 g',c:'mer',b:'g',e:500,u:'pct',d:'lentilha'},
  uva_passa:{n:'Uva-passa 200 g',c:'mer',b:'g',e:200,u:'pct',d:'uva-passa'},
  castanhas:{n:'Mix de castanhas 200 g',c:'mer',b:'g',e:200,u:'pct',d:'castanhas picadas'},
  ervilha:{n:'Ervilha em lata',c:'mer',b:'un',e:1,u:'lata',dn:['lata de ervilha','latas de ervilha']},
  milho:{n:'Milho verde em lata',c:'mer',b:'un',e:1,u:'lata',dn:['lata de milho verde','latas de milho verde']},
  maionese:{n:'Maionese 500 g',c:'mer',b:'g',e:500,u:'pote',d:'maionese'},
  batata_palha:{n:'Batata palha 140 g',c:'mer',b:'g',e:140,u:'pct',d:'batata palha'},
  azeitona:{n:'Azeitonas verdes 200 g',c:'mer',b:'g',e:200,u:'vidro',d:'azeitonas verdes'},
  louro:{n:'Folhas de louro (pacotinho)',c:'mer',b:'un',e:10,u:'pct',dn:['folha de louro','folhas de louro']},
  biscoito:{n:'Biscoito champanhe 150 g',c:'mer',b:'g',e:150,u:'pct',d:'biscoito champanhe'},
  pao:{n:'Pão francês',c:'mer',b:'un',e:1,u:'un.',dn:['pão francês amanhecido','pães franceses amanhecidos']},
  canela:{n:'Canela em pó 30 g',c:'mer',b:'g',e:30,u:'pct',d:'canela em pó'},
  cravo:{n:'Cravo-da-índia 10 g',c:'mer',b:'g',e:10,u:'pct',d:'cravo-da-índia'},
  abacaxi:{n:'Abacaxi em calda 400 g',c:'mer',b:'un',e:1,u:'lata',dn:['lata de abacaxi em calda','latas de abacaxi em calda']},
  mel:{n:'Mel 280 g',c:'mer',b:'g',e:280,u:'pote',d:'mel'},
  mostarda:{n:'Mostarda 200 g',c:'mer',b:'g',e:200,u:'frasco',d:'mostarda'},
  vinho_branco:{n:'Vinho branco seco 750 ml',c:'mer',b:'ml',e:750,u:'garrafa',d:'vinho branco seco'},
  maracuja:{n:'Suco concentrado de maracujá 500 ml',c:'mer',b:'ml',e:500,u:'garrafa',d:'suco concentrado de maracujá'},
  frango:{n:'Peito de frango',c:'car',b:'g',p:1,d:'peito de frango'},
  mussarela:{n:'Queijo muçarela',c:'car',b:'g',p:1,d:'queijo muçarela ralado'},
  presunto:{n:'Presunto',c:'car',b:'g',p:1,d:'presunto picado'},
  bacon:{n:'Bacon em cubos 250 g',c:'car',b:'g',e:250,u:'pct',d:'bacon em cubos'},
  linguica:{n:'Linguiça calabresa',c:'car',b:'g',p:1,d:'linguiça calabresa'},
  peru:{n:'Peru inteiro',c:'car',b:'g',p:1,d:'peru inteiro'},
  chester:{n:'Chester',c:'car',b:'g',p:1,d:'chester'},
  tender:{n:'Tender',c:'car',b:'g',p:1,d:'tender'},
  lombo:{n:'Lombo suíno',c:'car',b:'g',p:1,d:'lombo suíno'},
  bacalhau:{n:'Bacalhau salgado',c:'car',b:'g',p:1,d:'bacalhau salgado'},
  cebola:{n:'Cebola',c:'hor',b:'un',e:1,u:'un.',dn:['cebola','cebolas']},
  alho:{n:'Alho',c:'hor',b:'un',e:1,u:'cabeça',dn:['cabeça de alho','cabeças de alho']},
  tomate:{n:'Tomate',c:'hor',b:'g',p:1,d:'tomate'},
  batata:{n:'Batata',c:'hor',b:'g',p:1,d:'batata'},
  pimentao:{n:'Pimentão',c:'hor',b:'un',e:1,u:'un.',dn:['pimentão','pimentões']},
  cenoura:{n:'Cenoura',c:'hor',b:'un',e:1,u:'un.',dn:['cenoura','cenouras']},
  laranja:{n:'Laranja',c:'hor',b:'un',e:1,u:'un.',dn:['laranja','laranjas']},
  cheiro:{n:'Cheiro-verde',c:'hor',b:'un',e:1,u:'maço',dn:['maço de cheiro-verde','maços de cheiro-verde']}
};
// Receita: n nome · rende quantidade · ru unidade do rendimento · t tempo · i ingredientes por receita · p modo de preparo
const RECEITAS={
  brigadeiro:{n:'Brigadeiro',rende:30,ru:'unidades',t:'40 min + esfriar',i:{leite_cond:395,choc_po:40,manteiga:15,granulado:150},p:[
    'Em uma panela, junte o leite condensado, o chocolate em pó e a manteiga.',
    'Cozinhe em fogo baixo, mexendo sem parar, até a massa desgrudar do fundo da panela (cerca de 10 minutos).',
    'Passe para um prato untado com manteiga e deixe esfriar por completo.',
    'Com as mãos untadas, enrole bolinhas de uns 15 g, passe no granulado e coloque nas forminhas.']},
  beijinho:{n:'Beijinho',rende:30,ru:'unidades',t:'40 min + esfriar',i:{leite_cond:395,coco:100,manteiga:15},p:[
    'Em uma panela, junte o leite condensado, a manteiga e metade do coco ralado.',
    'Cozinhe em fogo baixo, mexendo sem parar, até desgrudar do fundo da panela (cerca de 10 minutos).',
    'Passe para um prato untado e deixe esfriar por completo.',
    'Enrole bolinhas, passe no restante do coco e coloque nas forminhas. Se quiser, finalize com um cravo-da-índia.']},
  cajuzinho:{n:'Cajuzinho',rende:30,ru:'unidades',t:'40 min + esfriar',i:{leite_cond:395,amendoim:200,choc_po:15,manteiga:15,acucar_crist:60},p:[
    'Em uma panela, junte o leite condensado, o amendoim, o chocolate em pó e a manteiga.',
    'Cozinhe em fogo baixo, mexendo sempre, até desgrudar do fundo da panela.',
    'Deixe esfriar em um prato untado.',
    'Modele no formato de caju, passe no açúcar cristal e coloque nas forminhas.']},
  bicho_pe:{n:'Bicho-de-pé',rende:30,ru:'unidades',t:'40 min + esfriar',i:{leite_cond:395,gelatina:1,manteiga:15,acucar_crist:60},p:[
    'Em uma panela, misture o leite condensado, o pó da gelatina e a manteiga.',
    'Cozinhe em fogo baixo, mexendo sem parar, até desgrudar do fundo da panela.',
    'Deixe esfriar em um prato untado.',
    'Enrole bolinhas, passe no açúcar cristal e coloque nas forminhas.']},
  bolo_choc:{n:'Bolo de chocolate com brigadeiro',rende:20,ru:'fatias',t:'1h20',i:{farinha:360,acucar:320,choc_po:130,ovos:4,leite:240,oleo:240,fermento:15,leite_cond:395,creme_leite:200,manteiga:15},p:[
    'Preaqueça o forno a 180 °C e unte uma forma retangular média com manteiga e chocolate em pó.',
    'Bata no liquidificador os ovos, o óleo, o leite, o açúcar e 100 g do chocolate em pó.',
    'Passe para uma tigela, junte a farinha aos poucos e, por último, o fermento, misturando com delicadeza.',
    'Asse por cerca de 40 minutos, até o palito sair limpo.',
    'Para a cobertura, cozinhe o leite condensado, o restante do chocolate em pó e a manteiga em fogo baixo até engrossar; desligue e misture o creme de leite.',
    'Espalhe a cobertura sobre o bolo ainda morno.']},
  bolo_beijinho:{n:'Bolo branco com recheio de beijinho',rende:20,ru:'fatias',t:'1h30',i:{farinha:360,acucar:300,ovos:4,leite:240,manteiga:100,fermento:15,leite_cond:395,coco:100,creme_leite:200},p:[
    'Preaqueça o forno a 180 °C e unte e enfarinhe uma forma redonda de 24 cm.',
    'Bata a manteiga com o açúcar até ficar cremoso e junte os ovos, um a um.',
    'Alterne a farinha e o leite, misturando bem, e por último o fermento.',
    'Asse por cerca de 40 minutos e deixe esfriar.',
    'Para o recheio, cozinhe o leite condensado com o coco em fogo baixo até engrossar; desligue e misture o creme de leite.',
    'Corte o bolo ao meio, recheie, feche e cubra com o restante do creme.']},
  coxinha:{n:'Coxinha de frango',rende:40,ru:'unidades',t:'2h',i:{frango:500,caldo:1,cebola:1,alho:0.3,manteiga:30,farinha:500,requeijao:200,ovos:2,farinha_rosca:200,oleo:300},p:[
    'Cozinhe o frango em 1 litro de água com o caldo de galinha por 25 minutos. Reserve o caldo e desfie o frango.',
    'Refogue a cebola e o alho em um pouco de manteiga, junte o frango e o requeijão e reserve o recheio.',
    'Ferva 500 ml do caldo do cozimento com o restante da manteiga, junte a farinha de uma vez e mexa até a massa desgrudar da panela.',
    'Sove a massa ainda morna até ficar lisa, abra pequenas porções, recheie e modele as coxinhas.',
    'Passe nos ovos batidos e na farinha de rosca e frite em óleo quente até dourar.']},
  bolinha_queijo:{n:'Bolinha de queijo',rende:40,ru:'unidades',t:'1h30',i:{mussarela:300,leite:500,farinha:250,manteiga:20,ovos:2,farinha_rosca:150,oleo:250},p:[
    'Ferva o leite com a manteiga e uma pitada de sal.',
    'Junte a farinha de uma vez e mexa até a massa desgrudar da panela; deixe amornar.',
    'Sove a massa até ficar lisa, faça bolinhas e recheie cada uma com um cubinho de queijo.',
    'Passe nos ovos batidos e na farinha de rosca e frite em óleo quente até dourar.']},
  risole:{n:'Risole de presunto e queijo',rende:40,ru:'unidades',t:'1h30',i:{presunto:200,mussarela:200,leite:500,farinha:250,manteiga:20,ovos:2,farinha_rosca:150,oleo:250},p:[
    'Ferva o leite com a manteiga e uma pitada de sal.',
    'Junte a farinha de uma vez e mexa até desgrudar da panela; deixe amornar e sove até ficar lisa.',
    'Abra a massa fina, corte discos, recheie com presunto e queijo e feche em meia-lua apertando as bordas.',
    'Passe nos ovos batidos e na farinha de rosca e frite em óleo quente até dourar.']},
  vinagrete:{n:'Vinagrete',rende:10,ru:'porções',t:'15 min',i:{tomate:500,cebola:1,pimentao:1,cheiro:1,vinagre:60,azeite:60,sal:5},p:[
    'Pique o tomate (sem sementes), a cebola e o pimentão em cubinhos.',
    'Junte o cheiro-verde picado.',
    'Tempere com o vinagre, o azeite e sal a gosto e leve à geladeira até a hora de servir.']},
  farofa_bacon:{n:'Farofa de bacon',rende:10,ru:'porções',t:'20 min',i:{farinha_mand:500,bacon:250,manteiga:50,cebola:1,ovos:2},p:[
    'Frite o bacon em uma frigideira grande até ficar crocante.',
    'Junte a manteiga e a cebola picada e refogue até dourar.',
    'Acrescente os ovos e mexa até ficarem cozidos.',
    'Junte a farinha de mandioca aos poucos, mexendo até tostar levemente. Acerte o sal.']},
  peru:{n:'Peru assado',rende:10,ru:'porções',t:'3h + marinada',i:{peru:4500,manteiga:100,vinho_branco:375,laranja:3,alho:1,sal:15},p:[
    'Descongele o peru na geladeira com antecedência (de 1 a 2 dias).',
    'Bata o vinho, o suco das laranjas, o alho e o sal e deixe o peru marinando de um dia para o outro na geladeira.',
    'Passe manteiga por toda a ave, cubra com papel alumínio e asse a 200 °C por cerca de 2 horas, regando com a marinada.',
    'Retire o papel e asse por mais 30 a 40 minutos para dourar.']},
  chester:{n:'Chester assado',rende:8,ru:'porções',t:'2h30 + marinada',i:{chester:3500,manteiga:80,vinho_branco:200,laranja:2,alho:1,mostarda:40},p:[
    'Descongele o chester na geladeira.',
    'Misture o vinho, o suco das laranjas, o alho amassado e a mostarda e deixe marinando por pelo menos 4 horas.',
    'Passe manteiga, cubra com papel alumínio e asse a 200 °C por cerca de 1h30, regando com a marinada.',
    'Retire o papel e deixe dourar por mais 30 minutos.']},
  tender:{n:'Tender com abacaxi',rende:10,ru:'porções',t:'1h20',i:{tender:2000,cravo:10,abacaxi:1,mel:120,mostarda:40},p:[
    'Faça cortes em losango na superfície do tender e espete um cravo em cada cruzamento.',
    'Misture o mel, a mostarda e a calda do abacaxi e pincele sobre o tender.',
    'Cubra com papel alumínio e asse a 180 °C por 40 minutos.',
    'Retire o papel, decore com as rodelas de abacaxi, pincele de novo e asse por mais 20 minutos.']},
  lombo:{n:'Lombo assado com laranja',rende:8,ru:'porções',t:'2h + marinada',i:{lombo:2000,laranja:3,alho:1,vinho_branco:200,mostarda:40,sal:10},p:[
    'Tempere o lombo com o suco das laranjas, o vinho, o alho amassado, a mostarda e o sal.',
    'Deixe marinando por pelo menos 4 horas, de preferência de um dia para o outro.',
    'Cubra com papel alumínio e asse a 200 °C por 1 hora.',
    'Retire o papel e asse por mais 30 minutos, regando com o molho, até dourar.']},
  bacalhoada:{n:'Bacalhoada',rende:8,ru:'porções',t:'1h30 + dessalgar',i:{bacalhau:1000,batata:1200,cebola:3,pimentao:1,azeite:300,azeitona:100,ovos:4,alho:1},p:[
    'Deixe o bacalhau de molho na geladeira por 24 a 48 horas, trocando a água a cada 6 horas.',
    'Afervente o bacalhau por 5 minutos e separe em lascas. Cozinhe as batatas em rodelas e os ovos.',
    'Em uma travessa, monte camadas de batata, bacalhau, cebola e pimentão em rodelas e alho picado.',
    'Regue com bastante azeite e asse a 200 °C por 30 minutos.',
    'Finalize com os ovos cozidos e as azeitonas.']},
  arroz_grega:{n:'Arroz à grega',rende:10,ru:'porções',t:'40 min',i:{arroz:500,uva_passa:60,cenoura:1,ervilha:1,milho:1,manteiga:30,cebola:1,caldo:1},p:[
    'Refogue a cebola picada na manteiga e junte o arroz.',
    'Acrescente 1 litro de água quente com o caldo dissolvido e cozinhe em fogo baixo.',
    'Na metade do cozimento, junte a cenoura em cubinhos.',
    'Com o arroz pronto, misture a ervilha, o milho escorridos e a uva-passa.']},
  salpicao:{n:'Salpicão de frango',rende:10,ru:'porções',t:'50 min',i:{frango:800,maionese:300,creme_leite:200,cenoura:2,milho:1,uva_passa:60,azeitona:80,batata_palha:140,caldo:1},p:[
    'Cozinhe o frango com o caldo de galinha por 25 minutos e desfie.',
    'Rale a cenoura e escorra o milho.',
    'Misture o frango, a cenoura, o milho, a uva-passa e as azeitonas picadas.',
    'Junte a maionese e o creme de leite e leve à geladeira.',
    'Cubra com a batata palha só na hora de servir.']},
  farofa_festa:{n:'Farofa com bacon, passas e castanhas',rende:10,ru:'porções',t:'25 min',i:{farinha_mand:500,bacon:250,manteiga:80,uva_passa:60,castanhas:80,cebola:1,ovos:2},p:[
    'Frite o bacon até ficar crocante.',
    'Junte a manteiga e a cebola picada e refogue até dourar.',
    'Acrescente os ovos e mexa até cozinhar.',
    'Junte a farinha de mandioca aos poucos, mexendo até tostar.',
    'Desligue e misture a uva-passa e as castanhas picadas.']},
  lentilha:{n:'Lentilha da sorte',rende:10,ru:'porções',t:'50 min',i:{lentilha:500,linguica:250,bacon:150,cebola:1,alho:0.5,louro:2,caldo:1},p:[
    'Deixe a lentilha de molho por 1 hora e escorra.',
    'Frite o bacon e a linguiça em rodelas, junte a cebola e o alho e refogue.',
    'Acrescente a lentilha, as folhas de louro, o caldo e água até cobrir.',
    'Cozinhe por cerca de 25 minutos, até a lentilha ficar macia sem desmanchar.']},
  pave:{n:'Pavê de chocolate',rende:10,ru:'porções',t:'40 min + geladeira',i:{leite_cond:395,leite:500,ovos:2,amido:30,creme_leite:400,choc_po:60,biscoito:300},p:[
    'Leve ao fogo o leite condensado, 400 ml de leite, as gemas e o amido de milho, mexendo até engrossar. Desligue e misture uma caixa de creme de leite.',
    'Para a cobertura, aqueça o chocolate em pó com a outra caixa de creme de leite até ficar homogêneo.',
    'Umedeça os biscoitos no leite restante.',
    'Em uma travessa, alterne camadas de biscoito e creme e termine com a cobertura de chocolate.',
    'Leve à geladeira por pelo menos 4 horas.']},
  rabanada:{n:'Rabanada',rende:10,ru:'porções',t:'40 min',i:{pao:10,leite:500,leite_cond:200,ovos:3,acucar:150,canela:10,oleo:400},p:[
    'Corte os pães em fatias grossas (de preferência amanhecidos).',
    'Misture o leite com o leite condensado e bata os ovos em outro prato.',
    'Passe cada fatia no leite, depois no ovo, e frite em óleo quente até dourar.',
    'Escorra em papel-toalha e passe na mistura de açúcar com canela.']},
  pudim:{n:'Pudim de leite condensado',rende:10,ru:'porções',t:'1h30 + geladeira',i:{leite_cond:395,leite:400,ovos:3,acucar:200},p:[
    'Derreta o açúcar em uma forma de pudim, em fogo baixo, até virar caramelo, e espalhe pelas laterais.',
    'Bata no liquidificador o leite condensado, o leite (meça na lata) e os ovos.',
    'Despeje na forma, cubra com papel alumínio e asse em banho-maria a 180 °C por cerca de 1 hora.',
    'Deixe esfriar, leve à geladeira por 4 horas e desenforme.']},
  mousse:{n:'Mousse de maracujá',rende:8,ru:'porções',t:'15 min + geladeira',i:{leite_cond:395,creme_leite:200,maracuja:150},p:[
    'Bata no liquidificador o leite condensado, o creme de leite e o suco concentrado de maracujá por 3 minutos.',
    'Distribua em taças ou em uma travessa.',
    'Leve à geladeira por pelo menos 3 horas antes de servir.']}
};
// rótulos de embalagem no plural
const PLU={lata:'latas',caixa:'caixas',pote:'potes',garrafa:'garrafas','dúzia':'dúzias',copo:'copos',caixinha:'caixinhas',cabeça:'cabeças',maço:'maços',vidro:'vidros',frasco:'frascos',fardo:'fardos',saco:'sacos',jogo:'jogos',kit:'kits',rolo:'rolos',pacote:'pacotes'};
const SIN=Object.fromEntries(Object.entries(PLU).map(([a,b])=>[b,a]));
function unidade(u,q){const [w,...r]=u.split(' ');const x=q>1?(PLU[w]||w):(SIN[w]||w);return [x,...r].join(' ')}
const nf=x=>x.toLocaleString('pt-BR',{maximumFractionDigits:1});
// quantidade de um ingrediente na receita, escrita como na cozinha
function ingTexto(k,q){
  const I=INGR[k];
  if(I.r){const x=Math.max(0.5,Math.round(q/I.e*2)/2);return `${nf(x)} ${unidade(I.r,x)} de ${I.d}`}
  if(I.b==='un'){const x=Math.max(1,Math.ceil(q-0.05));return `${x} ${I.dn[x>1?1:0]}`}
  const r=q<50?Math.max(5,Math.round(q/5)*5):Math.round(q/10)*10;
  if(r>=1000)return `${nf(r/1000)} ${I.b==='g'?'kg':'L'} de ${I.d}`;
  return `${r} ${I.b} de ${I.d}`;
}
// plano: quais receitas e quantas vezes cada uma
function planoReceitas(cursos,v){
  if(!cursos||v.modo!=='casa')return [];
  const out=[];
  for(const c of cursos){
    if(c.cat&&!v.on.includes(c.cat))continue;
    if(c.quando&&!c.quando(v))continue;
    const sel=c.recs.filter(r=>v.rec.includes(r));if(!sel.length)continue;
    const tot=c.need(v);if(!(tot>0))continue;
    sel.forEach(r=>{const R=RECEITAS[r],need=c.split==='igual'?tot/sel.length:tot*Math.min(1,1.4/sel.length);out.push({c,r,R,need,f:need/R.rende})});
  }
  return out;
}
// ingredientes somados viram itens da lista de compras
function itensIngredientes(plano){
  const tot={};
  plano.forEach(p=>{for(const [k,q] of Object.entries(p.R.i))tot[k]=(tot[k]||0)+q*p.f});
  const L=itens();
  Object.entries(tot).forEach(([k,q])=>{const I=INGR[k];
    if(I.p)L.add('i_'+I.c,k,I.n,half(q/1000),'kg',{st:0.5});
    else L.add('i_'+I.c,k,I.n,Math.max(1,ce(q/I.e-0.02)),I.u);
  });
  return L;
}
// textos do resumo do banquete
const jn=a=>a.length>1?a.slice(0,-1).join(', ')+' e '+a[a.length-1]:(a[0]||'');
const minus=s=>s.charAt(0).toLowerCase()+s.slice(1);
function linhasCardapio(plano){
  const g=[];plano.forEach(p=>{let x=g.find(e=>e[0]===p.c);if(!x)g.push(x=[p.c,[]]);x[1].push(p)});
  return g.map(([c,ps])=>[c.n,jn(ps.map(p=>c.split==='igual'?`${p.R.n} (${nf(Math.round(p.need))} ${p.R.ru})`:p.R.n))]);
}
function resumoItens(at,cat,filtro){
  return jn(at.filter(i=>i.c===cat&&(!filtro||filtro(i))).map(i=>i.u==='un.'?`${nf(i.q)} × ${minus(i.n)}`:`${nf(i.q)} ${unidade(i.u,i.q)} de ${minus(i.n)}`));
}
