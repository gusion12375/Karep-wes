let aritmatikaAngka1,operatorAritmatika,aritmatikaAngka2,hasilOperatorAritmatika;

document.getElementById('buttonAritmatika').onclick = function(){
    aritmatikaAngka1 = document.getElementById('aritmatikaAngka1').ariaValueMax;
    aritmatikaAngka2 = document.getElementById('aritmatikaAngka2').valueAsNumber;
    operatorAritmatika = document.getElementById('operatorAritmatika').value;

    hasilOperatorAritmatika = eval(aritmatikaAngka1 + operatorAritmatika + aritmatikaAngka2);

    document.getElementById("hasilOperatorAritmatika").textContent = hasilOperatorAritmatika;
};

let boolean1,boolean2,hasilOperatorLogika,OperatorLogika;
document.getElementById('buttonLogika').onclick = function(){
    boolean1 = document.getElementById('boolean1').ariaValueMax;
    boolean2 = document.getElementById('boolean2').valueAsNumber;
    operatorLogika = document.getElementById('operatorLogika').value;

    hasilOperatorAritmatika = eval(boolean1 + operatorLogika + boolean2);

    document.getElementById("hasilOperatorLogika").textContent = hasilOperatorLogika;
};