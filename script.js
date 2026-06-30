
//Criação da Função Principal
function gerarSaudacao() {

  //Selecionar os Campos
  const inputNome = document.getElementById("input").value.trim();
  const periodo = document.getElementById("periodo").value;
  const saudacao = document.getElementById("saudacao");
  const btnLimpar = document.getElementById("btnLimpar");
  const background = document.querySelector(".fundo");
  
  background.classList.remove('manha', 'tarde', 'noite');

  // Variáveis de controle
  let periodoEscolha;
  let manha = "Bom Dia!";
  let tarde = "Boa Tarde!";
  let noite = "Boa Noite!";

  //Controle da div da saudação
  saudacao.style.display = "block";

  //Tratamento dos Selects / Options
  if (inputNome === "") {

    saudacao.innerHTML = "Digite seu Nome";

  }
  else if (periodo === "periodo-sel") {

    saudacao.innerHTML = "Selecione um Período";

  }
  else if (periodo === "manha") {

    periodoEscolha = manha;
    saudacao.innerHTML = `Olá, ${inputNome}, ${periodoEscolha} 
    Que seu dia comece com esperança, siga com determinação e termine com conquistas. ✨`;

    background.className = 'fundo manha';

    btnLimpar.style.display = "inline-block";

  }
  else if (periodo === "tarde") {

    periodoEscolha = tarde;
    saudacao.innerHTML = `Olá, ${inputNome}, ${periodoEscolha} 
    Que sua tarde seja leve, produtiva e repleta de boas notícias. 🌤️`;

    background.className = 'fundo tarde';

    btnLimpar.style.display = "inline-block";
  
  }
  else if (periodo === "noite") {

    periodoEscolha = noite;
    saudacao.innerHTML = `Olá, ${inputNome}, ${periodoEscolha} 
     Que a paz e a a tranquilidade acompanhem seu descanso e renovem suas forças para um novo dia. 🌙`;

    background.className = 'fundo noite';

    btnLimpar.style.display = "inline-block";

  } else {

    saudacao.innerHTML = "Dados Inválidos";
    
  }

  return;
}


//Limpar Campos do input
function limparDados() {
 

  document.getElementById("input").value = "";
  document.getElementById("periodo").value = "periodo-sel";


  const saudacao = document.getElementById("saudacao");
  saudacao.innerHTML = "";
  saudacao.style.display = "none";

  document.getElementById("btnLimpar").style.display = "none"
  
  
  const background = document.querySelector(".fundo");
  background.classList.remove('manha', 'tarde', 'noite');
  
}


