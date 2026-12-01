const questionBank = [
  {category:"Contos clássicos",q:"Quem encontra a casa feita de doces na floresta?",a:["João e Maria", "Os três porquinhos", "Rapunzel e o príncipe", "A Bela e a Fera"],correct:0},
  {category:"Contos clássicos",q:"Qual personagem dorme por muitos anos após espetar o dedo?",a:["A Bela Adormecida", "Chapeuzinho Vermelho", "Branca de Neve", "A Pequena Sereia"],correct:0},
  {category:"Contos clássicos",q:"Quem sopra as casas dos três porquinhos?",a:["O lobo", "O gigante", "O caçador", "O rei"],correct:0},
  {category:"Contos clássicos",q:"Qual personagem deixa cair cabelos longos de uma torre?",a:["Rapunzel", "Cinderela", "Emília", "Dorothy"],correct:0},
  {category:"Contos clássicos",q:"Quem visita a casa dos três ursos enquanto eles estão fora?",a:["Cachinhos Dourados", "Chapeuzinho Vermelho", "Alice", "Sininho"],correct:0},
  {category:"Literatura mundial",q:"Quem escreveu “As Aventuras de Tom Sawyer”?",a:["Mark Twain", "William Shakespeare", "Jules Verne", "Oscar Wilde"],correct:0},
  {category:"Literatura mundial",q:"Quem escreveu “A Ilha do Tesouro”?",a:["Robert Louis Stevenson", "Lewis Carroll", "Jane Austen", "Miguel de Cervantes"],correct:0},
  {category:"Literatura mundial",q:"Qual escritor criou o detetive Sherlock Holmes?",a:["Arthur Conan Doyle", "Charles Dickens", "Franz Kafka", "J. R. R. Tolkien"],correct:0},
  {category:"Literatura mundial",q:"Quem escreveu “Dom Quixote”?",a:["Miguel de Cervantes", "William Shakespeare", "Victor Hugo", "Mark Twain"],correct:0},
  {category:"Literatura mundial",q:"Qual escritora criou a personagem Anne Shirley em “Anne de Green Gables”?",a:["L. M. Montgomery", "Agatha Christie", "Mary Shelley", "Jane Austen"],correct:0},
  {category:"Literatura brasileira",q:"Quem escreveu “O Cortiço”?",a:["Aluísio Azevedo", "Machado de Assis", "Jorge Amado", "José de Alencar"],correct:0},
  {category:"Literatura brasileira",q:"Qual escritor criou o personagem Fabiano em “Vidas Secas”?",a:["Graciliano Ramos", "José de Alencar", "Ziraldo", "Carlos Drummond de Andrade"],correct:0},
  {category:"Literatura brasileira",q:"Quem escreveu “O Auto da Compadecida”?",a:["Ariano Suassuna", "Jorge Amado", "Manuel Bandeira", "Monteiro Lobato"],correct:0},
  {category:"Literatura brasileira",q:"Qual autora escreveu “Quarto de Despejo”?",a:["Carolina Maria de Jesus", "Cecília Meireles", "Ruth Rocha", "Clarice Lispector"],correct:0},
  {category:"Literatura brasileira",q:"Quem escreveu o livro infantil “O Menino Marrom”?",a:["Ziraldo", "José de Alencar", "Graciliano Ramos", "Ariano Suassuna"],correct:0},
  {category:"Literatura brasileira",q:"Qual escritor é autor de “Capitães da Areia”?",a:["Jorge Amado", "Aluísio Azevedo", "Manuel Bandeira", "Monteiro Lobato"],correct:0},
  {category:"Literatura brasileira",q:"Quem escreveu o livro infantil “Marcelo, Marmelo, Martelo”?",a:["Ruth Rocha", "Cora Coralina", "Rachel de Queiroz", "Carolina Maria de Jesus"],correct:0},
  {category:"Literatura brasileira",q:"Qual poeta escreveu “Ou Isto ou Aquilo”?",a:["Cecília Meireles", "Clarice Lispector", "Lygia Bojunga", "Conceição Evaristo"],correct:0},
  {category:"Personagens",q:"Qual personagem de “Alice no País das Maravilhas” está sempre preocupado com a hora?",a:["O Coelho Branco", "O Gato de Botas", "O Pequeno Príncipe", "O Patinho Feio"],correct:0},
  {category:"Personagens",q:"Em “O Mágico de Oz”, qual é o nome da menina que viaja pela estrada de tijolos amarelos?",a:["Dorothy", "Alice", "Narizinho", "Cinderela"],correct:0},
  {category:"Personagens",q:"Qual personagem do folclore brasileiro tem uma perna só e usa um gorro vermelho?",a:["Saci", "Curupira", "Iara", "Boto"],correct:0},
  {category:"Personagens",q:"Qual personagem do folclore é conhecido por proteger as florestas e ter os pés virados para trás?",a:["Curupira", "Saci", "Negrinho do Pastoreio", "Lobisomem"],correct:0},
  {category:"Personagens",q:"Quem é o fiel companheiro de Dom Quixote?",a:["Sancho Pança", "Sherlock Holmes", "Tom Sawyer", "Capitão Gancho"],correct:0},
  {category:"Personagens",q:"Qual personagem é conhecido por não querer crescer?",a:["Peter Pan", "Pinóquio", "Dom Quixote", "João Grilo"],correct:0},
  {category:"Gêneros literários",q:"Qual gênero apresenta acontecimentos cotidianos e costuma ser publicado em jornais ou revistas?",a:["Crônica", "Manual de instruções", "Receita culinária", "Ata de reunião"],correct:0},
  {category:"Gêneros literários",q:"Uma história sobre a vida de uma pessoa escrita por outra pessoa é uma...",a:["Biografia", "Autobiografia", "Fábula", "Receita"],correct:0},
  {category:"Gêneros literários",q:"Qual gênero imagina mundos futuros, tecnologias ou viagens espaciais?",a:["Ficção científica", "Receita", "Notícia esportiva", "Verbete de dicionário"],correct:0},
  {category:"Gêneros literários",q:"Em qual gênero é comum haver pistas e a investigação de um mistério?",a:["Narrativa policial", "Receita culinária", "Manual de montagem", "Lista de compras"],correct:0},
  {category:"Gêneros literários",q:"Uma narrativa de terror costuma provocar principalmente qual sensação?",a:["Medo ou suspense", "Apenas vontade de cozinhar", "Obrigação de seguir instruções", "Certeza de estar lendo uma notícia"],correct:0},
  {category:"Poesia",q:"Como se chama a voz que se expressa em um poema?",a:["Eu lírico", "Antagonista", "Editor", "Livreiro"],correct:0},
  {category:"Poesia",q:"O cordel tradicional brasileiro costuma ser apresentado em...",a:["Folhetos com poemas em versos", "Bulários de medicamentos", "Mapas de trânsito", "Catálogos de produtos"],correct:0},
  {category:"Poesia",q:"Qual técnica de impressão é frequentemente associada às capas de cordel?",a:["Xilogravura", "Fotocópia colorida", "Impressão digital em metal", "Bordado"],correct:0},
  {category:"Narrativa",q:"Uma conversa entre personagens em uma história é chamada de...",a:["Diálogo", "Sumário", "Prefácio", "Índice"],correct:0},
  {category:"Narrativa",q:"O retorno a um acontecimento anterior na história pode ser chamado de...",a:["Flashback", "Sinopse", "Verso", "Capa"],correct:0},
  {category:"Narrativa",q:"Quando o narrador acompanha os acontecimentos sem ser personagem, ele é chamado de...",a:["Narrador observador", "Protagonista", "Autor-personagem obrigatório", "Ilustrador"],correct:0},
  {category:"Narrativa",q:"O desfecho de uma história é...",a:["A parte que apresenta sua conclusão", "A imagem da capa", "A lista de capítulos", "O nome do autor"],correct:0},
  {category:"Livros e leitura",q:"Qual profissional organiza e cuida do acervo de uma biblioteca?",a:["Bibliotecário", "Ator", "Personagem", "Narrador"],correct:0},
  {category:"Livros e leitura",q:"O que é uma edição de um livro?",a:["Uma versão publicada da obra", "Uma personagem da história", "O assunto de um poema", "Uma fala entre personagens"],correct:0},
  {category:"Livros e leitura",q:"O que significa reler um texto?",a:["Lê-lo novamente", "Traduzir todas as palavras", "Trocar seu autor", "Escrever um final obrigatório"],correct:0},
  {category:"Linguagem literária",q:"Em “A cidade acordou sorrindo”, qual recurso atribui uma ação humana à cidade?",a:["Personificação", "Rima", "Interrogação", "Discurso direto"],correct:0},
];
const ROUND_SIZE=12;
let questions=[],previousRound=[];
function shuffle(items){const result=[...items];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]]}return result}
function createRound(){
  const selected=shuffle(questionBank.filter(item=>!previousRound.includes(item))).slice(0,ROUND_SIZE);
  previousRound=selected;
  return selected.map(item=>{const options=shuffle(item.a.map((text,i)=>({text,correct:i===item.correct})));return {...item,a:options.map(option=>option.text),correct:options.findIndex(option=>option.correct)}});
}
const $=id=>document.getElementById(id);let names=[],scores=[0,0],index=0,turn=0,revealed=false,awarded=false;
function updateScore(){for(let n=0;n<2;n++){$(`name${n+1}`).textContent=names[n];$(`score${n+1}`).textContent=scores[n];$(`award${n+1}`).textContent=`+1 para ${names[n]}`;$(`award${n+1}`).disabled=!revealed||awarded} $('turn').textContent=`Vez de ${names[turn]}`}
function render(){const item=questions[index];revealed=false;awarded=false;$('round').textContent=`Pergunta ${index+1} / ${questions.length}`;$('category').textContent=item.category;$('question').textContent=item.q;$('message').textContent='';$('reveal').disabled=false;$('pass').disabled=false;$('next').disabled=true;$('options').replaceChildren();item.a.forEach((text,i)=>{const el=document.createElement('div');el.className='passa-option';const letter=document.createElement('b');letter.textContent=String.fromCharCode(65+i);const label=document.createElement('span');label.textContent=text;el.append(letter,label);$('options').append(el)});updateScore()}
$('setup-form').addEventListener('submit',e=>{e.preventDefault();names=[$('player1').value.trim(),$('player2').value.trim()];if(names.some(n=>!n))return;scores=[0,0];index=0;turn=0;questions=createRound();$('setup').hidden=true;$('match').hidden=false;render()});$('pass').addEventListener('click',()=>{turn=1-turn;$('message').textContent=`Pergunta passada! Agora é a vez de ${names[turn]}.`;updateScore()});$('reveal').addEventListener('click',()=>{revealed=true;$('options').children[questions[index].correct].classList.add('is-correct');$('message').textContent='Resposta revelada. Marque o ponto para quem acertou ou avance.';$('reveal').disabled=true;$('pass').disabled=true;$('next').disabled=false;updateScore()});for(let n=0;n<2;n++)$(`award${n+1}`).addEventListener('click',()=>{if(!revealed||awarded)return;scores[n]++;awarded=true;$('message').textContent=`Ponto para ${names[n]}!`;updateScore()});$('next').addEventListener('click',()=>{index++;if(index===questions.length){$('match').hidden=true;$('finish').hidden=false;$('final-result').textContent=scores[0]===scores[1]?`Empate! ${names[0]} ${scores[0]} × ${scores[1]} ${names[1]}.`:`${names[scores[0]>scores[1]?0:1]} venceu! ${names[0]} ${scores[0]} × ${scores[1]} ${names[1]}.`;return}turn=index%2;render()});function reset(){$('match').hidden=true;$('finish').hidden=true;$('setup').hidden=false}$('reset').addEventListener('click',reset);$('again').addEventListener('click',reset);
