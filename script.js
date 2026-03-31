const backToTopBtn = document.getElementById("backToTop");

window.onscroll = function() {
  if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
};

backToTopBtn.onclick = function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"});
};

const linkedinBtn = document.getElementById("linkedinIcon");

linkedinBtn.onclick = function() {
  window.open("https://www.linkedin.com/company/tech42-ab/", "_blank");
};
