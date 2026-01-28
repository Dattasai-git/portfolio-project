

function submit_information(){
    let email_id=document.getElementById( "email_of_input").value;
        if (email_id ==" "){
            email_id.innerhtml="hello"
        }
        else{
            console.log(email_id)
        }
    let name_id=document.getElementById("name_of_input").value;
    let number_id=document.getElementById("number_of_user").value;
    let message_id=document.getElementById("user_of_message").value;
    let user_contacted_me = {
        Email: email_id,
        Name: name_id,
        Mobile_Number:number_id,
        User_message : message_id,
        time: new Date()
    };
    console.log(user_contacted_me);
};