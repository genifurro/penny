const primerPantalla = document.getElementById('presentacion')
const botonSi = document.getElementById('si')
const botonNo = document.getElementById('no')
const musica = document.getElementById('audio')
const segundaPantalla = document.getElementById('gameover')
const goodending = document.getElementById('feli')
const soundalert = document.getElementById('alert')
const happysound = document.getElementById('felizsound')

segundaPantalla.style.display = 'none'
goodending.style.display = 'none'

function ocultar(){
    primerPantalla.style.display = 'none'
    musica.play()
    segundaPantalla.style.display = 'grid'
    soundalert.play()
    soundalert.volume = 0.8
}
function feli(){
    primerPantalla.style.display = 'none'
    goodending.style.display = 'flex'
    happysound.play()
}

botonSi.addEventListener('click', ocultar)
feli.addEventListener('click', feli)