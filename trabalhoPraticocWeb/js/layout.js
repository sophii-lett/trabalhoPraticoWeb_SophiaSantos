// Captura o formulário pelo ID
let formulario = document.getElementById("contato");

// Captura cada campo do formulário
let nome = document.getElementById("nome");
let email = document.getElementById("email");
let telefone = document.getElementById("telefone");
let nascimento = document.getElementById("nascimento");
let origem = document.getElementById("origem");
let mensagem = document.getElementById("mensagem");

// Captura a seção onde os dados serão exibidos
let resultado = document.getElementById("resultado");

// Adiciona um "ouvinte" de evento ao formulário.
// Quando o usuário clicar no botão Enviar (submit),
// a função será executada.
formulario.addEventListener("submit", function(event){

    event.preventDefault();

    // Exibe os dados digitados pelo usuário para confirmação
    resultado.innerHTML = `
        <h2>Confirme seus dados</h2>

        <p><strong>Nome:</strong> ${nome.value}</p>

        <p><strong>E-mail:</strong> ${email.value}</p>

        <p><strong>Telefone:</strong> ${telefone.value}</p>

        <p><strong>Data de Nascimento:</strong> ${nascimento.value}</p>

        <p><strong>Como nos conheceu:</strong> ${origem.value}</p>

        <p><strong>Mensagem:</strong> ${mensagem.value}</p>

        <button id="confirmar">
            Confirmar Envio
        </button>
    `;


    const confirmar = document.getElementById("confirmar");

    /*
        Adiciona um evento de clique ao botão Confirmar.
        Quando o usuário clicar nele, a função abaixo será executada.
    */
    confirmar.addEventListener("click", function(){

        // Exibe uma mensagem de confirmação
        alert("Dados enviados com sucesso!");

        /*
            Limpa todos os campos do formulário.

            reset() faz o formulário voltar ao estado inicial.
        */
        formulario.reset();

        /*
            Substitui o conteúdo da área de resultado
            por uma mensagem final de sucesso.
        */
        resultado.innerHTML = `
            <h2>Mensagem enviada!</h2>

            <p>
                Obrigado pelo contato. Retornaremos em breve.
            </p>
        `;
    });

});