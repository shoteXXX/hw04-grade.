// grade.js - შეფასება 0-დან 100-მდე ქულისთვის
const score  = 45;
let Grade;

if(score >= 91){
    Grade = "A";
}
else if(score >= 81){
    Grade = "B";
}   
else if(score >= 71){
    Grade = "C";
}
else if(score >= 61){
    Grade = "D";
}
else{
    Grade = "E";
}


const result =  score >= 51 ? "ჩააბარეთ" :" ვერ ჩააბარეთ";
console.log("ქულა:" + score);
console.log("შეფასება:" + Grade);
console.log("შედეგი:" + result);


switch (Grade) {
  case "A":
    console.log("შესანიშნავი შედეგია!");
    break;
  case "B":
    console.log("ძალიან კარგი შედეგია!");
    break;
  case "C":
    console.log("კარგი შედეგია!");
    break;
  case "D":
    console.log("გილოცავ, ჩააბარე!");
    break;
  case "E":
    console.log("სამწუხაროდ, ვერ ჩააბარემადენი ამდენი სწავლის მიუხედავაადდ!");
    break;
  default:
    console.log("არ გასულხართ გამოცდაზე!");
    break;
}
