alert("vamos a jugar piedra papel o tijera 🪨📄✂️")
let jugador = prompt("¿cual elijes?")


if(jugador === "🪨" || jugador === "📄" || jugador === "✂️")
{ 
if(jugador === "🪨" && jugador2 === "✂️"
|| jugador === "📄" && jugador2 ===  "🪨"
|| jugador === "✂️" && jugador2 === "📄"){
    alert("Gano jugador1🎊 ")


}else if(jugador ===jugador2){
    alert("Es un empate😮")

}else{
    alert("Perdiste😣")
}
 
}else{
    alert("Escogiste un opcion invalida 🧑‍🦼")
}
