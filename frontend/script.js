const dropZone = document.getElementById("drop-zone");
const fileInput = document.getElementById("file-input");
const categoriesDiv = document.getElementById("categories");

const FILE_CATEGORIES = {
  Images: [".jpg", ".jpeg", ".png", ".gif", ".bmp", ".svg", ".webp"],
  Videos: [".mp4", ".mkv", ".avi", ".mov", ".wmv"],
  Documents: [".pdf", ".docx", ".doc", ".txt", ".pptx", ".xlsx", ".csv"],
  Audio: [".mp3", ".wav", ".aac", ".flac"],
  Archives: [".zip", ".rar", ".7z", ".tar", ".gz"],
  Code: [".py", ".js", ".html", ".css", ".cpp", ".java", ".json"],
  Others: []
};

function getCategory(fileName) {
  const ext = fileName.substring(fileName.lastIndexOf(".")).toLowerCase();
  for (const [cat, exts] of Object.entries(FILE_CATEGORIES)) {
    if (exts.includes(ext)) return cat;
  }
  return "Others";
}

function displayFiles(files) {
  const categorized = {};

  [...files].forEach(file => {
    const category = getCategory(file.name);
    if (!categorized[category]) categorized[category] = [];
    categorized[category].push(file.name);
  });

  categoriesDiv.innerHTML = "";
  for (const [cat, names] of Object.entries(categorized)) {
    const div = document.createElement("div");
    div.classList.add("category");
    div.innerHTML = `<h2>${cat}</h2>` + names.map(n => `<div class="file-item">${n}</div>`).join("");
    categoriesDiv.appendChild(div);
  }
}

dropZone.addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", (e) => displayFiles(e.target.files));

dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.style.borderColor = "#4caf50";
});
dropZone.addEventListener("dragleave", () => {
  dropZone.style.borderColor = "#00bcd4";
});
dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.style.borderColor = "#00bcd4";
  const files = e.dataTransfer.files;
  displayFiles(files);
});
