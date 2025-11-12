// main.js (Corrigido)

const { createApp } = Vue;

createApp({
  data() {
    return {
      // 'contador' removido pois não é usado
      menuAberto: false,
      form: { nome: '', turma: '' },
      inscritos: [],
    };
  },
  methods: {
    adicionarInscrito() {
      if (!this.form.nome || !this.form.turma) return;
      // Adicionando como objeto, como estava no seu original
      this.inscritos.push({ nome: this.form.nome, turma: this.form.turma });
      this.form.nome = '';
      this.form.turma = ''; // Corrigi o seu original que estava faltando o ';'
    },
    removerInscrito(idx) {
      this.inscritos.splice(idx, 1);
    }
  }
}).mount('#app'); // Monta no <body>