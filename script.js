let display=document.getElementById("display");
function appendValue(value){
    display.value+=value;
}
function clearDisplay(value){
    display.value="";
}
function deleteLast(){
    display.value = display.value.slice(0,-1);
}
function calculate(){
    try{
    if(display.value==="") return;

    let result=eval(display.value);
    if(!Number.isFinite(result)){
        display.value="error"
    }else{
        display.value=result;
    }
}catch(error){
    display.value="erroor";
}

}
