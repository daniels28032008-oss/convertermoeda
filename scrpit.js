function converter(){
let opcao,valor,total;

opcao=parseInt(document.getElementById("txtopcao").value);
valor=parseFloat(document.getElementById("txtvalor").value);

switch(opcao){

case 1:
total=valor/5.19;
resultado.innerHTML="O valor convertido para Dólar é de U$$"+total.toFixed(2);
break;
case2:
total=valor/5.90;
    resultado.innerHTML="Valor em Euro é de € "+total.toFixed(2);
  alert("Opção invalida");  
break
default:
   
}
}