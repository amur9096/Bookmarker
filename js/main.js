var bookmarkNameInput = document.getElementById("siteName");
var bookmarkURLInput = document.getElementById("urlName");
var bookmark = [];
if (localStorage.getItem("allBookmarks")) {
  bookmark = JSON.parse(localStorage.getItem("allBookmarks"));
  displayBookmark();
}

var bookmarkRegexInput = {
  bookmarkNameRegex: /^[A-Z][a-z]{2,}$/,
  bookmarkUrlRegex:
    /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
};

function addBookmark() {
  let isEmpty = false;

  if (bookmarkNameInput.value.trim() === "") {
    bookmarkNameInput.classList.add("is-invalid");
    bookmarkNameInput.classList.remove("is-valid");
    isEmpty = true;
  }

  if (bookmarkURLInput.value.trim() === "") {
    bookmarkURLInput.classList.add("is-invalid");
    bookmarkURLInput.classList.remove("is-valid");
    isEmpty = true;
  }

  if (isEmpty) {
    Swal.fire({
      icon: "warning",
      title: "Missing Input",
      text: "Please fill in both Site Name and Site URL!",
    });
    return;
  }

  if (
    validAllInput(bookmarkRegexInput.bookmarkNameRegex, bookmarkNameInput) &&
    validAllInput(bookmarkRegexInput.bookmarkUrlRegex, bookmarkURLInput)
  ) {
    var bookmarks = {
      name: bookmarkNameInput.value,
      url: bookmarkURLInput.value,
      index: bookmark.length,
    };

    bookmark.push(bookmarks);
    console.log(bookmark);

    //save data to localStorage
    localStorage.setItem("allBookmarks", JSON.stringify(bookmark));

    displayBookmark();

    //reset all input when we add a new bookmark
    resetAllInputs();

    Swal.fire({
      icon: "success",
      title: "Bookmark Added",
      showConfirmButton: false,
      timer: 1500,
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Invalid Input",
      text: "Please enter a valid Site Name and URL.",
    });
  }
}

function resetAllInputs() {
  bookmarkNameInput.value = "";
  bookmarkURLInput.value = "";

  bookmarkNameInput.classList.remove("is-valid");
  bookmarkNameInput.classList.remove("is-invalid");

  bookmarkURLInput.classList.remove("is-valid");
  bookmarkURLInput.classList.remove("is-invalid");
}

function displayBookmark() {
  var container = "";
  for (var i = 0; i < bookmark.length; i++) {
    container += `
            <div class="d-flex justify-content-around align-items-center border-bottom py-3 bg-white">
                <p class="mb-0">${i + 1}</p>
                <p class="mb-0">${bookmark[i].name}</p>
                <button class="btn btn-success btn-sm" onclick="window.open('${
                  bookmark[i].url
                }','_blank')"><i class="fa-solid fa-eye pe-2"></i>Visit</button>
                <button class="btn btn-danger btn-sm" onclick="confirmDelete(${i})"><i class="fa-solid fa-trash text-white pe-2"></i>Delete</button>
            </div>
      `;
  }

  document.getElementById("bookmarksContainer").innerHTML = container;
}


function confirmDelete(index) {
  const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
      confirmButton: "btn btn-success",
      cancelButton: "btn btn-danger",
    },
    buttonsStyling: false,
  });
  swalWithBootstrapButtons
    .fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
      reverseButtons: true,
    })
    .then((result) => {
      if (result.isConfirmed) {
        deleteBookmark(index);
        swalWithBootstrapButtons.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
      } else if (
        /* Read more about handling dismissals below */
        result.dismiss === Swal.DismissReason.cancel
      ) {
        swalWithBootstrapButtons.fire({
          title: "Cancelled",
          text: "Your imaginary file is safe :)",
          icon: "error",
        });
      }
    });
}

function deleteBookmark(index) {
  bookmark.splice(index, 1);
  localStorage.setItem("allBookmarks", JSON.stringify(bookmark));
  displayBookmark();
}

function validAllInput(regex, input) {
  if (regex.test(input.value)) {
    console.log("valid");

    //add valid class if the condition return true
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");

    return true;
  } else {
    console.log("invalid");

    //add invalid class if the condition return false
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");

    return false;
  }
}
