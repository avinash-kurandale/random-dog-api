const dogBtn = document.getElementById("dogBtn");
const dogImg = document.getElementById("dogImg");


dogBtn.addEventListener("click" , async() => {
    try{
        const res = await fetch("https://dog.ceo/api/breeds/image/random");
        const data = await res.json();
        dogImg.src = data.message;
    } catch(error){
        console.error("Error fetching dog images :" , error);
    }
})

