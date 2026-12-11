const formulario = document.querySelector("#formulario");
const campo = document.querySelector("#nova-tarefa");
const lista = document.querySelector("#lista");
const vazio = document.querySelector("#vazio");

function atualizarVazio() {
  vazio.style.display = lista.children.length === 0 ? "block" : "none";
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const texto = campo.value.trim();
  if (texto === "") return;

  const item = document.createElement("li");
  const nome = document.createElement("span");
  nome.textContent = texto;
  nome.title = "Clique para marcar como feita";
  nome.addEventListener("click", () => item.classList.toggle("feita"));

  const remover = document.createElement("button");
  remover.type = "button";
  remover.textContent = "Remover";
  remover.addEventListener("click", () => {
    item.remove();
    atualizarVazio();
  });

  item.append(nome, remover);
  lista.appendChild(item);

  campo.value = "";
  campo.focus();
  atualizarVazio();
});

atualizarVazio();
