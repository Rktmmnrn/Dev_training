document.addEventListener("DOMContentLoaded", () => {
  document.getElementById('A').addEventListener('input', () => {
    document.querySelector('.x1').textContent = `${document.getElementById('A').value}x² +`;
  });
  document.getElementById('B').addEventListener('input', () => {
    document.querySelector('.x2').textContent = `${document.getElementById('B').value}x +`;
  });
  document.getElementById('C').addEventListener('input', () => {
    document.querySelector('.x3').textContent = `${document.getElementById('C').value} = 0`;
  });

  document.getElementById('goal').addEventListener('click', function (e) {
    e.preventDefault();
    const one = document.querySelector('.one');
    const tw = document.querySelector('.tw');
    const three = document.querySelector('.three');
    const vrf = document.querySelector('.verif');
    const veriff = document.getElementById('verif');

    // value for A,B,C
    const valA = parseInt(document.getElementById('A').value);
    const valB = parseInt(document.getElementById('B').value);
    const valC = parseInt(document.getElementById('C').value);

    // function for discriminant
    function calculDelta() {
      const delta = valB * valB - 4 * valA * valC;
      return delta;
    }

    function sol1(a, b) {
      const racdelt = Math.sqrt(calculDelta());
      const s1 = (-b - racdelt) / (2 * a);
      return s1;
    }
    function sol2(a, b) {
      const racdelt = Math.sqrt(calculDelta());
      const s2 = (-b + racdelt) / (2 * a);
      return s2;
    }

    // display the solution(s)
    function printSolution(a, b) {
      const x1 = sol1(a, b);
      const x2 = sol2(a, b);
      if (x1 == x2) {
        tw.innerHTML = `x' = x" = ${x1}`;
        three.innerHTML = ``;
      } else {
        tw.innerHTML = `x' = ${x1}`;
        three.innerHTML = `x" = ${x2}`;
      }
    }

    // verification
    function verif(a,b,c) {
      const v1 = sol1(a, b);
      const v2 = sol2(a, b);
      if (v1 == v2) {
        const resV1 = a * (v1*v1) + b * v1 + c;
        if (resV1 == 0) {
          vrf.innerHTML = `Correct`;
        } else alert('Solution incorrect...');
      } else {
        const resV1 = a * (v1*v1) + b * v1 + c;
        const resV2 = a * (v2*v2) + b * v2 + c;
        if ((resV1 && resV2) == 0) {
          vrf.innerHTML = `Correct`;
        } else alert('Solution incorrect...');
      }
    }

    // function for solution
    function searchSolution(a, b) {
      const D = calculDelta();

      // conditions for delta's value
      if (D > 0) {
        one.innerHTML = `Il existe une racine double :`;
        tw.style.backgroundColor = 'yellow';
        three.style.backgroundColor = 'yellow';
        printSolution(valA, valB);
      } else if (D === 0) {
        one.innerHTML = `Racine double :`;
        tw.style.backgroundColor = 'yellow';
        printSolution(valA, valB);
      } else if (D < 0) {
        console.log('delta negatif');
        console.warn('Solution complexe');
        one.style.backgroundColor = 'red';
        one.style.color = 'white';
        one.innerHTML = `Solution complexe "comming soon..."`;
        tw.innerHTML = ``;
        three.innerHTML = ``;
      } else {
        alert('Y a RIEN');
        return;
      }
      console.log("the delta's value :", calculDelta()); // print delta on the console
    }

    // display
    if (valA === 0 && valB === 0) {
      console.error('regarde bien');
      alert('Y a pas d\'équation à résoudre');
      one.innerHTML = `AUCUNE VARIABLE(S)`;
      tw.innerHTML = ``;
      three.innerHTML = ``;
    } else if (valA === 0) {
      const xx = -valC / valB;
      one.innerHTML = `Equation du 1er dégrée`;
      tw.innerHTML = `x' = ${xx}`;
      three.innerHTML = ``;
    } else {
      searchSolution(valA, valB); // calling  the fonction "solution"
    }

    veriff.addEventListener('click', () => {
      verif(valA, valB, valC);
    })

    // window.open("circuit-elec.html","","menubar=no,fullscreen=yes"); // open new window
  })
})
