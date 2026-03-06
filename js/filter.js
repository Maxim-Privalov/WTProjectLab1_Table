const dataFilter = (dataForm) => {

    let dictFilter = {};
    
    for (const item of dataForm.elements) {

        let valInput = item.value;
        
        if (item.type === "text") {
            valInput = valInput.toLowerCase();
        } else if (item.type === "number") {
            if (item.value === "") {
                if (item.id.slice(-2).toLowerCase() === "to") {
                    valInput = Infinity;
                } else {
                    valInput = -Infinity;
                }
            } else {
                valInput = Number(item.value);
            }
        }
        dictFilter[item.id] = valInput;
    }
    return dictFilter;
}


const filterTable = (table_obj, data, datafilter) =>{

    const matchConditions = {
        "Название книги" : "bookname",
        "Жанр (жанры)" : "genre",
        "Автор" : "author",
        "Год" : ["year_from", "year_to"],
        "Страна" : "country",
        "Число копий по миру (в млн.)" : ["copy_from", "copy_to"]
    };
    
    let filteredRows = data.filter(item => {
        let result = true;
        Object.entries(item).map(([key, val]) => {
            
            if (key === "Жанр (жанры)") {
                val = val.join(" ");
            }
            const formDataMatch = matchConditions[key];
            if (typeof val == 'string') {
                result &&= val.toLowerCase().includes(datafilter[formDataMatch]) || (datafilter[formDataMatch].trim() === '')
            } else {
                let from = datafilter[formDataMatch[0]];
                let to = datafilter[formDataMatch[1]];
                result &&= (from <= val && val <= to);
            }
        });
        return result;
    });
    
    setRows(table_obj, filteredRows);
}

const clearFilterForm = (datafilter) => {
    Object.keys(datafilter).forEach(idItem => {
        const item = document.getElementById(idItem);
        if (item.type !== "button") {
            item.value = "";
        }
    });
}
