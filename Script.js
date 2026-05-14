const minIncomeForDuplex = 6000; 
const minCreditScoreForDuplex = 700; 
const minIncomeForCondo = 4500; 
const minCreditScoreForCondo = 600; 
const minIncomeForCar = 30000; 
const minCreditScoreForCar = 650; 

function getmessage(annualIncome, creditScore) {
    if (creditScore >= minCreditScoreForDuplex && annualIncome >= minIncomeForDuplex) {
        return "You qaulify for a duplex , condo, and car loan."
     } else if (annualIncome >= minIncomeForCondo && creditScore >= minCreditScoreForCar) {
        return "You qaulify for a condo and car loan."
    } else if (annualIncome >= minIncomeForCar && creditScore >= minCreditScoreForCar) {
        return "You qualify for a car loan."
    } else {
        return "You don't qualify for any loans."
    }
}

const duplexLoanMsg = getLoanMessage(85000, 850);
const condoLoanMsg = getLoanMessage(65000, 690);
const carLoanMsg = getLoanMessage(45000, 660);
const noLoanMsg = getLoanMessage(25000, 550);

console.log(duplexLoanMsg);
console.log(condoLoanMsg);
console.log(carLoanMsg);
console.log(noLoanMsg);