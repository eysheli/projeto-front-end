const btn = document.getElementById("btnBuscar")
const input = document.getElementById("cepInput")

btn.addEventListener("click", () => {
    const cep =  input.value.trim();
    
    if (cep ===""){
        alert("Digite um cep válido!");
        return;
    
    }

    const url = `https://viacep.com.br/ws/${cep}/json/`

    fetch(url)
    .then(response => response.json())
    .then( data => {
        console.log(data)
        document.getElementById("cepResultado").textContent = `CEP: ${data.cep}`
        document.getElementById("rua").textContent = `Avenida / Rua: ${data.logradouro}`
        document.getElementById("bairro").textContent = `Bairro: ${data.bairro}`  
        document.getElementById("cidade").textContent = `Cidade: ${data.localidade}`

    }

    )
    .catch(error => {
        alert("Erro ao buscar cep!")
    })

});