let form=document.getElementById("loanForm");
form.addEventListener("submit",function(e){
    e.preventDefault();
    let isvalid=true;

    let name=document.getElementById("name").value;
    let age=document.getElementById("age").value;
    let salary=document.getElementById("salary").value;
    let loanamount=document.getElementById("amount").value;
    let duration=document.getElementById("loanDuration").value;


    let nameError=document.getElementById("nameError");
    let ageError=document.getElementById("ageError");
    let salaryError=document.getElementById("salaryError");
    let amountError=document.getElementById("amountError");
    let durationError=document.getElementById("durationError");
    let successMsg=document.getElementById("successMsg");
    let patern=/^[A-Za-z]+$/;


    nameError.innerHTML="";
    ageError.innerHTML="";
    salaryError.innerHTML="";
    amountError.innerHTML="";
    durationError.innerHTML="";


    if(name===""){
        nameError.innerText="Applicant name must not be empty";
        isvalid=false;
    }
    else if(name.length<3){
        nameError.innerText="Name contain Minimum 3 characters";
        isvalid=false;
    }
    else{
        if(!patern.test(name)){
            nameError.innerText="Only alphabets allowed";
            isvalid=false;
        }
    }
    if(age===""){
        ageError.innerText="Age not be empty";
        isvalid=false;
    }
    else if(age<21 || age>60){
        ageError.innerText="Age Must be between 21 and 60";
        isvalid=false;
    }
    if(salary===""){
        salaryError.innerText="Salary Must not be empty";
        isvalid=false;
    }
    else if(isNaN(salary)){
        salaryError.innerText="Salary must be a number";
        isvalid=false;
    }
    else{
        if(salary<10000){
            salaryError.innerText="Salary Must be greater than 10,000";
            isvalid=false;
        }
    }
    if(loanamount===""){
        amountError.innerText="Amount Must not be empty";
        isvalid=false;
    }
    else if(isNaN(loanamount)){
        amountError.innerText="Amount Must be a number";
        isvalid=false;
    }
    else{
        if(Number(loanamount)>=20*Number(salary)){
            amountError.innerText="Must be less than or equal to 20 times the monthly salary";
            isvalid=false;
        }
    }
    if(duration===""){
        durationError.innerText="Must not be empty";
        isvalid=false;
    }
    else if(duration<1 || duration>30){
        durationError.innerText="Must be between 1 and 30 years";
        isvalid=false;
    }



    if(isvalid){
      
    let ageNum = Number(age);
    let salaryNum = Number(salary);
    let loanNum = Number(loanamount);
    let durationNum = Number(duration);

    let annualIncome = salaryNum * 12;

    let eligibility;
    if(ageNum>=21 && ageNum<=60 && loanNum<=20*salaryNum){
        eligibility="Eligible";
    }else{
        eligibility="Not Eligible";
    }

    let totalPayable = loanNum + (loanNum * 0.10 * durationNum);

    let emi = totalPayable / (durationNum * 12);

    let emiCategory;

    if(emi <= 0.30 * salaryNum){
        emiCategory="Safe";
    }else if(emi <= 0.50 * salaryNum){
        emiCategory="Risky";
    }else{
        emiCategory="Not Recommended";
    }

    document.getElementById("dName").innerText = name;
    document.getElementById("dAnnual").innerText = annualIncome;
    document.getElementById("dEligibility").innerText = eligibility;
    document.getElementById("dTotal").innerText = totalPayable;
    document.getElementById("dEMI").innerText = emi;
    document.getElementById("dCategory").innerText = emiCategory;


        successMsg.innerHTML="Values Submitted Successfully";
    }
 })