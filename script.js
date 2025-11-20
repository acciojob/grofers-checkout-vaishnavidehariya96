const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
  // Select all price elements from the table
  const priceElements = document.querySelectorAll(".prices");

  // Compute the cumulative total
  let total = 0;
  priceElements.forEach((price) => {
    total += Number(price.textContent.trim());
  });

  // Identify the table element
  const table = document.querySelector("table");

  // Create a new row for the total
  const newRow = document.createElement("tr");
  const newCell = document.createElement("td");

  // Span the final cell across all available columns
  newCell.setAttribute("colspan", "3");
  newCell.textContent = "Total Price: " + total;

  // Insert the result into the table structure
  newRow.appendChild(newCell);
  table.appendChild(newRow);
};

getSumBtn.addEventListener("click", getSum);
