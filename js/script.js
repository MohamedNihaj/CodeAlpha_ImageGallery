const images = [
    // NATURE - 6 Images
    { src: "images/nature/nature1.jpg", category: "nature", title: "Mountain" },
    { src: "images/nature/nature2.jpg", category: "nature", title: "Forest" },
    { src: "images/nature/nature3.jpg", category: "nature", title: "Waterfall" },
    { src: "images/nature/nature4.jpeg", category: "nature", title: "Lake" },
    { src: "images/nature/nature5.jpg", category: "nature", title: "Sunset" },
    { src: "images/nature/nature6.jpg", category: "nature", title: "Green Valley" },

    // CITY - 6 Images
    { src: "images/city/city1.jpg", category: "city", title: "New York" },
    { src: "images/city/city2.jpg", category: "city", title: "London" },
    { src: "images/city/city3.jpg", category: "city", title: "Tokyo" },
    { src: "images/city/city4.jpg", category: "city", title: "Dubai" },
    { src: "images/city/city5.jpg", category: "city", title: "Paris" },
    { src: "images/city/city6.jpg", category: "city", title: "Night City" },

    // WILDLIFE - 6 Images
    { src: "images/wildlife/animal1.jpg", category: "wildlife", title: "Lion" },
    { src: "images/wildlife/animal2.jpg", category: "wildlife", title: "Elephant" },
    { src: "images/wildlife/animal3.jpg", category: "wildlife", title: "Tiger" },
    { src: "images/wildlife/animal4.jpg", category: "wildlife", title: "Deer" },
    { src: "images/wildlife/animal5.jpg", category: "wildlife", title: "Peacock" },
    { src: "images/wildlife/animal6.jpg", category: "wildlife", title: "Eagle" }
];


/* ==========================================
   2. SELECT HTML ELEMENTS
========================================== */

const galleryGrid = document.getElementById("galleryGrid");

const filterButtons = document.querySelectorAll(".filter-btn");

const photoCount = document.getElementById("photoCount");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxTitle = document.getElementById("lightboxTitle");

const lightboxCategory = document.getElementById("lightboxCategory");

const lightboxCounter = document.getElementById("lightboxCounter");

const closeBtn = document.getElementById("closeBtn");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");


/* ==========================================
   3. CURRENT GALLERY VARIABLES
========================================== */

let currentImages = [...images];

let currentIndex = 0;


/* ==========================================
   4. DISPLAY GALLERY
========================================== */

function displayGallery(imageList) {

    galleryGrid.innerHTML = "";

    photoCount.textContent =
        `${imageList.length} PHOTOGRAPHS`;

    imageList.forEach((image, index) => {

        const card = document.createElement("div");

        card.classList.add("gallery-card");

        card.innerHTML = `
            <img
                src="${image.src}"
                alt="${image.alt}"
                loading="lazy"
            >

            <div class="image-overlay">
                <h3>${image.title}</h3>
                <p>${image.category}</p>
            </div>
        `;

        card.addEventListener("click", function () {

            openLightbox(index);

        });

        // Handle broken image paths
        const img = card.querySelector("img");

        img.addEventListener("error", function () {

            img.alt = "Image could not be loaded";

            card.classList.add("image-error");

        });

        galleryGrid.appendChild(card);

    });

}


/* ==========================================
   5. FILTER GALLERY
========================================== */

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        const category = button.dataset.filter;

        // Remove active class from all buttons
        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        // Add active class to clicked button
        button.classList.add("active");

        // Filter images
        if (category === "all") {

            currentImages = [...images];

        } else {

            currentImages = images.filter(image => {

                return image.category === category;

            });

        }

        // Display filtered images
        displayGallery(currentImages);

    });

});


/* ==========================================
   6. OPEN LIGHTBOX
========================================== */

function openLightbox(index) {

    currentIndex = index;

    showImage();

    lightbox.classList.add("show");

    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

}


/* ==========================================
   7. SHOW IMAGE IN LIGHTBOX
========================================== */

function showImage() {

    const image = currentImages[currentIndex];

    lightboxImage.src = image.src;

    lightboxImage.alt = image.alt;

    lightboxTitle.textContent = image.title;

    lightboxCategory.textContent = image.category;

    lightboxCounter.textContent =
        `${currentIndex + 1} / ${currentImages.length}`;

}


/* ==========================================
   8. NEXT IMAGE
========================================== */

function nextImage() {

    currentIndex++;

    if (currentIndex >= currentImages.length) {

        currentIndex = 0;

    }

    showImage();

}


/* ==========================================
   9. PREVIOUS IMAGE
========================================== */

function previousImage() {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = currentImages.length - 1;

    }

    showImage();

}


/* ==========================================
   10. CLOSE LIGHTBOX
========================================== */

function closeLightbox() {

    lightbox.classList.remove("show");

    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


/* ==========================================
   11. BUTTON EVENT LISTENERS
========================================== */

nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", previousImage);

closeBtn.addEventListener("click", closeLightbox);


/* ==========================================
   12. CLICK OUTSIDE TO CLOSE
========================================== */

lightbox.addEventListener("click", function (event) {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


/* ==========================================
   13. KEYBOARD NAVIGATION
========================================== */

document.addEventListener("keydown", function (event) {

    if (!lightbox.classList.contains("show")) {

        return;

    }

    if (event.key === "ArrowRight") {

        nextImage();

    }

    if (event.key === "ArrowLeft") {

        previousImage();

    }

    if (event.key === "Escape") {

        closeLightbox();

    }

});


/* ==========================================
   14. INITIALIZE GALLERY
========================================== */

displayGallery(images);
