// Select the Target Element
const appContainer = document.getElementById('app');
const generateBtn = document.getElementById('generatebtn');

let toggle = true;
//Create New Elements
function createProfileCard() {

const profileCard = document.createElement('div');
//add classes
profileCard.className='profile-card';

//Profile Image
const profileImage=document.createElement('img');
//add image to   created element
profileImage.src = "apple.jpg";
 
//create heading element

const profileName=document.createElement('h2');
profileName.textContent="John Doe";

//create paragraph element

const profileDescription=document.createElement('p');
profileDescription.textContent="A passionate Web Developer with experience in Js .";

profileCard.appendChild(profileImage);
profileCard.appendChild(profileName);
profileCard.appendChild(profileDescription);
appContainer.appendChild(profileCard);


}
function createProfileCards(){
const profileCards = document.createElement("div");
//add classes
profileCards.className = "profile-card";

//Profile Image
const profileImages = document.createElement("img");
//add image to   created element
profileImages.src = "women.jpg";

//create heading element

const profileNames = document.createElement("h2");
profileNames.textContent = "Isha";

//create paragraph element

const profileDescriptions = document.createElement("p");
profileDescriptions.textContent =
  "A Flutter Developer .";


profileCards.appendChild(profileImages);
profileCards.appendChild(profileNames);
profileCards.appendChild(profileDescriptions);
appContainer.appendChild(profileCards);
}

generateBtn.addEventListener('click', () => {
    if(toggle){
        createProfileCard();
    }
    else{
        createProfileCards();
    }
    toggle = !toggle;
});
