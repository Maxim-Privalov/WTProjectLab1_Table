window.onload = function() {
    const table_id = "book_table";

    let table = document.getElementById(table_id);
    if (!table) {
        table = document.createElement("table");
        table.id = table_id;
        document.getElementById("main").appendChild(table);
    }

    setSortSelects(header, document.getElementById("sort_form"));

    setHeader(table, header);
    setRows(table, books);


    document.getElementById("filter_btn").addEventListener("click", function() {
        filterTable(table, books, dataFilter(document.getElementById("filter_form")));
    });

    document.getElementById("clear_filter_btn").addEventListener("click", function() {
        clearFilterForm(dataFilter(document.getElementById("filter_form")));
        clearSortForm(document.getElementById("sort_form"));
        setRows(table, books);
    });

    const level_range = [1, 3]
    for (let i = level_range[0]; i <= level_range[1]; i++) {
        document.getElementById(`sortlevel${i}`).addEventListener("change", function() {
            changeNextSelect(i, level_range);
        });
    }

    document.getElementById("sort_btn").addEventListener("click", function() {
        sortTable(table, document.getElementById("sort_form"));
    });

    document.getElementById("clear_sort_btn").addEventListener("click", function() {
        clearSortForm(document.getElementById("sort_form"));
        clearFilterForm(dataFilter(document.getElementById("filter_form")));
        setRows(table, books);
    });
}