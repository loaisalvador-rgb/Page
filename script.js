document.addEventListener("DOMContentLoaded", () => {
    
    // 1. نظام الفلترة (Filtering)
    const filterBtns = document.querySelectorAll('.filter-btn');
    const products = document.querySelectorAll('.product-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // إزالة الكلاس النشط من جميع الأزرار
            filterBtns.forEach(b => b.classList.remove('active'));
            // إضافة الكلاس النشط للزر المضغوط
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            products.forEach(product => {
                // إخفاء جميع المنتجات بلمسة أنيميشن
                product.style.opacity = '0';
                product.style.transform = 'scale(0.8)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || product.getAttribute('data-category') === filterValue) {
                        product.style.display = 'flex';
                        // إظهار المنتجات المطلوبة
                        setTimeout(() => {
                            product.style.opacity = '1';
                            product.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        product.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    // 2. حركة الظهور عند التمرير (Scroll Reveal)
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        revealElements.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    // تشغيل الدالة عند التمرير وعند تحميل الصفحة
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); 

    // 3. زر العودة للأعلى (Back to Top)
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.style.display = 'flex';
            backToTopBtn.style.alignItems = 'center';
            backToTopBtn.style.justifyContent = 'center';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});