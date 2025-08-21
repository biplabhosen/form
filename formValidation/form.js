class Form {
    static formSubmit () {

        let form = document.getElementById("form");
        form.addEventListener("submit", (event) => {
            event.preventDefault()
            let name = form.name.value;
            let email = form.email.value;
            let phone = form.phone.value;
            let gender = form.gender.value;
            let city = form.city.value;
            let comment = form.comment.value;
            let subjects = form.subject;
            let selectedSubject = "";

            subjects.forEach(subject => {
                if (subject.checked) {
                    selectedSubject += subject.value + " ";
                }
            });

            let w = open("", "_blank", "width=400,height= 400")
            w.document.write(`<p>Name: ${name}<br></p>`)
            w.document.write(`<p>Email: ${email}<br></p>`)
            w.document.write(`<p>Phone: ${phone}<br></p>`)
            w.document.write(`<p>Gender: ${gender}<br></p>`)
            w.document.write(`<p>City: ${city}<br></p>`)
            w.document.write(`<p>Subject: ${selectedSubject}<br></p>`)
            w.document.write(`<p>Comment: ${comment}</p>`)
            w.document.write(`<button onclick = "self.close()">Close</button>`)
            w.document.write(`<button onclick= "print()">Print</button>`)
            
            
        });
    };



    static nameValidation () {
            let name = document.getElementById("name").value;
            
            
            let pattern = /^[a-zA-Z .]{3,16}$/
            
            if (pattern.test(name)) {
                document.getElementById("name").style.border= "1px solid green"
                document.getElementsByClassName("namevalidation")[0].style.display="none";
            } else {
                document.getElementsByClassName("namevalidation")[0].style.display="block";
                document.getElementById("name").style.border= "1px solid red"
                
            }
    }


    
    static emailValidation () {
            let email = document.getElementById("email").value;
            
            let pattern = /^[a-zA-Z0-9._]{3,16}[@][a-zA-Z]{3,}[.][a-zA-Z]{2,}$/
            
            if (pattern.test(email)) {
                document.getElementById("email").style.border= "1px solid green"
                document.getElementsByClassName("emailvalidation")[0].style.display="none";
            } else {
                document.getElementsByClassName("emailvalidation")[0].style.display="block";
                document.getElementById("email").style.border= "1px solid red"
                
            }
    }


    static phoneValidation () {
            let phone = document.getElementById("phone").value;
            
            let pattern = /^01[3-9]{1}\d{8}$/
            
            if (pattern.test(phone)) {
                document.getElementById("phone").style.border= "1px solid green"
                document.getElementsByClassName("phonevalidation")[0].style.display="none";
            } else {
                document.getElementsByClassName("phonevalidation")[0].style.display="block";
                document.getElementById("phone").style.border= "1px solid red"
                
            }
    }









}