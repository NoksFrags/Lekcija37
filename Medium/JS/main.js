let tabs = document.querySelectorAll(".content");

function showTab(id) {
    for (let i = 0; i < tabs.length; i++) {
        tabs[i].style.display = "none";
    }

    document.getElementById(id).style.display = "block";
}

showTab("html");