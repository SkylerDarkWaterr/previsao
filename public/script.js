const cliqueNoBotao = () =>{
let cidade = document.querySelector(".input-cidade").value

if (!cidade){
    alert("Digite uma Cidade");
    return;
}
    buscarCidade(cidade);

}

//https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}&lang{pt-br}&units=metric


async function buscarCidade(cidade) {
    try{
        const resposta = await fetch(`api/previsao?cidade=${cidade}`);
        const dados = await resposta.json();

        if(resposta.status !== 200){
            alert("Erro" + (dados.erro || "cidade não encontrada"));
            return;
        }
        colocarNaTela(dados);
   
    }catch{
        alert("Erro ao Conectar ao Servidor");
        console.error(erro);
    }

        
}   

function colocarNaTela(dados){
    document.querySelector(".name").innerHTML = dados.name;
    document.querySelector(".graus").innerHTML = dados.main.temp;
    document.querySelector(".nuvens").innerHTML = dados.weather[0].description;
    document.querySelector(".moiado").innerHTML = dados.main.humidity;

}