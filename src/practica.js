function cambiaPrimerDiv() {

            let contenedor1 = document.getElementById('div1');
            contenedor1.setAttribute('class', 'contenedor-1Alt');

        }
        function cambiaParrafo1() {

            let parrafo1 = document.getElementById('parrafo-1');
            parrafo1.setAttribute('class', 'parrafo-1Alt');

        }
        function cambiaSegundoDiv() {

            let contenedor2 = document.getElementById('div2');
            contenedor2.className = 'contenedor-2Alt';
        }
        function cambiaParrafo2() {

            let parrafo2 = document.getElementById('parrafo-2');
            parrafo2.className = 'parrafo-2Alt';

        }

        function cargarCSS() {

            let link = document.createElement('link');

            link.setAttribute('rel', 'stylesheet');
            link.setAttribute('href', 'css/estilos.css');

            let head = document.querySelector('head');

            head.appendChild(link);

        }
        function cambiaTercerDiv() {

            cargarCSS();

            let contenedor3 = document.getElementById('div3');
            contenedor3.className = 'contenedor-3Alt';



        }
        function cambiaParrafo3() {

            cargarCSS();

            let parrafo3 = document.getElementById('parrafo-3');
            parrafo3.className = 'parrafo-3Alt';

        }
