// Capture Html elements - Form
// addEventListener - Form
// Validation / checks
// Create Image element
// attach filename to src attribute
// style it with css
// Catch the photo div
// Append the new image 

const uploadForm = document.querySelector("#upload-form")

uploadForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const file = document.querySelector("#photo").files[0];

    if (!file) {
        alert("Please select a file to upload.");
        return;
    }

    if(file) {
        const formData = new FormData();
        formData.append("photo", file);

        try {
            // reading the file as a dat URL using 
            //
            const reader = new FileReader();
            reader.onload = function (event) {
                const imgElement = document.createElement("img");
                imgElement.src = event.target.result;

                imgElement.style.maxWidth = "100%";
                imgElement.style.height = "100%";
                imgElement.style.objectFit = "cover";
                imgElement.style.borderRadius = "10px";

                const photoDiv = document.querySelector(".photo");
                photoDiv.innerHTML =""; // Clear previous images
                photoDiv.append(imgElement);
            };
            reader.readAsDataURL(file);

        } catch (error) {
            console.error("Error uploading file:", error)
            alert("Error uploasing file : " + error.message);
        }
    }

})