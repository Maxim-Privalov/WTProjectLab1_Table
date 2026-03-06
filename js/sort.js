const createSortArr = (formElement) => {
    let sortArr = [];

    const sortSelects = formElement.getElementsByTagName('select');

    for (const item of sortSelects) {
        const keySort = item.value;
        if (keySort == 0) {
            break;
        }
        const sort_direction = document.getElementById(item.id + '_check').checked;
        sortArr.push({column: keySort - 1, direction: sort_direction});
    }
    return sortArr;
};

const sortTable = (table_obj, formElement) => {

    const sortArr = createSortArr(formElement);

    let tableRows = Array.from(table_obj.tBodies[0].rows);

    if (sortArr.length > 0) {

        tableRows.sort((first, second) => {
            for (let { column, direction } of sortArr) {
                const firstCell = first.cells[column].innerHTML;
                const secondCell = second.cells[column].innerHTML;
                
                let comparison = 0;
                if (column == 3 || column == 5) {
                    comparison = Number(firstCell) > Number(secondCell) ? 1 : -1;
                } else {
                    comparison = firstCell.localeCompare(secondCell);
                }
                if (comparison !== 0) {
                    return (direction ? -comparison : comparison);
                }
            }
            return 0;
        });
        tableRows.forEach(item => {
            table_obj.tBodies[0].appendChild(item);
        });
    } else {
        clearFilterForm(dataFilter(document.getElementById("filter_form")));
        setRows(table_obj, books);
    }
}

const clearSortForm = (formData) => {
    Array.from(formData.elements).forEach(item => {
        if (item.tagName === "SELECT") {
            item.value = "0";
        } else if (item.tagName === "INPUT" && item.getAttribute('type') === "checkbox") {
            item.checked = false;
        }
    });
    changeNextSelect(1, [1, 3]);
}

const createOption = (text, val) => {
    let item = document.createElement('option');
    item.text = text;
    item.value = val;
    return item;
}

const setSortSelect = (arr, sortSelect) => {

    sortSelect.append(createOption('Нет', 0));
    arr.forEach((item, index) => {

        sortSelect.append(createOption(item, index + 1));
    });
}

const setSortSelects = (header, dataForm) => {
    
    const allSelect = dataForm.getElementsByTagName('select');
    for(const item of allSelect) {
        setSortSelect(header, item);
        
        if (Array.from(allSelect).indexOf(item) != 0) {
            item.disabled = true;
        }
    }
}

const removeOptionByValue = (select_id, value) => {
    const select = document.getElementById(select_id);
    Array.from(select.getElementsByTagName("option"))
    .forEach((option, index) => {
        if (option.value === value) {
            select.remove(index);
            return true;
        }
    });
}

const changeNextSelect = (current_level, range) => {
    
    if (range[0] <= current_level && current_level < range[1]) {
        
        let curSelect = document.getElementById(`sortlevel${current_level}`);
        let nextSelect = document.getElementById(`sortlevel${current_level + 1}`);

        nextSelect.disabled = false;
        nextSelect.innerHTML = curSelect.innerHTML;

        for (let next_level = current_level + 1; next_level <= range[1]; next_level++) {
            let next_option = document.getElementById(`sortlevel${next_level}`);
            if (curSelect.value != 0) {
                removeOptionByValue(`sortlevel${next_level}`, curSelect.value);
            }
            if ((next_level > current_level + 1) || curSelect.value == 0) {
                next_option.disabled = true;
                next_option.value = "0";
            }
        }
    }  
}