// Smooth scroll to gallery
function scrollToGallery() {
  document.getElementById("gallery").scrollIntoView({ behavior: "smooth" });
}

// Show image modal
document.querySelectorAll('.gallery-container .card img').forEach(img => {
  img.onclick = function() {
    document.getElementById('imgModal').style.display = "block";
    document.getElementById('imgFull').src = this.src;
    document.getElementById('imgFull').alt = this.alt;
  };
});
function closeImgModal() {
  document.getElementById('imgModal').style.display = "none";
}

// Show image modal with download link update
document.querySelectorAll('.gallery-container .card img').forEach(img => {
  img.onclick = function() {
    const modal = document.getElementById('imgModal');
    const modalImg = document.getElementById('imgFull');
    const downloadBtn = document.getElementById('downloadBtn');
    modal.style.display = "block";
    modalImg.src = this.src;
    modalImg.alt = this.alt || '';
    downloadBtn.href = this.src;          // set download link href
    downloadBtn.download = this.alt || 'image';  // default filename
  };
});

function closeImgModal() {
  document.getElementById('imgModal').style.display = "none";
}
