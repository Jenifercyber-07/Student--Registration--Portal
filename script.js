const form = document.getElementById("registrationForm");
const tableBody = document.querySelector("#studentTable tbody");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let department = document.getElementById("department").value;
    let course = document.getElementById("course").value;
    let dob = document.getElementById("dob").value;
    let address = document.getElementById("address").value.trim();

    let gender = "";
    let genderList = document.getElementsByName("gender");

    for (let i = 0; i < genderList.length; i++) {
        if (genderList[i].checked) {
            gender = genderList[i].value;
        }
    }

    let skills = [];
    let skillList = document.querySelectorAll('input[type="checkbox"]');

    skillList.forEach(function (skill) {
        if (skill.checked) {
            skills.push(skill.value);
        }
    });

    if (
        name == "" ||
        email == "" ||
        mobile == "" ||
        gender == "" ||
        department == "" ||
        course == "" ||
        dob == "" ||
        address == ""
    ) {
        alert("Please fill all the fields.");
        return;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Invalid Email Address");
        return;
    }

    let mobilePattern = /^[0-9]{10}$/;

    if (!mobilePattern.test(mobile)) {
        alert("Mobile Number must contain exactly 10 digits");
        return;
    }

    let birthDate = new Date(dob);
    let today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    let month = today.getMonth() - birthDate.getMonth();

    if (
        month < 0 ||
        (month === 0 && today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    if (age < 18) {
        alert("Age must be greater than or equal to 18");
        return;
    }

    let row = tableBody.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = email;
    row.insertCell(2).innerHTML = mobile;
    row.insertCell(3).innerHTML = gender;
    row.insertCell(4).innerHTML = department;
    row.insertCell(5).innerHTML = course;
    row.insertCell(6).innerHTML = skills.join(", ");
    row.insertCell(7).innerHTML = dob;
    row.insertCell(8).innerHTML = address;

   
    form.reset();

});