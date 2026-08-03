
console.log("JavaScript connected successfully");

// API address

const apiUrl = "https://api.disneyapi.dev/character";

// HTML elements

const charactersList = document.getElementById("characters-list");

const statusMessage = document.getElementById("status-message");


// Request the information from the Disney API

fetch(apiUrl)

    .then((response) => {

        // Verify that the request was successful

        if (!response.ok) {
            throw new Error("The API request was not successful");
        }

        // Convert the response into JavaScript data

        return response.json();
    })

    .then((data) => {

        // Get the array of characters from the JSON

        const disneyCharacters = data.data;

        // Hide the loading message

        statusMessage.style.display = "none";

        // Create one card for each character

        disneyCharacters.forEach((character) => {

            const characterCard = document.createElement("article");

            characterCard.classList.add("character-card");


            // Add the image or a placeholder

            if (character.imageUrl) {

                const characterImage = document.createElement("img");

                characterImage.src = character.imageUrl;

                characterImage.alt = `Image of ${character.name}`;

                characterCard.appendChild(characterImage);

            } else {

                const imagePlaceholder = document.createElement("div");

                imagePlaceholder.classList.add("image-placeholder");

                imagePlaceholder.textContent = "Image not available";

                characterCard.appendChild(imagePlaceholder);
            }


            // Create the information container

            const characterInfo = document.createElement("div");

            characterInfo.classList.add("character-info");


            // Create the character name

            const characterName = document.createElement("h3");

            characterName.textContent = character.name;


            // Get the first film or show a default message

            const characterFilm = document.createElement("p");

            const firstFilm = character.films[0] || "No film information";

            characterFilm.textContent = `Film: ${firstFilm}`;


            // Get the first TV show or show a default message

            const characterShow = document.createElement("p");

            const firstShow =
                character.tvShows[0] || "No TV show information";

            characterShow.textContent = `TV show: ${firstShow}`;


            // Add the information to its container

            characterInfo.appendChild(characterName);

            characterInfo.appendChild(characterFilm);

            characterInfo.appendChild(characterShow);


            // Add the information to the card

            characterCard.appendChild(characterInfo);


            // Add the finished card to the page

            charactersList.appendChild(characterCard);
        });
    })

    .catch((error) => {

        console.error("Error loading Disney characters:", error);

        statusMessage.textContent =
            "Unable to load the characters. Please check the API address or your internet connection.";
    });