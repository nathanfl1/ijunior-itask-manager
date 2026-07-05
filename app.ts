const QUEBRA_LINHA = "<br>"

function adicionarZero(n: number) {
    if (n < 10)
        return "0" + n.toString();
    else return n.toString();
}


//Declaracao da classe
class CardTarefa {
    nome: string;
    descricao: string;
    data: Date; // Usando o objeto de data do JS

    // O Constructor inicializa o objeto com os valores que passamos
    constructor(nome: string, descricao: string) {
        this.nome = nome;
        this.descricao = descricao;
        this.data = new Date(); // Registra o momento da criação
    }


    //Retorna a data da tarefa no formato DD/MM/YYYY hh:mm
    formatarData() {
        const dia = adicionarZero(this.data.getDate());
        const mes = adicionarZero(this.data.getMonth() + 1);
        const ano = this.data.getFullYear();
        const hora = adicionarZero(this.data.getHours());
        const minuto = adicionarZero(this.data.getMinutes());

        return `${dia}/${mes}/${ano} ${hora}:${minuto}`;
    }
    // Ação que a própria tarefa sabe fazer nela mesma
    apresentar() {
        return `<strong>${this.nome}</strong> ${QUEBRA_LINHA} ${this.descricao} ${QUEBRA_LINHA} ${this.formatarData()}`;
    }
    renderizar() {
        const texto = document.createElement('span');
        texto.innerHTML = this.apresentar();


        //Criação da checkbox e funcionalidade de riscar a tarefa quando a mesma estiver concluída
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';

        checkbox.addEventListener('change', () => {
            texto.classList.toggle('concluida', checkbox.checked);
        });

        const li = document.createElement('li');

        li.appendChild(texto);
        li.appendChild(checkbox);

        document.getElementById('addTarefas')?.appendChild(li);
    }
}

// Funcionalidade do botão de adicionar
const btn = document.getElementById('addBtn') as HTMLButtonElement;
btn.addEventListener('click', () => {
    const inputNome = document.getElementById('tarefaInput') as HTMLInputElement;
    const inputDescricao = document.getElementById('descricaoInput') as HTMLInputElement;

    if (inputNome.value === "") {
        document.getElementById('erro-nome-vazio')?.classList.toggle('visivel', true);
    }
    else {
        document.getElementById('erro-nome-vazio')?.classList.toggle('visivel', false);

        const novaTarefa = new CardTarefa(inputNome.value, inputDescricao.value);


        //Criação das tarefas dinamicamente
        novaTarefa.renderizar();
    }
});
