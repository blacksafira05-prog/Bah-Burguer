 <script>
        let slideAtual = 0;
        const slides = document.querySelectorAll('.slide-item');
        function mostrarSlide(index) {
            slides.forEach(s => s.classList.remove('ativo'));
            slideAtual = (index + slides.length) % slides.length;
            slides[slideAtual].classList.add('ativo');
        }
        function mudarSlide(direcao) {
            mostrarSlide(slideAtual + direcao);
        }
        setInterval(() => { mudarSlide(1); }, 4000);
    </script>
