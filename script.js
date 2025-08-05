function appendValue(angka){
    const tag =document.getElementById("display"); 
    // <input type="text" id="display" disabled></input>
    tag.value +=angka;

}

function clearDisplay(){
    document.getElementById("display").value=' ';
}

function calculate(){
    const display= document.getElementById("display");
    try{
        display.value= eval(display.value);
    }catch{
        display.value="Error";
    }
}
