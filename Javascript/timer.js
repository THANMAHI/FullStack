
// const IntervalName = setInterval(function(){
//     time = time-1;
//     document.getElementsByClassName("minutes")[0].innerText = parseInt(time/60);
//     document.getElementsByClassName("seconds")[0].innerHTML= time%60;
// },1000);



// function fun(){
//     setTimeout(function(){
//         clearInterval(IntervalName);
//     },1000);
// }
var time = 3;
var IntervalName;
function fun1(){
    IntervalName = setInterval(function(){
    if(time>0){
        time = time-1;
        document.getElementsByClassName("minutes")[0].innerText = parseInt(time/60);
        document.getElementsByClassName("seconds")[0].innerHTML= time%60;
        }
    else {
           if(time==0) alert("Want to restart");
            clearInterval(IntervalName); // Stop timer when it hits 0
            document.getElementsByClassName("one")[0].innerText = "ReStart"; 
            time=60;
            fun1()// Optional: change button text
        }
},1000);
}

function fun2(){
    var some = document.getElementsByClassName("two")[0];
    
    if(some.innerText==="Pause"){
        some.innerText = "Resume";
        clearInterval(IntervalName);
    }
    else if(some.innerText==="Resume"){
        some.innerText="Pause";
        fun1();
    }
}