function showFilter() {
    let filterForm = document.getElementById("filterContent");
    let addForm = document.getElementById("newContent");
    if (filterForm.style.display === "block") {
        filterForm.style.display = "none";
    } else {
        filterForm.style.display = "block";
        addForm.style.display = "none";
    }
}

function showAddNew() {
    let filterForm = document.getElementById("filterContent");
    let addForm = document.getElementById("newContent");
    if (addForm.style.display === "block") {
        addForm.style.display = "none";
    } else {
        addForm.style.display = "block";
        filterForm.style.display = "none";
    }           

}

function addNewArticle() {

    let title = document.getElementById("inputHeader").value;
    let text  = document.getElementById("inputArticle").value;
    let type = "";
    let label = "";

    if (document.getElementById("opinionRadio").checked) {
        type = "opinion";
        label = "Opinion";
    }
    else if (document.getElementById("recipeRadio").checked) {
        type = "recipe";
        label = "Recipe";
    }
    else if (document.getElementById("lifeRadio").checked) {
        type = "update";
        label = "Update";
    }
    else {
        alert("Please select an article type.");
        return;
    }

    if (title === "" || text === "") {
        alert("Please complete all fields.");
        return;
    }

    let article = document.createElement("article");
    article.classList.add(type);
    article.innerHTML = `
        <span class="marker">${label}</span>
        <h2>${title}</h2>
        <p>${text}</p>
        <p><a href="moreDetails.html">Read more...</a></p>
    `;
    document.getElementById("articleList").append(article);
    document.getElementById("inputHeader").value = "";
    document.getElementById("inputArticle").value = "";
    document.querySelectorAll("input[name='articleType']").forEach(r => r.checked = false);
    filterArticles();

    
}

function filterArticles() {

    let showOpinion = document.getElementById("opinionCheckbox").checked;
    let showRecipe  = document.getElementById("recipeCheckbox").checked;
    let showUpdate  = document.getElementById("updateCheckbox").checked;

    let articles = document.querySelectorAll("#articleList article");

    articles.forEach(article => {

        if (article.classList.contains("opinion")) {
            article.style.display = showOpinion ? "block" : "none";
        }

        if (article.classList.contains("recipe")) {
            article.style.display = showRecipe ? "block" : "none";
        }

        if (article.classList.contains("update")) {
            article.style.display = showUpdate ? "block" : "none";
        }

    });
}


