const texts = document.querySelectorAll('.text');

texts.forEach((text) => {
  const img = text.querySelector('img');
  
  text.addEventListener("mousemove", function(e) {
    img.style.left = e.x + 'px';
  })

  text.addEventListener("mouseenter", function() {
    img.style.opacity = 1;
  })

  text.addEventListener("mouseleave", function() {
    img.style.opacity = 0;
  })
});