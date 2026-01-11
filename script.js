function checkAge(){
	let age = Number(document.getElementById("age").value);
    let status = "";
    if(age >=0 && age<=12){
        status = "You are a child"
    }else if(age >=13 && age<=19){
        status = "You are a Teenager"
    }else if(age >=20 && age<=35){
        status = "You are a Youth"
    }else if(age >=36 && age<=59){
        status = "You are an Adult"
    }else if(age >=60 ){
        status = "You are a veteran"
    }else if(age < 0){
        status = "Invalid age"
    }else{status = "You have entered an invalid age"}
    document.getElementById("result").innerHTML = status;
}