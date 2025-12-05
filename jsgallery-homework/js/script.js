
function upDate(previewPic) {
    var imageDiv = document.getElementById('image');
    imageDiv.style.backgroundImage = 'url("' + previewPic.src + '")';
    imageDiv.textContent = previewPic.alt || '';
}

function unDo() {
    var imageDiv = document.getElementById('image');
    imageDiv.style.backgroundImage = '';
    imageDiv.textContent = 'Hover over an image below to display here.';
}

document.addEventListener('DOMContentLoaded', function () {
    var previews = document.querySelectorAll('.preview');
    previews.forEach(function (img) {
        img.addEventListener('focus', function () { upDate(img); });
        img.addEventListener('blur', unDo);
    });
});
