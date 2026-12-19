
let languageBtn = document.getElementById("languageBtn");

let currentLanguage = "ar";

languageBtn.onclick = function () {

    let elements = document.querySelectorAll("[data-ar]");

    if (currentLanguage === "ar") {

        elements.forEach(function (element) {

            element.innerText = element.getAttribute("data-en");

        });

        document.documentElement.lang = "en";
        document.documentElement.dir = "ltr";

        languageBtn.innerText = "عربي";

        currentLanguage = "en";

    } else {

        elements.forEach(function (element) {

            element.innerText = element.getAttribute("data-ar");

        });

        document.documentElement.lang = "ar";
        document.documentElement.dir = "rtl";

        languageBtn.innerText = "English";

        currentLanguage = "ar";

    }

};
