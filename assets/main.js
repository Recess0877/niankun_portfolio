const observer = new IntersectionObserver((entries)=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible')}})}, {threshold:0.18});
document.querySelectorAll('.reveal,.project-panel').forEach(el=>observer.observe(el));

const parallaxItems = document.querySelectorAll('.parallax img');
function parallax(){
  const h = window.innerHeight;
  parallaxItems.forEach(img=>{
    const rect = img.parentElement.getBoundingClientRect();
    const progress = (rect.top - h) / (rect.height + h);
    const y = Math.max(-24, Math.min(24, progress * -48));
    img.style.transform = `scale(1.08) translateY(${y}px)`;
  });
}
window.addEventListener('scroll', parallax, {passive:true});
parallax();
