function getValueUser (){

   let user = parseInt(document.querySelector('input').value);

   return user ? user : '';
};

const numerosSorteados = [];

function cratRandomNumber (){

    let numerogerado = parseInt(Math.random() *number +1);
    
    if(numerogerado === numerosSorteados[numerosSorteados.length -1]){

        let novonumero = numerogerado;

        numerosSorteados.shift();
        
        while (numerogerado == novonumero){
            numerogerado = parseInt(Math.random() *number +1);
        };
        
        return numerogerado;

    }else{
        
        numerosSorteados.push(numerogerado);        
        
        return numerogerado;
    };

        
};

function screenTextEnable(tag, text){
    let element = document.querySelector(tag);
    element.innerHTML = text;
    responsiveVoice.speak(text, 'Brazilian Portuguese Female',
        {rate:1.2});
};

let number, tittleElement, subTittle, mathNumber

number = 10;

mathNumber = cratRandomNumber();

tittleElement = 'Jogo de Adivinhar o número secreto!';

subTittle = `escolha um número de 1 a ${number}:`;

let tentativas = 1;

screenTextEnable('h1', tittleElement);
screenTextEnable('p', subTittle);

function reniciar (){
    tentativas = 1;
    mathNumber = cratRandomNumber();
    document.getElementById('reiniciar').setAttribute('disabled', true);
    let input = document.querySelector('input');
    input.value = '';
    screenTextEnable('h1', tittleElement);
    screenTextEnable('p', subTittle);
};

function tryUser(){
    let numberUser = getValueUser()
    if(numberUser == ''){
        alert('Favor digite um número Valido!')
    }
    else{
    let userNumber = getValueUser();

    let errou = `O número ${userNumber} não esta correto :(`;

    let acerto = 'Parabens pelo acerto!';

    
    
    if(userNumber != mathNumber){
        
        screenTextEnable('p', errou);
        screenTextEnable('h2', userNumber > mathNumber ? 'Menor': 'Maior');
        tentativas++;

        let input = document.querySelector('input')
        input.value = null;
    } 
    else{

        document.getElementById('reiniciar').removeAttribute('disabled')
        screenTextEnable('h2', '');
        screenTextEnable('h1', acerto);
        screenTextEnable('p', tentativas == 1 ? 'Boa de primeira!' : `Você acertou na ${tentativas}º tentativa!`);
    };
    };
};