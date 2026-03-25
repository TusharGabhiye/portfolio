/* ===== RESUME ===== */
    function printresume() {
        window.open("./resume/tushar.pdf", "", "height=800,width=900,top=100,left=100");
    }

    /* ===== EMAILJS =====
       Steps:
       1. Go to https://www.emailjs.com/ — free account
       2. Add Gmail service → copy Service ID
       3. Create Email Template → copy Template ID
          (Use variables: {{from_name}}, {{from_email}}, {{subject}}, {{message}})
       4. Account > API Keys → copy Public Key
       5. Replace the three placeholders below
    */
    // emailjs.init("YOUR_PUBLIC_KEY");
    emailjs.init("dafdcba7-1931-4fac-b339-b73661fb9d08");

    document.getElementById("sendBtn").addEventListener("click", async function (e) {
    e.preventDefault();

    const name    = document.getElementById('cf-name').value.trim();
    const email   = document.getElementById('cf-email').value.trim();
    const subject = document.getElementById('cf-subject').value.trim();
    const message = document.getElementById('cf-message').value.trim();

    if (!name || !email || !message) {
        alert('Please fill in Name, Email and Message.');
        return;
    }

    const btn = document.getElementById('sendBtn');

    // Loading UI (same tera)
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Sending...';

    const formData = new FormData();
    formData.append("access_key", "dafdcba7-1931-4fac-b339-b73661fb9d08");
    formData.append("name", name);
    formData.append("email", email);
    formData.append("subject", subject || "Portfolio Contact");
    formData.append("message", message);

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            document.getElementById('successAlert').style.display = 'block';
            document.getElementById('errorAlert').style.display   = 'none';

            // Clear fields
            ['cf-name','cf-email','cf-subject','cf-message']
                .forEach(id => document.getElementById(id).value = '');

        } else {
            document.getElementById('errorAlert').style.display   = 'block';
            document.getElementById('successAlert').style.display = 'none';
        }

    } catch (error) {
        document.getElementById('errorAlert').style.display   = 'block';
        document.getElementById('successAlert').style.display = 'none';
    } finally {
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-paper-plane mr-2"></i> Send Message';
    }
});

    /* ===== SCROLL ANIMATIONS ===== */
    document.addEventListener("DOMContentLoaded", function () {

        // Animate on scroll
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

        // Progress bars
        const pbObs = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target.querySelector('.progress-bar');
                    if (bar) bar.style.width = bar.getAttribute('data-width') + '%';
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        document.querySelectorAll('.progress-bar-container').forEach(el => pbObs.observe(el));

        // Counter animation
        const cntObs = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.getAttribute('data-target'));
                    let count = 0;
                    const step = Math.ceil(target / 40);
                    const timer = setInterval(() => {
                        count = Math.min(count + step, target);
                        el.textContent = count;
                        if (count >= target) clearInterval(timer);
                    }, 40);
                    obs.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        document.querySelectorAll('.counter').forEach(el => cntObs.observe(el));

        // Active nav on scroll
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navbar .nav-link');
        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(sec => {
                if (window.scrollY >= sec.offsetTop - 100) current = sec.getAttribute('id');
            });
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) link.classList.add('active');
            });
        });
    });