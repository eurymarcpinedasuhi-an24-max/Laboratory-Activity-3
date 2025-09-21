function calculateGrade(score) {
    if (score >= 90)
        return 'A';
    else if (score >= 80 && score <= 89)
        return 'B';
    else if (score >= 70 && score <= 79)
        return 'C';
    else if (score >= 60 && score <= 69)
        return 'D';
    else if (score < 60)
        return 'F';
}

function showStars(rows) {
    //start with one (not zero to print a star on the first line)
    for (let i = 1; i <= rows; i++) {
        //create variable storage for the stars
        let toprint = '';

        //add a space
        for (let j = 0; j < rows - i; j++) {
            toprint += ' ';
        }

        //add the number of stars
        for (let k = 0; k < i; k++) {
            toprint += '* ';
        }

        //print the row
        console.log(toprint);
    }
}

function isPrime(n) {
    //if less than 2, then return not prime
    if (n < 2) return 'not Prime';

    //if number is 2, then return prime
    if (n == 2) return 'Prime';

    //find the number's square root and remove the decimals(floor)
    //since half of the pair of the factors of a number can be found under it's square root
    squareRoot = Math.floor(Math.sqrt(n));

    //check starting from 3 if the number is divisible by the smaller numbers
    //if it is, then return not prime
    for (let i = 3; i <= squareRoot; i += 2) {
        if (n % i == 0) return 'not Prime';
    }

    //if not prime, then return prime
    return 'Prime';
}

function multiplicationTable(n) {
    //print the title
    console.log("Multiplication table of " + n);

    //loop from 1 - 10
    for (let i = 1; i <= 10; i++) {
        //print each multiples
        console.log(n + " x " + i + " = " + n * i);
    }
}


let base_number;

//calcualte grade
base_number = 2 * 10 + 5;
console.log(base_number + " -> " + calculateGrade(base_number));

//draw triangle stars
base_number = 2 * 2;
showStars(base_number);

//check if prime
base_number = 2 + 10;
console.log(base_number + " -> " + isPrime(base_number));

//create  multiplication table
base_number = 2;
multiplicationTable(base_number);