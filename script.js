function generateCertificate(){

    let name = document.getElementById("name").value;
    let course = document.getElementById("course").value;
    let date = document.getElementById("date").value;

    if(name=="" || course=="" || date==""){
        alert("Please fill all fields");
        return;
    }

    document.getElementById("studentName").innerHTML = name;
    document.getElementById("courseName").innerHTML = course;
    document.getElementById("completionDate").innerHTML = date;
}