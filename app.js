var Membro = /** @class */ (function () {
    // O Constructor inicializa o objeto com os valores que passamos
    function Membro(nome, cargo) {
        this.nome = nome;
        this.cargo = cargo;
        this.entrada = new Date(); // Registra o momento da criação
    }
    // Ação que a própria tarefa sabe fazer nela mesma
    Membro.prototype.apresentar = function () {
        return "Ol\u00E1, sou ".concat(this.nome, " e entrei na iJunior em ").concat(this.entrada.toLocaleDateString());
    };
    return Membro;
}());
// Criando a instância (O objeto vivo)
//const minhaTarefa = new Tarefa("Estudar DOM"); 
//minhaTarefa.concluir(); // O dado e a ação estão juntos!
