let inp = document.getElemantById("disply")




function getnumber(number){
    console.log(number)
    inp.value += number;
 }
  function calculate(){
    let answer = eval(inp.value);
    console.log(answer);
    inp.value =  answer;
  }
  function clearall(){
    inp.value ="";
  }
