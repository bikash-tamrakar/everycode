function getanswer(){


 
    const check={
        aaa:"kathmandu",
        bbb: "mountEverest",
        ccc: "nepali",
ddd: "Koshi",
eee: "non_rectangular",
    }



 let score = 0;

    let q1 = document.querySelector('input[name="aaa"]:checked');
    let q2 = document.querySelector('input[name="bbb"]:checked');
    let q3 = document.querySelector('input[name="ccc"]:checked');
    let q4 = document.querySelector('input[name="ddd"]:checked');
    let q5 = document.querySelector('input[name="eee"]:checked');


    if(q1.value === check.aaa) score++;
    if(q2.value === check.bbb) score++;
    if(q3.value === check.ccc) score++;
    if(q4.value === check.ddd) score++;
    if(q5.value === check.eee) score++;

    alert("Your total score is: " + score + "/5");
}