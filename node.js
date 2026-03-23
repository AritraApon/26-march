const quotes = [
    "'এবারের সংগ্রাম আমাদের মুক্তির সংগ্রাম, এবারের সংগ্রাম স্বাধীনতার সংগ্রাম।'",
    "'রক্ত যখন দিয়েছি, রক্ত আরও দেবো, এ দেশের মানুষকে মুক্ত করে ছাড়বো ইনশাআল্লাহ।'",
    "'মুক্তিযুদ্ধ বাঙালির আত্মত্যাগ ও সাহসের এক উজ্জ্বল ইতিহাস।'",
    "'১৯৭১ আমাদের শিখিয়েছে স্বাধীনতার মূল্য রক্তের বিনিময়ে অর্জিত।'",
    "'শহীদের রক্তে রাঙানো স্বাধীনতা আমাদের গর্ব, আমাদের শক্তি।'",
    "'মুক্তিযুদ্ধ শুধু ইতিহাস নয়, এটি বাঙালির চেতনা।'"
  ];

  let index = 0;
  const quoteBox = document.getElementById("quoteBox");

  setInterval(() => {
    index = (index + 1) % quotes.length;
    quoteBox.classList.add("opacity-0", "translate-y-2");
    setTimeout(() => {
      quoteBox.textContent = quotes[index];
      quoteBox.classList.remove("opacity-0", "translate-y-2");
    }, 500);
  }, 4000);



  const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.remove("opacity-0","-translate-x-10","translate-x-10");
      entry.target.classList.add("opacity-100","translate-x-0");
    }
  });
});

document.querySelectorAll(".scroll-left, .scroll-right").forEach(el => observer.observe(el));


