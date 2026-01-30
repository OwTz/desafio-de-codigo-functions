


// TODO: totalvitorias = total de vitórias do player
// TODO: totalderrotas = total de derrotas do player
export function ranking(totalvitorias,totalderrotas){
    return totalvitorias - totalderrotas;
}
/* TODO: 
Se vitórias for menor do que 10 = Ferro
Se vitórias for entre 11 e 20 = Bronze
Se vitórias for entre 21 e 50 = Prata
Se vitórias for entre 51 e 80 = Ouro
Se vitórias for entre 81 e 90 = Diamante
Se vitórias for entre 91 e 100= Lendário
Se vitórias for maior ou igual a 101 = Imortal 
*/
export function calcularRanking(value){

    if(value <= 10) {
        return "Ferro";
    }
    else if(value > 10 && value <=20){
        return "Bronze";
    }
    else if(value > 20 && value <= 50){
        return "Prata";
    }
    else if(value > 50 && value <= 80){
        return "ouro";
    }
    else if(value > 80 && value <= 90){
        return "Diamante";
    }
    else if(value > 90 && value <= 100){
        return  "Lendário"
    }
    else {
        return "Imortal";
    }

}

