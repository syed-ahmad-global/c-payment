let currentPage = 1;
const rowsPerPage = 8;

const table = document.getElementById("dataTable");
const rows = table.getElementsByTagName("tr");
const searchInput = document.getElementById("searchInput");
const pageNumberDisplay = document.getElementById("itemsShown");
const paginationContainer = document.getElementById("pagination");
const noResultMessage = document.querySelector(".noresult");

let filteredRows = Array.from(rows).slice(1); // Start with all rows (excluding header)

// Function to search the table
function filterTables() {
    const input = document.getElementById("searchField");
    const filter = input.value.trim().toUpperCase(); // Get the input value
    const tableIds = ["searchTable"]; // List of table IDs
    let noResultFound = true; // Flag for no results across all tables

    tableIds.forEach((tableId) => {
        const table = document.getElementById(tableId);
        const rows = table.getElementsByTagName("tr"); // Get all rows in the current table
        const tbody = table.querySelector('tbody'); // Get the table body
        const existingMessage = table.querySelector(".shownoresult"); // Look for existing "No result" message

        let tableHasMatches = false; // Flag for matching rows in the current table

        // If the "No result" message doesn't exist in the table, create it
        if (!existingMessage) {
            const noResultMessage = document.createElement("tr"); // Create a new table row
            noResultMessage.className = "shownoresult";
            noResultMessage.style.display = "none"; // Hide by default
            noResultMessage.innerHTML = `
                <td colspan="${table.rows[0].cells.length}" class="text-center">
                    <lord-icon src="https://cdn.lordicon.com/msoeawqm.json" trigger="loop" colors="primary:#121331,secondary:#08a88a" style="width:75px;height:75px"></lord-icon>
                    <h5 class="mt-2">Sorry! No Result Found</h5>
                    <p class="text-muted mb-0">We couldn't find any results for your search.</p>
                </td>`; // Create a cell that spans all columns
            tbody.appendChild(noResultMessage); // Append the message as a row in the table body
        }

        for (let i = 1; i < rows.length; i++) { // Start from index 1 to skip the header row
            const cells = rows[i].getElementsByTagName("td");
            let rowMatched = false;

            for (let j = 0; j < cells.length; j++) {
                const txtValue = cells[j].textContent || cells[j].innerText;
                if (txtValue.toUpperCase().indexOf(filter) > -1) {
                    rowMatched = true;
                    break; // Exit loop once a match is found
                }
            }

            rows[i].style.display = rowMatched ? "" : "none"; // Show/hide the row
            if (rowMatched) {
                tableHasMatches = true;
            }
        }

        // Display or hide the "No results found" message based on the matches
        const noResultMessage = table.querySelector(".shownoresult");
        noResultMessage.style.display = tableHasMatches ? "none" : "table-row";
    });
}

// Function to search the table
function filterTable() {
    const input = document.getElementById("filterInput");
    const filter = input.value.trim().toUpperCase(); // Get the input value
    const tableIds = ["allMemberTable"]; // List of table IDs
    let noResultFound = true; // Flag for no results across all tables

    tableIds.forEach((tableId) => {
        const table = document.getElementById(tableId);
        const rows = table.getElementsByTagName("tr"); // Get all rows in the current table
        const tbody = table.querySelector('tbody'); // Get the table body
        const existingMessage = table.querySelector(".shownoresult"); // Look for existing "No result" message

        let tableHasMatches = false; // Flag for matching rows in the current table

        // If the "No result" message doesn't exist in the table, create it
        if (!existingMessage) {
            const noResultMessage = document.createElement("tr"); // Create a new table row
            noResultMessage.className = "shownoresult";
            noResultMessage.style.display = "none"; // Hide by default
            noResultMessage.innerHTML = `
                <td colspan="${table.rows[0].cells.length}" class="text-center">
                    <lord-icon src="https://cdn.lordicon.com/msoeawqm.json" trigger="loop" colors="primary:#121331,secondary:#08a88a" style="width:75px;height:75px"></lord-icon>
                    <h5 class="mt-2">Sorry! No Result Found</h5>
                    <p class="text-muted mb-0">We couldn't find any results for your search.</p>
                </td>`; // Create a cell that spans all columns
            tbody.appendChild(noResultMessage); // Append the message as a row in the table body
        }

        for (let i = 1; i < rows.length; i++) { // Start from index 1 to skip the header row
            const cells = rows[i].getElementsByTagName("td");
            let rowMatched = false;

            for (let j = 0; j < cells.length; j++) {
                const txtValue = cells[j].textContent || cells[j].innerText;
                if (txtValue.toUpperCase().indexOf(filter) > -1) {
                    rowMatched = true;
                    break; // Exit loop once a match is found
                }
            }

            rows[i].style.display = rowMatched ? "" : "none"; // Show/hide the row
            if (rowMatched) {
                tableHasMatches = true;
            }
        }

        // Display or hide the "No results found" message based on the matches
        const noResultMessage = table.querySelector(".shownoresult");
        noResultMessage.style.display = tableHasMatches ? "none" : "table-row";
    });
}


// Function to search the table
function tableSearch() {
    const input = document.getElementById("tableInput");
    const filter = input.value.trim().toUpperCase(); // Get the input value
    const tableIds = ["activeMemberTable"]; // List of table IDs
    let noResultFound = true; // Flag for no results across all tables

    tableIds.forEach((tableId) => {
        const table = document.getElementById(tableId);
        const rows = table.getElementsByTagName("tr"); // Get all rows in the current table
        const tbody = table.querySelector('tbody'); // Get the table body
        const existingMessage = table.querySelector(".shownoresult"); // Look for existing "No result" message

        let tableHasMatches = false; // Flag for matching rows in the current table

        // If the "No result" message doesn't exist in the table, create it
        if (!existingMessage) {
            const noResultMessage = document.createElement("tr"); // Create a new table row
            noResultMessage.className = "shownoresult";
            noResultMessage.style.display = "none"; // Hide by default
            noResultMessage.innerHTML = `
                <td colspan="${table.rows[0].cells.length}" class="text-center">
                    <lord-icon src="https://cdn.lordicon.com/msoeawqm.json" trigger="loop" colors="primary:#121331,secondary:#08a88a" style="width:75px;height:75px"></lord-icon>
                    <h5 class="mt-2">Sorry! No Result Found</h5>
                    <p class="text-muted mb-0">We couldn't find any results for your search.</p>
                </td>`; // Create a cell that spans all columns
            tbody.appendChild(noResultMessage); // Append the message as a row in the table body
        }

        for (let i = 1; i < rows.length; i++) { // Start from index 1 to skip the header row
            const cells = rows[i].getElementsByTagName("td");
            let rowMatched = false;

            for (let j = 0; j < cells.length; j++) {
                const txtValue = cells[j].textContent || cells[j].innerText;
                if (txtValue.toUpperCase().indexOf(filter) > -1) {
                    rowMatched = true;
                    break; // Exit loop once a match is found
                }
            }

            rows[i].style.display = rowMatched ? "" : "none"; // Show/hide the row
            if (rowMatched) {
                tableHasMatches = true;
            }
        }

        // Display or hide the "No results found" message based on the matches
        const noResultMessage = table.querySelector(".shownoresult");
        noResultMessage.style.display = tableHasMatches ? "none" : "table-row";
    });
}


// Function to search the table
function searchTable() {
    const query = searchInput.value.toLowerCase();
    filteredRows = Array.from(rows).slice(1).filter(row => {
        const cells = row.getElementsByTagName("td");
        return Array.from(cells).some(cell => cell.textContent.toLowerCase().includes(query));
    });

    // Show or hide the "No Result Found" message
    if (filteredRows.length === 0) {
        noResultMessage.style.display = "block";
    } else {
        noResultMessage.style.display = "none";
    }

    // Reset pagination after search
    currentPage = 1;
    displayPage(currentPage);
}

// Function to handle pagination
function displayPage(page) {
    const start = (page - 1) * rowsPerPage;
    const end = page * rowsPerPage;

    // Hide all rows first
    const rowsArray = Array.from(rows).slice(1); // Exclude header row
    rowsArray.forEach(row => row.style.display = "none");

    // Show only the current page rows
    filteredRows.slice(start, end).forEach(row => row.style.display = "");

    // Update the page number display
    const startItem = start + 1;
    const endItem = Math.min(end, filteredRows.length);
    pageNumberDisplay.textContent = `Showing ${startItem}-${endItem} of ${filteredRows.length}`;

    // Update pagination
    updatePagination(filteredRows.length);
}

// Function to update pagination buttons and active class with ellipsis
function updatePagination(filteredRowsLength) {
    const totalPages = Math.ceil(filteredRowsLength / rowsPerPage);
    const paginationItems = [];

    // Show first page
    paginationItems.push(createPageItem(1));

    // Show ellipsis after the first page if needed
    if (currentPage > 3) {
        paginationItems.push(createEllipsis());
    }

    // Show pages around the current page (with a range of 3 pages before and after)
    for (let i = Math.max(2, currentPage - 2); i <= Math.min(totalPages - 1, currentPage + 2); i++) {
        paginationItems.push(createPageItem(i));
    }

    // Show ellipsis before the last page if needed
    if (currentPage < totalPages - 2) {
        paginationItems.push(createEllipsis());
    }

    // Show last page
    if (totalPages > 1) {
        paginationItems.push(createPageItem(totalPages));
    }

    // Clear the pagination list and add new items
    paginationContainer.innerHTML = "";
    paginationItems.forEach(item => paginationContainer.appendChild(item));

    // Disable Prev/Next buttons based on current page
    document.querySelector("#prevBtn").classList.toggle('disabled', currentPage === 1);
    document.querySelector("#nextBtn").classList.toggle('disabled', currentPage === totalPages);
}

// Helper function to create a page item
function createPageItem(page) {
    const pageItem = document.createElement("li");
    pageItem.classList.add("page-item");

    const pageLink = document.createElement("a");
    pageLink.classList.add("page");
    pageLink.href = "javascript:void(0);";
    pageLink.textContent = page;
    pageLink.onclick = () => goToPage(page);

    if (page === currentPage) {
        pageItem.classList.add("active");
    }

    pageItem.appendChild(pageLink);
    return pageItem;
}

// Helper function to create an ellipsis item
function createEllipsis() {
    const ellipsisItem = document.createElement("li");
    ellipsisItem.classList.add("page-item");
    const ellipsisText = document.createElement("span");
    ellipsisText.classList.add("page");
    ellipsisText.textContent = "...";
    ellipsisItem.appendChild(ellipsisText);
    return ellipsisItem;
}

// Function to change page
function goToPage(page) {
    currentPage = page;
    displayPage(page);
}

// Event listeners for pagination buttons
document.querySelector("#prevBtn").addEventListener("click", () => {
    if (currentPage > 1) goToPage(currentPage - 1);
});
document.querySelector("#nextBtn").addEventListener("click", () => {
    if (currentPage < Math.ceil(filteredRows.length / rowsPerPage)) goToPage(currentPage + 1);
});

// Event listener for search input
searchInput.addEventListener('input', searchTable);

// Initialize the table on page load
displayPage(currentPage);
