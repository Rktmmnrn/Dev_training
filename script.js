document.getElementById('A').addEventListener('input', () => {
      document.querySelector('.x1').textContent = `${document.getElementById('A').value}x² +`;
    });
    document.getElementById('B').addEventListener('input', () => {
      document.querySelector('.x2').textContent = ` ${document.getElementById('B').value}x +`;
    });
    document.getElementById('C').addEventListener('input', () => {
      document.querySelector('.x3').textContent = ` ${document.getElementById('C').value} = 0`;
    });

    document.getElementById('goal').addEventListener('click', function (e) {
      e.preventDefault();
      

      // prise des valeurs dans A,B et C
      const valA = parseInt(document.getElementById('A').value);
      const valB = parseInt(document.getElementById('B').value);
      const valC = parseInt(document.getElementById('C').value);

      //Fonction pour calculer le discriminant
      function calculDelta(delta) {
        delta = valB * valB - 4 * valA * valC;
        return delta;
      }

      // Fonction pour calculer les solutions
      function solution(a,b) {
        var delt;
        var D = calculDelta(delt); // Prise du fonction 'calculDelta'

        // Condition pour les valeurs de delta
        if (D>0) {
          const racdelt = Math.sqrt(D);
          const x1 = (-b-racdelt) / 2*a;
          const x2 = (-b+racdelt) / 2*a;
          console.log(racdelt);
          document.querySelector('.deb').innerHTML = `Il existe une racine double dont :`;
          document.querySelector('.un').style.backgroundColor = 'yellow';
          document.querySelector('.un').innerHTML = `x' = ${x1}`;
          document.querySelector('.deux').style.backgroundColor = 'yellow';
          document.querySelector('.deux').innerHTML = `x" = ${x2}`;
        } else if (D===0) {
          const x = -b / 2*a;
          console.log('delta egale à 0');
          document.querySelector('.deb').innerHTML = `Racine double dont :`;
          document.querySelector('.un').style.backgroundColor = 'yellow';
          document.querySelector('.un').innerHTML = `x' = x" = ${x}`;
          document.querySelector('.deux').innerHTML = ``;
        } else if (D<0){
          console.log('delta negatif');
          console.warn('Solution complexe');
          document.querySelector('.deb').style.backgroundColor = 'red';
          document.querySelector('.deb').style.color = 'white';
          document.querySelector('.deb').innerHTML = `Solution complexe (Non réel)`;
          document.querySelector('.un').innerHTML = ``;
          document.querySelector('.deux').innerHTML = ``;
        } else {
          alert('Y a RIEN');
          return;
        }
        console.log(calculDelta(delt)); //Affichage delta dans le console
      }

      // Affichage
      if (valA === 0 && valB === 0) {
        console.error('henteo soa');
        alert('Y a pas d\'équation à résoudre');
        document.querySelector('.deb').innerHTML = `AUCUNE VARIABLE(S)`;
        document.querySelector('.un').innerHTML = ``;
        document.querySelector('.deux').innerHTML = ``;
        // return;
      } else if (valA === 0) {
        console.log('Equation du 1er degré');
        const xx = valC / valB;
        document.querySelector('.deb').innerHTML = `Equation facile`;
        document.querySelector('.un').innerHTML = `x' = ${xx}`;
        document.querySelector('.deux').innerHTML = ``;
        // return;
      } else {
        solution(valA,valB); // Appel du fonction 'solution'
      }

      // window.open("circuit-elec.html","","menubar=no,fullscreen=yes"); // Ouverture d'une autre fenêtre
    })
