let compras = []
document.getElementById('item').onclick = function(){
    let item = document.getElementById('item').ariaValueMax.trim();
    if(item){
        compras.push(item)
        document.getElementById('item').value = " ";
        document.getElementById('lista').innerHTML = "";
        for(let i = 0; i < compras.length; i++){
            document.getElementById7('lista').innerHTML += `<li>${compras[i]}`
        }
    }
}