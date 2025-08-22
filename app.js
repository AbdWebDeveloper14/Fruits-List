    function addFruit() {
      let fruitInput = document.getElementById("fruitInput");
      let fruit = fruitInput.value;

      if (fruit && fruit.trim() !== "") {
        let li = document.createElement("li");
        li.textContent = fruit;

        // Remove button
        let removeBtn = document.createElement("button");
        removeBtn.textContent = "X";
        removeBtn.className = "removeBtn";
        removeBtn.onclick = function() {
          li.remove(); // list item delete ho jayega
        };

        li.appendChild(removeBtn);
        document.getElementById("Fruits").appendChild(li);
        fruitInput.value = ""; // clear input
      }
      fruitInput.focus(); // cursor wapas input me
    }

        function clearAll() {
      document.getElementById("Fruits").innerHTML = ""; // poori list clear
    }