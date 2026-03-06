const setHeader = function(table_obj, header) {
    const thead = document.createElement("thead");
    const tr = document.createElement("tr");

    table_obj.appendChild(thead);
    thead.appendChild(tr);

    header.forEach(head_record => {
        let th = document.createElement("th");
        th.innerHTML = head_record;
        tr.appendChild(th);
    });

}

const setRows = function(table_obj, rows) {
    if (rows.length > 0) {
        const headerElements = table_obj.tHead.rows[0].cells;
        const expectedHeader = Object.keys(rows[0]);

        if (headerElements.length != expectedHeader.length) {
            throw new Error("Заголовок заданный в таблице не соответствует по размеру заголовкам данных строк")
        }
        for (let i = 0; i < headerElements.length; i++) {
            if (headerElements[i].textContent.trim() !== expectedHeader[i].trim()) {
                throw new Error("Заголовок заданный в таблице не соответствует заголовкам данных строк");
            }
        }
    }
    let tbody = table_obj.getElementsByTagName("tbody")[0];
    if (!tbody) {
        tbody = document.createElement("tbody");
        table_obj.appendChild(tbody);
    }
    tbody.innerHTML = "";
    rows.forEach(row => {
        const tr = document.createElement("tr");
        Object.entries(row).forEach(([key, value]) => {
            const td = document.createElement("td");
            td.innerHTML = value;
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });
}