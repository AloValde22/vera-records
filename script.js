
// =========================================
// VERA RECORDS
// Website Interactions
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#navigation");

    function closeMenu() {
        if (!menuToggle || !navigation) return;

        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "MENU +";
    }

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.textContent = isOpen ? "CLOSE −" : "MENU +";

        });

        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

        window.addEventListener("resize", function () {

            if (window.innerWidth > 700) {
                closeMenu();
            }

        });

    }


    // ACTIVE NAVIGATION ACCESSIBILITY

    const activeLink = document.querySelector("nav a.active");

    if (activeLink) {
        activeLink.setAttribute("aria-current", "page");
    }


    // SHOP CATEGORY FILTERS

    const filterButtons = document.querySelectorAll(".filter-button");
    const productCards = document.querySelectorAll(".product-card");
    const productCount = document.querySelector("#product-count");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;
            let visibleProducts = 0;

            filterButtons.forEach(function (filter) {

                filter.classList.remove("active");
                filter.setAttribute("aria-pressed", "false");

            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            productCards.forEach(function (product) {

                const matchesCategory =
                    selectedCategory === "all" ||
                    product.dataset.category === selectedCategory;

                product.hidden = !matchesCategory;

                if (matchesCategory) {
                    visibleProducts++;
                }

            });

            if (productCount) {

                const formattedCount =
                    String(visibleProducts).padStart(2, "0");

                const label =
                    visibleProducts === 1 ? " Item" : " Items";

                productCount.textContent = formattedCount + label;

            }

        });

    });


    // PRODUCT DETAIL DIALOG

    const productDialog = document.querySelector("#product-dialog");
    const productButtons = document.querySelectorAll(".product-open");

    if (productDialog) {

        const dialogImage = document.querySelector("#dialog-image");
        const dialogName = document.querySelector("#dialog-name");
        const dialogType = document.querySelector("#dialog-type");

        const dialogDescription =
            document.querySelector("#dialog-description");

        const closeButton = document.querySelector(".dialog-close");

        productButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                dialogImage.src = button.dataset.image;
                dialogImage.alt = button.dataset.name;

                dialogName.textContent = button.dataset.name;
                dialogType.textContent = button.dataset.type;

                dialogDescription.textContent =
                    button.dataset.description;

                productDialog.showModal();

            });

        });

        closeButton.addEventListener("click", function () {

            productDialog.close();

        });

        productDialog.addEventListener("click", function (event) {

            if (event.target === productDialog) {

                const rect = productDialog.getBoundingClientRect();

                const outsideDialog =
                    event.clientX < rect.left ||
                    event.clientX > rect.right ||
                    event.clientY < rect.top ||
                    event.clientY > rect.bottom;

                if (outsideDialog) {
                    productDialog.close();
                }

            }

        });

    }

});
