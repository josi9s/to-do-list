const inputTarefa = document.getElementById("inputTarefa")
const listaTarefas = document.getElementById("listaTarefas")
const mensagem = document.getElementById("mensagem")
let tarefas = []

function adicionarTarefa() {
  let tarefa = inputTarefa.value.trim()
  if (tarefa == "") {
    mensagem.textContent = "Input inválido!"
    mensagem.style.color = "#A34743"
  } else {
    mensagem.style.color = "#28A745"
    mensagem.textContent = "Tarefa adicionada com sucesso!"
    tarefas.push(tarefa)
    renderizarTarefa()
  }

  inputTarefa.value = ""
}

function removerTarefa(i) {
  tarefas.splice(i, 1)
  renderizarTarefa()
}

function editarTarefa(i) {
  let tarefaEditada = prompt("Edite a tarefa")
  if (tarefaEditada.trim() !== "") {  
    tarefas[i] = tarefaEditada
    renderizarTarefa()
  } 
}

function limparLista() {
  tarefas = []
  mensagem.textContent = "Lista limpa com sucesso!"
  renderizarTarefa()
}

function renderizarTarefa() {
  listaTarefas.innerHTML = ""
  for (let i = 0; i < tarefas.length; i++){
    let novaTarefa = document.createElement("li")
    novaTarefa.textContent = tarefas[i]
    
    let botaoRemover = document.createElement("button")
    botaoRemover.textContent = "Remover"
    botaoRemover.className = "remover"
    botaoRemover.onclick = () => removerTarefa(i)
    novaTarefa.appendChild(botaoRemover)
    
    let botaoEditar = document.createElement("button")
    botaoEditar.textContent = "Editar"
    botaoEditar.className = "editar"
    botaoEditar.onclick = () => editarTarefa(i)
    novaTarefa.appendChild(botaoEditar)

    listaTarefas.appendChild(novaTarefa)
  }
}

inputTarefa.addEventListener('keypress', (event) => {
  if (event.key == 'Enter') {
    adicionarTarefa()
  }
})


