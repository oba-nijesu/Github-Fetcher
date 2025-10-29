//Main Variables

let theInput = document.querySelector(".get-repos input");
let getButton = document.querySelector(".get-button");
let reposData = document.querySelector('.show-data');


getButton.onclick = function() {

    getRepos();

};

//Get Repos Function
function getRepos() {

    if (theInput.value == "") {

        reposData.innerHTML = "<span>Please Write Github Username.</span>";

    } else {

      fetch(`https://api.github.com/users/${theInput.value}/repos`)

        .then((response) => response.json())

        .then((repositories) => {

          // Empty The Container
          reposData.innerHTML = '';


          //Loop on Repositories
          repositories.forEach(repo => {

            // Create The Main Div Element
            let mainDiv = document.createElement("div");

            //Create Repo Name Text
            let repoName = document.createTextNode(repo.name);

            //Append The Text To Main Div
            mainDiv.appendChild(repoName);

            // Create Repo URL Anchor
            let theURL = document.createElement('a');

            //Create Repo URL Text
            let theURLText = document.createTextNode("Visit");

            //Append The Repo URL Text To Anhor
            theURL.appendChild(theURLText)

            //Add the hypertext reference "href"
            theURL.href = `https://github.com/${theInput.value}/${repo.name}`;

            //Set Attribute Blank
            theURL.setAttribute('target', '_blank');

            // Append url Anchor To Main Div
            mainDiv.appendChild(theURL);

            // Create stars count span
            let starsSpan = document.createElement("span");

            //Create The Stars Count Text
            let starsText = document.createTextNode(`Stars: ${repo.stargazers_count}`);

            //Add Stars Count Text To Stars Span
            starsSpan.appendChild(starsText);

            //Append Stars Count Span To Main Div
            mainDiv.appendChild(starsSpan);

            // Add Class on Main Div
            mainDiv.className = 'repo-box';


            // Append The Main Div To Container
            reposData.appendChild(mainDiv)


          });

        });

    }

}