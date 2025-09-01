var bookmarks = [];
var siteNameInput;
var urlInput;
var submitBtn;
var container;

window.onload = function () {
  siteNameInput = document.getElementById("siteName");
  urlInput = document.getElementById("urlName");
  submitBtn = document.getElementById("submitBtn");
  container = document.getElementById("bookmarksContainer");

  submitBtn.onclick = addBookmark;

  loadData();
  showBookmarks();
};

function isValidURL(url) {
  if (!url.includes(".")) return false;
  if (url.includes(" ")) return false;
  return true;
}

function addBookmark() {
  var siteName = siteNameInput.value;
  var siteURL = urlInput.value;

  if (siteName == "") {
    alert("Please enter site name");
    return;
  }

  if (siteURL == "") {
    alert("Please enter website URL");
    return;
  }

  if (!isValidURL(siteURL)) {
    alert("Please enter a valid URL");
    return;
  }

  if (siteURL.indexOf("http") !== 0) {
    siteURL = "http://" + siteURL;
  }

  var bookmark = {
    name: siteName,
    url: siteURL,
  };

  bookmarks.push(bookmark);

  siteNameInput.value = "";
  urlInput.value = "";

  saveData();
  showBookmarks();
  alert("Bookmark added successfully!");
}

function showBookmarks() {
  var html = "";

  if (bookmarks.length == 0) {
    html = '<p class="text-center py-4">No bookmarks yet!</p>';
  } else {
    for (var i = 0; i < bookmarks.length; i++) {
      html +=
        '<div class="d-flex justify-content-around align-items-center border-bottom py-3 bg-white">';
      html += '<p class="mb-0">' + (i + 1) + "</p>";
      html += '<p class="mb-0">' + bookmarks[i].name + "</p>";
      html +=
        '<button class="btn btn-success btn-sm" onclick="visitSite(' +
        i +
        ')"><i class="fa-solid fa-eye pe-2"></i>Visit</button>';
      html +=
        '<button class="btn btn-danger btn-sm" onclick="deleteSite(' +
        i +
        ')"><i class="fa-solid fa-trash text-white pe-2"></i>Delete</button>';
      html += "</div>";
    }
  }

  container.innerHTML = html;
}

function visitSite(index) {
  window.open(bookmarks[index].url, "_blank");
}

function deleteSite(index) {
  if (confirm("Are you sure you want to delete this bookmark?")) {
    bookmarks.splice(index, 1);
    saveData();
    showBookmarks();
  }
}

function saveData() {
  localStorage.setItem("myBookmarks", JSON.stringify(bookmarks));
}

function loadData() {
  var data = localStorage.getItem("myBookmarks");
  if (data) {
    bookmarks = JSON.parse(data);
  }
}
