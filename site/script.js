const observer = new IntersectionObserver(
  (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
  { threshold: 0.14 }
);

document.querySelectorAll('.intro, .services, .works-top, .work-card, .strengths, .area-inner, .contact').forEach((element) => {
  element.classList.add('reveal');
  observer.observe(element);
});
