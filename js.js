

        const revealElements = () => {
            const reveals = document.querySelectorAll('.reveal');

            reveals.forEach(el => {
                const windowHeight = window.innerHeight;
                const elementTop = el.getBoundingClientRect().top;
                const elementVisible = 100; // distância para o elemento aparecer

                if (elementTop < windowHeight - elementVisible) {
                    el.classList.add('active');
                }
            });
        };

        // Executa quando a página carrega e quando rola o scroll
        window.addEventListener('scroll', revealElements);
        window.addEventListener('load', revealElements);

        // Validação básica do formulário
        document.getElementById('contactForm').addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Mensagem enviada com sucesso!');
            this.reset();
        });
   
        const mobileMenu = document.getElementById('mobile-menu');
        const navUl = document.querySelector('#navbar ul');

        mobileMenu.addEventListener('click', () => {
            // Liga/Desliga a classe .active na <ul>
            navUl.classList.toggle('active');
        });

        // Opcional: Fecha o menu ao clicar em qualquer link (melhora a experiência)
        document.querySelectorAll('#navbar a').forEach(link => {
            link.addEventListener('click', () => {
                navUl.classList.remove('active');
            });
        });

   