// Selectors
const siteNameInput = document.getElementById("bookmarkName");
const siteURLInput = document.getElementById("bookmarkURL");
const submitBtn = document.getElementById("submitBtn");
const tableContent = document.getElementById("tableContent");
const errorModal = document.getElementById("errorModal");
const closeModalBtn = document.getElementById("closeModal");

// State
let bookmarks = [];

// Initialize from localStorage
if (localStorage.getItem("bookmarks") !== null) {
    bookmarks = JSON.parse(localStorage.getItem("bookmarks"));
    displayBookmarks();
}

// Add Bookmark
submitBtn.addEventListener("click", function () {
    const bookmark = {
        name: siteNameInput.value,
        url: siteURLInput.value
    };

    if (validate(bookmark.name, bookmark.url)) {
        bookmarks.push(bookmark);
        localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
        displayBookmarks();
        clearForm();
        
        // Remove validation classes if any
        siteNameInput.classList.remove("is-valid");
        siteURLInput.classList.remove("is-valid");
    } else {
        errorModal.classList.remove("d-none");
    }
});

// Display Bookmarks
function displayBookmarks() {
    let content = "";
    for (let i = 0; i < bookmarks.length; i++) {
        content += `
            <tr>
                <td>${i + 1}</td>
                <td>${bookmarks[i].name}</td>
                <td>
                    <button onclick="visitBookmark(${i})" class="btn btn-visit px-3 py-2">
                        <i class="fa-solid fa-eye me-1"></i> Visit
                    </button>
                </td>
                <td>
                    <button onclick="deleteBookmark(${i})" class="btn btn-delete px-3 py-2">
                        <i class="fa-solid fa-trash-can me-1"></i> Delete
                    </button>
                </td>
            </tr>
        `;
    }
    tableContent.innerHTML = content;
}

// Delete Bookmark
function deleteBookmark(index) {
    bookmarks.splice(index, 1);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    displayBookmarks();
}

// Visit Bookmark
function visitBookmark(index) {
    let url = bookmarks[index].url;
    // Ensure the URL starts with http:// or https://
    if (!url.match(/^https?:\/\//)) {
        url = "https://" + url;
    }
    window.open(url, "_blank");
}

// Clear Form
function clearForm() {
    siteNameInput.value = "";
    siteURLInput.value = "";
}

// Validation
function validate(name, url) {
    const nameRegex = /^.{3,}$/;
    // URL Regex: protocol? domain.extension/path
    const urlRegex = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(\/\S*)?$/;

    return nameRegex.test(name) && urlRegex.test(url);
}

// Real-time validation feedback (Optional but premium)
siteNameInput.addEventListener("input", function() {
    if (/^.{3,}$/.test(siteNameInput.value)) {
        siteNameInput.classList.add("is-valid");
        siteNameInput.classList.remove("is-invalid");
    } else {
        siteNameInput.classList.add("is-invalid");
        siteNameInput.classList.remove("is-valid");
    }
});

siteURLInput.addEventListener("input", function() {
    const urlRegex = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(\/\S*)?$/;
    if (urlRegex.test(siteURLInput.value)) {
        siteURLInput.classList.add("is-valid");
        siteURLInput.classList.remove("is-invalid");
    } else {
        siteURLInput.classList.add("is-invalid");
        siteURLInput.classList.remove("is-valid");
    }
});

// Close Modal
closeModalBtn.addEventListener("click", function () {
    errorModal.classList.add("d-none");
});

// Close Modal on clicking outside
errorModal.addEventListener("click", function(e) {
    if (e.target === errorModal) {
        errorModal.classList.add("d-none");
    }
});
