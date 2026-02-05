function toggleTable(tableID) {
    var tableContainer = document.getElementById(tableID);
    if (tableContainer.style.display === "none" || tableContainer.style.display === "") {
      tableContainer.style.display = "block";
    } else {
      tableContainer.style.display = "none";
    }
}
