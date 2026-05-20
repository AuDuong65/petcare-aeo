console.log("Website PetCare Simple đã được tải thành công.");

// Hiệu ứng nhỏ khi bấm vào câu hỏi
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function(item) {
  item.addEventListener("click", function() {
    item.classList.toggle("active");
  });
});