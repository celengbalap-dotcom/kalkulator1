function isiangka(nomor){
    const variabel =document.getElementById("input"); 
    // <input type="text" id="display" disabled></input>
    variabel.value +=nomor;

}

function resetangka(){
    document.getElementById("display").value=' ';
}

function hitung(){
    const variabel= document.getElementById("input");
    try{
        variabel.value= eval(variabel.value);
    }catch{
        variabel.value="Error";
    }
}
