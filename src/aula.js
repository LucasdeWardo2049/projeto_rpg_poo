class Personagem {
    constructor(nome, idade, hp, mana, forca) {
        this.nome = nome;
        this.classe = "Guerreiro";
        this.hp = hp;
        this.mana = mana;
        this.forca = forca;
    }

    exibirInfo() {
        console.log(`Nome: ${this.nome}`);
        console.log(`Classe: ${this.classe}`);
        console.log(`HP: ${this.hp}`);
        console.log(`Mana: ${this.mana}`);
        console.log(`Força: ${this.forca}`);
    }

    atacar(alvo){
        const dano = this.forca;
        alvo.hp -= dano;
        return `${this.nome} atacou ${alvo.nome} causando ${dano} de dano!`;
    }
}


const arthos = new Personagem("Arthos", 30, 100, 50, 20);
arthos.exibirInfo();