// function arkaPlaniDegistir()
// {
//     document.body.style.backgroundColor="blue"
// }

function arkaPlaniDegistir()
{
    const red = Math.floor(Math.random()*256)
    const green = Math.floor(Math.random()*256)
    const blue = Math.floor(Math.random()*256)

    const rastgeleRenk= `rgb(${red},${green},${blue})`

    document.body.style.backgroundColor=rastgeleRenk;
}