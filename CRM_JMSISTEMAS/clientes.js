async function salvarCliente(){

let nome = document.getElementById("nome").value

await supabase
.from('clientes')
.insert([{ nome }])

alert("Cliente salvo")
}