
//function aviso(){
//    console.log('olá mundo');
//}

//aviso();



function calculaImc(peso, altura){
    let imc = peso / (altura*altura);
    console.log(imc);
}


function fatorial(num){    
    
    let fat = 1;
    if (num == 0 || num == 1){
        fat =  1;
    } 

    while (num > 1){

        fat = fat * num;
        num--; 
    }
    console.log(`Fatorial de ${num} é ${fat}`);
}