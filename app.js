/* 

function createUser(){
    let card = document.getElementById('card');
    card.classList.add('show')
    fetch('https://randomuser.me/api/').then((data)=>{
        return data.json();
    }).then((data)=>{

        let user_name = data.results[0].name.first +' ' + data.results[0].name.last
        let user_age = data.results[0].dob.age;
        let user_email = data.results[0].email;
        let user_img = data.results[0].picture.large;

        let name = document.getElementById('name');
        name.innerText = user_name;
        let age = document.getElementById('age');
        age.innerText = user_age;
        let mail = document.getElementById('mail');
        mail.innerText = user_email;
        let profileImg = document.getElementById('profile-img');
        profileImg.src = user_img;


        console.log(data.results[0]);
        
    })
} */





async function createUser() {
    let data = await fetch('https://randomuser.me/api/');
    let response = await data.json();
    let result = response.results[0];
    console.log(result);

    let user_name = result.name.first +' ' + result.name.last
    let user_age = result.dob.age;
    let user_email = result.email;
    let user_img = result.picture.large;

    let name = document.getElementById('name');
    name.innerText = user_name;
    let age = document.getElementById('age');
    age.innerText = user_age;
    let mail = document.getElementById('mail');
    mail.innerText = user_email;
    let profileImg = document.getElementById('profile-img');
    profileImg.src = user_img;
}



