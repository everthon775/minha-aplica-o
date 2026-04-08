
  const select1 = document.getElementById("select1");
const select2 = document.getElementById("select2");



select1.addEventListener('change', function (){
 
  const pais = select1.value;

if ( pais === "Brasil") {
    select2.value = "Brasília" 
  } else if (pais === "Estados Unidos") {
    select2.value = "Washington dc"
  } else if ( pais === "Espanha"){
    select2.value = "Madri"
  
  }

  
})



function enviar() {
  const país = document.getElementById("select1").value;
  const capital = document.getElementById("select2").value;
  const botão = document.getElementById("texto").value
  

  document.getElementById("input1").value = país;
  document.getElementById("input2").value = capital;
  document.getElementById("listaComentario").value = botão
}

function remover(elemento) {
  elemento.parentElement.remove();
}

function editar(element) {
  const linha = element.parentElement;

  const input = linha.querySelector("input");

  input.focus();
}

function excluir(tirar) {
  tirar.parentElement.remove();
}

function mudar(mod) {
  const linha2 = mod.parentElement;

  const input2 = linha2.querySelector("input");
  input2.focus()
}

function deletar(del) {
  del.parentElement.remove();

}

function refazer(refaz) {
  const mudar = refaz.parentElement;

  const textarea = mudar.querySelector("div");
  div.focus();
}