// Lấy khu vực hiển thị thông tin
const display = document.getElementById("display");

// Lấy tất cả hình ảnh trong gallery
const images = document.querySelectorAll(".gallery img");

// Nội dung ban đầu
const originalText =
    "Di chuột hoặc nhấn Tab đến một hình ảnh để xem thông tin.";


// Hàm hiển thị thông tin hình ảnh
function showInfo(event) {

    const image = event.target;

    display.innerHTML =
        "Nguồn ảnh: " + image.src +
        "<br>Alt text: " + image.alt;
}


// Hàm đưa thông tin về trạng thái ban đầu
function resetInfo() {

    display.innerHTML = originalText;
}


// Duyệt qua tất cả hình ảnh
images.forEach(function(image, index) {

    // Thêm tabindex bằng JavaScript
    image.setAttribute("tabindex", "0");

    // Sự kiện chuột
    image.addEventListener("mouseover", showInfo);
    image.addEventListener("mouseout", resetInfo);

    // Sự kiện bàn phím
    image.addEventListener("focus", showInfo);
    image.addEventListener("blur", resetInfo);

});